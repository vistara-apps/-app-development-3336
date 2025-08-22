import React, { useState } from 'react';
import { Rocket, Upload, Calendar, DollarSign, Target, Users } from 'lucide-react';
import { useICO } from '../context/ICOContext';

const ICOLaunch: React.FC = () => {
  const { addICO } = useICO();
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    description: '',
    targetAmount: '',
    tokenPrice: '',
    minContribution: '',
    maxContribution: '',
    startDate: '',
    endDate: '',
    totalTokens: '',
    website: '',
    whitepaper: '',
    category: 'DeFi'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const icoData = {
      name: formData.name,
      symbol: formData.symbol,
      description: formData.description,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: 0,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
      tokenPrice: parseFloat(formData.tokenPrice),
      minContribution: parseFloat(formData.minContribution),
      maxContribution: parseFloat(formData.maxContribution),
      status: 'upcoming' as const,
      creator: '0x1234...5678', // This would come from wallet connection
      totalTokens: parseFloat(formData.totalTokens),
      soldTokens: 0,
      website: formData.website,
      whitepaper: formData.whitepaper,
      category: formData.category
    };

    addICO(icoData);
    
    // Reset form
    setFormData({
      name: '',
      symbol: '',
      description: '',
      targetAmount: '',
      tokenPrice: '',
      minContribution: '',
      maxContribution: '',
      startDate: '',
      endDate: '',
      totalTokens: '',
      website: '',
      whitepaper: '',
      category: 'DeFi'
    });

    alert('ICO launched successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 pump-gradient rounded-full flex items-center justify-center mx-auto mb-4">
            <Rocket className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Launch Your ICO</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create and deploy your token with our secure escrow system and tiered staking benefits
          </p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <Target className="w-6 h-6 mr-2 text-pump-600" />
                Basic Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                    placeholder="Enter project name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Token Symbol *
                  </label>
                  <input
                    type="text"
                    name="symbol"
                    value={formData.symbol}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                    placeholder="e.g., PUMP"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                    placeholder="Describe your project..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                  >
                    <option value="DeFi">DeFi</option>
                    <option value="Gaming">Gaming</option>
                    <option value="NFT">NFT</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Green Tech">Green Tech</option>
                    <option value="Social">Social</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Financial Details */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <DollarSign className="w-6 h-6 mr-2 text-pump-600" />
                Financial Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Amount (USD) *
                  </label>
                  <input
                    type="number"
                    name="targetAmount"
                    value={formData.targetAmount}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                    placeholder="1000000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Token Price (USD) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="tokenPrice"
                    value={formData.tokenPrice}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                    placeholder="0.50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Tokens *
                  </label>
                  <input
                    type="number"
                    name="totalTokens"
                    value={formData.totalTokens}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                    placeholder="2000000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min Contribution (USD) *
                  </label>
                  <input
                    type="number"
                    name="minContribution"
                    value={formData.minContribution}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                    placeholder="100"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Contribution (USD) *
                  </label>
                  <input
                    type="number"
                    name="maxContribution"
                    value={formData.maxContribution}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                    placeholder="50000"
                  />
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-2 text-pump-600" />
                Timeline
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date *
                  </label>
                  <input
                    type="datetime-local"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date *
                  </label>
                  <input
                    type="datetime-local"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <Upload className="w-6 h-6 mr-2 text-pump-600" />
                Additional Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website URL
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                    placeholder="https://yourproject.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Whitepaper URL
                  </label>
                  <input
                    type="url"
                    name="whitepaper"
                    value={formData.whitepaper}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pump-500 focus:border-transparent"
                    placeholder="https://yourproject.com/whitepaper"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                className="btn-primary px-12 py-3 text-lg"
              >
                Launch ICO
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ICOLaunch;