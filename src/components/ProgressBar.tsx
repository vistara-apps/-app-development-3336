import React from 'react';

interface ProgressBarProps {
  current: number;
  target: number;
  showLabels?: boolean;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, target, showLabels = false, className = '' }) => {
  const progress = Math.min((current / target) * 100, 100);

  return (
    <div className={className}>
      {showLabels && (
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>${current.toLocaleString()}</span>
          <span>${target.toLocaleString()}</span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className="pump-gradient h-3 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      {showLabels && (
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>{progress.toFixed(1)}% complete</span>
          <span>{Math.max(0, target - current).toLocaleString()} remaining</span>
        </div>
      )}
    </div>
  );
};

export default ProgressBar;