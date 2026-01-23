import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import '../components/PageLayout.css';

/**
 * Common PageLayout component for all pages
 * Handles responsive sidebar layout with proper spacing
 * Matches the AdminNotifications page layout structure
 * 
 * @param {React.Component} sidebarComponent - The sidebar component (FixedSidebar or ClientSidebar)
 * @param {Object} sidebarProps - Props to pass to the sidebar component
 * @param {boolean} sidebarOpen - Whether the sidebar is open
 * @param {React.ReactNode} children - Page content
 * @param {React.ReactNode} header - Optional header content (rendered without max-width constraint)
 * @param {string} className - Additional classes for the main container
 */
const PageLayout = ({ 
  sidebarComponent: SidebarComponent, 
  sidebarProps = {},
  sidebarOpen,
  children,
  header,
  className = ''
}) => {
  const { setSidebarOpen } = sidebarProps;
  const [isMobile, setIsMobile] = useState(false);
  
  const handleMenuClick = () => {
    if (setSidebarOpen) {
      setSidebarOpen(prev => !prev);
    }
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className={`flex h-screen bg-gray-50 overflow-hidden ${className}`}>
      {/* Sidebar */}
      {SidebarComponent && (
        <SidebarComponent 
          sidebarOpen={sidebarOpen}
          {...sidebarProps}
        />
      )}

      {/* Main Content */}
      <div 
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'
        }`}
        style={{
          position: 'relative',
          zIndex: isMobile ? 10 : 1, // Higher z-index on mobile to ensure content is visible
          width: '100%',
          maxWidth: '100%',
          minWidth: 0,
          minHeight: '100vh',
          backgroundColor: '#f9fafb', // Ensure background is visible
          overflowX: 'hidden'
        }}
      >
        {/* Optional Header - Full width, no max-width constraint */}
        {header && (
          <div className="bg-white shadow relative z-10">
            <div className="px-3 sm:px-4 lg:px-6">
              <div className="flex items-center justify-between">
                {/* Left side - Logo and Title */}
                <div className="flex-1">
                  {header}
                </div>
                {/* Right side - Menu Icon Button (Mobile only) */}
                {setSidebarOpen && isMobile && (
                  <button
                    onClick={handleMenuClick}
                    className="ml-4 p-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center lg:hidden"
                    title="Toggle Sidebar"
                    aria-label="Toggle Sidebar"
                    style={{ color: '#000000' }}
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area - Full width, responsive padding */}
        <div 
          className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6"
          style={{
            width: '100%',
            maxWidth: '100%',
            position: 'relative',
            zIndex: 1,
            overflowX: 'hidden',
            boxSizing: 'border-box',
            minWidth: 0
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default PageLayout;

