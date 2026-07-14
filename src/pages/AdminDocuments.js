import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Upload,
  Search,
  FileText,
  FileImage,
  FileSpreadsheet,
  FileArchive,
  File as FileIcon,
  Download,
  Trash2,
  Edit3,
  X,
  Plus,
  Filter,
  Loader2,
  ExternalLink,
  Folder,
  Lock,
  Eye,
  EyeOff,
  AlertTriangle,
  Calendar
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import PageLayout from '../components/PageLayout';

const DEFAULT_CATEGORIES = [
  'General',
  'Policies',
  'Contracts',
  'Compliance',
  'HR',
  'Finance',
  'Technical',
  'Crew',
  'Training',
  'Other'
];

// Admin-only delete confirmation passphrase. Kept here intentionally as a
// soft "are you sure?" gate to prevent accidental clicks - it is not a
// security boundary, just an extra confirmation step.
const DELETE_PASSWORD = 'DexCentral@24';

// Format a Date instance as `YYYY-MM-DD` for the native date input. Uses
// local time so the user picks the day they actually meant in their tz.
const toDateInputValue = (d) => {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

// Map a preset key (e.g. 'last7') to a {from, to} pair of YYYY-MM-DD
// strings. `all` means "no filter".
const computeDatePreset = (preset) => {
  const today = new Date();
  switch (preset) {
    case 'today':
      return { from: toDateInputValue(today), to: toDateInputValue(today) };
    case 'yesterday': {
      const y = new Date(today);
      y.setDate(today.getDate() - 1);
      return { from: toDateInputValue(y), to: toDateInputValue(y) };
    }
    case 'last7': {
      const start = new Date(today);
      start.setDate(today.getDate() - 6);
      return { from: toDateInputValue(start), to: toDateInputValue(today) };
    }
    case 'last30': {
      const start = new Date(today);
      start.setDate(today.getDate() - 29);
      return { from: toDateInputValue(start), to: toDateInputValue(today) };
    }
    case 'thisMonth': {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      return { from: toDateInputValue(start), to: toDateInputValue(today) };
    }
    case 'lastMonth': {
      const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const end = new Date(today.getFullYear(), today.getMonth(), 0);
      return { from: toDateInputValue(start), to: toDateInputValue(end) };
    }
    default:
      return { from: '', to: '' };
  }
};

const formatFileSize = (bytes) => {
  if (!bytes && bytes !== 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

// Pull the file extension from the file name so we can show a small badge on
// the card icon. Falls back to "FILE" so the badge is never empty.
const fileExtensionLabel = (fileName = '') => {
  const match = /\.([^./\\]+)$/.exec(fileName);
  if (!match) return 'FILE';
  return match[1].slice(0, 5).toUpperCase();
};

const formatDate = (value) => {
  if (!value) return '—';
  try {
    const d = new Date(value);
    return d.toLocaleDateString(undefined, { dateStyle: 'medium' });
  } catch {
    return '—';
  }
};

// Quick visual cue per mime family. Returns the icon component plus a tuple
// of Tailwind classes for the gradient background + text colour + accent
// colour used by the card's top stripe.
const pickFileStyle = (mime = '', name = '') => {
  const m = (mime || '').toLowerCase();
  const n = (name || '').toLowerCase();
  if (m === 'application/pdf' || n.endsWith('.pdf')) {
    return {
      Icon: FileText,
      gradient: 'from-rose-500 to-red-600',
      accent: 'bg-red-500',
      ring: 'ring-red-100',
    };
  }
  if (m.startsWith('image/')) {
    return {
      Icon: FileImage,
      gradient: 'from-pink-500 to-fuchsia-600',
      accent: 'bg-pink-500',
      ring: 'ring-pink-100',
    };
  }
  if (m.includes('spreadsheet') || /\.(xlsx?|csv|tsv)$/i.test(n)) {
    return {
      Icon: FileSpreadsheet,
      gradient: 'from-emerald-500 to-teal-600',
      accent: 'bg-emerald-500',
      ring: 'ring-emerald-100',
    };
  }
  if (m.includes('word') || /\.(docx?|rtf|odt)$/i.test(n)) {
    return {
      Icon: FileText,
      gradient: 'from-blue-500 to-indigo-600',
      accent: 'bg-blue-500',
      ring: 'ring-blue-100',
    };
  }
  if (m.includes('zip') || /\.(zip|rar|7z|tar|gz)$/i.test(n)) {
    return {
      Icon: FileArchive,
      gradient: 'from-amber-500 to-orange-600',
      accent: 'bg-amber-500',
      ring: 'ring-amber-100',
    };
  }
  if (/\.(html?|htm|xml|svg|css|js|json)$/i.test(n) || m.startsWith('text/')) {
    return {
      Icon: FileText,
      gradient: 'from-sky-500 to-cyan-600',
      accent: 'bg-sky-500',
      ring: 'ring-sky-100',
    };
  }
  return {
    Icon: FileIcon,
    gradient: 'from-slate-500 to-slate-700',
    accent: 'bg-slate-500',
    ring: 'ring-slate-100',
  };
};

const AdminDocumentsContent = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [categories, setCategories] = useState([]);
  // Date range filter (ISO `YYYY-MM-DD` strings so the native <input
  // type="date"> can roundtrip them cleanly).
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [datePreset, setDatePreset] = useState('all');

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: 'General',
    tags: '',
    file: null
  });
  // When true, the category <select> is in "custom" mode and the admin can
  // type a brand-new category name in a sibling text input.
  const [uploadCustomCategory, setUploadCustomCategory] = useState(false);
  const fileInputRef = useRef(null);

  const [editTarget, setEditTarget] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', description: '', category: '', tags: '' });
  const [editCustomCategory, setEditCustomCategory] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  // Password-gated delete confirmation. Admins must type DELETE_PASSWORD
  // before the actual DELETE request goes out.
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deletePassword, setDeletePassword] = useState('');
  const [deletePasswordVisible, setDeletePasswordVisible] = useState(false);
  const [deletePasswordError, setDeletePasswordError] = useState('');
  const [deleting, setDeleting] = useState(false);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await api.get('/documents/categories');
      setCategories(res.data?.categories || []);
    } catch (err) {
      console.warn('Failed to load document categories', err);
    }
  }, []);

  const fetchDocuments = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (activeCategory && activeCategory !== 'All') params.category = activeCategory;
      if (dateFrom) params.dateFrom = dateFrom;
      if (dateTo) params.dateTo = dateTo;
      const res = await api.get('/documents', { params });
      setDocuments(res.data?.documents || []);
    } catch (err) {
      console.error('Failed to load documents', err);
      toast.error(err.response?.data?.message || 'Failed to load documents');
    } finally {
      setLoading(false);
    }
  }, [search, activeCategory, dateFrom, dateTo]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Debounce search so we don't slam the API on every keystroke. The category
  // filter doesn't need debouncing because it changes far less often.
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchDocuments();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchDocuments]);

  // Keep the preset dropdown in sync: if the admin tweaks the date inputs
  // manually and they no longer match a preset, switch the dropdown to
  // "Custom" so the UI tells the truth.
  useEffect(() => {
    if (!dateFrom && !dateTo) {
      if (datePreset !== 'all') setDatePreset('all');
      return;
    }
    const expected = computeDatePreset(datePreset);
    if (expected.from !== dateFrom || expected.to !== dateTo) {
      setDatePreset('custom');
    }
  }, [dateFrom, dateTo, datePreset]);

  const allCategoryOptions = useMemo(() => {
    const merged = new Set([...DEFAULT_CATEGORIES, ...categories]);
    return Array.from(merged).filter(Boolean).sort();
  }, [categories]);

  const filterCategoryOptions = useMemo(() => ['All', ...allCategoryOptions], [allCategoryOptions]);

  const totalSize = useMemo(
    () => documents.reduce((sum, d) => sum + (d.fileSize || 0), 0),
    [documents]
  );

  // Aggregate compression savings across the visible documents. We compare the
  // original upload size against what we actually store on S3 so the admin can
  // see how much storage we're avoiding.
  const storageSavings = useMemo(() => {
    let original = 0;
    let stored = 0;
    documents.forEach((d) => {
      const orig = d.originalFileSize || d.fileSize || 0;
      original += orig;
      stored += d.fileSize || 0;
    });
    const saved = Math.max(0, original - stored);
    const pct = original > 0 ? Math.round((saved / original) * 100) : 0;
    return { original, stored, saved, pct };
  }, [documents]);

  const resetUploadForm = () => {
    setUploadForm({ title: '', description: '', category: 'General', tags: '', file: null });
    setUploadCustomCategory(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Apply a preset like "Last 7 days" - fills both date inputs at once.
  // Switching back to "All time" wipes the range entirely.
  const applyDatePreset = (preset) => {
    setDatePreset(preset);
    const { from, to } = computeDatePreset(preset);
    setDateFrom(from);
    setDateTo(to);
  };

  const clearDateRange = () => {
    setDatePreset('all');
    setDateFrom('');
    setDateTo('');
  };

  const hasDateFilter = Boolean(dateFrom || dateTo);

  const openUploadModal = () => {
    resetUploadForm();
    setUploadModalOpen(true);
  };

  const handleFilePick = (file) => {
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      toast.error('File is too large. Maximum size is 25 MB.');
      return;
    }
    setUploadForm((prev) => ({
      ...prev,
      file,
      title: prev.title || file.name.replace(/\.[^.]+$/, '')
    }));
  };

  const handleUpload = async () => {
    if (!uploadForm.file) {
      toast.error('Please select a file to upload');
      return;
    }
    if (!uploadForm.title.trim()) {
      toast.error('Please enter a title');
      return;
    }
    try {
      setUploading(true);
      const fd = new FormData();
      fd.append('file', uploadForm.file);
      fd.append('title', uploadForm.title.trim());
      fd.append('description', uploadForm.description.trim());
      fd.append('category', uploadForm.category.trim() || 'General');
      fd.append('tags', uploadForm.tags.trim());
      await api.post('/documents', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Document uploaded successfully');
      setUploadModalOpen(false);
      resetUploadForm();
      fetchCategories();
      fetchDocuments();
    } catch (err) {
      console.error('Upload failed', err);
      toast.error(err.response?.data?.message || 'Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  const requestDelete = (doc) => {
    if (!doc?._id) return;
    setDeleteTarget(doc);
    setDeletePassword('');
    setDeletePasswordError('');
    setDeletePasswordVisible(false);
  };

  const closeDeleteModal = () => {
    if (deleting) return;
    setDeleteTarget(null);
    setDeletePassword('');
    setDeletePasswordError('');
    setDeletePasswordVisible(false);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    if (deletePassword !== DELETE_PASSWORD) {
      setDeletePasswordError('Incorrect password. Please try again.');
      return;
    }
    try {
      setDeleting(true);
      await api.delete(`/documents/${deleteTarget._id}`);
      toast.success('Document deleted');
      setDocuments((prev) => prev.filter((d) => d._id !== deleteTarget._id));
      fetchCategories();
      setDeleteTarget(null);
      setDeletePassword('');
      setDeletePasswordError('');
      setDeletePasswordVisible(false);
    } catch (err) {
      console.error('Delete failed', err);
      toast.error(err.response?.data?.message || 'Failed to delete document');
    } finally {
      setDeleting(false);
    }
  };

  const handleDownload = (doc) => {
    if (!doc?.fileUrl) return;
    // Open in a new tab so the browser can stream/preview the file from S3.
    window.open(doc.fileUrl, '_blank', 'noopener,noreferrer');
  };

  const openEditModal = (doc) => {
    setEditTarget(doc);
    const docCategory = doc.category || 'General';
    setEditForm({
      title: doc.title || '',
      description: doc.description || '',
      category: docCategory,
      tags: Array.isArray(doc.tags) ? doc.tags.join(', ') : ''
    });
    // If the doc's category isn't in our known list, drop straight into
    // "custom" mode so the admin sees the value they're editing.
    const isKnown = allCategoryOptions.includes(docCategory);
    setEditCustomCategory(!isKnown && Boolean(docCategory));
  };

  const closeEditModal = () => {
    setEditTarget(null);
    setEditCustomCategory(false);
  };

  const handleSaveEdit = async () => {
    if (!editTarget) return;
    if (!editForm.title.trim()) {
      toast.error('Title is required');
      return;
    }
    try {
      setSavingEdit(true);
      const payload = {
        title: editForm.title.trim(),
        description: editForm.description.trim(),
        category: editForm.category.trim() || 'General',
        tags: editForm.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      };
      const res = await api.patch(`/documents/${editTarget._id}`, payload);
      const updated = res.data?.document;
      toast.success('Document updated');
      setDocuments((prev) =>
        prev.map((d) => (d._id === editTarget._id ? { ...d, ...updated } : d))
      );
      closeEditModal();
      fetchCategories();
    } catch (err) {
      console.error('Edit failed', err);
      toast.error(err.response?.data?.message || 'Failed to update document');
    } finally {
      setSavingEdit(false);
    }
  };

  return (
    <PageLayout
      sidebarComponent={FixedSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        reminders: []
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img
            src="/logo_dex.png?v=2"
            alt="DexCentral Logo"
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
            Document Center
          </h1>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Stats / header strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <FileText className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Total Documents</p>
              <p className="text-xl font-bold text-gray-900">{documents.length}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Folder className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Categories</p>
              <p className="text-xl font-bold text-gray-900">{categories.length || allCategoryOptions.length}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <FileArchive className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Storage Used</p>
              <p className="text-xl font-bold text-gray-900">{formatFileSize(totalSize)}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <Download className="h-5 w-5 rotate-180" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Saved on S3</p>
              <p className="text-xl font-bold text-gray-900">
                {formatFileSize(storageSavings.saved)}
                {storageSavings.pct > 0 && (
                  <span className="ml-1 text-xs font-semibold text-emerald-600">
                    {storageSavings.pct}%
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Search + actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search documents by title, tag, description, or file name…"
                className="w-full pl-9 pr-9 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  title="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Filter className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={activeCategory}
                  onChange={(e) => setActiveCategory(e.target.value)}
                  className="appearance-none pl-9 pr-8 py-2.5 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {filterCategoryOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={openUploadModal}
                className="inline-flex items-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Document
              </button>
            </div>
          </div>

          {/* Date range filter row */}
          <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 flex-shrink-0">
              <Calendar className="h-3.5 w-3.5" />
              Uploaded:
            </div>
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <select
                value={datePreset}
                onChange={(e) => applyDatePreset(e.target.value)}
                className="px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All time</option>
                <option value="today">Today</option>
                <option value="yesterday">Yesterday</option>
                <option value="last7">Last 7 days</option>
                <option value="last30">Last 30 days</option>
                <option value="thisMonth">This month</option>
                <option value="lastMonth">Last month</option>
                <option value="custom">Custom</option>
              </select>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                max={dateTo || undefined}
                className="px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                aria-label="From date"
              />
              <span className="text-xs text-gray-400">to</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                min={dateFrom || undefined}
                className="px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                aria-label="To date"
              />
              {hasDateFilter && (
                <button
                  type="button"
                  onClick={clearDateRange}
                  className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  title="Clear date filter"
                >
                  <X className="h-3 w-3" />
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category chips for quick filter */}
          <div className="mt-3 flex flex-wrap gap-2">
            {filterCategoryOptions.slice(0, 12).map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Documents list / grid */}
        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 flex flex-col items-center justify-center text-gray-500">
            <Loader2 className="h-8 w-8 animate-spin mb-3 text-blue-600" />
            <p className="text-sm">Loading documents…</p>
          </div>
        ) : documents.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 flex flex-col items-center justify-center text-center">
            <div className="h-14 w-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
              <FileText className="h-7 w-7" />
            </div>
            <h3 className="text-base font-semibold text-gray-900">No documents found</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-md">
              {search || activeCategory !== 'All' || hasDateFilter
                ? 'Try adjusting your search, category, or date filter.'
                : 'Upload the first DexCentral document to get started.'}
            </p>
            <button
              onClick={openUploadModal}
              className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              Upload Document
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <ul className="divide-y divide-gray-100">
              {documents.map((doc) => {
                const { Icon, gradient, accent, ring } = pickFileStyle(doc.fileType, doc.fileName);
                const ext = fileExtensionLabel(doc.fileName);
                const original = doc.originalFileSize || doc.fileSize || 0;
                const stored = doc.fileSize || 0;
                const compressed = doc.compression && doc.compression !== 'none';
                const savedPct =
                  compressed && original > 0
                    ? Math.max(0, Math.round(((original - stored) / original) * 100))
                    : 0;

                return (
                  <li
                    key={doc._id}
                    className="group relative flex items-center gap-3 px-3 sm:px-4 py-2.5 hover:bg-blue-50/30 transition-colors"
                  >
                    {/* Coloured left accent so file type is recognisable at a glance */}
                    <span className={`absolute left-0 top-0 bottom-0 w-1 ${accent} opacity-70 group-hover:opacity-100 transition-opacity`} />

                    {/* Icon */}
                    <div
                      className={`relative h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br ${gradient} shadow-sm ring-2 ${ring}`}
                    >
                      <Icon className="h-4 w-4 text-white" strokeWidth={2.25} />
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1 py-[1px] text-[7px] font-bold tracking-wider text-gray-700 bg-white border border-gray-200 rounded shadow-sm">
                        {ext}
                      </span>
                    </div>

                    {/* Title + filename + tags */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3
                          className="text-sm font-semibold text-gray-900 truncate max-w-full"
                          title={doc.title}
                        >
                          {doc.title}
                        </h3>
                        <span className="inline-flex items-center px-1.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-semibold rounded uppercase tracking-wide ring-1 ring-blue-100">
                          {doc.category || 'General'}
                        </span>
                        {compressed && savedPct >= 5 && (
                          <span
                            className="hidden sm:inline-flex items-center px-1.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-semibold rounded ring-1 ring-emerald-100"
                            title={`Original ${formatFileSize(original)} → stored ${formatFileSize(stored)}`}
                          >
                            ↓ {savedPct}%
                          </span>
                        )}
                        {(doc.tags || []).slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="hidden md:inline-flex px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded"
                          >
                            #{tag}
                          </span>
                        ))}
                        {(doc.tags || []).length > 2 && (
                          <span className="hidden md:inline-flex px-1.5 py-0.5 bg-gray-100 text-gray-500 text-[10px] rounded">
                            +{doc.tags.length - 2}
                          </span>
                        )}
                      </div>
                      <p
                        className="text-[11px] text-gray-500 truncate"
                        title={`${doc.fileName}${doc.description ? ' · ' + doc.description : ''}`}
                      >
                        {doc.fileName}
                        {doc.description ? <span className="text-gray-400"> · {doc.description}</span> : null}
                      </p>
                    </div>

                    {/* Meta - hidden on mobile, visible from sm+ */}
                    <div className="hidden sm:flex items-center gap-4 text-[11px] text-gray-500 flex-shrink-0">
                      <div className="text-right">
                        <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-400">Size</p>
                        <p className="font-semibold text-gray-700">{formatFileSize(stored)}</p>
                      </div>
                      <div className="text-right hidden lg:block">
                        <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-400">Uploaded</p>
                        <p className="font-semibold text-gray-700">{formatDate(doc.createdAt)}</p>
                      </div>
                      {doc.uploadedByName && (
                        <div className="text-right hidden xl:block max-w-[140px]">
                          <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-400">By</p>
                          <p className="font-semibold text-gray-700 truncate" title={doc.uploadedByName}>
                            {doc.uploadedByName}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-0.5 flex-shrink-0">
                      <button
                        onClick={() => handleDownload(doc)}
                        className="p-1.5 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        title="Download"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        title="Open in new tab"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <button
                        onClick={() => openEditModal(doc)}
                        className="p-1.5 rounded-lg text-gray-500 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                        title="Edit details"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => requestDelete(doc)}
                        className="p-1.5 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h2 className="text-base font-semibold text-gray-900">Upload Document</h2>
              <button
                onClick={() => !uploading && setUploadModalOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-5 py-4 space-y-3">
              <label
                htmlFor="document-file-input"
                className={`block border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-colors ${
                  uploadForm.file
                    ? 'border-blue-300 bg-blue-50'
                    : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <input
                  id="document-file-input"
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={(e) => handleFilePick(e.target.files?.[0])}
                />
                {uploadForm.file ? (
                  <div className="space-y-1">
                    <FileText className="h-7 w-7 mx-auto text-blue-600" />
                    <p className="text-sm font-medium text-gray-900 truncate">{uploadForm.file.name}</p>
                    <p className="text-xs text-gray-500">{formatFileSize(uploadForm.file.size)}</p>
                    <p className="text-xs text-blue-600">Click to choose a different file</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <Upload className="h-7 w-7 mx-auto text-gray-400" />
                    <p className="text-sm font-medium text-gray-700">Click to select a file</p>
                    <p className="text-xs text-gray-500">Max 25 MB · PDF, Word, Excel, images, archives</p>
                  </div>
                )}
              </label>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Title *</label>
                <input
                  type="text"
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Enter document title"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm((p) => ({ ...p, description: e.target.value }))}
                  rows={3}
                  placeholder="Short summary of what this document contains"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={uploadCustomCategory ? '__custom__' : uploadForm.category}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '__custom__') {
                        setUploadCustomCategory(true);
                        setUploadForm((p) => ({ ...p, category: '' }));
                      } else {
                        setUploadCustomCategory(false);
                        setUploadForm((p) => ({ ...p, category: val }));
                      }
                    }}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {allCategoryOptions.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                    <option value="__custom__">+ Add new category…</option>
                  </select>
                  {uploadCustomCategory && (
                    <input
                      type="text"
                      autoFocus
                      value={uploadForm.category}
                      onChange={(e) => setUploadForm((p) => ({ ...p, category: e.target.value }))}
                      placeholder="Enter new category name"
                      className="mt-2 w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Tags</label>
                  <input
                    type="text"
                    value={uploadForm.tags}
                    onChange={(e) => setUploadForm((p) => ({ ...p, tags: e.target.value }))}
                    placeholder="comma, separated, tags"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="px-5 py-3 border-t border-gray-200 flex items-center justify-end gap-2 bg-gray-50">
              <button
                onClick={() => setUploadModalOpen(false)}
                disabled={uploading}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60"
              >
                {uploading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Uploading…
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h2 className="text-base font-semibold text-gray-900">Edit Document</h2>
              <button
                onClick={() => !savingEdit && closeEditModal()}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-5 py-4 space-y-3">
              <div className="text-xs text-gray-500">
                File: <span className="font-medium text-gray-700">{editTarget.fileName}</span>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Title *</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm((p) => ({ ...p, title: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm((p) => ({ ...p, description: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={editCustomCategory ? '__custom__' : editForm.category}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '__custom__') {
                        setEditCustomCategory(true);
                        setEditForm((p) => ({ ...p, category: '' }));
                      } else {
                        setEditCustomCategory(false);
                        setEditForm((p) => ({ ...p, category: val }));
                      }
                    }}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {allCategoryOptions.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                    <option value="__custom__">+ Add new category…</option>
                  </select>
                  {editCustomCategory && (
                    <input
                      type="text"
                      autoFocus
                      value={editForm.category}
                      onChange={(e) => setEditForm((p) => ({ ...p, category: e.target.value }))}
                      placeholder="Enter new category name"
                      className="mt-2 w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Tags</label>
                  <input
                    type="text"
                    value={editForm.tags}
                    onChange={(e) => setEditForm((p) => ({ ...p, tags: e.target.value }))}
                    placeholder="comma, separated, tags"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="px-5 py-3 border-t border-gray-200 flex items-center justify-end gap-2 bg-gray-50">
              <button
                onClick={closeEditModal}
                disabled={savingEdit}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                disabled={savingEdit}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60"
              >
                {savingEdit ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Saving…
                  </>
                ) : (
                  'Save changes'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Password-gated Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="px-5 pt-5 pb-3 border-b border-gray-200">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-base font-semibold text-gray-900">Delete document?</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    This action cannot be undone. The file will be removed from S3 permanently.
                  </p>
                </div>
                <button
                  onClick={closeDeleteModal}
                  disabled={deleting}
                  className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                  title="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="px-5 py-4 space-y-3">
              <div className="rounded-lg bg-gray-50 border border-gray-200 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  Document
                </p>
                <p className="text-sm font-semibold text-gray-900 truncate" title={deleteTarget.title}>
                  {deleteTarget.title}
                </p>
                <p className="text-[11px] text-gray-500 truncate" title={deleteTarget.fileName}>
                  {deleteTarget.fileName}
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Enter admin password to confirm
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={deletePasswordVisible ? 'text' : 'password'}
                    autoFocus
                    value={deletePassword}
                    onChange={(e) => {
                      setDeletePassword(e.target.value);
                      if (deletePasswordError) setDeletePasswordError('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !deleting) {
                        e.preventDefault();
                        confirmDelete();
                      }
                    }}
                    placeholder="Admin password"
                    className={`w-full pl-9 pr-10 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 ${
                      deletePasswordError
                        ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                        : 'border-gray-300 focus:ring-red-500 focus:border-red-500'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setDeletePasswordVisible((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
                    title={deletePasswordVisible ? 'Hide password' : 'Show password'}
                  >
                    {deletePasswordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {deletePasswordError && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    {deletePasswordError}
                  </p>
                )}
              </div>
            </div>

            <div className="px-5 py-3 border-t border-gray-200 flex items-center justify-end gap-2 bg-gray-50">
              <button
                onClick={closeDeleteModal}
                disabled={deleting}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleting || !deletePassword}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {deleting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Deleting…
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete document
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

const AdminDocuments = () => <AdminDocumentsContent />;

export default AdminDocuments;
