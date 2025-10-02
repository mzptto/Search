// src/App.jsx
import React, { useState } from 'react';
import { Search, ChevronRight, ChevronDown, Layers, Map, Database, FileText, TrendingUp, Share2, GitBranch, Star, AlertCircle, CheckCircle, Activity } from 'lucide-react';

const OSDUInterfaceDesign = () => {
  const [activeView, setActiveView] = useState('overview');
  const [expandedNode, setExpandedNode] = useState(null);
  const [selectedTrustDimension, setSelectedTrustDimension] = useState(null);

  // Multi-Point Star Component - each point can be individually colored
  const MultiPointStar = ({ rating = 0, color = '#3b82f6', size = 24 }) => {
    const points = [];
    const outerRadius = size / 2;
    const innerRadius = outerRadius * 0.4;
    const centerX = size / 2;
    const centerY = size / 2;
    
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = (i * Math.PI / 5) - (Math.PI / 2);
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      points.push(`${x},${y}`);
    }
    
    const starPath = `M ${points.join(' L ')} Z`;
    
    const pointSections = [];
    for (let i = 0; i < 5; i++) {
      const outerIndex1 = i * 2;
      const outerIndex2 = ((i + 1) * 2) % 10;
      const point1 = points[outerIndex1].split(',').map(Number);
      const point2 = points[outerIndex2].split(',').map(Number);
      
      const wedgePath = `M ${centerX},${centerY} L ${point1[0]},${point1[1]} L ${points[(outerIndex1 + 1) % 10]} L ${point2[0]},${point2[1]} L ${points[(outerIndex2 - 1 + 10) % 10]} Z`;
      
      pointSections.push({
        path: wedgePath,
        filled: i < rating
      });
    }

    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="inline-block">
        <path 
          d={starPath} 
          fill="#f3f4f6" 
          stroke="#d1d5db" 
          strokeWidth="1"
        />
        
        {pointSections.map((section, idx) => (
          section.filled && (
            <path
              key={idx}
              d={section.path}
              fill={color}
              opacity="0.9"
            />
          )
        ))}
        
        <path 
          d={starPath} 
          fill="none" 
          stroke={rating > 0 ? color : '#d1d5db'} 
          strokeWidth="1.5"
        />
      </svg>
    );
  };

  // Trust Indicator Component
  const TrustIndicator = ({ scores, size = 'normal', showLabels = false, onClick }) => {
    const dimensions = [
      { key: 'dq', label: 'Data Quality', color: '#10b981' },
      { key: 'ta', label: 'Technical Assurance', color: '#3b82f6' },
      { key: 'lineage', label: 'Lineage', color: '#8b5cf6' },
      { key: 'activity', label: 'Activity', color: '#f59e0b' },
      { key: 'decision', label: 'Decision', color: '#ef4444' }
    ];

    const starSize = size === 'small' ? 20 : size === 'large' ? 32 : 24;
    const spacing = size === 'small' ? 'gap-2' : 'gap-3';

    if (size === 'small') {
      return (
        <div className={`flex ${spacing} items-center`}>
          {dimensions.map(dim => (
            <div 
              key={dim.key} 
              title={`${dim.label}: ${scores?.[dim.key] || 0}/5`}
              className="cursor-pointer hover:opacity-80 transition-opacity"
            >
              <MultiPointStar 
                rating={scores?.[dim.key] || 0} 
                color={dim.color}
                size={starSize}
              />
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className={`flex flex-col ${spacing}`}>
        {dimensions.map(dim => (
          <div 
            key={dim.key} 
            className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
            onClick={() => onClick?.(dim.key)}
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="w-36 text-sm font-medium" style={{ color: dim.color }}>
                {dim.label}
              </div>
              <MultiPointStar 
                rating={scores?.[dim.key] || 0} 
                color={dim.color}
                size={starSize}
              />
            </div>
            {scores?.[dim.key] && (
              <div className="text-xs font-semibold text-gray-600 ml-2">
                {scores[dim.key]}/5
              </div>
            )}
          </div>
        ))}
        {showLabels && (
          <div className="text-xs text-gray-500 mt-2 pt-2 border-t">
            Click any dimension to view detailed quality reports and evidence
          </div>
        )}
      </div>
    );
  };

  // Trust Detail Panel Component
  const TrustDetailPanel = ({ dimension, data }) => {
    const dimensionDetails = {
      dq: {
        title: 'Data Quality Assessment',
        icon: CheckCircle,
        color: 'green',
        sections: [
          { label: 'Completeness', value: '95%', status: 'excellent' },
          { label: 'Accuracy', value: '4.2/5', status: 'good' },
          { label: 'Consistency', value: '88%', status: 'good' },
          { label: 'Validation Status', value: 'Passed', status: 'excellent' }
        ],
        report: 'Last validated: 2024-01-15 by DataQualityService v2.3. All mandatory fields present. Cross-validation with offset wells shows 94% correlation.'
      },
      ta: {
        title: 'Technical Assurance',
        icon: CheckCircle,
        color: 'blue',
        sections: [
          { label: 'Peer Review', value: 'Completed', status: 'excellent' },
          { label: 'QC Checks', value: '12/12 Passed', status: 'excellent' },
          { label: 'Standards Compliance', value: 'ISO 19115', status: 'excellent' },
          { label: 'Reviewer', value: 'J. Smith (Senior Geo)', status: 'good' }
        ],
        report: 'Technical review completed 2024-01-20. Log curves validated against petrophysical standards. Depth matching verified with seismic markers.'
      },
      lineage: {
        title: 'Lineage & Provenance',
        icon: GitBranch,
        color: 'purple',
        sections: [
          { label: 'Source Data', value: '3 Direct Parents', status: 'excellent' },
          { label: 'Processing Steps', value: '7 Documented', status: 'excellent' },
          { label: 'Derivation Chain', value: 'Complete', status: 'excellent' },
          { label: 'Tool Versions', value: 'All Recorded', status: 'excellent' }
        ],
        report: 'Complete lineage chain from raw LAS file through QC, editing, and depth correction. All transformations tracked with tool versions and parameters.'
      },
      activity: {
        title: 'Activity History',
        icon: Activity,
        color: 'orange',
        sections: [
          { label: 'Creation Date', value: '2023-12-10', status: 'good' },
          { label: 'Last Modified', value: '2024-01-15', status: 'good' },
          { label: 'Processing Events', value: '14 Recorded', status: 'excellent' },
          { label: 'User Activity', value: '6 Users Accessed', status: 'good' }
        ],
        report: 'Log acquired by WireLine Services Dec 2023. Processed by Petrophysics team Jan 2024. Used in 3 interpretation projects and 2 reservoir models.'
      },
      decision: {
        title: 'Decision Context',
        icon: AlertCircle,
        color: 'red',
        sections: [
          { label: 'Decisions Supported', value: '2 Major', status: 'excellent' },
          { label: 'Well Planning Impact', value: 'High Confidence', status: 'excellent' },
          { label: 'Risk Assessment', value: 'P90: 92%', status: 'good' },
          { label: 'Economic Impact', value: '$2.4M NPV', status: 'excellent' }
        ],
        report: 'This log data directly supported the decision to drill Well-A-002 sidetrack. Reservoir quality assessment led to completion design changes saving estimated $800K.'
      }
    };

    const detail = dimensionDetails[dimension];
    if (!detail) return null;

    const Icon = detail.icon;
    const colorClasses = {
      green: 'bg-green-50 border-green-200 text-green-900',
      blue: 'bg-blue-50 border-blue-200 text-blue-900',
      purple: 'bg-purple-50 border-purple-200 text-purple-900',
      orange: 'bg-orange-50 border-orange-200 text-orange-900',
      red: 'bg-red-50 border-red-200 text-red-900'
    };

    return (
      <div className={`border-2 rounded-lg p-6 ${colorClasses[detail.color]}`}>
        <div className="flex items-center gap-3 mb-6">
          <Icon size={24} />
          <h3 className="text-xl font-bold">{detail.title}</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {detail.sections.map((section, idx) => (
            <div key={idx} className="bg-white rounded p-3 border">
              <div className="text-xs text-gray-500 mb-1">{section.label}</div>
              <div className="font-semibold flex items-center gap-2">
                {section.value}
                {section.status === 'excellent' && <CheckCircle size={14} className="text-green-600" />}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded p-4 border">
          <div className="text-sm font-semibold mb-2">Detailed Report</div>
          <div className="text-sm text-gray-700 leading-relaxed">{detail.report}</div>
        </div>
      </div>
    );
  };

  const navigationViews = [
    { id: 'overview', label: 'Overview', icon: Layers },
    { id: 'search', label: 'Search Interface', icon: Search },
    { id: 'hierarchy', label: 'Org Hierarchy', icon: Database },
    { id: 'workflow', label: 'Workflow View', icon: TrendingUp },
    { id: 'detail', label: 'Entity Detail', icon: FileText },
    { id: 'lineage', label: 'Lineage Graph', icon: GitBranch },
    { id: 'trust', label: 'Trust Deep Dive', icon: Star }
  ];

  // All the view components (Overview, Search, Hierarchy, etc.) go here
  // I'll include them all in the full file structure below

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Component JSX */}
    </div>
  );
};

export default OSDUInterfaceDesign;
