import { Home, ChevronDown, Search } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function Header({ toggleSidebar }: { toggleSidebar?: () => void }) {
  const { isLoggedIn, login, logout, balance, exposure, setActiveModal } = useApp();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOptionClick = (modalType: 'account_statement' | 'current_bet' | 'casino_results' | 'set_button_values' | 'rules' | 'sign_out') => {
    setDropdownOpen(false);
    if (modalType === 'sign_out') {
      logout();
    } else {
      setActiveModal(modalType);
    }
  };

  return (
    <div className="w-full text-white flex flex-col font-sans">
      {/* Top Header */}
      <div className="flex items-center justify-between p-1.5 xs:p-2 lg:px-4 bg-gradient-to-r from-red-800 via-red-600 to-red-800 text-white border-b border-yellow-500 shadow-[0_4px_15px_rgba(234,179,8,0.2)] z-10 relative">
        <div className="flex items-center space-x-0.5 min-[360px]:space-x-1 sm:space-x-2">
          {toggleSidebar && (
            <button className="p-1 hover:bg-black/20 text-yellow-500 rounded transition hidden lg:block" onClick={toggleSidebar}>
              <Home className="w-6 h-6" />
            </button>
          )}
          <a href="#" className="p-0.5 sm:p-1 lg:hidden text-yellow-500 rounded flex items-center justify-center">
            <Home className="w-4.5 h-4.5 sm:w-6 h-6" />
          </a>
          <div className="flex items-baseline cursor-pointer drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
            <span className="text-[11px] min-[350px]:text-[13px] min-[400px]:text-base sm:text-xl md:text-3xl font-extrabold italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 via-yellow-400 to-yellow-600">
              VIPEXCHANGE
            </span>
            <span className="text-[11px] min-[350px]:text-[13px] min-[400px]:text-base sm:text-xl md:text-3xl font-extrabold italic tracking-tighter text-white ml-[1px]">
              247
            </span>
          </div>
        </div>
        
        {/* Marquee area for desktop */}
        <div className="hidden lg:flex flex-1 mx-8 overflow-hidden items-center text-sm font-medium italic text-yellow-100">
          <marquee scrollamount="5" className="w-full">
             The Game Begins Now!  The ultimate cricket celebration returns... Play responsibly.
          </marquee>
        </div>

        {isLoggedIn ? (
          <div className="flex items-center space-x-1 min-[360px]:space-x-2 sm:space-x-4 select-none" ref={dropdownRef}>
            {/* Rules Button with yellow magnifying glass matching screenshots */}
            <button 
              onClick={() => setActiveModal('rules')}
              className="flex items-center gap-0.5 sm:gap-1.5 text-[9px] min-[350px]:text-[10.5px] sm:text-xs font-black uppercase text-white hover:text-yellow-300 transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 stroke-[3px]" />
              <span className="tracking-wider select-none">Rules</span>
            </button>

            {/* Balance and Exposure */}
            <div className="flex flex-col text-right pr-1 sm:pr-3 border-r border-white/20 select-none">
              <div className="text-[8.5px] min-[350px]:text-[10px] sm:text-xs font-bold text-gray-300 flex items-center justify-end gap-0.5 sm:gap-1">
                <span>Balance:</span>
                <span className="font-black text-yellow-400 text-[10px] min-[350px]:text-xs sm:text-[13px]">{balance}</span>
              </div>
              <div className="text-[8.5px] min-[350px]:text-[10px] sm:text-xs font-bold text-gray-300 -mt-0.5 flex items-center justify-end gap-0.5 sm:gap-1">
                <span>Exp:</span>
                <span className="font-black text-red-400 text-[10px] min-[350px]:text-xs sm:text-[13px]">{exposure}</span>
              </div>
            </div>

            {/* Demo Dropdown Trigger */}
            <div className="relative">
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-0.5 sm:space-x-1.5 bg-gradient-to-b from-yellow-300 to-yellow-600 hover:from-yellow-200 hover:to-yellow-500 text-black border border-yellow-200 px-1.5 min-[350px]:px-2 sm:px-4 py-1 sm:py-1.5 text-[9.5px] min-[350px]:text-[11px] sm:text-xs font-black uppercase rounded-[2px] shadow-[0_0_10px_rgba(234,179,8,0.5)] active:scale-95 transition cursor-pointer"
              >
                <span>Demo</span>
                <ChevronDown className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-black stroke-[3px] transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Options */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 sm:w-56 bg-white border border-gray-200 rounded-md shadow-2xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150 border-t-4 border-t-yellow-500">
                  <button 
                    onClick={() => handleOptionClick('account_statement')}
                    className="w-full text-left px-4 py-2.5 text-xs sm:text-sm text-gray-800 font-bold hover:bg-gray-100 hover:text-red-800 border-b border-gray-100 transition flex items-center justify-between cursor-pointer"
                  >
                    <span>Account Statement</span>
                  </button>
                  <button 
                    onClick={() => handleOptionClick('current_bet')}
                    className="w-full text-left px-4 py-2.5 text-xs sm:text-sm text-gray-800 font-bold hover:bg-gray-100 hover:text-red-800 border-b border-gray-100 transition flex items-center justify-between cursor-pointer"
                  >
                    <span>Current Bet</span>
                  </button>
                  <button 
                    onClick={() => handleOptionClick('casino_results')}
                    className="w-full text-left px-4 py-2.5 text-xs sm:text-sm text-gray-800 font-bold hover:bg-gray-100 hover:text-red-800 border-b border-gray-100 transition flex items-center justify-between cursor-pointer"
                  >
                    <span>Casino Results</span>
                  </button>
                  <button 
                    onClick={() => handleOptionClick('rules')}
                    className="w-full text-left px-4 py-2.5 text-xs sm:text-sm text-gray-800 font-bold hover:bg-gray-100 hover:text-red-800 border-b border-gray-100 transition flex items-center justify-between cursor-pointer"
                  >
                    <span>Rules</span>
                  </button>
                  <button 
                    onClick={() => handleOptionClick('set_button_values')}
                    className="w-full text-left px-4 py-2.5 text-xs sm:text-sm text-gray-800 font-bold hover:bg-gray-100 hover:text-red-800 border-b border-gray-100 transition flex items-center justify-between cursor-pointer"
                  >
                    <span>Set Button Values</span>
                  </button>
                  <button 
                    onClick={() => handleOptionClick('sign_out')}
                    className="w-full text-left px-4 py-2.5 text-xs sm:text-sm text-red-600 font-black hover:bg-red-50 transition flex items-center justify-between cursor-pointer"
                  >
                    <span>SignOut</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex space-x-1 sm:space-x-2">
            <button 
              onClick={login}
              className="bg-black text-transparent bg-clip-text bg-gradient-to-br from-yellow-200 to-yellow-500 border border-yellow-500 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs md:text-sm font-bold uppercase rounded-sm hover:opacity-80 transition shadow-[0_0_8px_rgba(234,179,8,0.4)] cursor-pointer"
            >
              Demo
            </button>
            <button 
              onClick={login} 
              className="bg-gradient-to-b from-yellow-300 to-yellow-600 hover:from-yellow-250 hover:to-yellow-550 text-black border border-yellow-200 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs md:text-sm font-bold uppercase rounded-sm hover:opacity-90 transition shadow-[0_0_8px_rgba(234,179,8,0.6)] cursor-pointer"
            >
              Login
            </button>
            <button 
              onClick={login} 
              className="bg-black text-transparent bg-clip-text bg-gradient-to-br from-yellow-200 to-yellow-500 border border-yellow-500 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs md:text-sm font-bold uppercase rounded-sm hover:opacity-80 transition shadow-[0_0_8px_rgba(234,179,8,0.4)] cursor-pointer"
            >
              Register
            </button>
          </div>
        )}
      </div>

      {/* Marquee area for mobile */}
      <div className="lg:hidden flex w-full bg-gradient-to-r from-[#ffe4ca] to-[#ffcf9e] text-[#b35e16] border-b border-yellow-500/30">
        <marquee scrollamount="4" className="w-full py-1 text-xs font-bold italic flex items-center">
            🏏 The ultimate cricket celebration returns... 📺 🔥 IPL 2026 is Streaming Live!
        </marquee>
      </div>

      {/* Navigation Bar (Desktop Only) */}
      <div className="hidden lg:block bg-[#111] px-2 lg:px-4 py-2.5 overflow-x-auto whitespace-nowrap scrollbar-hide shadow-[inset_0_-2px_4px_rgba(0,0,0,0.6)] border-b border-yellow-600/30">
        <nav className="flex space-x-6 text-sm font-bold uppercase tracking-wide text-white items-center">
          <a href="#" className="hover:text-yellow-400 transition-colors">Home</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Cricket</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Tennis</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Football</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Table Tennis</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Baccarat</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">32 Cards</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Teenpatti</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Poker</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Lucky 7</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Crash</a>
        </nav>
      </div>
    </div>
  );
}
