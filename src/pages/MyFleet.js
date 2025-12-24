import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import PageLayout from '../components/PageLayout';
import { Ship, Eye, Users, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, Button } from '../components/common';

const MyFleet = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVessels();
  }, []);

  const fetchVessels = async () => {
    try {
      setLoading(true);
      const response = await api.get('/client/my-fleet');
      setVessels(response.data?.vessels || []);
    } catch (error) {
      console.error('Error fetching vessels:', error);
      toast.error('Failed to load vessels');
      setVessels([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewCrew = (vesselId) => {
    console.log('View Crew clicked for vessel:', vesselId);
    if (!vesselId) {
      toast.error('Vessel ID is missing');
      return;
    }
    navigate(`/client/my-fleet/vessel/${vesselId}`);
  };

  return (
    <PageLayout
      sidebarComponent={ClientSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img 
            src="/Crewdex.png?v=1" 
            alt="Crewdex Logo" 
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">My Fleet</h1>
        </div>
      }
    >
            {/* Vessels Table - Using Common Components */}
            <Card>
              {/* <TableHeader
                title="My Fleet"
              /> */}
              {loading ? (
                <Loading message="Loading vessels..." />
              ) : (
                <Table
                  columns={[
                    { key: 'name', label: 'Vessel Name', sortable: true },
                    { key: 'vesselType', label: 'Vessel Type', sortable: true },
                    { key: 'vesselId', label: 'Vessel ID', sortable: true, render: (value) => value || '-' },
                    {
                      key: 'status',
                      label: 'Status',
                      sortable: true,
                      render: (value) => (
                        <Badge
                          variant={
                            value === 'Active' ? 'success' :
                            value === 'In Maintenance' ? 'warning' : 'default'
                          }
                          size="sm"
                        >
                          {value}
                        </Badge>
                      )
                    },
                    { key: 'crewCount', label: 'Crew Onboard', sortable: true },
                    {
                      key: 'actions',
                      label: 'Actions',
                      sortable: false,
                      render: (value, row) => (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleViewCrew(row._id);
                          }}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View Crew List
                        </Button>
                      )
                    }
                  ]}
                  data={vessels}
                  emptyMessage="No vessels found"
                />
              )}
            </Card>
    </PageLayout>
  );
};

export default MyFleet;

