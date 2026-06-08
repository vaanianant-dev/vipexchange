import React, { useState } from 'react';
import { X, Search, Calendar, Landmark, Coins, TrendingUp, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function DemoModals() {
  const { activeModal, setActiveModal, transactions, activeBets, cancelBet, casinoResults, buttonValues, setButtonValues } = useApp();

  if (!activeModal) return null;

  const handleClose = () => setActiveModal(null);

  // Render individual modals based on the active modal string
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-200"
        onClick={handleClose}
      />
      
      {/* Modal Container */}
      <div className={`bg-white rounded-lg shadow-2xl border border-gray-200 w-full max-h-[90vh] flex flex-col z-10 overflow-hidden transform animate-in fade-in zoom-in-95 duration-150 ${
        activeModal === 'set_button_values' 
          ? 'max-w-[96vw] sm:max-w-[465px]' 
          : 'max-w-[96vw] md:max-w-3xl lg:max-w-4xl xl:max-w-5xl'
      }`}>
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 py-3.5 text-white bg-gradient-to-r from-red-800 to-red-950 border-b border-yellow-500/30">
          <h3 className="text-sm sm:text-base font-bold tracking-wide flex items-center gap-2">
            {activeModal === 'account_statement' && (
              <>
                <Landmark className="w-4 h-4 text-yellow-400" />
                <span>Account Statement</span>
              </>
            )}
            {activeModal === 'current_bet' && (
              <>
                <Coins className="w-4 h-4 text-yellow-400" />
                <span>Current Bets / Slips</span>
              </>
            )}
            {activeModal === 'casino_results' && (
              <>
                <TrendingUp className="w-4 h-4 text-yellow-400" />
                <span>Casino Results</span>
              </>
            )}
            {activeModal === 'set_button_values' && (
              <>
                <Coins className="w-4 h-4 text-yellow-400" />
                <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-white">Set Button Value</span>
              </>
            )}
            {activeModal === 'rules' && (
              <>
                <Search className="w-4 h-4 text-yellow-400" />
                <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-white">Rules</span>
              </>
            )}
          </h3>
          <div className="flex items-center space-x-2.5">
            {activeModal === 'rules' && (
              <div className="flex items-center bg-white/10 hover:bg-white/20 border border-white/20 rounded-[2px] px-2 py-1 text-[11px] font-bold cursor-pointer transition select-none">
                <span className="mr-1.5 font-sans">🇬🇧 English</span>
                <ChevronDown className="w-3.5 h-3.5 text-white stroke-[2.5px]" />
              </div>
            )}
            <button 
              onClick={handleClose}
              className="text-white hover:bg-white/15 p-1 rounded-sm transition cursor-pointer flex items-center justify-center animate-none"
            >
              <X className="w-5 h-5 stroke-[2.5px]" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className={`flex-1 overflow-y-auto text-gray-800 bg-gray-50/50 ${activeModal === 'rules' ? 'p-0 flex flex-col h-[75vh]' : 'p-5'}`}>
          {activeModal === 'account_statement' && <AccountStatementTab transactions={transactions} />}
          {activeModal === 'current_bet' && <CurrentBetsTab activeBets={activeBets} onCancel={cancelBet} />}
          {activeModal === 'casino_results' && <CasinoResultsTab casinoResults={casinoResults} />}
          {activeModal === 'set_button_values' && <SetButtonValuesTab currentValues={buttonValues} onSave={setButtonValues} onClose={handleClose} />}
          {activeModal === 'rules' && <RulesTab onClose={handleClose} />}
        </div>
      </div>
    </div>
  );
}

