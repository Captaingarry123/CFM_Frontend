import React, { useEffect } from 'react';
import { superAdminService } from '../services/superAdminService';

export default function MaintenanceModeScreen() {
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '500 Internal Server Error';

    // Silent background poll to auto-recover when Super Admin turns website back online
    const checkStatus = async () => {
      try {
        const data = await superAdminService.getWebsiteStatus();
        if (data && data.isOnline) {
          window.location.reload();
        }
      } catch (err) {
        // Still offline
      }
    };

    const interval = setInterval(checkStatus, 5000);
    return () => {
      document.title = originalTitle;
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        color: '#000000',
        minHeight: '100vh',
        width: '100vw',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 999999,
        fontFamily: "'Times New Roman', Times, serif",
        padding: 0,
        margin: 0,
        boxSizing: 'border-box'
      }}
    >
      <center style={{ marginTop: '15px' }}>
        <h1
          style={{
            fontSize: '2em',
            fontWeight: 'bold',
            margin: '0.67em 0',
            color: '#000000',
            fontFamily: "'Times New Roman', Times, serif"
          }}
        >
          500 Internal Server Error
        </h1>
      </center>
      <hr
        style={{
          borderColor: '#d1d5db',
          borderStyle: 'solid',
          borderWidth: '1px 0 0 0',
          margin: '0 0 10px 0'
        }}
      />
      <center
        style={{
          fontSize: '14px',
          color: '#000000',
          fontFamily: "'Times New Roman', Times, serif"
        }}
      >
        nginx/1.24.0 (Ubuntu)
      </center>
    </div>
  );
}
