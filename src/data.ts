import { CasinoGame, MatchData, SidebarCategory } from './types';

export const casinoGames: CasinoGame[] = Array.from({ length: 40 }).map((_, i) => ({
  id: `game-${i}`,
  name: `Casino Game ${i + 1}`,
  imageUrl: `https://picsum.photos/seed/casino${i + 100}/300/300`
}));

export const sidebarData: SidebarCategory[] = [
  {
    title: 'Racing Sports',
    items: [
      { name: 'Horse Racing' },
      { name: 'Greyhound Racing' },
    ],
  },
  {
    title: 'Others',
    items: [
      { name: 'Our Casino' },
      { name: 'Our VIP Casino' },
      { name: 'Our Premium Casino' },
      { name: 'Our Virtual' },
      { name: 'Live Casino' },
      { name: 'Slot Game' },
      { name: 'Fantasy Game' },
    ],
  },
  {
    title: 'All Sports',
    items: [
      {
        name: 'Politics',
        subItems: ['Assembly Election 2026']
      },
      {
        name: 'Cricket',
        isOpen: true,
        subItems: [
          'Womens T20 Blast',
          'T20 Blast',
          'Womens T20 Blast Div 2',
          'Indian Premier League',
          'Dim Cricket League (1 over)',
          'T10 XI',
          'Virtual Cricket League',
          'T5 XI',
          'Test Matches',
        ],
      },
      {
        name: 'Football',
        subItems: [
          { name: 'SOUTH AMERICA Copa Libertadores', subItems: [] },
          { name: 'ISRAEL STATE CUP - FINAL', subItems: [] },
          { name: 'UEFA CHAMPIONS LEAGUE - WINNER 2025/26', subItems: [] },
          { name: 'SPAIN Liga F Women', subItems: [] },
          { name: 'SIERRA LEONE Premier League', subItems: [] },
          { name: 'NORWAY Division 3', subItems: [] },
          { name: 'ARGENTINA Torneo Promocional Amateur', subItems: [] },
          { name: 'PORTUGAL Liga Revelacao U23', subItems: [] },
          { name: 'SOUTH AMERICA Copa Sudamericana', subItems: [] },
          { name: 'BRAZIL Campeonato Carioca B1 U20', subItems: [] },
          { name: 'CHINA League Two', subItems: [] },
          { name: 'FINLAND Suomen Cup', subItems: [] },
          { name: 'HONDURAS Reserve League', subItems: [] },
          { name: 'USA USL W- League Women', subItems: [] },
          { name: 'BRAZIL Serie D', subItems: [] },
          { name: 'BOSNIA AND HERZEGOVINA WWIN Liga BiH', subItems: [] },
          { name: 'TURKEY U19 League', subItems: [] },
          { name: 'BHUTAN Premier League', subItems: [] },
          { name: 'BARBADOS Premier League', subItems: [] },
          { name: 'ARGENTINA Reserve League', subItems: [] },
          { name: 'IRELAND National League Women', subItems: [] },
          { name: 'NORWAY Toppserien Women', subItems: [] },
          { name: 'COLOMBIA Copa Colombia', subItems: [] },
          { name: 'ARMENIA Premier League', subItems: [] },
          { name: 'LATVIA Virsliga', subItems: [] },
          { name: 'ARGENTINA Primera B', subItems: [] },
          { name: 'UEFA CONFERENCE LEAGUE - WINNER 2025/26', subItems: [] },
          { name: 'FRANCE Ligue 1', subItems: [] },
          { name: 'USA USL League Two', subItems: [] },
          { name: 'SWEDEN Svenska Cupen', subItems: [] },
          { name: 'ICELAND Besta deild karla', subItems: [] },
          { name: 'SOUTH AFRICA Premiership', subItems: [] },
          { name: 'LATVIA Nakotnes Liga', subItems: [] },
          { name: 'BRAZIL Goiano U20', subItems: [] },
          { name: 'AUSTRALIA Queensland Premier League Women', subItems: [] },
          { name: 'NORWAY U19 Elite League', subItems: [] },
          { name: 'EUROPE CHAMPIONS LEAGUE - FINAL', subItems: [] },
          { name: 'EUROPE CONFERENCE LEAGUE - FINAL', subItems: [] },
          { name: 'ICELAND 5. Deild', subItems: [] },
          { name: 'WORLD Friendly International', subItems: [] },
          { name: 'CZECH REPUBLIC Chance Liga', subItems: [] },
          { name: 'BRAZIL Brasileiro U20', subItems: [] },
          { name: 'GERMANY 2. Bundesliga', subItems: [] },
          { name: 'TANZANIA Ligi Kuu Bara', subItems: [] },
          { name: 'PERU Liga Women', subItems: [] },
          { name: 'SWEDEN Superettan', subItems: [] },
          { name: 'FIFA WORLD CUP - WINNER 2026', subItems: [] },
          { name: 'AUSTRALIA Australia Cup', subItems: [] },
          { name: 'ETHIOPIA Cup Semi-finals', subItems: [] },
          { name: 'BRAZIL Campeonato Goiano 2 U20', subItems: [] },
          { name: 'UKRAINE Persha Liga', subItems: [] },
          { name: 'UZBEKISTAN Uzbekistan Cup', subItems: [] }
        ]
      },
      {
        name: 'Tennis',
        subItems: [
          { name: 'UTR PRO TENNIS SERIES GOLD COAST', subItems: [] },
          { name: 'WTA - SINGLES FRENCH OPEN (FRANCE)', subItems: [] },
          { name: 'ATP - DOUBLES FRENCH OPEN (FRANCE)', subItems: [] },
          { name: 'ATP - SINGLES FRENCH OPEN (FRANCE)', subItems: [] },
          { name: 'CHALLENGER MEN - SINGLES VICENZA (ITALY)', subItems: [] },
          { name: 'FRENCH OPEN WOMEN 2026', subItems: [] },
          { name: 'CHALLENGER MEN - SINGLES KOSICE (SLOVAKIA)', subItems: [] },
          { name: 'CHALLENGER MEN - SINGLES LITTLE ROCK (USA)', subItems: [] },
          { name: 'WTA - DOUBLES FRENCH OPEN (FRANCE)', subItems: [] },
          { name: 'CHALLENGER MEN - SINGLES CENTURION (SOUTH AFRICA)', subItems: [] },
          { name: 'CHALLENGER MEN - SINGLES LITTLE ROCK (USA)', subItems: [] },
          { name: 'UTR PRO TENNIS SERIES GOLD COAST WOMEN', subItems: [] },
          { name: 'CHALLENGER MEN - SINGLES CHISINAU (MOLDOVA)', subItems: [] },
          { name: 'FRENCH OPEN MEN 2026', subItems: [] },
          { name: 'Testing', subItems: [] },
          { name: 'ITF MEN - DOUBLES M15 Luan (China)', subItems: [] },
        ]
      },
      { 
        name: 'Table Tennis', 
        subItems: [
          { name: 'MEN Setka Cup (World)', subItems: [] },
          { name: 'CZECH Liga Pro', subItems: [] },
          { name: 'Testing Game', subItems: [] }
        ] 
      },
      { name: 'Badminton', subItems: ['BWF World Tour'] },
      { 
        name: 'Esoccer', 
        subItems: [
          { name: 'ESoccer GT Leagues (E)', subItems: [] },
          { name: 'E-Soccer Battle - 8 mins play', subItems: [] }
        ] 
      },
      { name: 'Basketball', subItems: ['NBA', 'EuroLeague'] },
      { 
        name: 'Volleyball', 
        subItems: [
          { name: 'ITALY University League Women', subItems: [] },
          { name: 'CZECH REPUBLIC Regional League', subItems: [] },
          { name: 'ARGENTINA Division de Honor', subItems: [] },
          { name: 'LITHUANIA KTML', subItems: [] },
          { name: 'HUNGARY Regional League Women', subItems: [] }
        ] 
      },
      { name: 'Snooker', subItems: ['World Championship'] },
      { name: 'Ice Hockey', subItems: ['NHL'] },
      { name: 'E Games', subItems: ['Dota 2', 'CS:GO'] },
      { name: 'Futsal', subItems: ['World Cup'] },
      { name: 'Handball', subItems: ['Champions League'] },
      { name: 'Kabaddi', subItems: ['Pro Kabaddi'] },
      { name: 'Golf', subItems: ['PGA Tour'] },
      { name: 'Rugby League', subItems: ['Super League'] },
      { name: 'Boxing', subItems: ['Title Fights'] },
      { name: 'Beach Volleyball', subItems: ['FIVB Beach'] },
      { name: 'Mixed Martial Arts', subItems: ['UFC'] },
    ],
  },
];

