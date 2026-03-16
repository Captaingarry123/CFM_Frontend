import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import { usePortal } from '../contexts/PortalContext';
import PageLayout from '../components/PageLayout';
import {
  Ship,
  LogOut,
  Users,
  Heart,
  MessageSquare,
  CheckCircle,
  Clock,
  AlertCircle,
  Eye,
  Calendar,
  TrendingUp,
  Activity,
  ArrowUpRight,
  ArrowRight,
  Search,
  FileText,
  Anchor,
  ChevronRight
} from 'lucide-react';
// Common Components
import { Loading, Card, Badge, Table, Button } from '../components/common';

const ClientDashboardContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { basePath = '/client', Sidebar = ClientSidebar } = usePortal();
  const [dashboardData, setDashboardData] = useState({
    availableCrewCount: 0,
    shortlistedCount: 0,
    requestsCount: 0,
    approvedRequestsCount: 0,
    recentRequests: []
  });
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      console.log('[CLIENT DASHBOARD] Fetching dashboard data...');

      // Add timeout to prevent hanging
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Request timeout')), 10000)
      );

      const response = await Promise.race([
        api.get('/client/dashboard'),
        timeoutPromise
      ]);

      console.log('[CLIENT DASHBOARD] Dashboard API response:', response.data);

      // Ensure all required fields are present
      setDashboardData({
        availableCrewCount: response.data?.availableCrewCount || 0,
        shortlistedCount: response.data?.shortlistedCount || 0,
        requestsCount: response.data?.requestsCount || 0,
        approvedRequestsCount: response.data?.approvedRequestsCount || 0,
        recentRequests: response.data?.recentRequests || []
      });
    } catch (error) {
      console.error('[CLIENT DASHBOARD] Error fetching dashboard data:', error);
      console.error('[CLIENT DASHBOARD] Error details:', error.response?.data);

      // Set default values on error
      setDashboardData({
        availableCrewCount: 0,
        shortlistedCount: 0,
        requestsCount: 0,
        approvedRequestsCount: 0,
        recentRequests: []
      });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get status badge variant
  const getStatusVariant = (status) => {
    switch (status) {
      case 'approved': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'danger';
      case 'completed': return 'info';
      case 'onboarded': return 'success';
      default: return 'default';
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'approved':
      case 'onboarded':
        return { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' };
      case 'pending':
        return { bg: '#fffbeb', color: '#d97706', border: '#fde68a' };
      case 'rejected':
        return { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' };
      case 'completed':
        return { bg: '#eff6ff', color: '#2563eb', border: '#bfdbfe' };
      default:
        return { bg: '#f3f4f6', color: '#6b7280', border: '#e5e7eb' };
    }
  };

  // Get current greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  if (loading) {
    return <Loading message="Loading dashboard..." fullScreen size="lg" />;
  }

  // Stats data
  const statsData = [
    {
      label: 'Available Crew',
      value: dashboardData.availableCrewCount || 0,
      icon: Users,
      accentGradient: 'linear-gradient(90deg, #3b82f6, #93c5fd)',
      cardBg: '#f0f7ff',
      iconBg: '#dbeafe',
      iconColor: '#2563eb',
      valueColor: '#1e40af',
      hoverBorder: '#93c5fd',
      path: `${basePath}/portal`
    },
    {
      label: 'Shortlisted',
      value: dashboardData.shortlistedCount || 0,
      icon: Heart,
      accentGradient: 'linear-gradient(90deg, #ec4899, #f9a8d4)',
      cardBg: '#fdf2f8',
      iconBg: '#fce7f3',
      iconColor: '#db2777',
      valueColor: '#9d174d',
      hoverBorder: '#f9a8d4',
      path: `${basePath}/portal?tab=shortlisted`
    },
    {
      label: 'Total Requests',
      value: dashboardData.requestsCount || 0,
      icon: FileText,
      accentGradient: 'linear-gradient(90deg, #f59e0b, #fcd34d)',
      cardBg: '#fffbeb',
      iconBg: '#fef3c7',
      iconColor: '#d97706',
      valueColor: '#92400e',
      hoverBorder: '#fcd34d',
      path: `${basePath}/requests`
    },
    {
      label: 'Approved',
      value: dashboardData.approvedRequestsCount || 0,
      icon: CheckCircle,
      accentGradient: 'linear-gradient(90deg, #10b981, #6ee7b7)',
      cardBg: '#ecfdf5',
      iconBg: '#d1fae5',
      iconColor: '#059669',
      valueColor: '#065f46',
      hoverBorder: '#6ee7b7',
      path: `${basePath}/requests?status=approved`
    }
  ];

  return (
    <PageLayout
      sidebarComponent={Sidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        notifications
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img
            src="/Crewdex.png?v=1"
            alt="Crewdex Logo"
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Client Dashboard</h1>
        </div>
      }
    >
      {/* Welcome Banner */}
      <div className="mb-6">
        <div style={{
          background: 'linear-gradient(135deg, #0f1e3c 0%, #1e3a5f 50%, #2563eb 100%)',
          borderRadius: '16px',
          padding: '28px 32px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative circles */}
          <div style={{
            position: 'absolute',
            top: '-40px',
            right: '-20px',
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-60px',
            right: '80px',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.03)',
          }} />
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '200px',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'rgba(96,165,250,0.5)',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '15px',
            right: '300px',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: 'rgba(96,165,250,0.3)',
          }} />

          <div className="flex items-center justify-between relative" style={{ zIndex: 1 }}>
            <div>
              <p style={{ color: '#94b4d4', fontSize: '13px', fontWeight: '500', marginBottom: '4px', letterSpacing: '0.5px' }}>
                {getGreeting()} 👋
              </p>
              <h2 style={{ color: '#ffffff', fontSize: '24px', fontWeight: '700', marginBottom: '6px' }}>
                {user?.contactPerson || 'Client'}
              </h2>
              <p style={{ color: '#94b4d4', fontSize: '14px' }}>
                Here's what's happening with your crew management today.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                padding: '10px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <Calendar className="h-4 w-4" style={{ color: '#60a5fa' }} />
                <span style={{ color: '#ffffff', fontSize: '13px', fontWeight: '500' }}>
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <button
              key={index}
              onClick={() => navigate(stat.path)}
              className="w-full text-left focus:outline-none group"
              tabIndex={0}
            >
              <div style={{
                background: stat.cardBg,
                borderRadius: '14px',
                padding: '0',
                border: '1px solid transparent',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = stat.hoverBorder;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'transparent';
              }}
              >
                {/* Top accent gradient bar */}
                <div style={{
                  height: '4px',
                  background: stat.accentGradient,
                  borderRadius: '14px 14px 0 0'
                }} />
                <div style={{ padding: '18px 20px 20px' }}>
                  <div className="flex items-center justify-between mb-4">
                    <div style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: stat.iconBg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon className="h-5 w-5" style={{ color: stat.iconColor }} />
                    </div>
                    <ArrowUpRight className="h-4 w-4" style={{ color: stat.iconColor, opacity: 0.4, transition: 'opacity 0.2s' }} />
                  </div>
                  <p style={{ fontSize: '30px', fontWeight: '700', color: stat.valueColor, marginBottom: '4px', lineHeight: '1.1' }}>
                    {stat.value}
                  </p>
                  <p style={{ fontSize: '13px', fontWeight: '600', color: stat.iconColor, opacity: 0.8, letterSpacing: '0.3px' }}>
                    {stat.label}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick Actions & Recent Requests Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Quick Actions */}
        <div style={{
          background: '#ffffff',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '18px 22px',
            borderBottom: '1px solid #f1f5f9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div className="flex items-center gap-2">
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
              }} />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b' }}>Quick Actions</h3>
            </div>
          </div>
          <div style={{ padding: '16px 22px' }}>
            <div className="space-y-3">
              {/* Browse Crew */}
              <button
                onClick={() => navigate(`${basePath}/portal`)}
                className="w-full"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '14px 16px',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  background: '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#eff6ff';
                  e.currentTarget.style.borderColor = '#93c5fd';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Search className="h-4 w-4" style={{ color: '#ffffff' }} />
                </div>
                <div style={{ marginLeft: '14px', flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b', marginBottom: '2px' }}>Browse Available Crew</p>
                  <p style={{ fontSize: '12px', color: '#64748b' }}>Find qualified crew members</p>
                </div>
                <ChevronRight className="h-4 w-4" style={{ color: '#94a3b8' }} />
              </button>

              {/* View Shortlisted */}
              <button
                onClick={() => navigate(`${basePath}/portal?tab=shortlisted`)}
                className="w-full"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '14px 16px',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  background: '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#fdf2f8';
                  e.currentTarget.style.borderColor = '#f9a8d4';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #ec4899, #be185d)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Heart className="h-4 w-4" style={{ color: '#ffffff' }} />
                </div>
                <div style={{ marginLeft: '14px', flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b', marginBottom: '2px' }}>View Shortlisted Crew</p>
                  <p style={{ fontSize: '12px', color: '#64748b' }}>Your saved crew members</p>
                </div>
                <ChevronRight className="h-4 w-4" style={{ color: '#94a3b8' }} />
              </button>

              {/* My Requests */}
              <button
                onClick={() => navigate(`${basePath}/requests`)}
                className="w-full"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '14px 16px',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  background: '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#ecfdf5';
                  e.currentTarget.style.borderColor = '#6ee7b7';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <FileText className="h-4 w-4" style={{ color: '#ffffff' }} />
                </div>
                <div style={{ marginLeft: '14px', flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b', marginBottom: '2px' }}>My Requests</p>
                  <p style={{ fontSize: '12px', color: '#64748b' }}>Track request status</p>
                </div>
                <ChevronRight className="h-4 w-4" style={{ color: '#94a3b8' }} />
              </button>

              {/* My Fleet */}
              <button
                onClick={() => navigate(`${basePath}/my-fleet`)}
                className="w-full"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '14px 16px',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  background: '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#fffbeb';
                  e.currentTarget.style.borderColor = '#fbbf24';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Anchor className="h-4 w-4" style={{ color: '#ffffff' }} />
                </div>
                <div style={{ marginLeft: '14px', flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b', marginBottom: '2px' }}>My Fleet</p>
                  <p style={{ fontSize: '12px', color: '#64748b' }}>View fleet overview</p>
                </div>
                <ChevronRight className="h-4 w-4" style={{ color: '#94a3b8' }} />
              </button>
            </div>
          </div>
        </div>

        {/* Recent Requests */}
        <div className="lg:col-span-2" style={{
          background: '#ffffff',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{
            padding: '18px 22px',
            borderBottom: '1px solid #f1f5f9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div className="flex items-center gap-2">
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #f59e0b, #d97706)'
              }} />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b' }}>Recent Requests</h3>
            </div>
            <button
              onClick={() => navigate(`${basePath}/requests`)}
              style={{
                fontSize: '13px',
                fontWeight: '500',
                color: '#3b82f6',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 8px',
                borderRadius: '6px',
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#eff6ff'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div style={{ flex: 1, overflow: 'auto' }}>
            {dashboardData.recentRequests && dashboardData.recentRequests.length > 0 ? (
              <div>
                {/* Table Header */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr 1fr',
                  padding: '10px 22px',
                  background: '#f8fafc',
                  borderBottom: '1px solid #f1f5f9'
                }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Crew Member</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', textAlign: 'right' }}>Date</span>
                </div>
                {/* Table Rows */}
                {dashboardData.recentRequests.map((request, index) => {
                  const statusStyle = getStatusStyle(request.status);
                  return (
                    <div
                      key={request._id || index}
                      onClick={() => navigate(`${basePath}/requests?requestId=${request._id}`)}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '2fr 1fr 1fr',
                        padding: '14px 22px',
                        borderBottom: index < dashboardData.recentRequests.length - 1 ? '1px solid #f1f5f9' : 'none',
                        cursor: 'pointer',
                        transition: 'background 0.15s ease',
                        alignItems: 'center'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <div>
                        <p style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b', marginBottom: '2px' }}>
                          {request.crew?.fullName || 'N/A'}
                        </p>
                        <p style={{ fontSize: '12px', color: '#94a3b8' }}>
                          {request.crew?.rank || ''} {request.requestType ? `• ${request.requestType}` : ''}
                        </p>
                      </div>
                      <div>
                        <span style={{
                          display: 'inline-block',
                          padding: '4px 10px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: '600',
                          background: statusStyle.bg,
                          color: statusStyle.color,
                          border: `1px solid ${statusStyle.border}`,
                          textTransform: 'capitalize'
                        }}>
                          {request.status || 'N/A'}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '13px', color: '#64748b' }}>
                          {formatDate(request.requestedAt)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '48px 24px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: '#f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}>
                  <MessageSquare className="h-7 w-7" style={{ color: '#94a3b8' }} />
                </div>
                <p style={{ fontSize: '15px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>No requests yet</p>
                <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '16px' }}>
                  Start browsing crew to make your first request
                </p>
                <button
                  onClick={() => navigate(`${basePath}/portal`)}
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                    color: '#ffffff',
                    border: 'none',
                    padding: '8px 20px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'opacity 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                  <Search className="h-3.5 w-3.5" /> Browse Crew
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

const ClientDashboard = () => {
  return <ClientDashboardContent />;
};

export default ClientDashboard;