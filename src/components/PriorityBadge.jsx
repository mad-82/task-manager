import React from 'react';
import { FiFlag } from 'react-icons/fi';

const PriorityBadge = ({ priority }) => {
  const getPriorityConfig = () => {
    const configs = {
      high: {
        label: 'High',
        className: 'badge-high',
        icon: FiFlag,
      },
      medium: {
        label: 'Medium',
        className: 'badge-medium',
        icon: FiFlag,
      },
      low: {
        label: 'Low',
        className: 'badge-low',
        icon: FiFlag,
      },
    };
    return configs[priority] || configs.low;
  };

  const config = getPriorityConfig();
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full font-medium ${config.className}`}>
      <Icon size={12} />
      {config.label}
    </span>
  );
};

export default PriorityBadge;