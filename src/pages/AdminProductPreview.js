import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import {
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Filter,
  Folder,
  Loader2,
  Calendar,
  Lock,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api } from '../utils/api';
import { fetchAuthenticatedProtectedBlob } from '../utils/filePreview';
import SecurePdfViewer from '../components/productPreview/SecurePdfViewer';
import useLiveSocketRefresh from '../hooks/useLiveSocketRefresh';
import {
  PRODUCT_PREVIEW_ALL_LIVE_EVENTS,
  PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS,
  subscribeToWalkthroughVisibility,
} from '../services/socket';
import FixedSidebar from '../components/FixedSidebar';
import PageLayout from '../components/PageLayout';
import ProductPreviewAccessPanel from '../components/productPreview/ProductPreviewAccessPanel';
import ProductPreviewDemoRequestsPanel from '../components/productPreview/ProductPreviewDemoRequestsPanel';
import { PRODUCT_PREVIEW_TIERS } from '../constants/productPreviewRoles';
import { appConfirm } from '../utils/appDialog';

const formatFileSize = (bytes) => {
  if (!bytes && bytes !== 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

const friendlyUploadError = (error) => {
  const apiMessage = error?.response?.data?.message;
  if (apiMessage && !/EntityReplacer|Deserialization error|Failed to upload file to S3/i.test(apiMessage)) {
    return apiMessage;
  }
  if (error?.response?.status === 503 || error?.response?.status === 403) {
    return 'File storage is not configured correctly. Please ask your administrator to check AWS S3 permissions.';
  }
  return 'Could not upload the PDF right now. Please try again or contact support.';
};

const formatDate = (value) => {
  if (!value) return '—';
  try {
    return new Date(value).toLocaleDateString(undefined, { dateStyle: 'medium' });
  } catch {
    return '—';
  }
};

const fileExtensionLabel = (fileName = '') => {
  const match = /\.([^./\\]+)$/.exec(fileName);
  if (!match) return 'PDF';
  return match[1].slice(0, 5).toUpperCase();
};

const AdminProductPreviewContent = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  const [loading, setLoading] = useState(true);
  const [uploadingRank, setUploadingRank] = useState('');
  const [deletingRank, setDeletingRank] = useState('');
  const [openingRank, setOpeningRank] = useState('');
  const [stats, setStats] = useState({
    totalDocuments: 0,
    totalBytes: 0,
    totalMb: 0,
    ranksWithDocuments: 0,
    totalRanks: PRODUCT_PREVIEW_TIERS.flatMap((tier) => tier.ranks).length,
  });
  const [ranks, setRanks] = useState([]);
  const [search, setSearch] = useState('');
  const [activeTier, setActiveTier] = useState('All');
  const [activeTab, setActiveTab] = useState('documents');
  const [secureViewer, setSecureViewer] = useState({ open: false, blob: null, title: '' });
  const [isWalkthroughVisible, setIsWalkthroughVisible] = useState(true);
  const [togglingVisibility, setTogglingVisibility] = useState(false);

  const fileInputRef = useRef(null);
  const pendingRankRef = useRef('');

  const fetchData = useCallback(async ({ silent = false } = {}) => {
    try {
      if (!silent) setLoading(true);
      const { data } = await api.get('/product-preview/admin');
      setStats(data.stats || {});
      setRanks(Array.isArray(data.ranks) ? data.ranks : []);
      if (typeof data.isWalkthroughVisible === 'boolean') {
        setIsWalkthroughVisible(data.isWalkthroughVisible);
      }
    } catch (error) {
      console.error('Failed to load product preview admin data:', error);
      if (!silent) {
        toast.error(error.response?.data?.message || 'Failed to load product preview data');
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  const handleToggleWalkthroughVisibility = async () => {
    if (togglingVisibility) return;
    const nextVal = !isWalkthroughVisible;
    setIsWalkthroughVisible(nextVal);
    setTogglingVisibility(true);
    try {
      const { data } = await api.patch('/product-preview/admin/visibility', {
        isWalkthroughVisible: nextVal,
      });
      if (typeof data?.isWalkthroughVisible === 'boolean') {
        setIsWalkthroughVisible(data.isWalkthroughVisible);
      }
      toast.success(
        nextVal
          ? 'Product walkthrough button is now visible on home page'
          : 'Product walkthrough button is now hidden from home page'
      );
    } catch (error) {
      console.error('Failed to toggle walkthrough visibility:', error);
      setIsWalkthroughVisible(!nextVal); // revert
      toast.error(error.response?.data?.message || 'Failed to update home page button visibility');
    } finally {
      setTogglingVisibility(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const silentRefresh = useCallback(() => fetchData({ silent: true }), [fetchData]);
  useLiveSocketRefresh(
    silentRefresh,
    PRODUCT_PREVIEW_ALL_LIVE_EVENTS,
    PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS
  );

  useEffect(() => {
    return subscribeToWalkthroughVisibility((payload) => {
      if (payload && typeof payload.isWalkthroughVisible === 'boolean') {
        setIsWalkthroughVisible(payload.isWalkthroughVisible);
      }
    });
  }, []);

  const rankRows = useMemo(() => {
    return PRODUCT_PREVIEW_TIERS.flatMap((tier) =>
      tier.ranks.map((rank) => {
        const row = ranks.find((item) => item.rank === rank);
        return {
          rank,
          tier,
          doc: row?.document || null,
          hasDocument: Boolean(row?.hasDocument),
        };
      })
    );
  }, [ranks]);

  const tierFilterOptions = useMemo(
    () => ['All', ...PRODUCT_PREVIEW_TIERS.map((tier) => tier.name)],
    []
  );

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return rankRows.filter((row) => {
      if (activeTier !== 'All' && row.tier.name !== activeTier) return false;
      if (!query) return true;
      return (
        row.rank.toLowerCase().includes(query) ||
        row.tier.name.toLowerCase().includes(query) ||
        row.tier.title.toLowerCase().includes(query) ||
        (row.doc?.fileName || '').toLowerCase().includes(query)
      );
    });
  }, [rankRows, search, activeTier]);

  const missingCount = useMemo(
    () => rankRows.filter((row) => !row.hasDocument).length,
    [rankRows]
  );

  const triggerUpload = (rank) => {
    pendingRankRef.current = rank;
    fileInputRef.current?.click();
  };

  const handleFileSelected = async (event) => {
    const file = event.target.files?.[0];
    const rank = pendingRankRef.current;
    event.target.value = '';

    if (!file || !rank) return;

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      toast.error('Only PDF files are allowed');
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      toast.error('File is too large. Maximum size is 25 MB.');
      return;
    }

    try {
      setUploadingRank(rank);
      const formData = new FormData();
      formData.append('file', file);
      const { data } = await api.post(
        `/product-preview/admin/${encodeURIComponent(rank)}`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      const hadDocument = ranks.some(
        (row) => row.rank === rank && row.hasDocument
      );
      toast.success(
        data.message ||
          (hadDocument ? 'Product preview re-uploaded' : 'Product preview uploaded')
      );
      await fetchData();
    } catch (error) {
      console.error('Product preview upload failed:', error);
      toast.error(friendlyUploadError(error), { duration: 6000 });
    } finally {
      setUploadingRank('');
      pendingRankRef.current = '';
    }
  };

  const handleOpenPreview = async (rank) => {
    try {
      setOpeningRank(rank);
      const { blob } = await fetchAuthenticatedProtectedBlob(
        `/product-preview/document/${encodeURIComponent(rank)}/file`,
        {
          errorMessage:
            'Could not open the product preview. Please try again or re-upload the PDF.',
        }
      );
      setSecureViewer({ open: true, blob, title: rank });
    } catch (error) {
      toast.error(error.message || 'Could not open the product preview.', { duration: 6000 });
    } finally {
      setOpeningRank('');
    }
  };

  const handleDelete = async (rank) => {
    const confirmed = await appConfirm({
      title: 'Delete product preview?',
      message: `Delete the product preview for "${rank}"?\n\nThis removes the PDF from admin, the landing page Product Preview popup, and file storage.`,
      confirmLabel: 'Delete',
      tone: 'danger',
    });
    if (!confirmed) return;

    try {
      setDeletingRank(rank);
      const { data } = await api.delete(`/product-preview/admin/${encodeURIComponent(rank)}`);
      if (data.storageCleanupFailed) {
        toast.error(data.message, { duration: 7000 });
      } else {
        toast.success(data.message || 'Product preview deleted everywhere');
      }
      await fetchData();
    } catch (error) {
      console.error('Product preview delete failed:', error);
      toast.error(error.response?.data?.message || 'Delete failed');
    } finally {
      setDeletingRank('');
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
        reminders: [],
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img
            src="/logo_dex.png?v=4"
            alt="DexCentral Logo"
            className="h-8 w-8 sm:h-10 sm:w-10 object-contain mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
            Product Preview
          </h1>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1.5 inline-flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('documents')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'documents'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <FileText className="h-4 w-4" />
              Documents
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('access')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'access'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Lock className="h-4 w-4" />
              Access Lock
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('demos')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'demos'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Calendar className="h-4 w-4" />
              Book Demo
            </button>
          </div>

          {/* Right side: Hide / Show toggle for Home Page Walkthrough Button */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-3.5 py-2 flex items-center justify-between sm:justify-end gap-3 self-stretch sm:self-auto">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  isWalkthroughVisible
                    ? 'bg-emerald-500 shadow-sm shadow-emerald-200 ring-2 ring-emerald-100'
                    : 'bg-gray-300'
                }`}
              />
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-gray-800">Home Walkthrough Button</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border transition-colors ${
                      isWalkthroughVisible
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {isWalkthroughVisible ? 'ON · Visible' : 'OFF · Hidden'}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 hidden md:block">
                  {isWalkthroughVisible
                    ? 'Walkthrough button is live on website home page'
                    : 'Walkthrough button is hidden from website home page'}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isWalkthroughVisible}
              aria-label="Toggle product walkthrough button visibility on home page"
              disabled={togglingVisibility}
              onClick={handleToggleWalkthroughVisibility}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                togglingVisibility ? 'opacity-60 cursor-not-allowed' : ''
              } ${
                isWalkthroughVisible ? 'bg-blue-600' : 'bg-gray-300'
              }`}
              title={
                isWalkthroughVisible
                  ? 'Click to turn OFF (Hide product walkthrough button on home page)'
                  : 'Click to turn ON (Show product walkthrough button on home page)'
              }
            >
              <span className="sr-only">Toggle product walkthrough button visibility</span>
              <span
                aria-hidden="true"
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out flex items-center justify-center ${
                  isWalkthroughVisible ? 'translate-x-5' : 'translate-x-0'
                }`}
              >
                {togglingVisibility ? (
                  <Loader2 className="h-3 w-3 animate-spin text-gray-500" />
                ) : isWalkthroughVisible ? (
                  <Eye className="h-3 w-3 text-blue-600" />
                ) : (
                  <EyeOff className="h-3 w-3 text-gray-400" />
                )}
              </span>
            </button>
          </div>
        </div>

        <div className={activeTab === 'access' ? '' : 'hidden'} aria-hidden={activeTab !== 'access'}>
          <ProductPreviewAccessPanel mode="admin" />
        </div>

        <div className={activeTab === 'demos' ? '' : 'hidden'} aria-hidden={activeTab !== 'demos'}>
          <ProductPreviewDemoRequestsPanel embedded />
        </div>

        {activeTab === 'documents' ? (
          <>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <FileText className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Total Documents</p>
              <p className="text-xl font-bold text-gray-900">{stats.totalDocuments || 0}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Users className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Ranks Covered</p>
              <p className="text-xl font-bold text-gray-900">
                {stats.ranksWithDocuments || 0}
                <span className="text-sm font-medium text-gray-400">
                  {' '}
                  / {stats.totalRanks || 0}
                </span>
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Folder className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Storage Used</p>
              <p className="text-xl font-bold text-gray-900">{formatFileSize(stats.totalBytes || 0)}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <Eye className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Missing Previews</p>
              <p className="text-xl font-bold text-gray-900">{missingCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by rank, department, or file name…"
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
                  value={activeTier}
                  onChange={(e) => setActiveTier(e.target.value)}
                  className="appearance-none pl-9 pr-8 py-2.5 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {tierFilterOptions.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {tierFilterOptions.map((tier) => {
              const isActive = activeTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setActiveTier(tier)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          hidden
          onChange={handleFileSelected}
        />

        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 flex flex-col items-center justify-center text-gray-500">
            <Loader2 className="h-8 w-8 animate-spin mb-3 text-blue-600" />
            <p className="text-sm">Loading product preview documents…</p>
          </div>
        ) : filteredRows.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 flex flex-col items-center justify-center text-center">
            <div className="h-14 w-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
              <FileText className="h-7 w-7" />
            </div>
            <h3 className="text-base font-semibold text-gray-900">No ranks found</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-md">
              {search || activeTier !== 'All'
                ? 'Try adjusting your search or department filter.'
                : 'Upload PDF previews for each rank to enable the landing page Product Preview popup.'}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <ul className="divide-y divide-gray-100">
              {filteredRows.map((row) => {
                const { rank, tier, doc, hasDocument } = row;
                const isUploading = uploadingRank === rank;
                const isDeleting = deletingRank === rank;
                const isOpening = openingRank === rank;
                const ext = doc ? fileExtensionLabel(doc.fileName) : 'PDF';
                const accent = hasDocument ? 'bg-red-500' : 'bg-gray-300';
                const gradient = hasDocument
                  ? 'from-rose-500 to-red-600'
                  : 'from-slate-400 to-slate-500';
                const ring = hasDocument ? 'ring-red-100' : 'ring-slate-100';

                return (
                  <li
                    key={rank}
                    className="group relative flex items-center gap-3 px-3 sm:px-4 py-2.5 hover:bg-blue-50/30 transition-colors"
                  >
                    <span
                      className={`absolute left-0 top-0 bottom-0 w-1 ${accent} opacity-70 group-hover:opacity-100 transition-opacity`}
                    />

                    <div
                      className={`relative h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br ${gradient} shadow-sm ring-2 ${ring}`}
                    >
                      <FileText className="h-4 w-4 text-white" strokeWidth={2.25} />
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1 py-[1px] text-[7px] font-bold tracking-wider text-gray-700 bg-white border border-gray-200 rounded shadow-sm">
                        {ext}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-semibold text-gray-900 truncate max-w-full" title={rank}>
                          {rank}
                        </h3>
                        <span
                          className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold rounded uppercase tracking-wide ring-1"
                          style={{
                            color: tier.accent,
                            backgroundColor: tier.accentSoft,
                            borderColor: tier.accentBorder,
                          }}
                        >
                          {tier.name}
                        </span>
                        <span
                          className={`inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold rounded uppercase tracking-wide ring-1 ${
                            hasDocument
                              ? 'bg-emerald-50 text-emerald-700 ring-emerald-100'
                              : 'bg-amber-50 text-amber-700 ring-amber-100'
                          }`}
                        >
                          {hasDocument ? 'Uploaded' : 'Missing'}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 truncate" title={doc?.fileName || tier.title}>
                        {hasDocument ? (
                          <>
                            {doc.fileName}
                            <span className="text-gray-400"> · {tier.title}</span>
                          </>
                        ) : (
                          <>
                            No PDF uploaded yet
                            <span className="text-gray-400"> · {tier.title}</span>
                          </>
                        )}
                      </p>
                    </div>

                    <div className="hidden sm:flex items-center gap-4 text-[11px] text-gray-500 flex-shrink-0">
                      <div className="text-right">
                        <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-400">Size</p>
                        <p className="font-semibold text-gray-700">
                          {hasDocument ? formatFileSize(doc.size) : '—'}
                        </p>
                      </div>
                      <div className="text-right hidden lg:block">
                        <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-400">Updated</p>
                        <p className="font-semibold text-gray-700">
                          {hasDocument ? formatDate(doc.uploadedAt) : '—'}
                        </p>
                      </div>
                      {doc?.uploadedByName && (
                        <div className="text-right hidden xl:block max-w-[140px]">
                          <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-400">By</p>
                          <p className="font-semibold text-gray-700 truncate" title={doc.uploadedByName}>
                            {doc.uploadedByName}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 flex-shrink-0">
                      {hasDocument ? (
                        <>
                          <button
                            type="button"
                            onClick={() => triggerUpload(rank)}
                            disabled={isUploading || isDeleting || isOpening}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-blue-700 bg-blue-50 border border-blue-100 hover:bg-blue-100 transition-colors disabled:opacity-50"
                            title="Replace this rank's PDF with a new file"
                          >
                            {isUploading ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <RefreshCw className="h-3.5 w-3.5" />
                            )}
                            <span className="hidden sm:inline">Re-upload</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenPreview(rank)}
                            disabled={isUploading || isDeleting || isOpening}
                            className="inline-flex items-center gap-1 p-1.5 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors disabled:opacity-50"
                            title="Open PDF in new tab"
                          >
                            {isOpening ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <ExternalLink className="h-4 w-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(rank)}
                            disabled={isUploading || isDeleting || isOpening}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-red-700 bg-red-50 border border-red-100 hover:bg-red-100 transition-colors disabled:opacity-50"
                            title="Delete this product preview"
                          >
                            {isDeleting ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="h-3.5 w-3.5" />
                            )}
                            <span className="hidden sm:inline">Delete</span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => triggerUpload(rank)}
                          disabled={isUploading || isDeleting}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-blue-700 bg-blue-50 border border-blue-100 hover:bg-blue-100 transition-colors disabled:opacity-50"
                          title="Upload a PDF for this rank"
                        >
                          {isUploading ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          <span className="hidden sm:inline">Upload</span>
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
          </>
        ) : null}
      </div>

      <SecurePdfViewer
        open={secureViewer.open}
        blob={secureViewer.blob}
        title={secureViewer.title}
        onClose={() => setSecureViewer({ open: false, blob: null, title: '' })}
      />
    </PageLayout>
  );
};

const AdminProductPreview = () => <AdminProductPreviewContent />;

export default AdminProductPreview;
