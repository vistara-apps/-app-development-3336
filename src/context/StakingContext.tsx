import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface StakingTier {
  id: string;
  name: string;
  duration: number; // in days
  apy: number;
  minAmount: number;
  maxAmount: number;
  color: string;
  benefits: string[];
}

export interface StakingPosition {
  id: string;
  tierId: string;
  amount: number;
  startDate: Date;
  endDate: Date;
  status: 'active' | 'completed' | 'withdrawn';
  rewards: number;
}

interface StakingContextType {
  tiers: StakingTier[];
  positions: StakingPosition[];
  totalStaked: number;
  totalRewards: number;
  addStakingPosition: (tierId: string, amount: number) => void;
  withdrawPosition: (positionId: string) => void;
  calculateRewards: (positionId: string) => number;
}

const StakingContext = createContext<StakingContextType | undefined>(undefined);

const stakingTiers: StakingTier[] = [
  {
    id: '1',
    name: 'Bronze Tier',
    duration: 7,
    apy: 12,
    minAmount: 100,
    maxAmount: 5000,
    color: 'bg-orange-500',
    benefits: ['Basic allocation rights', '1x multiplier', 'Standard support']
  },
  {
    id: '2',
    name: 'Silver Tier',
    duration: 30,
    apy: 18,
    minAmount: 1000,
    maxAmount: 25000,
    color: 'bg-gray-400',
    benefits: ['Priority allocation', '2x multiplier', 'Premium support', 'Early access']
  },
  {
    id: '3',
    name: 'Gold Tier',
    duration: 90,
    apy: 25,
    minAmount: 5000,
    maxAmount: 100000,
    color: 'bg-yellow-500',
    benefits: ['Guaranteed allocation', '3x multiplier', 'VIP support', 'Private deals', 'Governance rights']
  }
];

const mockPositions: StakingPosition[] = [
  {
    id: '1',
    tierId: '2',
    amount: 5000,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
    status: 'active',
    rewards: 75
  },
  {
    id: '2',
    tierId: '1',
    amount: 1000,
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-01-22'),
    status: 'completed',
    rewards: 25
  }
];

export const StakingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [positions, setPositions] = useState<StakingPosition[]>(mockPositions);

  const totalStaked = positions
    .filter(p => p.status === 'active')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalRewards = positions.reduce((sum, p) => sum + p.rewards, 0);

  const addStakingPosition = (tierId: string, amount: number) => {
    const tier = stakingTiers.find(t => t.id === tierId);
    if (!tier) return;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + tier.duration);

    const newPosition: StakingPosition = {
      id: Date.now().toString(),
      tierId,
      amount,
      startDate,
      endDate,
      status: 'active',
      rewards: 0
    };

    setPositions(prev => [...prev, newPosition]);
  };

  const withdrawPosition = (positionId: string) => {
    setPositions(prev => prev.map(position => 
      position.id === positionId 
        ? { ...position, status: 'withdrawn' as const }
        : position
    ));
  };

  const calculateRewards = (positionId: string): number => {
    const position = positions.find(p => p.id === positionId);
    if (!position) return 0;

    const tier = stakingTiers.find(t => t.id === position.tierId);
    if (!tier) return 0;

    const now = new Date();
    const stakingDays = Math.min(
      (now.getTime() - position.startDate.getTime()) / (1000 * 60 * 60 * 24),
      tier.duration
    );

    return (position.amount * tier.apy / 100 / 365) * stakingDays;
  };

  return (
    <StakingContext.Provider value={{
      tiers: stakingTiers,
      positions,
      totalStaked,
      totalRewards,
      addStakingPosition,
      withdrawPosition,
      calculateRewards
    }}>
      {children}
    </StakingContext.Provider>
  );
};

export const useStaking = () => {
  const context = useContext(StakingContext);
  if (context === undefined) {
    throw new Error('useStaking must be used within a StakingProvider');
  }
  return context;
};