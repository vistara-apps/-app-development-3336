import React, { useState } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { useStaking } from '../context/StakingContext';

interface StakeModalProps {
  isOpen: boolean;
  onClose: () => void;
  tierId: string | null;
}

const StakeModal: React.FC<StakeModalProps> = ({ isOpen, onClose, tierId }) => {
  const { tiers, addStakingPosition } = useStaking();
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const tier = tiers.find(t => t.id === tierId);

  if (!isOpen || !tier) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const stakeAmount = parseFloat(amount);

    if (isNaN(stakeAmount) || stakeAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (stakeAmount < tier.minAmount) {
      setError(`Minimum stake amount is $${tier.minAmount.toLocaleString()}`);
      return;
    }

    if (stakeAmount > tier.maxAmount) {
      setError(`Maximum stake amount is $${tier.maxAmount.toLocaleString()}`);
      return;
    }

    addStakingPosition(tier.id, stakeAmount);
    setAmount('');
    onClose();
  };

  const estimatedRewards = parseFloat(amount) * (tier.apy / 100) * (tier.duration / 365);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Stake PUMP Tokens</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-6">
          <div className={`p-4 ${tier.color} bg-opacity-10 rounded-lg mb-4`}>
            <h3 className="font-semibold text-gray-900 mb-2">{tier.name}</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <p>Duration: {tier.duration} days</p>
              <p>APY: {tier.apy}%</p>
              <p>Range: ${tier.minAmount.toLocaleString()} - ${tier.maxAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stake Amount (USD)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={`Min: ${tier.minAmount}`}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
              required
            />
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <span className="text-red-700 text-sm">{error}</span>
            </div>
          )}

          {amount && !error && parseFloat(amount) >= tier.minAmount && parseFloat(amount) <= tier.maxAmount && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Estimated Rewards</h4>
              <p className="text-blue-700 text-sm">
                You'll earn approximately <strong>${estimatedRewards.toFixed(2)}</strong> over {tier.duration} days
              </p>
            </div>
          )}

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              Stake Tokens
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StakeModal;