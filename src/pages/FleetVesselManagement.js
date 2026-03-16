import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import '../components/PageLayout.css';
import toast from 'react-hot-toast';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, TableFooter, Button, Dropdown, Modal, ViewModal, EditModal, DeleteModal, AddModal, Input } from '../components/common';
import { 
  Ship, 
  Anchor,
  Search, 
  Plus,
  Edit,
  Trash2,
  X,
  Building,
  Filter,
  Check,
  XCircle,
  AlertCircle,
  Calendar,
  MapPin
} from 'lucide-react';

const FleetVesselManagementContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  
  // State for Fleets
  const [fleets, setFleets] = useState([]);
  const [vessels, setVessels] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modals
  const [showFleetModal, setShowFleetModal] = useState(false);
  const [showVesselModal, setShowVesselModal] = useState(false);
  const [showEditFleetModal, setShowEditFleetModal] = useState(false);
  const [showEditVesselModal, setShowEditVesselModal] = useState(false);
  
  // Selected items
  const [selectedFleet, setSelectedFleet] = useState(null);
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [activeTab, setActiveTab] = useState('fleets'); // 'fleets' or 'vessels'
  
  // Forms
  const [fleetForm, setFleetForm] = useState({
    country: '',
    clientId: ''
  });
  
  const [vesselForm, setVesselForm] = useState({
    name: '',
    fleetId: '',
    vesselId: '',
    imo: '',
    status: 'Active',
    logConfig: {
      hasGenerator3: false,
      vlsfoEnabled: false,
      cylinderOilEnabled: false,
      sludgeTankCapacityM3: ''
    }
  });
  
  // Filters
  const [fleetFilters, setFleetFilters] = useState({
    search: '',
    clientId: '',
    isActive: ''
  });
  
  const [vesselFilters, setVesselFilters] = useState({
    search: '',
    fleetId: '',
    clientId: '',
    status: ''
  });

  // Fetch clients for dropdown
  useEffect(() => {
    fetchClients();
  }, []);

  // Fetch fleets and vessels
  useEffect(() => {
    if (activeTab === 'fleets') {
      fetchFleets();
    } else {
      fetchVessels();
    }
  }, [activeTab, fleetFilters, vesselFilters]);

  const fetchClients = async () => {
    try {
      const response = await api.get('/admin/clients');
      setClients(response.data.clients || []);
    } catch (error) {
      console.error('Error fetching clients:', error);
      toast.error('Failed to load clients');
    }
  };

  const fetchFleets = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (fleetFilters.clientId) params.append('clientId', fleetFilters.clientId);
      if (fleetFilters.isActive) params.append('isActive', fleetFilters.isActive);
      
      const response = await api.get(`/admin/fleets?${params}`);
      let fleetsData = response.data.fleets || [];
      
      // Apply search filter
      if (fleetFilters.search) {
        fleetsData = fleetsData.filter(fleet => 
          fleet.country.toLowerCase().includes(fleetFilters.search.toLowerCase()) ||
          fleet.client?.companyName?.toLowerCase().includes(fleetFilters.search.toLowerCase())
        );
      }
      
      setFleets(fleetsData);
    } catch (error) {
      console.error('Error fetching fleets:', error);
      toast.error('Failed to load fleets');
    } finally {
      setLoading(false);
    }
  };

  const fetchVessels = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (vesselFilters.fleetId) params.append('fleetId', vesselFilters.fleetId);
      if (vesselFilters.clientId) params.append('clientId', vesselFilters.clientId);
      if (vesselFilters.status) params.append('status', vesselFilters.status);
      
      const response = await api.get(`/admin/vessels?${params}`);
      let vesselsData = response.data.vessels || [];
      
      // Apply search filter
      if (vesselFilters.search) {
        vesselsData = vesselsData.filter(vessel => 
          vessel.name.toLowerCase().includes(vesselFilters.search.toLowerCase()) ||
          vessel.vesselId?.toLowerCase().includes(vesselFilters.search.toLowerCase()) ||
          vessel.imo?.toLowerCase().includes(vesselFilters.search.toLowerCase())
        );
      }
      
      setVessels(vesselsData);
    } catch (error) {
      console.error('Error fetching vessels:', error);
      toast.error('Failed to load vessels');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFleet = async () => {
    try {
      if (!fleetForm.country || !fleetForm.country.trim()) {
        toast.error('Please select a country');
        return;
      }
      if (!fleetForm.clientId) {
        toast.error('Please select a client');
        return;
      }

      const payload = {
        country: fleetForm.country.trim(),
        clientId: fleetForm.clientId
      };

      await api.post('/admin/fleets', payload);
      toast.success('Fleet created successfully!');
      setShowFleetModal(false);
      setFleetForm({ country: '', clientId: '' });
      fetchFleets();
    } catch (error) {
      console.error('Error creating fleet:', error);
      toast.error(error.response?.data?.message || 'Failed to create fleet');
    }
  };

  const handleCreateVessel = async () => {
    try {
      if (!vesselForm.name.trim()) {
        toast.error('Please enter vessel name');
        return;
      }
      if (!vesselForm.fleetId) {
        toast.error('Please select a fleet');
        return;
      }

      await api.post('/admin/vessels', vesselForm);
      toast.success('Vessel created successfully!');
      setShowVesselModal(false);
      setVesselForm({
        name: '',
        fleetId: '',
        vesselId: '',
        imo: '',
        status: 'Active',
        logConfig: {
          hasGenerator3: false,
          vlsfoEnabled: false,
          cylinderOilEnabled: false,
          sludgeTankCapacityM3: ''
        }
      });
      fetchVessels();
    } catch (error) {
      console.error('Error creating vessel:', error);
      toast.error(error.response?.data?.message || 'Failed to create vessel');
    }
  };

  const handleEditFleet = async () => {
    try {
      if (!fleetForm.country || !fleetForm.country.trim()) {
        toast.error('Please select a country');
        return;
      }

      const payload = {
        country: fleetForm.country.trim()
      };

      await api.patch(`/admin/fleets/${selectedFleet._id}`, payload);
      toast.success('Fleet updated successfully!');
      setShowEditFleetModal(false);
      setSelectedFleet(null);
      setFleetForm({ country: '', clientId: '' });
      fetchFleets();
    } catch (error) {
      console.error('Error updating fleet:', error);
      toast.error(error.response?.data?.message || 'Failed to update fleet');
    }
  };

  const handleEditVessel = async () => {
    try {
      if (!vesselForm.name.trim()) {
        toast.error('Please enter vessel name');
        return;
      }

      await api.patch(`/admin/vessels/${selectedVessel._id}`, vesselForm);
      toast.success('Vessel updated successfully!');
      setShowEditVesselModal(false);
      setSelectedVessel(null);
      setVesselForm({
        name: '',
        fleetId: '',
        vesselId: '',
        imo: '',
        status: 'Active',
        logConfig: {
          hasGenerator3: false,
          vlsfoEnabled: false,
          cylinderOilEnabled: false,
          sludgeTankCapacityM3: ''
        }
      });
      fetchVessels();
    } catch (error) {
      console.error('Error updating vessel:', error);
      toast.error(error.response?.data?.message || 'Failed to update vessel');
    }
  };

  const [showDeleteFleetModal, setShowDeleteFleetModal] = useState(false);
  const [showDeleteVesselModal, setShowDeleteVesselModal] = useState(false);
  const [fleetToDelete, setFleetToDelete] = useState(null);
  const [vesselToDelete, setVesselToDelete] = useState(null);

  const handleDeleteFleet = (fleetId) => {
    setFleetToDelete(fleetId);
    setShowDeleteFleetModal(true);
  };

  const confirmDeleteFleet = async () => {
    if (!fleetToDelete) return;

    try {
      await api.delete(`/admin/fleets/${fleetToDelete}`);
      toast.success('Fleet deleted successfully!');
      setShowDeleteFleetModal(false);
      setFleetToDelete(null);
      fetchFleets();
    } catch (error) {
      console.error('Error deleting fleet:', error);
      toast.error(error.response?.data?.message || 'Failed to delete fleet');
    }
  };

  const handleDeleteVessel = (vesselId) => {
    setVesselToDelete(vesselId);
    setShowDeleteVesselModal(true);
  };

  const confirmDeleteVessel = async () => {
    if (!vesselToDelete) return;

    try {
      await api.delete(`/admin/vessels/${vesselToDelete}`);
      toast.success('Vessel deleted successfully!');
      setShowDeleteVesselModal(false);
      setVesselToDelete(null);
      fetchVessels();
    } catch (error) {
      console.error('Error deleting vessel:', error);
      toast.error(error.response?.data?.message || 'Failed to delete vessel');
    }
  };

  const openEditFleetModal = (fleet) => {
    setSelectedFleet(fleet);
    setFleetForm({
      country: fleet.country || '',
      clientId: fleet.client._id
    });
    setShowEditFleetModal(true);
  };

  const openEditVesselModal = (vessel) => {
    setSelectedVessel(vessel);
    setVesselForm({
      name: vessel.name,
      fleetId: vessel.fleet._id,
      vesselId: vessel.vesselId || '',
      imo: vessel.imo || '',
      status: vessel.status,
      logConfig: {
        hasGenerator3: !!vessel.logConfig?.hasGenerator3,
        vlsfoEnabled: !!vessel.logConfig?.vlsfoEnabled,
        cylinderOilEnabled: !!vessel.logConfig?.cylinderOilEnabled,
        sludgeTankCapacityM3: vessel.logConfig?.sludgeTankCapacityM3 ?? ''
      }
    });
    setShowEditVesselModal(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'In Maintenance':
        return 'bg-yellow-100 text-yellow-800';
      case 'Archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="fleet-vessel-management-container min-h-screen bg-gray-50 flex page-layout-stable">
      {/* Sidebar */}
      <FixedSidebar 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
        logout={logout}
        reminders={[]}
      />

      {/* Main Content */}
      <div className={`flex-1 flex flex-col ${sidebarOpen ? 'ml-64' : 'ml-16'} transition-all duration-300 overflow-x-hidden`} style={{ minWidth: sidebarOpen ? 'calc(100vw - 256px)' : 'calc(100vw - 64px)', maxWidth: 'none' }}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center">
                <Anchor className="h-6 w-6 text-primary-600 mr-2" />
                <h1 className="text-xl font-bold text-gray-900">Fleet & Vessel Setup</h1>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 py-4 overflow-x-hidden">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 overflow-x-hidden">
            {/* Tabs */}
            <div className="mb-3 border-b border-gray-200">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab('fleets')}
                  className={`py-2 px-1 border-b-2 font-medium text-xs ${
                    activeTab === 'fleets'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Ship className="inline h-4 w-4 mr-2" />
                  Fleets ({fleets.length})
                </button>
                <button
                  onClick={() => setActiveTab('vessels')}
                  className={`py-2 px-1 border-b-2 font-medium text-xs ${
                    activeTab === 'vessels'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Anchor className="inline h-4 w-4 mr-2" />
                  Vessels ({vessels.length})
                </button>
              </nav>
            </div>

            {/* Fleets Tab */}
            {activeTab === 'fleets' && (
              <>
                {/* Filters and Actions */}
                <div className="mb-3 flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search fleets by country or client..."
                      value={fleetFilters.search}
                      onChange={(e) => setFleetFilters({ ...fleetFilters, search: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <select
                    value={fleetFilters.clientId}
                    onChange={(e) => setFleetFilters({ ...fleetFilters, clientId: e.target.value })}
                    className="px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm sm:text-base w-full sm:w-auto min-w-[120px]"
                  >
                    <option value="">All Clients</option>
                    {clients.map(client => (
                      <option key={client._id} value={client._id}>{client.companyName}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => setShowFleetModal(true)}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
                  >
                    <Plus className="h-5 w-5" />
                    Add Fleet
                  </button>
                </div>

                {/* Fleets Table */}
                {loading ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading fleets...</p>
                  </div>
                ) : fleets.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-lg shadow">
                    <Ship className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No fleets found</p>
                  </div>
                ) : (
                  <Card>
                    <Table
                      columns={[
                        {
                          key: 'country',
                          label: 'Country',
                          sortable: true,
                          render: (value) => (
                            <div className="text-sm font-medium text-gray-900">{value || 'N/A'}</div>
                          )
                        },
                        {
                          key: 'client',
                          label: 'Client',
                          sortable: true,
                          render: (value, row) => (
                            <div className="text-sm text-gray-900">{row.client?.companyName || 'N/A'}</div>
                          )
                        },
                        {
                          key: 'isActive',
                          label: 'Status',
                          sortable: true,
                          render: (value) => (
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {value ? 'Active' : 'Inactive'}
                            </span>
                          )
                        },
                        {
                          key: 'actions',
                          label: 'Actions',
                          sortable: false,
                          align: 'right',
                          render: (value, row) => (
                            <div className="flex justify-end space-x-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openEditFleetModal(row);
                                }}
                                className="text-primary-600 hover:text-primary-900"
                                title="Edit Fleet"
                              >
                                <Edit className="h-5 w-5" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteFleet(row._id);
                                }}
                                className="text-red-600 hover:text-red-900"
                                title="Delete Fleet"
                              >
                                <Trash2 className="h-5 w-5" />
                              </button>
                            </div>
                          )
                        }
                      ]}
                      data={fleets}
                      emptyMessage={
                        <div className="flex flex-col items-center py-8">
                          <Ship className="h-8 w-8 text-gray-400 mb-2" />
                          <p className="text-sm text-gray-500">No fleets found</p>
                        </div>
                      }
                      loading={loading}
                    />
                  </Card>
                )}
              </>
            )}

            {/* Vessels Tab */}
            {activeTab === 'vessels' && (
              <>
                {/* Filters and Actions */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search vessels by name, ID, or IMO..."
                      value={vesselFilters.search}
                      onChange={(e) => setVesselFilters({ ...vesselFilters, search: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <select
                    value={vesselFilters.fleetId}
                    onChange={(e) => setVesselFilters({ ...vesselFilters, fleetId: e.target.value })}
                    className="px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm sm:text-base w-full sm:w-auto min-w-[120px]"
                  >
                    <option value="">All Fleets</option>
                    {fleets.map(fleet => (
                      <option key={fleet._id} value={fleet._id}>{fleet.country}</option>
                    ))}
                  </select>
                  <select
                    value={vesselFilters.status}
                    onChange={(e) => setVesselFilters({ ...vesselFilters, status: e.target.value })}
                    className="px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm sm:text-base w-full sm:w-auto min-w-[120px]"
                  >
                    <option value="">All Status</option>
                    <option value="Active">Active</option>
                    <option value="In Maintenance">In Maintenance</option>
                    <option value="Archived">Archived</option>
                  </select>
                  <button
                    onClick={() => setShowVesselModal(true)}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
                  >
                    <Plus className="h-5 w-5" />
                    Add Vessel
                  </button>
                </div>

                {/* Vessels Table */}
                {loading ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading vessels...</p>
                  </div>
                ) : vessels.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-lg shadow">
                    <Anchor className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No vessels found</p>
                  </div>
                ) : (
                  <Card>
                    <Table
                      columns={[
                        {
                          key: 'name',
                          label: 'Vessel Name',
                          sortable: true,
                          render: (value) => (
                            <div className="text-sm font-medium text-gray-900">{value || 'N/A'}</div>
                          )
                        },
                        {
                          key: 'fleet',
                          label: 'Fleet',
                          sortable: true,
                          render: (value, row) => (
                            <div className="text-sm text-gray-900">{row.fleet?.country || 'N/A'}</div>
                          )
                        },
                        {
                          key: 'vesselId',
                          label: 'Vessel ID',
                          sortable: true,
                          render: (value) => (
                            <div className="text-sm text-gray-500">{value || '-'}</div>
                          )
                        },
                        {
                          key: 'imo',
                          label: 'IMO',
                          sortable: true,
                          render: (value) => (
                            <div className="text-sm text-gray-500">{value || '-'}</div>
                          )
                        },
                        {
                          key: 'status',
                          label: 'Status',
                          sortable: true,
                          render: (value) => (
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(value)}`}>
                              {value || 'N/A'}
                            </span>
                          )
                        },
                        {
                          key: 'actions',
                          label: 'Actions',
                          sortable: false,
                          align: 'right',
                          render: (value, row) => (
                            <div className="flex justify-end space-x-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openEditVesselModal(row);
                                }}
                                className="text-primary-600 hover:text-primary-900"
                                title="Edit Vessel"
                              >
                                <Edit className="h-5 w-5" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteVessel(row._id);
                                }}
                                className="text-red-600 hover:text-red-900"
                                title="Delete Vessel"
                              >
                                <Trash2 className="h-5 w-5" />
                              </button>
                            </div>
                          )
                        }
                      ]}
                      data={vessels}
                      emptyMessage={
                        <div className="flex flex-col items-center py-8">
                          <Anchor className="h-8 w-8 text-gray-400 mb-2" />
                          <p className="text-sm text-gray-500">No vessels found</p>
                        </div>
                      }
                      loading={loading}
                    />
                  </Card>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Create Fleet Modal */}
      {showFleetModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Create Fleet</h2>
              <button onClick={() => setShowFleetModal(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country (optional)</label>
                <input
                  type="text"
                  value={fleetForm.country}
                  onChange={(e) => setFleetForm({ ...fleetForm, country: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter country name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
                <select
                  value={fleetForm.clientId}
                  onChange={(e) => setFleetForm({ ...fleetForm, clientId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Select Client</option>
                  {clients.map(client => (
                    <option key={client._id} value={client._id}>{client.companyName}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleCreateFleet}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Create
                </button>
                <button
                  onClick={() => setShowFleetModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Vessel Modal */}
      {showVesselModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Create Vessel</h2>
              <button onClick={() => setShowVesselModal(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vessel Name *</label>
                <input
                  type="text"
                  value={vesselForm.name}
                  onChange={(e) => setVesselForm({ ...vesselForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter vessel name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fleet *</label>
                  <select
                    value={vesselForm.fleetId}
                    onChange={(e) => setVesselForm({ ...vesselForm, fleetId: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select Fleet</option>
                    {fleets.map(fleet => (
                      <option key={fleet._id} value={fleet._id}>{fleet.country}</option>
                    ))}
                  </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vessel ID</label>
                <input
                  type="text"
                  value={vesselForm.vesselId}
                  onChange={(e) => setVesselForm({ ...vesselForm, vesselId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter vessel ID (optional)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">IMO</label>
                <input
                  type="text"
                  value={vesselForm.imo}
                  onChange={(e) => setVesselForm({ ...vesselForm, imo: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter IMO number (optional)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={vesselForm.status}
                  onChange={(e) => setVesselForm({ ...vesselForm, status: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="Active">Active</option>
                  <option value="In Maintenance">In Maintenance</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
              <div className="rounded-lg border border-gray-200 p-3">
                <p className="text-sm font-semibold text-gray-800 mb-2">Engine & Deck Log Config</p>
                <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                  <input
                    type="checkbox"
                    checked={!!vesselForm.logConfig?.hasGenerator3}
                    onChange={(e) => setVesselForm({
                      ...vesselForm,
                      logConfig: { ...vesselForm.logConfig, hasGenerator3: e.target.checked }
                    })}
                  />
                  Has Generator 3
                </label>
                <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                  <input
                    type="checkbox"
                    checked={!!vesselForm.logConfig?.vlsfoEnabled}
                    onChange={(e) => setVesselForm({
                      ...vesselForm,
                      logConfig: { ...vesselForm.logConfig, vlsfoEnabled: e.target.checked }
                    })}
                  />
                  Enable VLSFO
                </label>
                <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                  <input
                    type="checkbox"
                    checked={!!vesselForm.logConfig?.cylinderOilEnabled}
                    onChange={(e) => setVesselForm({
                      ...vesselForm,
                      logConfig: { ...vesselForm.logConfig, cylinderOilEnabled: e.target.checked }
                    })}
                  />
                  Enable Cylinder Oil
                </label>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Sludge Tank Capacity (m³)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={vesselForm.logConfig?.sludgeTankCapacityM3}
                    onChange={(e) => setVesselForm({
                      ...vesselForm,
                      logConfig: { ...vesselForm.logConfig, sludgeTankCapacityM3: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="0.0"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleCreateVessel}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Create
                </button>
                <button
                  onClick={() => setShowVesselModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Fleet Modal */}
      {showEditFleetModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Edit Fleet</h2>
              <button onClick={() => setShowEditFleetModal(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country (optional)</label>
                <input
                  type="text"
                  value={fleetForm.country}
                  onChange={(e) => setFleetForm({ ...fleetForm, country: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleEditFleet}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Update
                </button>
                <button
                  onClick={() => setShowEditFleetModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Vessel Modal */}
      {showEditVesselModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Edit Vessel</h2>
              <button onClick={() => setShowEditVesselModal(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vessel Name *</label>
                <input
                  type="text"
                  value={vesselForm.name}
                  onChange={(e) => setVesselForm({ ...vesselForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vessel ID</label>
                <input
                  type="text"
                  value={vesselForm.vesselId}
                  onChange={(e) => setVesselForm({ ...vesselForm, vesselId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">IMO</label>
                <input
                  type="text"
                  value={vesselForm.imo}
                  onChange={(e) => setVesselForm({ ...vesselForm, imo: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={vesselForm.status}
                  onChange={(e) => setVesselForm({ ...vesselForm, status: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="Active">Active</option>
                  <option value="In Maintenance">In Maintenance</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
              <div className="rounded-lg border border-gray-200 p-3">
                <p className="text-sm font-semibold text-gray-800 mb-2">Engine & Deck Log Config</p>
                <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                  <input
                    type="checkbox"
                    checked={!!vesselForm.logConfig?.hasGenerator3}
                    onChange={(e) => setVesselForm({
                      ...vesselForm,
                      logConfig: { ...vesselForm.logConfig, hasGenerator3: e.target.checked }
                    })}
                  />
                  Has Generator 3
                </label>
                <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                  <input
                    type="checkbox"
                    checked={!!vesselForm.logConfig?.vlsfoEnabled}
                    onChange={(e) => setVesselForm({
                      ...vesselForm,
                      logConfig: { ...vesselForm.logConfig, vlsfoEnabled: e.target.checked }
                    })}
                  />
                  Enable VLSFO
                </label>
                <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                  <input
                    type="checkbox"
                    checked={!!vesselForm.logConfig?.cylinderOilEnabled}
                    onChange={(e) => setVesselForm({
                      ...vesselForm,
                      logConfig: { ...vesselForm.logConfig, cylinderOilEnabled: e.target.checked }
                    })}
                  />
                  Enable Cylinder Oil
                </label>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Sludge Tank Capacity (m³)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={vesselForm.logConfig?.sludgeTankCapacityM3}
                    onChange={(e) => setVesselForm({
                      ...vesselForm,
                      logConfig: { ...vesselForm.logConfig, sludgeTankCapacityM3: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="0.0"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleEditVessel}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Update
                </button>
                <button
                  onClick={() => setShowEditVesselModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Fleet Modal - Using DeleteModal */}
      <DeleteModal
        isOpen={showDeleteFleetModal}
        onClose={() => {
          setShowDeleteFleetModal(false);
          setFleetToDelete(null);
        }}
        onConfirm={confirmDeleteFleet}
        title="Delete Fleet"
        itemName="this fleet"
        warningMessage="Are you sure you want to delete this fleet? This will also delete all vessels in this fleet. This action cannot be undone."
      />

      {/* Delete Vessel Modal - Using DeleteModal */}
      <DeleteModal
        isOpen={showDeleteVesselModal}
        onClose={() => {
          setShowDeleteVesselModal(false);
          setVesselToDelete(null);
        }}
        onConfirm={confirmDeleteVessel}
        title="Delete Vessel"
        itemName="this vessel"
        warningMessage="Are you sure you want to delete this vessel? This action cannot be undone."
      />
    </div>
  );
};

export default FleetVesselManagementContent;

