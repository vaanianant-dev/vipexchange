import { useState } from 'react';
import { matchesData, casinoGames } from '../data';
import { Tv, Lock, Dice5, AlertCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const sportsNav = [
  'Cricket', 'Football', 'Tennis', 'Table Tennis', 'Esoccer', 
  'Horse Racing', 'Greyhound Racing', 'Basketball', 'Wrestling', 
  'Volleyball', 'Badminton', 'Snooker'
];

export default function MainContent() {
  const { isLoggedIn, buttonValues, placeBet, balance } = useApp();
  const [activeSport, setActiveSport] = useState<string>('CRICKET');
  
  // Active bet slip state
  const [activeSlip, setActiveSlip] = useState<{
    matchId: string;
    matchName: string;
    sport: string;
    outcome: string;
    odds: number;
    type: 'back' | 'lay';
  } | null>(null);

  const [stakeValue, setStakeValue] = useState<number>(100);
  const [betSuccess, setBetSuccess] = useState<string | null>(null);
  const [betError, setBetError] = useState<string | null>(null);

  const displayedMatches = matchesData.filter(match => match.sport.toUpperCase() === activeSport.toUpperCase());

  // Parses the outcome name safely (either home vs away, or defaults)
  const getOutcomeName = (matchName: string, type: 'home' | 'draw' | 'away'): string => {
    if (type === 'draw') return 'The Draw';
    const parts = matchName.split(/ v | vs /i);
    if (parts.length >= 2) {
      return type === 'home' ? parts[0].trim() : parts[1].trim();
    }
    return type === 'home' ? 'Home Advantage' : 'Away Advantage';
  };

  const handlePlaceBetSubmit = () => {
    setBetError(null);
    setBetSuccess(null);

    if (!isLoggedIn) {
      setBetError('You must be logged in to place a demo bet.');
      return;
    }

    if (stakeValue <= 0) {
      setBetError('Please enter a valid stake amount.');
      return;
    }

    if (balance < stakeValue) {
      setBetError(`Insufficient balance. Your demo balance is ${balance}.`);
      return;
    }

    // Attempt placing bet
    const ok = placeBet(
      activeSlip!.matchId,
      activeSlip!.matchName,
      activeSlip!.sport,
      activeSlip!.outcome,
      activeSlip!.odds,
      stakeValue,
      activeSlip!.type
    );

    if (ok) {
      setBetSuccess('✓ Bet Placed Successfully!');
      setTimeout(() => {
        setBetSuccess(null);
        setActiveSlip(null);
      }, 1200);
    } else {
      setBetError('Failed to place bet. Please verify account balance.');
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white select-none">
      {/* Top Banner Ticker Area */}
      <div className="bg-[#1a1a1a] text-white flex space-x-2 p-1.5 overflow-x-auto whitespace-nowrap scrollbar-hide text-xs font-semibold shadow-inner border-b-2 border-black">
        <div className="flex items-center space-x-2 bg-[#2a2a2a] px-2 py-0.5 rounded cursor-pointer hover:bg-[#333] transition animate-blink">
          <span className="text-gray-400">⚽</span>
          <span>FIFA WORLD CUP - WINNER ...</span>
        </div>
        <div className="flex items-center space-x-2 bg-[#2a2a2a] px-2 py-0.5 rounded cursor-pointer hover:bg-[#333] transition animate-blink">
          <span className="text-green-500">🏏</span>
          <span>Mumbai Indians v Rajasthan ...</span>
        </div>
        <div className="flex items-center space-x-2 bg-[#2a2a2a] px-2 py-0.5 rounded cursor-pointer hover:bg-[#333] transition animate-blink">
          <span className="text-green-500">🏏</span>
          <span>Kolkata Knight Riders v Delhi...</span>
        </div>
      </div>

      {/* Desktop Sports Navigation Tabs */}
      <div className="hidden lg:flex bg-[#e4e4e4] border-b border-gray-400 overflow-x-auto whitespace-nowrap shadow-sm select-none">
        {sportsNav.map((sport) => {
          const isActive = activeSport.toUpperCase() === sport.toUpperCase();
          return (
            <div 
              key={sport} 
              onClick={() => {
                setActiveSport(sport.toUpperCase());
                setActiveSlip(null);
              }}
              className={`px-4 py-2.5 text-[13px] font-bold border-r border-gray-300 cursor-pointer hover:bg-gray-300 transition-colors ${isActive ? 'bg-black text-white hover:bg-gray-800 border-black' : 'text-gray-800'}`}
            >
              {sport}
            </div>
          );
        })}
      </div>

      {/* Mobile Category Nav */}
      <div className="lg:hidden flex bg-gradient-to-r from-red-800 via-red-600 to-red-800 text-white text-xs font-extrabold whitespace-nowrap overflow-x-auto py-2.5 border-b border-yellow-500 shadow-[0_2px_10px_rgba(234,179,8,0.2)]">
         <div className="pl-2"></div>
         {['CRASH', 'SPORTS', 'OUR CASINO', 'LIVE CASINO', 'SLOTS', 'FANTASY'].map((cat, i) => (
           <div key={cat} className="flex items-center">
             <span className="px-3 cursor-pointer hover:text-yellow-400 hover:drop-shadow-[0_0_5px_rgba(234,179,8,0.8)] transition-all drop-shadow-sm">{cat}</span>
             {i < 5 && <span className="text-yellow-500/50 flex items-center justify-center">|</span>}
           </div>
         ))}
         <div className="pr-2"></div>
      </div>
      
      {/* Mobile Sports Nav with Icons */}
      <div className="lg:hidden flex bg-gradient-to-b from-gray-900 to-black text-white text-[10px] sm:text-xs font-bold overflow-x-auto whitespace-nowrap pt-2 pb-2 shadow-inner">
         {[
           { name: 'CRICKET', icon: '🏏' },
           { name: 'FOOTBALL', icon: '⚽' },
           { name: 'TENNIS', icon: '🎾' },
           { name: 'TABLE TENNIS', icon: '🏓' },
           { name: 'ESOCCER', icon: '🎮' },
         ].map(s => {
           const isActive = activeSport === s.name;
           return (
             <div 
               key={s.name} 
               onClick={() => {
                 setActiveSport(s.name);
                 setActiveSlip(null);
               }} 
               className={`flex flex-col flex-1 min-w-[76px] items-center justify-center cursor-pointer hover:text-yellow-400 transition-colors border-b-2 ${isActive ? 'border-yellow-500 text-yellow-400' : 'border-transparent hover:border-yellow-500 text-gray-300'} relative`}
             >
                <span className="text-xl sm:text-2xl mb-1 filter drop-shadow">{s.icon}</span>
                <span className="tracking-tight uppercase">{s.name}</span>
             </div>
           );
         })}
      </div>
      
      {/* Main Table area */}
      <div className="flex-1 bg-[#f5f5f5]">
        {/* Desktop Matches Table */}
        <div className="hidden lg:block w-full overflow-x-auto border-b border-gray-300 bg-white">
          <div className="min-w-[800px]">
            {/* Table Header */}
            <div className="grid grid-cols-12 bg-[#dedede] text-[#333] text-xs font-extrabold py-2 border-b border-gray-400 shadow-sm">
              <div className="col-span-6 px-3 flex items-center">Game</div>
              <div className="col-span-2 text-center border-l border-gray-300">1 (Back/Lay)</div>
              <div className="col-span-2 text-center border-l border-gray-300">X (Back/Lay)</div>
              <div className="col-span-2 text-center border-l border-gray-300">2 (Back/Lay)</div>
            </div>

            {/* Table Rows */}
            {displayedMatches.length === 0 ? (
              <div className="py-12 text-center text-gray-400 italic text-sm">
                No active matches found for {activeSport}.
              </div>
            ) : (
              displayedMatches.map((match) => (
                <div key={match.id} className="grid grid-cols-12 border-b border-gray-200 hover:bg-neutral-50/70 transition-colors text-[13px] items-center group">
                  <div className="col-span-6 px-3 py-2 flex items-center justify-between">
                    <div className="flex flex-col max-w-[80%]">
                      <span className="font-bold text-gray-800 truncate cursor-pointer hover:text-red-700 transition-colors" title={match.name}>{match.name}</span>
                      {match.date && <span className="text-gray-500 text-[10px] mt-0.5 font-medium">{match.date}</span>}
                    </div>
                    {/* Icons Area */}
                    <div className="flex items-center space-x-2 text-gray-500 ml-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 shadow-sm"></div>
                      {match.icons.includes('tv') && <Tv className="w-3.5 h-3.5 text-gray-700" />}
                      {match.icons.includes('f') && <span className="font-bold text-gray-800 text-[11px]">f</span>}
                      {match.icons.includes('BM') && <span className="font-bold text-gray-800 text-[11px]">BM</span>}
                      {match.icons.includes('e') && <span className="bg-gray-300 px-1 py-0.5 rounded-sm text-[9px] font-bold text-gray-700 shadow-inner">e</span>}
                      {match.icons.includes('dice') && <Dice5 className="w-3.5 h-3.5 text-red-500" />}
                    </div>
                  </div>

                  {/* Odds Columns */}
                  {match.isLocked ? (
                    <>
                      <div className="col-span-2 h-full"><LockedOddsBox /></div>
                      <div className="col-span-2 h-full"><LockedOddsBox color="blue" /></div>
                      <div className="col-span-2 h-full"><LockedOddsBox /></div>
                    </>
                  ) : (
                    <>
                       <div className="col-span-2 h-full">
                         <OddsBox 
                           back={match.odds.home.back} 
                           lay={match.odds.home.lay} 
                           onClickBack={() => {
                             setActiveSlip({
                               matchId: match.id,
                               matchName: match.name,
                               sport: match.sport,
                               outcome: getOutcomeName(match.name, 'home'),
                               odds: parseFloat(match.odds.home.back || '1.0'),
                               type: 'back'
                             });
                             setStakeValue(buttonValues[0]);
                             setBetError(null);
                             setBetSuccess(null);
                           }}
                           onClickLay={() => {
                             setActiveSlip({
                               matchId: match.id,
                               matchName: match.name,
                               sport: match.sport,
                               outcome: getOutcomeName(match.name, 'home'),
                               odds: parseFloat(match.odds.home.lay || '1.0'),
                               type: 'lay'
                             });
                             setStakeValue(buttonValues[0]);
                             setBetError(null);
                             setBetSuccess(null);
                           }}
                         />
                       </div>
                       <div className="col-span-2 h-full">
                         {match.odds.draw.back || match.odds.draw.lay ? (
                            <OddsBox 
                              back={match.odds.draw.back} 
                              lay={match.odds.draw.lay} 
                              onClickBack={() => {
                                setActiveSlip({
                                  matchId: match.id,
                                  matchName: match.name,
                                  sport: match.sport,
                                  outcome: getOutcomeName(match.name, 'draw'),
                                  odds: parseFloat(match.odds.draw.back || '1.0'),
                                  type: 'back'
                                });
                                setStakeValue(buttonValues[0]);
                                setBetError(null);
                                setBetSuccess(null);
                              }}
                              onClickLay={() => {
                                setActiveSlip({
                                  matchId: match.id,
                                  matchName: match.name,
                                  sport: match.sport,
                                  outcome: getOutcomeName(match.name, 'draw'),
                                  odds: parseFloat(match.odds.draw.lay || '1.0'),
                                  type: 'lay'
                                });
                                setStakeValue(buttonValues[0]);
                                setBetError(null);
                                setBetSuccess(null);
                              }}
                            />
                         ) : (
                            <div className="w-full h-full min-h-[46px] flex bg-[#f0f9ff]/30 border-r border-[#e0e0e0]"></div>
                         )}
                       </div>
                       <div className="col-span-2 h-full border-r border-gray-200">
                         <OddsBox 
                           back={match.odds.away.back} 
                           lay={match.odds.away.lay} 
                           onClickBack={() => {
                             setActiveSlip({
                               matchId: match.id,
                               matchName: match.name,
                               sport: match.sport,
                               outcome: getOutcomeName(match.name, 'away'),
                               odds: parseFloat(match.odds.away.back || '1.0'),
                               type: 'back'
                             });
                             setStakeValue(buttonValues[0]);
                             setBetError(null);
                             setBetSuccess(null);
                           }}
                           onClickLay={() => {
                             setActiveSlip({
                               matchId: match.id,
                               matchName: match.name,
                               sport: match.sport,
                               outcome: getOutcomeName(match.name, 'away'),
                               odds: parseFloat(match.odds.away.lay || '1.0'),
                               type: 'lay'
                             });
                             setStakeValue(buttonValues[0]);
                             setBetError(null);
                             setBetSuccess(null);
                           }}
                         />
                       </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Mobile Matches Cards */}
        <div className="block lg:hidden w-full bg-[#f2f2f2]">
          {displayedMatches.length === 0 ? (
            <div className="py-8 text-center text-gray-400 italic text-xs bg-white">
              No active matches found.
            </div>
          ) : (
            displayedMatches.map((match) => (
              <div key={`m-${match.id}`} className="bg-white border-b border-gray-300 mb-1.5 shadow-sm">
                <div className="px-3 pt-2 pb-1.5 flex flex-col">
                  <span className="font-extrabold text-[13px] text-gray-900 break-words leading-tight">{match.name}</span>
                  {match.date && <span className="text-gray-500 text-[10px] mb-1.5 font-semibold mt-0.5">{match.date}</span>}
                </div>
                
                <div className="grid grid-cols-3 text-center text-[10px] font-black text-gray-600 bg-[#f8f9fa] py-1 border-t border-gray-100 uppercase tracking-widest leading-none">
                  <div>1</div>
                  <div>X</div>
                  <div>2</div>
                </div>

                <div className="grid grid-cols-3 h-[42px] border-t border-gray-200">
                  {match.isLocked ? (
                    <>
                      <LockedOddsBox />
                      <LockedOddsBox color="blue" />
                      <LockedOddsBox />
                    </>
                  ) : (
                    <>
                      <OddsBox 
                        back={match.odds.home.back} 
                        lay={match.odds.home.lay} 
                        onClickBack={() => {
                          setActiveSlip({
                            matchId: match.id,
                            matchName: match.name,
                            sport: match.sport,
                            outcome: getOutcomeName(match.name, 'home'),
                            odds: parseFloat(match.odds.home.back || '1.0'),
                            type: 'back'
                          });
                          setStakeValue(buttonValues[0]);
                          setBetError(null);
                          setBetSuccess(null);
                        }}
                        onClickLay={() => {
                          setActiveSlip({
                            matchId: match.id,
                            matchName: match.name,
                            sport: match.sport,
                            outcome: getOutcomeName(match.name, 'home'),
                            odds: parseFloat(match.odds.home.lay || '1.0'),
                            type: 'lay'
                          });
                          setStakeValue(buttonValues[0]);
                          setBetError(null);
                          setBetSuccess(null);
                        }}
                      />
                      {match.odds.draw.back || match.odds.draw.lay ? (
                          <OddsBox 
                            back={match.odds.draw.back} 
                            lay={match.odds.draw.lay} 
                            onClickBack={() => {
                              setActiveSlip({
                                matchId: match.id,
                                matchName: match.name,
                                sport: match.sport,
                                outcome: getOutcomeName(match.name, 'draw'),
                                odds: parseFloat(match.odds.draw.back || '1.0'),
                                type: 'back'
                              });
                              setStakeValue(buttonValues[0]);
                              setBetError(null);
                              setBetSuccess(null);
                            }}
                            onClickLay={() => {
                              setActiveSlip({
                                matchId: match.id,
                                matchName: match.name,
                                sport: match.sport,
                                outcome: getOutcomeName(match.name, 'draw'),
                                odds: parseFloat(match.odds.draw.lay || '1.0'),
                                type: 'lay'
                              });
                              setStakeValue(buttonValues[0]);
                              setBetError(null);
                              setBetSuccess(null);
                            }}
                          />
                      ) : (
                          <div className="w-full h-full flex bg-[#f0f9ff]/30 border-r border-[#e0e0e0]"></div>
                      )}
                      <OddsBox 
                        back={match.odds.away.back} 
                        lay={match.odds.away.lay} 
                        onClickBack={() => {
                          setActiveSlip({
                            matchId: match.id,
                            matchName: match.name,
                            sport: match.sport,
                            outcome: getOutcomeName(match.name, 'away'),
                            odds: parseFloat(match.odds.away.back || '1.0'),
                            type: 'back'
                          });
                          setStakeValue(buttonValues[0]);
                          setBetError(null);
                          setBetSuccess(null);
                        }}
                        onClickLay={() => {
                          setActiveSlip({
                            matchId: match.id,
                            matchName: match.name,
                            sport: match.sport,
                            outcome: getOutcomeName(match.name, 'away'),
                            odds: parseFloat(match.odds.away.lay || '1.0'),
                            type: 'lay'
                          });
                          setStakeValue(buttonValues[0]);
                          setBetError(null);
                          setBetSuccess(null);
                        }}
                      />
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Casino Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-0 border-t-4 border-[#dedede] bg-black">
           {casinoGames.map((game) => (
             <div key={game.id} className="relative group cursor-pointer overflow-hidden border-[0.5px] border-gray-800 hover:border-yellow-400 hover:z-10 transition-colors aspect-square">
                <img src={game.imageUrl} alt={game.name} className="w-full h-full object-cover group-hover:scale-110 group-hover:brightness-110 transition-all duration-300" loading="lazy" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 backdrop-blur-sm">
                   <div className="flex flex-col items-center">
                      <span className="text-white text-xs font-bold mb-2 text-center drop-shadow-md">{game.name}</span>
                      <button className="bg-gradient-to-b from-yellow-300 to-yellow-600 text-black border border-yellow-200 text-xs font-extrabold px-4 py-1.5 rounded-sm shadow-[0_0_10px_rgba(234,179,8,0.5)] hover:scale-105 transition-transform uppercase tracking-wider cursor-pointer">Play</button>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Floating Bet Slip Dialog Box */}
      {activeSlip && (
        <div className="fixed bottom-4 right-4 z-40 w-80 bg-white border border-gray-300 rounded-md shadow-2xl overflow-hidden flex flex-col max-w-full animate-in slide-in-from-bottom-4 duration-200 border-t-4 border-t-red-800">
          {/* Header */}
          <div className={`px-3 py-2 text-white flex items-center justify-between ${activeSlip.type === 'back' ? 'bg-[#72bbff] text-gray-900 border-b border-[#5aa8f0]' : 'bg-[#ffbaba] text-gray-900 border-b border-[#f0a6a6]'}`}>
            <span className="font-extrabold text-xs uppercase tracking-wide flex items-center gap-1.5">
              <span>Quick Slip ({activeSlip.type.toUpperCase()})</span>
            </span>
            <button 
              onClick={() => setActiveSlip(null)} 
              className="text-gray-900 hover:bg-black/10 p-1 rounded-full transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          {/* Bet Summary */}
          <div className="p-3 bg-gray-50 border-b border-gray-200">
            <div className="text-[10px] text-gray-500 font-extrabold uppercase">{activeSlip.sport}</div>
            <div className="font-black text-gray-800 text-[13px] mt-0.5 leading-tight">{activeSlip.matchName}</div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200/50">
              <span className="text-xs font-bold text-gray-700">Pick: <span className="font-black text-gray-950">{activeSlip.outcome}</span></span>
              <span className="text-xs font-black bg-white px-2 py-0.5 border border-gray-300 rounded">Odds: {activeSlip.odds}</span>
            </div>
          </div>

          {/* Stake Input and Button Quick Values */}
          <div className="p-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-gray-500 uppercase">Stake:</span>
              <input 
                type="number" 
                min="1"
                value={stakeValue}
                onChange={(e) => setStakeValue(Math.max(1, parseInt(e.target.value) || 0))}
                className="flex-1 px-2 py-1 border border-gray-300 rounded-sm text-sm font-extrabold text-right text-gray-800 bg-gray-50/50 focus:bg-white focus:outline-hidden focus:border-red-800"
              />
            </div>

            {/* Quick chips (connected live to AppContext button values) */}
            <div className="grid grid-cols-3 gap-1.5 mt-2.5">
              {buttonValues.map((chipVal) => (
                <button
                  key={chipVal}
                  type="button"
                  onClick={() => setStakeValue(chipVal)}
                  className="bg-gray-100 hover:bg-gray-200 border border-gray-300 py-1 rounded text-[11px] font-black text-gray-800 transition active:scale-95 cursor-pointer text-center"
                >
                  {chipVal}
                </button>
              ))}
            </div>

            {/* Potential profit/liability view */}
            <div className="mt-3 py-1.5 px-2 bg-yellow-50 rounded-sm border border-yellow-200 text-[11px] font-semibold text-yellow-800 flex justify-between">
              <span>{activeSlip.type === 'back' ? 'Potential Profit:' : 'Liability:'}</span>
              <span className="font-bold">
                {activeSlip.type === 'back' 
                  ? (stakeValue * (activeSlip.odds - 1)).toFixed(2)
                  : (stakeValue * (activeSlip.odds - 1)).toFixed(2)}
              </span>
            </div>

            {/* Response Alerts */}
            {betError && (
              <div className="mt-3 p-2 bg-red-100 border border-red-200 text-red-800 text-[11px] font-bold rounded-sm flex items-center gap-1.5 leading-tight">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{betError}</span>
              </div>
            )}

            {betSuccess && (
              <div className="mt-3 p-2 bg-green-100 border border-green-200 text-green-800 text-[11px] font-bold rounded-sm text-center">
                {betSuccess}
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-2 mt-3 pt-2.5 border-t border-gray-200">
              <button
                type="button"
                onClick={() => setActiveSlip(null)}
                className="flex-1 py-1.5 text-xs font-bold border border-gray-300 text-gray-700 rounded-sm hover:bg-gray-100 transition uppercase cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePlaceBetSubmit}
                className="flex-1 py-1.5 text-xs font-black bg-gradient-to-b from-yellow-500 to-yellow-600 border border-yellow-300 text-black hover:brightness-105 active:scale-97 rounded-sm transition uppercase shadow-sm cursor-pointer"
              >
                Place Bet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OddsBox({ 
  back, 
  lay, 
  onClickBack, 
  onClickLay 
}: { 
  back?: string; 
  lay?: string; 
  onClickBack: () => void; 
  onClickLay: () => void; 
}) {
  return (
    <div className="flex w-full h-full min-h-[46px] text-center font-bold border-r border-[#e0e0e0] leading-none select-none">
      <div 
        onClick={back ? onClickBack : undefined}
        className={`flex-1 flex flex-col justify-center items-center bg-[#72bbff] hover:bg-[#5aa8f0] transition-colors text-gray-900 border-r border-white ${back ? 'cursor-pointer' : 'cursor-default opacity-50'}`}
      >
        <span className="font-extrabold text-xs sm:text-[13px]">{back || '-'}</span>
        <span className="text-[10px] text-gray-800/60 font-semibold mt-0.5">Back</span>
      </div>
      <div 
        onClick={lay ? onClickLay : undefined}
        className={`flex-1 flex flex-col justify-center items-center bg-[#ffbaba] hover:bg-[#f0a6a6] transition-colors text-gray-900 ${lay ? 'cursor-pointer' : 'cursor-default opacity-50'}`}
      >
        <span className="font-extrabold text-xs sm:text-[13px]">{lay || '-'}</span>
        <span className="text-[10px] text-gray-800/60 font-semibold mt-0.5">Lay</span>
      </div>
    </div>
  );
}

function LockedOddsBox({ color = "dark" }: { color?: "dark" | "blue" }) {
  const bgClass = color === "blue" ? "bg-[#72bbff] opacity-40 border-r border-[#e0e0e0]" : "bg-[#5e6673] border-r border-gray-600";
  const iconColor = color === "blue" ? "text-gray-800" : "text-white";
  return (
     <div className={`flex w-full h-full min-h-[46px] text-center ${bgClass}`}>
      <div className={`flex-1 flex justify-center items-center ${color === "dark" ? 'border-r border-gray-600' : 'border-r border-white/50'}`}>
        <Lock className={`w-3.5 h-3.5 ${iconColor}`} />
      </div>
      <div className="flex-1 flex justify-center items-center">
        <span className={color === "dark" ? "text-gray-400" : "text-gray-600"}>-</span>
      </div>
    </div>
  );
}
