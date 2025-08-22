import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, DollarSign, Users, Clock, ArrowUpRight } from 'lucide-react';
import { useICO } from '../context/ICOContext';
import { useStaking } from '../context/StakingContext';
import ICOCard from '../components/ICOCard';
import StatsCard from '../components/StatsCard';
import PerformanceChart from '../components/PerformanceChart';

const Dashboard: React.FC = () => {
  const { icos } = useICO();
  const { totalStaked, totalRewards } = useStaking();

  const activeICOs = icos.filter(ico => ico.status === 'active');
  const totalRaised = icos.reduce((sum, ico) => sum + ico.currentAmount, 0);
  const totalProjects = icos.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="pump-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Launch Your Token
              <span className="block text-blue-200">With Confidence</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              The premier platform for token launches with advanced staking mechanisms, 
              secure escrow systems, and guaranteed investor protection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/launch" className="bg-white text-pump-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Launch Your ICO
              </Link>
              <Link to="/staking" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-pump-600 transition-colors">
                Start Staking
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Raised"
              value={`$${totalRaised.toLocaleString()}`}
              icon={DollarSign}
              change="+12.5%"
              changeType="positive"
            />
            <StatsCard
              title="Active Projects"
              value={activeICOs.length.toString()}
              icon={TrendingUp}
              change="+3"
              changeType="positive"
            />
            <StatsCard
              title="Total Staked"
              value={`$${totalStaked.toLocaleString()}`}
              icon={Users}
              change="+8.2%"
              changeType="positive"
            />
            <StatsCard
              title="Rewards Earned"
              value={`$${totalRewards.toLocaleString()}`}
              icon={Clock}
              change="+15.7%"
              changeType="positive"
            />
          </div>
        </div>
      </section>

      {/* Performance Chart */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Performance</h2>
            <p className="text-lg text-gray-600">Track the growth and success of our ecosystem</p>
          </div>
          <PerformanceChart />
        </div>
      </section>

      {/* Active ICOs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Active ICOs</h2>
            <Link
              to="/"
              className="flex items-center space-x-1 text-pump-600 hover:text-pump-700 font-medium"
            >
              <span>View All</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeICOs.slice(0, 3).map(ico => (
              <ICOCard key={ico.id} ico={ico} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Pump Native?</h2>
            <p className="text-lg text-gray-600">Advanced features for secure and successful token launches</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 pump-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Tiered Staking</h3>
              <p className="text-gray-600">Earn rewards and unlock exclusive allocation rights through our 7/30/90 day staking tiers.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 pump-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Escrow</h3>
              <p className="text-gray-600">RaiseManager smart contract ensures funds are safely held and automatically managed.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 pump-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Auto Deployment</h3>
              <p className="text-gray-600">Successful projects are automatically deployed, failed ones trigger instant refunds.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;