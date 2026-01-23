import React from 'react';
import { AlertTriangle, Heart, FileText, XCircle, RotateCcw, Circle } from 'lucide-react';

const ComplianceOverlay = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'visa':
        return <AlertTriangle className="h-4 w-4 text-yellow-300 fill-yellow-300" />;
      case 'medical':
        return <Circle className="h-4 w-4 text-green-300 fill-green-300" />;
      case 'passport':
      case 'stcw':
      case 'coc':
      case 'seamanBook':
        return <FileText className="h-4 w-4 text-red-300 fill-red-300" />;
      case 'rotation_limit':
        return <XCircle className="h-4 w-4 text-red-300 fill-red-300" />;
      case 'relief_missing':
        return <RotateCcw className="h-4 w-4 text-yellow-300 fill-yellow-300" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-yellow-300 fill-yellow-300" />;
    }
  };

  return (
    <div className="flex gap-1 ml-2 items-center flex-shrink-0">
      {alerts.slice(0, 3).map((alert, index) => (
        <div
          key={index}
          className="flex items-center"
          title={alert.message}
        >
          {getIcon(alert.type)}
        </div>
      ))}
      {alerts.length > 3 && (
        <span className="text-xs text-white font-semibold">+{alerts.length - 3}</span>
      )}
    </div>
  );
};

export default ComplianceOverlay;
