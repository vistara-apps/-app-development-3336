import React, { useState } from 'react';
import { Lock, TrendingUp, Award, Plus } from 'lucide-react';
import { useStaking } from '../context/StakingContext';
import StakingTierCard from '../components/StakingTierCard';
import StakingPositionCard from '../components/StakingPositionCard';
import StakeModal from '../components/StakeModal';

const StakingDashboard: React.FC = () => {
  const { tiers, positions, totalStaked, totalRewards } = useStaking();
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activePositions = positions.filter(p => p.status === 'active');
  const completedPositions = positions.filter(p => p.status === 'completed');

  const handleStake = (tierId: string) => {
    setSelectedTier(tierId);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 pump-gradient rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">PUMP Staking</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stake PUMP tokens to earn rewards and unlock exclusive ICO allocation rights
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">${totalStaked.toLocaleString()}</h3>
            <p className="text-gray-600">Total Staked</p>
          </div>
          
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Award className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">${totalRewards.toLocaleString()}</h3>
            <p className="text-gray-600">Total Rewards</p>
          </div>
          
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{activePositions.length}</h3>
            <p className="text-gray-600">Active Stakes</p>
          </div>
        </div>

        {/* Staking Tiers */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Staking Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map(tier => (
              <StakingTierCard
                key={tier.id}
                tier={tier}
                onStake={() => handleStake(tier.id)}
              />
            ))}
          </div>
        </div>

        {/* Active Positions */}
        {activePositions.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Active Positions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activePositions.map(position => (
                <StakingPositionCard key={position.id} position={position} />
              ))}
            </div>
          </div>
        )}

        {/* Completed Positions */}
        {completedPositions.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Completed Positions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {completedPositions.map(position => (
                <StakingPositionCard key={position.id} position={position} />
              ))}
            </div>
          </div>
        )}

        {/* Stake Modal */}
        <StakeModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedTier(null);
          }}
          tierId={selectedTier}
        />
      </div>
    </div>
  );
};

export default StakingDashboard;