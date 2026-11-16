import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import { usePortal } from '../../contexts/PortalContext';
import PageLayout from '../PageLayout';
import ClientSidebar from '../ClientSidebar';

/**
 * MaintenanceLayout component that dynamically manages sidebars
 * based on whether the user is in the Client or Vessel portal.
 */
const MaintenanceLayout = ({ children, header }) => {
    const { userType, user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const { Sidebar = ClientSidebar } = usePortal();

    // If in Vessel portal, the layout is already provided by VesselDashboard.
    // We just render the content and its header.
    if (userType === 'vessel') {
        return (
            <div className="flex-1 flex flex-col min-h-screen bg-gray-50">
                <div className="bg-white shadow relative z-10 px-4 py-3 lg:px-6">
                    {header}
                </div>
                <div className="flex-1 p-4 lg:p-6 overflow-y-auto">
                    {children}
                </div>
            </div>
        );
    }

    // If in Client/Operation portal, we use the standard PageLayout with portal Sidebar.
    return (
        <PageLayout
            sidebarComponent={Sidebar}
            sidebarProps={{
                sidebarOpen,
                setSidebarOpen,
                user,
                logout
            }}
            sidebarOpen={sidebarOpen}
            header={header}
        >
            {children}
        </PageLayout>
    );
};

export default MaintenanceLayout;
