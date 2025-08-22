import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ICO {
  id: string;
  name: string;
  symbol: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  startDate: Date;
  endDate: Date;
  tokenPrice: number;
  minContribution: number;
  maxContribution: number;
  status: 'upcoming' | 'active' | 'successful' | 'failed';
  creator: string;
  totalTokens: number;
  soldTokens: number;
  logo?: string;
  website?: string;
  whitepaper?: string;
  category: string;
}

interface ICOContextType {
  icos: ICO[];
  activeICO: ICO | null;
  setActiveICO: (ico: ICO | null) => void;
  addICO: (ico: Omit<ICO, 'id'>) => void;
  updateICO: (id: string, updates: Partial<ICO>) => void;
  contributeToICO: (icoId: string, amount: number) => void;
}

const ICOContext = createContext<ICOContextType | undefined>(undefined);

const mockICOs: ICO[] = [
  {
    id: '1',
    name: 'DeFi Protocol X',
    symbol: 'DPX',
    description: 'Revolutionary DeFi protocol for yield farming and liquidity provision',
    targetAmount: 1000000,
    currentAmount: 750000,
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-02-15'),
    tokenPrice: 0.5,
    minContribution: 100,
    maxContribution: 50000,
    status: 'active',
    creator: '0x1234...5678',
    totalTokens: 2000000,
    soldTokens: 1500000,
    category: 'DeFi'
  },
  {
    id: '2',
    name: 'GameFi Arena',
    symbol: 'GFA',
    description: 'Play-to-earn gaming platform with NFT integration',
    targetAmount: 500000,
    currentAmount: 200000,
    startDate: new Date('2024-02-01'),
    endDate: new Date('2024-03-01'),
    tokenPrice: 0.25,
    minContribution: 50,
    maxContribution: 25000,
    status: 'active',
    creator: '0x9876...5432',
    totalTokens: 2000000,
    soldTokens: 800000,
    category: 'Gaming'
  },
  {
    id: '3',
    name: 'Green Energy Token',
    symbol: 'GET',
    description: 'Sustainable energy blockchain solution',
    targetAmount: 2000000,
    currentAmount: 50000,
    startDate: new Date('2024-03-01'),
    endDate: new Date('2024-04-01'),
    tokenPrice: 1.0,
    minContribution: 200,
    maxContribution: 100000,
    status: 'upcoming',
    creator: '0x5555...7777',
    totalTokens: 2000000,
    soldTokens: 50000,
    category: 'Green Tech'
  }
];

export const ICOProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [icos, setICOs] = useState<ICO[]>(mockICOs);
  const [activeICO, setActiveICO] = useState<ICO | null>(null);

  const addICO = (icoData: Omit<ICO, 'id'>) => {
    const newICO: ICO = {
      ...icoData,
      id: Date.now().toString(),
    };
    setICOs(prev => [...prev, newICO]);
  };

  const updateICO = (id: string, updates: Partial<ICO>) => {
    setICOs(prev => prev.map(ico => 
      ico.id === id ? { ...ico, ...updates } : ico
    ));
  };

  const contributeToICO = (icoId: string, amount: number) => {
    setICOs(prev => prev.map(ico => {
      if (ico.id === icoId) {
        const newCurrentAmount = ico.currentAmount + amount;
        const newSoldTokens = ico.soldTokens + (amount / ico.tokenPrice);
        return {
          ...ico,
          currentAmount: newCurrentAmount,
          soldTokens: newSoldTokens,
          status: newCurrentAmount >= ico.targetAmount ? 'successful' : ico.status
        };
      }
      return ico;
    }));
  };

  return (
    <ICOContext.Provider value={{
      icos,
      activeICO,
      setActiveICO,
      addICO,
      updateICO,
      contributeToICO
    }}>
      {children}
    </ICOContext.Provider>
  );
};

export const useICO = () => {
  const context = useContext(ICOContext);
  if (context === undefined) {
    throw new Error('useICO must be used within an ICOProvider');
  }
  return context;
};