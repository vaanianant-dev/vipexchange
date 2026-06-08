import React, { createContext, useContext, useState, useEffect } from 'react';

export interface AppTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  balance: number;
  type: 'sports' | 'casino' | 'deposit';
}

export interface ActiveBet {
  id: string;
  matchId: string;
  matchName: string;
  sport: string;
  outcome: string;
  odds: number;
  stake: number;
  type: 'back' | 'lay';
  date: string;
}

export interface CasinoResult {
  id: string;
  gameId: string;
  gameName: string;
  roundId: string;
  result: string;
  amount: number;
  status: 'win' | 'loss' | 'refund';
  date: string;
}

interface AppContextType {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  balance: number;
  exposure: number;
  buttonValues: number[];
  setButtonValues: (values: number[]) => void;
  transactions: AppTransaction[];
  addTransaction: (desc: string, amount: number, type: 'sports' | 'casino' | 'deposit') => void;
  activeBets: ActiveBet[];
  placeBet: (matchId: string, matchName: string, sport: string, outcome: string, odds: number, stake: number, type: 'back' | 'lay') => boolean;
  cancelBet: (id: string) => void;
  casinoResults: CasinoResult[];
  activeModal: 'account_statement' | 'current_bet' | 'casino_results' | 'set_button_values' | 'rules' | null;
  setActiveModal: (modal: 'account_statement' | 'current_bet' | 'casino_results' | 'set_button_values' | 'rules' | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [balance, setBalance] = useState<number>(1500);
  const [exposure, setExposure] = useState<number>(0);
  const [buttonValues, setButtonValuesState] = useState<number[]>([100, 200, 500, 1000, 5000, 10000]);
  const [transactions, setTransactions] = useState<AppTransaction[]>([]);
  const [activeBets, setActiveBets] = useState<ActiveBet[]>([]);
  const [casinoResults, setCasinoResults] = useState<CasinoResult[]>([]);
  const [activeModal, setActiveModal] = useState<'account_statement' | 'current_bet' | 'casino_results' | 'set_button_values' | 'rules' | null>(null);

  // Load initial simulated data once
  useEffect(() => {
    // Button values in localStorage if exists
    const storedButtons = localStorage.getItem('vipexchange_btn_values');
    if (storedButtons) {
      try {
        setButtonValuesState(JSON.parse(storedButtons));
      } catch (e) {
        console.error(e);
      }
    }

    // Default statements
    setTransactions([
      {
        id: 'tx-1',
        date: '2026-06-06 11:20:15',
        description: 'Teenpatti Casino Round #82729',
        amount: 350,
        balance: 1500,
        type: 'casino'
      },
      {
        id: 'tx-2',
        date: '2026-06-06 11:05:42',
        description: 'Teenpatti Casino Round #82728',
        amount: -200,
        balance: 1150,
        type: 'casino'
      },
      {
        id: 'tx-3',
        date: '2026-06-05 18:30:00',
        description: 'Bet placed sports match: India v Afghanistan',
        amount: -150,
        balance: 1350,
        type: 'sports'
      },
      {
        id: 'tx-4',
        date: '2026-06-05 10:00:00',
        description: 'Demo Account Setup Bonus Credit',
        amount: 1500,
        balance: 1500,
        type: 'deposit'
      },
    ]);

    // Live Casino Results log
    setCasinoResults([
      {
        id: 'cr-1',
        gameId: 'teenpatti',
        gameName: 'Teenpatti Live',
        roundId: '82729',
        result: 'A Wins (Trio)',
        amount: 350,
        status: 'win',
        date: '2026-06-06 11:20:15',
      },
      {
        id: 'cr-2',
        gameId: 'teenpatti',
        gameName: 'Teenpatti Live',
        roundId: '82728',
        result: 'B Wins (Flush)',
        amount: 200,
        status: 'loss',
        date: '2026-06-06 11:05:42',
      },
      {
        id: 'cr-3',
        gameId: 'lucky7',
        gameName: 'Lucky 7',
        roundId: '38291',
        result: '7 Down (Red)',
        amount: 100,
        status: 'win',
        date: '2026-06-06 09:42:15',
      },
      {
        id: 'cr-4',
        gameId: 'baccarat',
        gameName: 'Super Baccarat',
        roundId: '10292',
        result: 'Banker Wins (6)',
        amount: 500,
        status: 'loss',
        date: '2026-06-05 21:15:30',
      }
    ]);
  }, []);

  const login = () => {
    setIsLoggedIn(true);
    setBalance(1500);
    setExposure(0);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setActiveBets([]);
    setActiveModal(null);
  };

  const setButtonValues = (values: number[]) => {
    setButtonValuesState(values);
    localStorage.setItem('vipexchange_btn_values', JSON.stringify(values));
  };

  const addTransaction = (desc: string, amount: number, type: 'sports' | 'casino' | 'deposit') => {
    const newBalance = balance + amount;
    setBalance(newBalance);
    const newTx: AppTransaction = {
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      description: desc,
      amount,
      balance: newBalance,
      type
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const placeBet = (
    matchId: string,
    matchName: string,
    sport: string,
    outcome: string,
    odds: number,
    stake: number,
    type: 'back' | 'lay'
  ): boolean => {
    if (balance < stake) {
      return false; // Insufficient balance
    }

    // Deduct stake and set exposure
    setBalance(prev => prev - stake);
    setExposure(prev => prev + stake);

    const newBet: ActiveBet = {
      id: `bet-${Date.now()}`,
      matchId,
      matchName,
      sport,
      outcome,
      odds,
      stake,
      type,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };

    setActiveBets(prev => [newBet, ...prev]);
    
    // Log transaction
    const newTx: AppTransaction = {
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      description: `Bet placed: ${type.toUpperCase()} on [${outcome}] in ${matchName} (${sport})`,
      amount: -stake,
      balance: balance - stake,
      type: 'sports'
    };
    setTransactions(prev => [newTx, ...prev]);

    return true;
  };

  const cancelBet = (id: string) => {
    const bet = activeBets.find(b => b.id === id);
    if (bet) {
      // Refund stake
      setBalance(prev => prev + bet.stake);
      setExposure(prev => Math.max(0, prev - bet.stake));
      setActiveBets(prev => prev.filter(b => b.id !== id));

      // Transaction log for refund
      const newTx: AppTransaction = {
        id: `tx-${Date.now()}`,
        date: new Date().toISOString().replace('T', ' ').substring(0, 19),
        description: `Bet Cancelled/Refund: ${bet.matchName} - ${bet.outcome}`,
        amount: bet.stake,
        balance: balance + bet.stake,
        type: 'sports'
      };
      setTransactions(prev => [newTx, ...prev]);
    }
  };

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        login,
        logout,
        balance,
        exposure,
        buttonValues,
        setButtonValues,
        transactions,
        addTransaction,
        activeBets,
        placeBet,
        cancelBet,
        casinoResults,
        activeModal,
        setActiveModal
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
