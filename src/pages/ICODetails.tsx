import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, DollarSign, Users, Target, ExternalLink, FileText } from 'lucide-react';
import { useICO } from '../context/ICOContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import ContributionModal from '../components/ContributionModal';
import ProgressBar from '../components/ProgressBar';

const ICODetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { icos } = useICO();
  const { createSession } = usePaymentContext();
  const [isContributing, setIsContributing] = useState(false);
  const [paid, setPaid] = useState(false);

  const ico = icos.find(i => i.id === id);

  if (!ico) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">ICO Not Found</h1>
          <p className="text-gray-600">The ICO you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const progress = (ico.currentAmount / ico.targetAmount) * 100;
  const daysLeft = Math.ceil((ico.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  const handleContribute = async (amount: string) => {
    try {
      await createSession(amount);
      setPaid(true);
      setIsContributing(false);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="card p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">{ico.name}</h1>
                  <p className="text-xl text-gray-600">{ico.symbol}</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
                    ico.status === 'active' ? 'bg-green-100 text-green-800' :
                    ico.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                    ico.status === 'successful' ? 'bg-purple-100 text-purple-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {ico.status.charAt(0).toUpperCase() + ico.status.slice(1)}
                  </span>
                </div>
                <div className="flex space-x-2">
                  {ico.website && (
                    <a
                      href={ico.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-600 hover:text-pump-600 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                  {ico.whitepaper && (
                    <a
                      href={ico.whitepaper}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-600 hover:text-pump-600 transition-colors"
                    >
                      <FileText className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              <ProgressBar 
                current={ico.currentAmount} 
                target={ico.targetAmount} 
                showLabels 
              />

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">${ico.currentAmount.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Raised</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{progress.toFixed(1)}%</p>
                  <p className="text-sm text-gray-600">Progress</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{daysLeft}</p>
                  <p className="text-sm text-gray-600">Days Left</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">${ico.tokenPrice}</p>
                  <p className="text-sm text-gray-600">Token Price</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About the Project</h2>
              <p className="text-gray-700 leading-relaxed">{ico.description}</p>
            </div>

            {/* Token Details */}
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Token Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Symbol:</span>
                    <span className="font-semibold">{ico.symbol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Supply:</span>
                    <span className="font-semibold">{ico.totalTokens.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-semibold">${ico.tokenPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category:</span>
                    <span className="font-semibold">{ico.category}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Min Contribution:</span>
                    <span className="font-semibold">${ico.minContribution.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Max Contribution:</span>
                    <span className="font-semibold">${ico.maxContribution.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Start Date:</span>
                    <span className="font-semibold">{ico.startDate.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">End Date:</span>
                    <span className="font-semibold">{ico.endDate.toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contribution Card */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Contribute to ICO</h3>
              
              {!paid ? (
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Join this ICO and receive {ico.symbol} tokens at ${ico.tokenPrice} each.
                  </p>
                  <button
                    onClick={() => setIsContributing(true)}
                    disabled={ico.status !== 'active'}
                    className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
                      ico.status === 'active'
                        ? 'btn-primary'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {ico.status === 'active' ? 'Contribute Now' : 
                     ico.status === 'upcoming' ? 'ICO Not Started' :
                     'ICO Ended'}
                  </button>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Target className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-green-700">Payment Successful!</h4>
                  <p className="text-gray-600">You have successfully contributed to this ICO.</p>
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Target</span>
                  </div>
                  <span className="font-semibold">${ico.targetAmount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Raised</span>
                  </div>
                  <span className="font-semibold">${ico.currentAmount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Sold</span>
                  </div>
                  <span className="font-semibold">{ico.soldTokens.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Days Left</span>
                  </div>
                  <span className="font-semibold">{Math.max(0, daysLeft)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contribution Modal */}
        <ContributionModal
          isOpen={isContributing}
          onClose={() => setIsContributing(false)}
          ico={ico}
          onContribute={handleContribute}
        />
      </div>
    </div>
  );
};

export default ICODetails;