export const matchesData: MatchData[] = [
  // Cricket matches
  {
    id: 'm1',
    name: 'Super Over2',
    sport: 'Cricket',
    isLocked: true,
    icons: ['tv', 'f', 'BM'],
    odds: {
      home: {}, draw: {}, away: {}
    }
  },
  {
    id: 'm2',
    name: 'Indian Premier League',
    sport: 'Cricket',
    date: '28/03/2026 19:30:00',
    isLocked: true,
    icons: ['f', 'BM'],
    odds: {
      home: {}, draw: {}, away: {}
    }
  },
  {
    id: 'm3',
    name: 'SNP XI v TKR XI',
    sport: 'Cricket',
    date: '24/05/2026 12:45:00',
    isLocked: true,
    icons: ['tv', 'f'],
    odds: {
      home: {}, draw: {}, away: {}
    }
  },
  {
    id: 'm4',
    name: 'Pakistan T10 v Sri Lanka T10',
    sport: 'Cricket',
    date: '24/05/2026 12:50:00',
    isLocked: true,
    icons: ['tv', 'f', 'dice'],
    odds: {
      home: {}, draw: {}, away: {}
    }
  },
  // Football matches
  {
    id: 'f1',
    name: 'Goal',
    sport: 'Football',
    isLocked: true,
    icons: ['tv'],
    odds: {
      home: {}, draw: {}, away: {}
    }
  },
  {
    id: 'f2',
    name: 'Yongin FC v Chungnam Asan',
    sport: 'Football',
    date: '24/05/2026 13:00:00',
    isLocked: false,
    icons: ['tv', 'BM'],
    odds: {
      home: { back: '2.86', lay: '3.1' },
      draw: { back: '2.84', lay: '3.1' },
      away: { back: '2.92', lay: '3' }
    }
  },
  {
    id: 'f3',
    name: 'Changchun Yatai v Shenzhen Juniors FC',
    sport: 'Football',
    date: '24/05/2026 13:00:00',
    isLocked: false,
    icons: ['tv'],
    odds: {
      home: { back: '17.5', lay: '21' },
      draw: { back: '7.8', lay: '8.4' },
      away: { back: '1.21', lay: '1.23' }
    }
  },
  {
    id: 'f4',
    name: 'Sunshine Coast Wanderers W - Brisbane O',
    sport: 'Football',
    date: '24/05/2026 14:00:00',
    isLocked: true,
    icons: ['tv'],
    odds: {
      home: {}, draw: {}, away: {}
    }
  },
  // Tennis matches
  {
    id: 't1',
    name: 'Cez Cretu v Alex Cozbinov',
    sport: 'Tennis',
    date: '24/05/2026 13:00:00',
    isLocked: false,
    icons: ['tv'],
    odds: {
      home: { back: '1.06', lay: '1.07' },
      draw: {},
      away: { back: '15', lay: '18' }
    }
  },
  {
    id: 't2',
    name: 'Au Ciocanu v Yevseyev',
    sport: 'Tennis',
    date: '24/05/2026 13:00:00',
    isLocked: false,
    icons: ['tv'],
    odds: {
      home: { back: '50', lay: '80' },
      draw: {},
      away: { back: '1.01' }
    }
  },
  {
    id: 't3',
    name: 'Da Uta v Dr Cazacu',
    sport: 'Tennis',
    date: '24/05/2026 13:00:00',
    isLocked: false,
    icons: ['tv'],
    odds: {
      home: { back: '1.7', lay: '1.71' },
      draw: {},
      away: { back: '2.4', lay: '2.44' }
    }
  },
  // Table Tennis matches
  {
    id: 'tt1',
    name: 'Roman Guliak - Tomas Hrabec',
    sport: 'Table Tennis',
    date: '24/05/2026 13:00:00',
    isLocked: true,
    icons: ['tv'],
    odds: {
      home: { back: '4.31', lay: '5.02' },
      draw: {},
      away: { back: '1.25', lay: '1.3' }
    }
  },
  {
    id: 'tt2',
    name: 'Petr Abraham - PetrHlina',
    sport: 'Table Tennis',
    date: '24/05/2026 13:01:00',
    isLocked: false,
    icons: ['tv'],
    odds: {
      home: { back: '1.62', lay: '1.69' },
      draw: {},
      away: { back: '2.43' }
    }
  },
  {
    id: 'tt3',
    name: 'Yurii Bondarenko - Andrii Droshchynskyi',
    sport: 'Table Tennis',
    date: '24/05/2026 13:01:00',
    isLocked: false,
    icons: ['tv'],
    odds: {
      home: { back: '1.78', lay: '1.85' },
      draw: {},
      away: { back: '2.16', lay: '2.3' }
    }
  }
];