// 1. Account Statement Modal Component
function AccountStatementTab({ transactions }: { transactions: any[] }) {
  const [dateFrom, setDateFrom] = useState('2026-05-30');
  const [dateTo, setDateTo] = useState('2026-06-06');
  const [reportType, setReportType] = useState('deposit_withdraw');
  const [showEntriesCount, setShowEntriesCount] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Submit state triggers actual filtering
  const [filterTrigger, setFilterTrigger] = useState({
    dateFrom: '2026-05-30',
    dateTo: '2026-06-06',
    reportType: 'deposit_withdraw',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilterTrigger({
      dateFrom,
      dateTo,
      reportType,
    });
  };

  // Safe checks for filtering transactions
  const filteredTrans = transactions.filter(t => {
    // Search Term Filter (Remark matches)
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());

    // Date Range Filter
    // Format both to comparable stamps
    const txDateOnly = t.date.substring(0, 10); // '2026-06-06'
    const isWithinDate = txDateOnly >= filterTrigger.dateFrom && txDateOnly <= filterTrigger.dateTo;

    // Report Type filter
    let matchesReportType = true;
    if (filterTrigger.reportType === 'deposit_withdraw') {
      matchesReportType = t.type === 'deposit' || t.type === 'casino' || t.type === 'sports';
    } else if (filterTrigger.reportType === 'sports_reports') {
      matchesReportType = t.type === 'sports';
    } else if (filterTrigger.reportType === 'casino_reports') {
      matchesReportType = t.type === 'casino';
    }

    return matchesSearch && isWithinDate && matchesReportType;
  });

  // Limit count by chosen entries dropdown page size
  const paginatedTrans = filteredTrans.slice(0, showEntriesCount);

  // Re-format UTC ISO like date to simple DD/MM/YYYY
  const formatDateString = (dateTimeStr: string) => {
    try {
      // dateTimeStr is e.g. "2026-06-06 11:20:15"
      const datePart = dateTimeStr.split(' ')[0];
      const ymd = datePart.split('-');
      if (ymd.length === 3) {
        return `${ymd[2]}/${ymd[1]}/${ymd[0]}`;
      }
      return dateTimeStr;
    } catch (e) {
      return dateTimeStr;
    }
  };

  return (
    <div className="flex flex-col space-y-4 font-sans text-xs">
      {/* Title Header Block matching screenshot black bar */}
      <div className="bg-[#000000] text-white px-3 py-2.5 font-bold uppercase tracking-wider text-[11px] sm:text-xs">
        Account Statement
      </div>

      {/* Inputs Form */}
      <form onSubmit={handleFormSubmit} className="bg-white p-3 rounded-xs border border-gray-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 items-end">
          
          {/* Date From */}
          <div className="flex flex-col space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase">From Date</span>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full border border-gray-300 rounded-sm px-2.5 py-1.5 font-semibold text-gray-700 bg-gray-50 focus:bg-white focus:outline-hidden focus:border-yellow-600 focus:ring-1 focus:ring-yellow-100"
            />
          </div>

          {/* Date To */}
          <div className="flex flex-col space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase">To Date</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full border border-gray-300 rounded-sm px-2.5 py-1.5 font-semibold text-gray-700 bg-gray-50 focus:bg-white focus:outline-hidden focus:border-yellow-600 focus:ring-1 focus:ring-yellow-100"
            />
          </div>

          {/* Reports Dropdown */}
          <div className="flex flex-col space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase">Report Select</span>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full border border-gray-300 rounded-sm px-2.5 py-2 font-semibold text-gray-700 bg-gray-50 outline-hidden focus:bg-white focus:border-yellow-600 cursor-pointer"
            >
              <option value="deposit_withdraw">Deposite/Withdraw Reports</option>
              <option value="sports_reports">Sports Reports</option>
              <option value="casino_reports">Casino/Lobby Reports</option>
            </select>
          </div>

          {/* Gold Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-b from-yellow-300 to-yellow-600 hover:from-yellow-200 hover:to-yellow-500 text-black font-extrabold text-center uppercase tracking-wider py-2 rounded-sm border border-yellow-250 shadow-sm shadow-yellow-500/20 active:scale-98 transition-all cursor-pointer"
          >
            Submit
          </button>

        </div>
      </form>

      {/* Entries count and search option bar */}
      <div className="flex flex-row justify-between items-center bg-gray-100/60 p-2.5 rounded-sm border border-gray-200 gap-2 flex-wrap sm:flex-nowrap">
        {/* Show Entries Dropdown */}
        <div className="flex items-center space-x-1.5 font-bold text-gray-700">
          <span>Show</span>
          <select
            value={showEntriesCount}
            onChange={(e) => setShowEntriesCount(Number(e.target.value))}
            className="border border-gray-300 bg-white font-black text-gray-800 text-xs py-1 px-2 rounded-xs focus:outline-hidden cursor-pointer"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <span>Entries</span>
        </div>

        {/* Real-time Search Box */}
        <div className="flex items-center space-x-1 w-full sm:w-auto">
          <span className="font-bold text-gray-700 whitespace-nowrap">Search:</span>
          <input
            type="text"
            placeholder={`${filteredTrans.length} records...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-48 px-2 py-1.5 border border-gray-300 font-medium text-gray-700 rounded-sm bg-white focus:outline-hidden focus:border-yellow-600 focus:ring-1 focus:ring-yellow-100 placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Statement Table of precise columns from the screenshot */}
      <div className="bg-white rounded-sm border border-gray-300 overflow-x-auto shadow-xs">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-[#ededed] border-y border-gray-300 text-gray-700 font-extrabold uppercase">
            <tr>
              <th className="px-3 py-2 border-r border-gray-200">Date</th>
              <th className="px-3 py-2 border-r border-gray-200 text-center">Sr no</th>
              <th className="px-3 py-2 border-r border-gray-200 text-right">Credit</th>
              <th className="px-3 py-2 border-r border-gray-200 text-right">Debit</th>
              <th className="px-3 py-2 border-r border-gray-200 text-right">Pts</th>
              <th className="px-3 py-2">Remark</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedTrans.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3 py-8 text-center text-gray-400 italic font-semibold">
                  No records matching search.
                </td>
              </tr>
            ) : (
              paginatedTrans.map((t, index) => {
                const isPositive = t.amount >= 0;
                return (
                  <tr key={t.id} className="hover:bg-yellow-50/30 transition even:bg-gray-50/40">
                    {/* Date */}
                    <td className="px-3 py-2 border-r border-gray-200 font-medium text-gray-500 whitespace-nowrap">
                      {formatDateString(t.date)}
                    </td>
                    
                    {/* Sr no */}
                    <td className="px-3 py-2 border-r border-gray-200 text-center font-bold text-gray-600">
                      {index + 1}
                    </td>

                    {/* Credit (Positive Amount) */}
                    <td className="px-3 py-2 border-r border-gray-200 text-right font-black text-green-600 whitespace-nowrap">
                      {isPositive ? t.amount.toFixed(2) : '-'}
                    </td>

                    {/* Debit (Negative Amount) */}
                    <td className="px-3 py-2 border-r border-gray-200 text-right font-black text-red-600 whitespace-nowrap">
                      {!isPositive ? Math.abs(t.amount).toFixed(2) : '-'}
                    </td>

                    {/* Pts (Balance) */}
                    <td className="px-3 py-2 border-r border-gray-200 text-right font-black text-gray-900 whitespace-nowrap">
                      {t.balance.toFixed(2)}
                    </td>

                    {/* Remark (Description) */}
                    <td className="px-3 py-2 font-black text-gray-800 break-words max-w-[220px]">
                      {t.description}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 2. Current Bets Modal Component
function CurrentBetsTab({ activeBets, onCancel }: { activeBets: any[]; onCancel: (id: string) => void }) {
  const [reportType, setReportType] = useState('all');
  const [betTypeFilter, setBetTypeFilter] = useState<'all' | 'back' | 'lay'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showEntriesCount, setShowEntriesCount] = useState(10);

  // Submit trigger state
  const [filterTrigger, setFilterTrigger] = useState({
    reportType: 'all',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilterTrigger({
      reportType,
    });
  };

  // Perform filtering
  const filteredBets = activeBets.filter(b => {
    // Report Type Filter
    let matchesReport = true;
    if (filterTrigger.reportType === 'matched') {
      matchesReport = b.sport.toLowerCase() !== 'casino' && !b.outcome.includes('fancy');
    } else if (filterTrigger.reportType === 'fancy') {
      matchesReport = b.outcome.toLowerCase().includes('fancy');
    } else if (filterTrigger.reportType === 'bookmaker') {
      matchesReport = b.sport.toLowerCase() === 'cricket' && b.outcome.toLowerCase().includes('bookmaker');
    } else if (filterTrigger.reportType === 'sportsbook') {
      matchesReport = b.sport.toLowerCase() !== 'casino';
    } else if (filterTrigger.reportType === 'casino') {
      matchesReport = b.sport.toLowerCase() === 'casino';
    }

    // Bet Type Filter (Back / Lay)
    const matchesBetType = betTypeFilter === 'all' || b.type === betTypeFilter;

    // Search term matching event name or outcome
    const matchesSearch = 
      b.matchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.outcome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.sport.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesReport && matchesBetType && matchesSearch;
  });

  // Calculate stats dynamically on filtered results
  const totalBetsCount = filteredBets.length;
  const totalBetsAmount = filteredBets.reduce((sum, b) => sum + (b.stake || 0), 0);

  // Pagination slice
  const paginatedBets = filteredBets.slice(0, showEntriesCount);

  return (
    <div className="flex flex-col space-y-4 font-sans text-xs">
      
      {/* Black Header strip matching screenshot */}
      <div className="bg-[#000000] text-white px-3 py-2.5 font-bold uppercase tracking-wider text-[11px] sm:text-xs">
        Current Bets
      </div>

      {/* Top filter form */}
      <form onSubmit={handleFormSubmit} className="bg-white p-3 rounded-xs border border-gray-200">
        <div className="flex flex-row items-center gap-2 max-w-full flex-wrap sm:flex-nowrap">
          <div className="w-48 sm:w-64 max-w-full">
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full border border-gray-300 rounded-sm px-2.5 py-2 font-bold text-gray-700 bg-white outline-none focus:outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-100 cursor-pointer text-xs"
            >
              <option value="all">Select Report Type</option>
              <option value="matched">Matched Bet</option>
              <option value="fancy">Fancy Bet</option>
              <option value="bookmaker">BookMaker Bet</option>
              <option value="sportsbook">Sportsbook Bet</option>
              <option value="casino">Casino Bet</option>
            </select>
          </div>
          
          <button
            type="submit"
            className="px-5 bg-gradient-to-b from-yellow-300 to-yellow-600 hover:from-yellow-200 hover:to-yellow-500 text-black font-extrabold text-center uppercase tracking-wider py-2 rounded-sm border border-yellow-250 transition-all cursor-pointer flex items-center justify-center shadow-sm shadow-yellow-500/20 active:scale-98 text-xs font-black animate-none"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Show entries, back/lay filter, stats, search row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between lg:items-center bg-gray-100/60 p-3 rounded-sm border border-gray-200 gap-3 w-full">
        
        {/* Entries */}
        <div className="flex items-center space-x-1.5 font-bold text-gray-700">
          <span>Show</span>
          <select
            value={showEntriesCount}
            onChange={(e) => setShowEntriesCount(Number(e.target.value))}
            className="border border-gray-300 bg-white font-black text-gray-800 text-xs py-1 px-2 rounded-xs focus:outline-hidden cursor-pointer"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <span>Entries</span>
        </div>

        {/* Radios for All, Back, Lay */}
        <div className="flex items-center space-x-3.5 bg-white py-1.5 px-3.5 border border-gray-300 rounded-sm w-fit">
          <label className="flex items-center space-x-1.5 font-bold text-gray-700 cursor-pointer">
            <input
              type="radio"
              name="bet_type_radio"
              checked={betTypeFilter === 'all'}
              onChange={() => setBetTypeFilter('all')}
              className="accent-yellow-500 cursor-pointer"
            />
            <span>All</span>
          </label>
          <label className="flex items-center space-x-1.5 font-bold text-gray-700 cursor-pointer">
            <input
              type="radio"
              name="bet_type_radio"
              checked={betTypeFilter === 'back'}
              onChange={() => setBetTypeFilter('back')}
              className="accent-yellow-500 cursor-pointer"
            />
            <span>Back</span>
          </label>
          <label className="flex items-center space-x-1.5 font-bold text-gray-700 cursor-pointer">
            <input
              type="radio"
              name="bet_type_radio"
              checked={betTypeFilter === 'lay'}
              onChange={() => setBetTypeFilter('lay')}
              className="accent-yellow-500 cursor-pointer"
            />
            <span>Lay</span>
          </label>
        </div>

        {/* Stats Summary */}
        <div className="text-gray-900 font-extrabold flex items-center gap-4 text-[11px] sm:text-xs">
          <div>Total Bets: <span className="font-black text-red-800 bg-red-100/40 px-1 py-0.5 rounded">{totalBetsCount}</span></div>
          <div>Total Amount: <span className="font-black text-green-700 bg-green-100/40 px-1 py-0.5 rounded">{totalBetsAmount}</span></div>
        </div>

        {/* Search */}
        <div className="flex items-center space-x-1 w-full sm:w-auto">
          <span className="font-bold text-gray-700 whitespace-nowrap">Search:</span>
          <input
            type="text"
            placeholder="0 records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-40 px-2 py-1 border border-gray-300 font-medium text-gray-700 rounded-sm bg-white focus:outline-hidden focus:border-yellow-600 focus:ring-1"
          />
        </div>

      </div>

      {/* Bets Table matching the precise screenshot columns:
          Event Name | Nation | User Rate | Amount | Place Date 
      */}
      <div className="bg-white rounded-sm border border-gray-300 overflow-x-auto shadow-xs">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-[#ededed] border-y border-gray-300 text-gray-700 font-extrabold uppercase">
            <tr>
              <th className="px-3 py-2 border-r border-gray-200">Event Name</th>
              <th className="px-3 py-2 border-r border-gray-200">Nation</th>
              <th className="px-3 py-2 border-r border-gray-200 text-right">User Rate</th>
              <th className="px-3 py-2 border-r border-gray-200 text-right">Amount</th>
              <th className="px-3 py-2 border-r border-gray-200">Place Date</th>
              <th className="px-3 py-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedBets.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3 py-8 text-center text-gray-400 italic font-semibold">
                  No active bets matched. Place some bets on the homepage matches.
                </td>
              </tr>
            ) : (
              paginatedBets.map(b => (
                <tr 
                  key={b.id} 
                  className={`hover:bg-yellow-50/20 transition even:bg-gray-50/30 ${
                    b.type === 'back' ? 'border-l-4 border-l-blue-400' : 'border-l-4 border-l-red-400'
                  }`}
                >
                  {/* Event Name */}
                  <td className="px-3 py-2.5 border-r border-gray-200 font-bold text-gray-800">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 uppercase tracking-tight">{b.sport}</span>
                      <span>{b.matchName}</span>
                    </div>
                  </td>

                  {/* Nation (Outcome/selection detail) */}
                  <td className="px-3 py-2.5 border-r border-gray-200 font-extrabold text-blue-900">
                    {b.outcome}
                  </td>

                  {/* User Rate (Odds) */}
                  <td className="px-3 py-2.5 border-r border-gray-200 text-right font-black text-gray-900 text-sm">
                    {Number(b.odds).toFixed(2)}
                  </td>

                  {/* Amount (Stake) */}
                  <td className="px-3 py-2.5 border-r border-gray-200 text-right font-black text-gray-900">
                    {b.stake}
                  </td>

                  {/* Place Date */}
                  <td className="px-3 py-2.5 border-r border-gray-200 text-gray-500 whitespace-nowrap">
                    {b.date}
                  </td>

                  {/* Action/Refund button */}
                  <td className="px-3 py-2 text-center">
                    <button
                      onClick={() => onCancel(b.id)}
                      className="bg-red-50 hover:bg-red-700 text-red-700 hover:text-white border border-red-200 px-2 py-1 text-[10px] font-extrabold uppercase rounded-sm transition cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

// 3. Casino Results Modal Component
function CasinoResultsTab({ casinoResults }: { casinoResults: any[] }) {
  const [dateVal, setDateVal] = useState('2026-06-06');
  const [casinoType, setCasinoType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showEntriesCount, setShowEntriesCount] = useState(10);
  
  // States triggered on form submit
  const [filterTrigger, setFilterTrigger] = useState({
    dateVal: '2026-06-06',
    casinoType: 'all',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilterTrigger({
      dateVal,
      casinoType
    });
  };

  // Perform filtering
  const filteredResults = casinoResults.filter(r => {
    // Game/Casino Type filter
    let matchesType = true;
    if (filterTrigger.casinoType !== 'all') {
      matchesType = r.gameId === filterTrigger.casinoType;
    }

    // Date filter
    const matchesDate = r.date.startsWith(filterTrigger.dateVal);

    // Search term matching Round ID or Winner result
    const matchesSearch = 
      r.roundId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.result.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesType && matchesDate && matchesSearch;
  });

  const paginatedResults = filteredResults.slice(0, showEntriesCount);

  return (
    <div className="flex flex-col space-y-4 font-sans text-xs">
      {/* Table Section Header */}
      <div className="bg-black text-white px-3 py-2.5 font-bold uppercase tracking-wider text-[11px] sm:text-xs">
        Casino Results
      </div>

      {/* Filter Form */}
      <form onSubmit={handleFormSubmit} className="bg-white p-3 rounded-xs border border-gray-200">
        <div className="flex flex-row items-center gap-2.5 max-w-full flex-wrap sm:flex-nowrap">
          {/* Date Picker */}
          <div className="w-44 max-w-full">
            <input
              type="date"
              value={dateVal}
              onChange={(e) => setDateVal(e.target.value)}
              className="w-full border border-gray-300 rounded-sm px-2 py-1.5 font-black text-gray-700 bg-white focus:outline-hidden focus:border-yellow-600 focus:ring-1"
            />
          </div>

          {/* Casino Type Dropdown */}
          <div className="w-56 max-w-full">
            <select
              value={casinoType}
              onChange={(e) => setCasinoType(e.target.value)}
              className="w-full border border-gray-300 rounded-sm px-2 py-2 font-bold text-gray-700 bg-white outline-none cursor-pointer focus:outline-hidden focus:border-yellow-600"
            >
              <option value="all">Select Casino Type</option>
              <option value="teenpatti">Teenpatti Live</option>
              <option value="lucky7">Lucky 7</option>
              <option value="baccarat">Super Baccarat</option>
              <option value="our_casino">Our Casino</option>
              <option value="our_vip">Our VIP Casino</option>
              <option value="our_premium">Our Premium Casino</option>
            </select>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="px-6 bg-gradient-to-b from-yellow-300 to-yellow-600 hover:from-yellow-200 hover:to-yellow-500 text-black font-extrabold text-center uppercase tracking-wider py-2 rounded-sm border border-yellow-250 transition-all cursor-pointer flex items-center justify-center shadow-sm shadow-yellow-500/20 active:scale-98 text-xs font-black"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Show entries, search option bar */}
      <div className="flex flex-row justify-between items-center bg-gray-100/60 p-2.5 rounded-sm border border-gray-200 gap-2 flex-wrap sm:flex-nowrap">
        {/* Entries select dropdown */}
        <div className="flex items-center space-x-1.5 font-bold text-gray-700">
          <span>Show</span>
          <select
            value={showEntriesCount}
            onChange={(e) => setShowEntriesCount(Number(e.target.value))}
            className="border border-gray-300 bg-white font-black text-gray-800 text-xs py-1 px-2 rounded-xs focus:outline-hidden cursor-pointer"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <span>Entries</span>
        </div>

        {/* Search */}
        <div className="flex items-center space-x-1 w-full sm:w-auto">
          <span className="font-bold text-gray-700 whitespace-nowrap">Search:</span>
          <input
            type="text"
            placeholder={`${filteredResults.length} records...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-40 px-2 py-1 border border-gray-300 font-medium text-gray-700 rounded-sm bg-white focus:outline-hidden focus:border-yellow-600 focus:ring-1"
          />
        </div>
      </div>

      {/* Table matching the screenshot Columns: Round ID | Winner */}
      <div className="bg-white rounded-sm border border-gray-300 overflow-x-auto shadow-xs">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-[#ededed] border-y border-gray-300 text-gray-700 font-extrabold uppercase">
            <tr>
              <th className="px-4 py-2 border-r border-gray-200 w-1/3">Round ID</th>
              <th className="px-4 py-2">Winner</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedResults.length === 0 ? (
              <tr>
                <td colSpan={2} className="px-4 py-8 text-center text-gray-400 italic font-semibold">
                  No records found. Choose another date or game type and press Submit.
                </td>
              </tr>
            ) : (
              paginatedResults.map(r => (
                <tr key={r.id} className="hover:bg-yellow-50/20 transition even:bg-gray-50/40">
                  <td className="px-4 py-2.5 border-r border-gray-200 font-black text-gray-700">
                    {r.roundId}
                  </td>
                  <td className="px-4 py-2.5 font-black text-yellow-700">
                    {r.result}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 4. Set Button Values Modal Component
interface SetButtonValuesTabProps {
  currentValues: number[];
  onSave: (values: number[]) => void;
  onClose: () => void;
}

function SetButtonValuesTab({ currentValues, onSave, onClose }: SetButtonValuesTabProps) {
  const [activeTab, setActiveTab] = useState<'game' | 'casino'>('game');
  const [successMsg, setSuccessMsg] = useState(false);

  // Initialize from localStorage or defaults
  const [gameButtons, setGameButtons] = useState<Array<{ label: string; value: string }>>(() => {
    const saved = localStorage.getItem('vipexchange_game_buttons_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      { label: '1k', value: '1000' },
      { label: '2k', value: '2000' },
      { label: '5k', value: '5000' },
      { label: '10k', value: '10000' },
      { label: '20k', value: '20000' },
      { label: '25k', value: '25000' },
      { label: '50k', value: '50000' },
      { label: '75k', value: '75000' },
      { label: '90k', value: '90000' },
      { label: '95k', value: '95000' }
    ];
  });

  const [casinoButtons, setCasinoButtons] = useState<Array<{ label: string; value: string }>>(() => {
    const saved = localStorage.getItem('vipexchange_casino_buttons_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      { label: '25', value: '25' },
      { label: '50', value: '50' },
      { label: '100', value: '100' },
      { label: '200', value: '200' },
      { label: '500', value: '500' },
      { label: '1000', value: '1000' }
    ];
  });

  const handleLabelChange = (index: number, val: string) => {
    if (activeTab === 'game') {
      const updated = [...gameButtons];
      updated[index].label = val;
      setGameButtons(updated);
    } else {
      const updated = [...casinoButtons];
      updated[index].label = val;
      setCasinoButtons(updated);
    }
  };

  const handleValueChange = (index: number, val: string) => {
    if (activeTab === 'game') {
      const updated = [...gameButtons];
      updated[index].value = val;
      setGameButtons(updated);
    } else {
      const updated = [...casinoButtons];
      updated[index].value = val;
      setCasinoButtons(updated);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to localStorage
    localStorage.setItem('vipexchange_game_buttons_v2', JSON.stringify(gameButtons));
    localStorage.setItem('vipexchange_casino_buttons_v2', JSON.stringify(casinoButtons));

    // Save actual numeric values to global context so betting chips update instantly!
    const activeList = activeTab === 'game' ? gameButtons : casinoButtons;
    const numericValues = activeList.map(item => Number(item.value) || 0).filter(v => v > 0);
    
    if (numericValues.length > 0) {
      onSave(numericValues);
    }

    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
      onClose();
    }, 1000);
  };

  const currentList = activeTab === 'game' ? gameButtons : casinoButtons;

  return (
    <form onSubmit={handleFormSubmit} className="flex flex-col space-y-4 font-sans text-xs bg-white text-gray-800">
      {successMsg && (
        <div className="bg-green-50 border border-green-200 text-green-700 p-2 text-xs font-bold rounded-sm text-center">
          ✓ Button values successfully updated!
        </div>
      )}

      {/* Tabs Row matching screenshots */}
      <div className="flex border border-gray-200 w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('game')}
          className={`px-4 py-2 font-bold transition-all text-xs cursor-pointer ${
            activeTab === 'game'
              ? 'bg-[#000000] text-white' 
              : 'bg-[#cccccc] text-black hover:bg-gray-300'
          }`}
        >
          Game Buttons
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('casino')}
          className={`px-4 py-2 font-bold transition-all text-xs cursor-pointer ${
            activeTab === 'casino'
              ? 'bg-[#000000] text-white' 
              : 'bg-[#cccccc] text-black hover:bg-gray-300'
          }`}
        >
          Casino Buttons
        </button>
      </div>

      {/* Column Titles */}
      <div className="grid grid-cols-2 gap-4 pt-1 font-extrabold text-[#000000] text-xs">
        <div>Price Label:</div>
        <div>Price Value:</div>
      </div>

      {/* Inputs List Box with layout matching side by side inputs */}
      <div className="flex flex-col space-y-2.5 max-h-[46vh] overflow-y-auto pr-1">
        {currentList.map((item, idx) => (
          <div key={idx} className="grid grid-cols-2 gap-4 items-center">
            {/* Price Label */}
            <input
              type="text"
              value={item.label}
              onChange={(e) => handleLabelChange(idx, e.target.value)}
              className="w-full border border-gray-300 px-3 py-2 text-gray-800 font-medium rounded-xs bg-white focus:outline-hidden focus:border-yellow-600 focus:ring-1 focus:ring-yellow-100 text-xs"
            />

            {/* Price Value */}
            <input
              type="text"
              value={item.value}
              onChange={(e) => handleValueChange(idx, e.target.value)}
              className="w-full border border-gray-300 px-3 py-2 text-gray-800 font-medium rounded-xs bg-white focus:outline-hidden focus:border-yellow-600 focus:ring-1 focus:ring-yellow-100 text-xs"
            />
          </div>
        ))}
      </div>

      {/* Button Row at bottom left matching screen position */}
      <div className="pt-2">
        <button
          type="submit"
          className="bg-gradient-to-b from-yellow-300 to-yellow-600 hover:from-yellow-200 hover:to-yellow-500 text-black font-black text-center uppercase tracking-wider py-2 px-6 rounded-sm border border-yellow-250 transition-all cursor-pointer shadow-sm shadow-yellow-500/20 active:scale-98 text-xs"
        >
          Update
        </button>
      </div>
    </form>
  );
}

// 5. Rules Modal Component (with left pane list & right pane detail as shown in the screenshot)
interface RuleItem {
  text: string;
  isRed?: boolean;
}

interface RuleSection {
  title: string;
  items: RuleItem[];
}

const CATEGORIES_LIST = [
  'Football',
  'Horse Racing',
  'E Games',
  'Basketball',
  'MotoGP',
  'Chess',
  'Volleyball',
  'Ice Hockey',
  'Tennis',
  'Badminton',
  'Cycling',
  'Mixed Martial Arts',
  'Motorbikes',
  'Athletics',
  'Basketball 3X3',
  'Sumo',
  'Virtual sports',
  'Handball',
  'Cricket'
];

const SPORT_RULES: Record<string, RuleSection[]> = {
  football: [
    {
      title: 'bookmaker',
      items: [
        { text: 'If the match will not take place within 48 hours of the original kick-off time bets will be void.' },
        { text: 'If the selection is in a multiple bet or accumulator any refund must be requested before kick-off of the first leg of the multiple bet.', isRed: true },
        { text: 'Please note that games which have their kick-off altered well in advance to accommodate live TV, or to ease fixture congestion will not be classed as postponed.' },
        { text: 'If a match is forfeited or a team is given a walkover victory without the match having kicked off, then all bets will be void. Any subsequently awarded scoreline will not count for settlement purposes.', isRed: true },
        { text: 'Where a confirmed postponed match features as part of a multiple bet, the bet will stand on the remaining selections in the multiple.', isRed: true }
      ]
    },
    {
      title: 'match',
      items: [
        { text: "Match Odds :- All bets apply to the relevant full 'regular time' period including stoppage time. Any extra-time and/or penalty shoot-out is not included. For the cancellation of a goal, due to VAR, bets matched between the time of the goal being scored and the time at which the video assistant referee finishes the review will be voided. For the cancellation of a red card, due to VAR, bets matched after the time at which the video assistant referee commences the review will be voided." },
        { text: 'Under_Over Goals :- In the event of a match starting but not being completed, all bets will be void, unless the specific market outcome is already determined.' },
        { text: '1st Period Winner :- Bets will be void if the match is abandoned before half-time.' },
        { text: 'Next Goal :- Own goals count to the side credited with the goal.' },
        { text: 'Draw No Bet :- Predict which team will be the winner. In case of a draw, all bets will be void. If a game is abandoned, bets will be void.' },
        { text: 'Both Teams to Score :- Predict whether both teams will score at least one goal in the game. Own goals count towards the team credited with the goal.' }
      ]
    }
  ],
  cricket: [
    {
      title: 'match odds & betting rules',
      items: [
        { text: 'All match bets will be settled on the official results as published by the governing tournament body (such as ICC, BCCI, IPL match play rules).' },
        { text: 'If a match is scheduled to be played but is cancelled or postponed, all matched bets will be void unless the match is recommenced or played within 24 hours of the originally scheduled start time.', isRed: true },
        { text: 'Shortened Matches: If Duckworth-Lewis-Stern (DLS) method is applied to decide the official winner, all Match Odds markets will be settled according to that official result.' },
        { text: 'If a match is tied and no Super Over or bowl-out is played, or if the Super Over cannot be completed, then match bets will be settled as void or dead heat depending on tournament regulations.', isRed: true }
      ]
    },
    {
      title: 'fancy & session runs',
      items: [
        { text: 'Session / Fancy / Run betting requires the specified number of overs to be fully bowled for bets to stand. For example, 6 Over Session Runs require a full 6 overs to be completed, otherwise bets are void (unless the targeted outcome was already mathematically determined).' },
        { text: 'If a batsman retires hurt, all session markets in relation to their individual scores, partnerships, or boundaries will stay active until they are officially declared out or the innings ends.' },
        { text: 'In rain-degraded games, if the overs are reduced before the completion of the respective session, all fantasy and session markets that haven\'t reached natural completion are declared void.', isRed: true }
      ]
    }
  ],
  'horse racing': [
    {
      title: 'races & winners',
      items: [
        { text: 'All horse race bets are settled on the official \'Weighed-In\' statement of the course and podium results.' },
        { text: 'If a selected horse is withdrawn or declared a non-runner before the start of the race, all standard bets on that horse will be declared void and stakes refunded instantly.', isRed: true },
        { text: 'Rule 4 Deductions: If a horse is withdrawn from a race, a deduction rule may be applied to winnings of other runners based on the withdrawn horse\'s starting prices.' }
      ]
    },
    {
      title: 'abandonment',
      items: [
        { text: 'If a race meeting is abandoned, postponed, or rescheduled to a different day, all bets on those races are declared void and stakes are returned automatically.', isRed: true },
        { text: 'Dead Heat: In the event of a dead heat for first place, the stake money is split proportionally among the horses finishing tied, and paid out at the full matched odds.' }
      ]
    }
  ],
  tennis: [
    {
      title: 'match rules & retirements',
      items: [
        { text: 'If a tennis player retires or is disqualified during a match, match betting markets will stand provided that at least one full set was successfully completed. If not, all match betting is voided.', isRed: true },
        { text: 'For other markets like Set Betting, Game Handicap, or Total Games, in the event of retirement, all matched bets are voided unless the market has already reached its definitive outcome.' }
      ]
    },
    {
      title: 'postponement',
      items: [
        { text: 'Any delays due to rain, light deficiency, schedule changes, or surface change (e.g. from clay to hard court) will not affect the validity of existing bets. Bets will remain valid until the tournament resumes and officially finishes.' }
      ]
    }
  ],
  basketball: [
    {
      title: 'overtime & regular play',
      items: [
        { text: 'Unless stated otherwise, all match results and bets include overtime periods if played.' },
        { text: 'In the event of a game finishing in a tie and no overtime is played, all Money Line (match winner) matched bets will be declared void.', isRed: true },
        { text: 'The game must run for at least 35 minutes (NBA) or 40 minutes (FIBA) for bets to be considered active, otherwise bets are voided.' }
      ]
    }
  ],
  general: [
    {
      title: 'general game rules',
      items: [
        { text: 'All standard matched bets are settled strictly in accordance with official tournament guidelines and verified sports data feeds.' },
        { text: 'If a match or tournament is cancelled, postponed, or abandoned, bets will be refunded within 24 hours of scheduled completion if the match is not played to its official conclusion.', isRed: true },
        { text: 'Where obvious errors are made regarding odds, dates, or match data entry, the company reserves the right to void impacted bets and return stakes.' }
      ]
    }
  ]
};

function RulesTab({ onClose }: { onClose: () => void }) {
  const [selectedCategory, setSelectedCategory] = useState('Football');

  // Find rules or fallback to general
  const normalizedKey = selectedCategory.toLowerCase();
  const rules = SPORT_RULES[normalizedKey] || SPORT_RULES.general;

  return (
    <div className="flex h-full select-none text-[#222]">
      {/* 2-Column Split Layout matching screenshots */}
      
      {/* Left Pane - Categories List with border-right and grey backgrounds */}
      <div className="w-1/3 sm:w-52 bg-[#e0e0e0] flex-none overflow-y-auto border-r border-gray-300 flex flex-col font-sans">
        {CATEGORIES_LIST.map((sport) => {
          const isActive = sport === selectedCategory;
          return (
            <button
              key={sport}
              onClick={() => setSelectedCategory(sport)}
              className={`w-full py-2.5 px-3 md:px-5 font-bold text-center text-xs border-b border-gray-300/80 cursor-pointer uppercase transition-all whitespace-nowrap overflow-hidden text-ellipsis ${
                isActive
                  ? 'bg-[#eb9d49] text-white shadow-inner border-r-[3px] border-r-orange-700'
                  : 'bg-[#cccccc] text-gray-800 hover:bg-gray-300'
              }`}
            >
              {sport}
            </button>
          );
        })}
      </div>

      {/* Right Pane - Sport Rules description scrolling pane */}
      <div className="flex-1 bg-white flex flex-col md:max-h-[65vh] min-h-[500px]">
        {/* Main scrollable body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col space-y-5 font-sans">
          
          {rules.map((section, secIdx) => (
            <div key={secIdx} className="flex flex-col space-y-3">
              {/* Category Title Header black bar matching screenshot */}
              <div className="bg-[#000000] text-white font-extrabold text-xs sm:text-[13px] px-3.5 py-2 uppercase tracking-wider rounded-xs flex items-center select-all">
                {section.title}
              </div>

              {/* Items List Box with light white / grey boxes */}
              <div className="flex flex-col divide-y divide-gray-200 border border-gray-200 rounded-sm bg-white overflow-hidden shadow-xs">
                {section.items.map((item, itemIdx) => (
                  <div 
                    key={itemIdx} 
                    className={`p-3 text-[11px] sm:text-xs leading-relaxed font-semibold ${
                      item.isRed 
                        ? 'text-red-600 font-bold bg-red-50/20' 
                        : 'text-gray-700'
                    }`}
                  >
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          ))}
          
        </div>

        {/* Footer Area with red Close button in bottom-right */}
        <div className="flex justify-end p-4 border-t border-gray-100 bg-gray-50 flex-none gap-2">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#c02026] hover:bg-red-800 text-white font-extrabold uppercase py-1.5 px-5 rounded-sm border border-red-800 tracking-wider shadow-sm transition-all text-xs cursor-pointer active:scale-97"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
