import React from 'react';
import { Clock, Award, Shield, Star } from 'lucide-react';
import { StakingTier } from '../context/StakingContext';

interface StakingTierCardProps {
  tier: StakingTier;
  onStake: () => void;
}

const StakingTierCard: React.FC<StakingTierCardProps> = ({ tier, onStake }) => {
  const tierIcons = {
    'Bronze Tier': Award,
    'Silver Tier': Shield,
    'Gold Tier': Star
  };

  const Icon = tierIcons[tier.name as keyof typeof tierIcons] || Award;

  return (
    <div className="card p-6 relative overflow-hidden">
      <div className={`absolute top-0 right-0 w-20 h-20 ${tier.color} opacity-10 rounded-bl-full`} />
      
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
        <div className={`w-10 h-10 ${tier.color} rounded-lg flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Duration</span>
          </div>
          <span className="font-semibold">{tier.duration} days</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Award className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">APY</span>
          </div>
          <span className="font-semibold text-green-600">{tier.apy}%</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Min/Max</span>
          <span className="font-semibold">${tier.minAmount.toLocaleString()} - ${tier.maxAmount.toLocaleString()}</span>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Benefits:</h4>
        <ul className="space-y-1">
          {tier.benefits.map((benefit, index) => (
            <li key={index} className="text-sm text-gray-600 flex items-center">
              <div className="w-1.5 h-1.5 bg-pump-400 rounded-full mr-2" />
              {benefit}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={onStake}
        className="w-full btn-primary"
      >
        Stake Now
      </button>
    </div>
  );
};

export default StakingTierCard;