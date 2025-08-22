import React, { useState } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { ICO } from '../context/ICOContext';

interface ContributionModalProps {
  isOpen: boolean;
  onClose: () => void;
  ico: ICO;
  onContribute: (amount: string) => void;
}

const ContributionModal: React.FC<ContributionModalProps> = ({ isOpen, onClose, ico, onContribute }) => {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const contributionAmount = parseFloat(amount);

    if (isNaN(contributionAmount) || contributionAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (contributionAmount < ico.minContribution) {
      setError(`Minimum contribution is $${ico.minContribution.toLocaleString()}`);
      return;
    }

    if (contributionAmount > ico.maxContribution) {
      setError(`Maximum contribution is $${ico.maxContribution.toLocaleString()}`);
      return;
    }

    if (ico.currentAmount + contributionAmount > ico.targetAmount) {
      setError(`Contribution would exceed target. Maximum available: $${(ico.targetAmount - ico.currentAmount).toLocaleString()}`);
      return;
    }

    onContribute(`$${contributionAmount}`);
    setAmount('');
  };

  const tokensToReceive = parseFloat(amount) / ico.tokenPrice;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Contribute to ICO</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-6">
          <div className="p-4 bg-gray-50 rounded-lg mb-4">
            <h3 className="font-semibold text-gray-900 mb-2">{ico.name} ({ico.symbol})</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <p>Token Price: ${ico.tokenPrice}</p>
              <p>Min Contribution: ${ico.minContribution.toLocaleString()}</p>
              <p>Max Contribution: ${ico.maxContribution.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contribution Amount (USD)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={`Min: ${ico.minContribution}`}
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

          {amount && !error && parseFloat(amount) >= ico.minContribution && parseFloat(amount) <= ico.maxContribution && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">You will receive</h4>
              <p className="text-blue-700 text-sm">
                <strong>{tokensToReceive.toLocaleString()}</strong> {ico.symbol} tokens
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
              Contribute
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContributionModal;