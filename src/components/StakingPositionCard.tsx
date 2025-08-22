import React from 'react';
import { Calendar, DollarSign, TrendingUp, Clock } from 'lucide-react';
import { StakingPosition } from '../context/StakingContext';
import { useStaking } from '../context/StakingContext';

interface StakingPositionCardProps {
  position: StakingPosition;
}

const StakingPositionCard: React.FC<StakingPositionCardProps> = ({ position }) => {
  const { tiers, calculateRewards, withdrawPosition } = useStaking();
  const tier = tiers.find(t => t.id === position.tierId);
  
  if (!tier) return null;

  const currentRewards = calculateRewards(position.id);
  const daysLeft = Math.max(0, Math.ceil((position.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)));
  const isCompleted = position.status === 'completed' || daysLeft === 0;

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{tier.name}</h3>
          <p className="text-sm text-gray-600">{tier.duration} day stake</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          position.status === 'active' ? 'bg-green-100 text-green-800' :
          position.status === 'completed' ? 'bg-blue-100 text-blue-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {position.status.charAt(0).toUpperCase() + position.status.slice(1)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-gray-600 mb-1">
            <DollarSign className="w-4 h-4" />
          </div>
          <p className="text-lg font-bold text-gray-900">${position.amount.toLocaleString()}</p>
          <p className="text-xs text-gray-500">Staked Amount</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-gray-600 mb-1">
            <TrendingUp className="w-4 h-4" />
          </div>
          <p className="text-lg font-bold text-green-600">${currentRewards.toFixed(2)}</p>
          <p className="text-xs text-gray-500">Current Rewards</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4 text-sm">
        <div className="flex items-center space-x-1 text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>Started: {position.startDate.toLocaleDateString()}</span>
        </div>
        <div className="flex items-center space-x-1 text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{isCompleted ? 'Completed' : `${daysLeft} days left`}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="pump-gradient h-2 rounded-full transition-all duration-300"
            style={{ 
              width: `${Math.min(100, ((tier.duration - daysLeft) / tier.duration) * 100)}%` 
            }}
          />
        </div>
      </div>

      {isCompleted && position.status === 'active' && (
        <button
          onClick={() => withdrawPosition(position.id)}
          className="w-full btn-primary"
        >
          Withdraw Stake + Rewards
        </button>
      )}
    </div>
  );
};

export default StakingPositionCard;