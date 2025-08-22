import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, DollarSign, TrendingUp } from 'lucide-react';
import { ICO } from '../context/ICOContext';
import ProgressBar from './ProgressBar';

interface ICOCardProps {
  ico: ICO;
}

const ICOCard: React.FC<ICOCardProps> = ({ ico }) => {
  const progress = (ico.currentAmount / ico.targetAmount) * 100;
  const daysLeft = Math.ceil((ico.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="card p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">{ico.name}</h3>
          <p className="text-gray-600">{ico.symbol}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          ico.status === 'active' ? 'bg-green-100 text-green-800' :
          ico.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
          ico.status === 'successful' ? 'bg-purple-100 text-purple-800' :
          'bg-red-100 text-red-800'
        }`}>
          {ico.status.charAt(0).toUpperCase() + ico.status.slice(1)}
        </span>
      </div>

      <p className="text-gray-700 mb-4 line-clamp-3">{ico.description}</p>

      <ProgressBar current={ico.currentAmount} target={ico.targetAmount} />

      <div className="grid grid-cols-3 gap-4 mt-4 mb-6">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-gray-600 mb-1">
            <DollarSign className="w-4 h-4" />
          </div>
          <p className="text-sm font-semibold">${ico.currentAmount.toLocaleString()}</p>
          <p className="text-xs text-gray-500">Raised</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-gray-600 mb-1">
            <TrendingUp className="w-4 h-4" />
          </div>
          <p className="text-sm font-semibold">{progress.toFixed(1)}%</p>
          <p className="text-xs text-gray-500">Progress</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-gray-600 mb-1">
            <Calendar className="w-4 h-4" />
          </div>
          <p className="text-sm font-semibold">{Math.max(0, daysLeft)}</p>
          <p className="text-xs text-gray-500">Days Left</p>
        </div>
      </div>

      <Link
        to={`/ico/${ico.id}`}
        className="block w-full text-center btn-primary"
      >
        View Details
      </Link>
    </div>
  );
};

export default ICOCard;