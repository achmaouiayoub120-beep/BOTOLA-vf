import { Match } from '@/lib/types'
import { teams, getTeamById } from './teams'
import { stadiums, getStadiumById } from './stadiums'

// Helper to create matches
function createMatch(
  id: string,
  homeTeamId: string,
  awayTeamId: string,
  stadiumId: string,
  date: string,
  time: string,
  journee: number,
  status: 'upcoming' | 'live' | 'finished' = 'upcoming',
  score?: { home: number; away: number }
): Match {
  const homeTeam = getTeamById(homeTeamId)!
  const awayTeam = getTeamById(awayTeamId)!
  const stadium = getStadiumById(stadiumId)!

  return {
    id,
    homeTeam,
    awayTeam,
    stadium,
    date,
    time,
    competition: 'Botola Pro Inwi',
    journee,
    status,
    score,
    availableTickets: stadium.sections.reduce((sum, s) => sum + s.available, 0)
  }
}

export const matches: Match[] = [
  // Journée 18 - Derby de Casablanca (upcoming)
  createMatch(
    'match-1',
    'wydad-ac',
    'raja-ca',
    'stade-mohammed-v',
    '2026-03-15',
    '20:00',
    18
  ),

  // Journée 18
  createMatch(
    'match-2',
    'as-far',
    'fus-rabat',
    'complexe-moulay-abdellah',
    '2026-03-15',
    '18:00',
    18
  ),

  createMatch(
    'match-3',
    'rs-berkane',
    'maghreb-fes',
    'stade-municipal-berkane',
    '2026-03-15',
    '16:00',
    18
  ),

  createMatch(
    'match-4',
    'husa-agadir',
    'olympic-safi',
    'stade-adrar',
    '2026-03-16',
    '18:00',
    18
  ),

  createMatch(
    'match-5',
    'ittihad-tanger',
    'difaa-el-jadida',
    'grand-stade-de-tanger',
    '2026-03-16',
    '16:00',
    18
  ),

  createMatch(
    'match-6',
    'moghreb-tetouan',
    'chabab-mohammedia',
    'grand-stade-de-tanger',
    '2026-03-16',
    '14:00',
    18
  ),

  // Journée 19
  createMatch(
    'match-7',
    'raja-ca',
    'as-far',
    'stade-mohammed-v',
    '2026-03-22',
    '20:00',
    19
  ),

  createMatch(
    'match-8',
    'fus-rabat',
    'rs-berkane',
    'complexe-moulay-abdellah',
    '2026-03-22',
    '18:00',
    19
  ),

  createMatch(
    'match-9',
    'maghreb-fes',
    'wydad-ac',
    'stade-de-fes',
    '2026-03-22',
    '16:00',
    19
  ),

  createMatch(
    'match-10',
    'olympic-safi',
    'ittihad-tanger',
    'stade-el-massira',
    '2026-03-23',
    '18:00',
    19
  ),

  createMatch(
    'match-11',
    'difaa-el-jadida',
    'husa-agadir',
    'stade-el-abdi',
    '2026-03-23',
    '16:00',
    19
  ),

  // Journée 20
  createMatch(
    'match-12',
    'wydad-ac',
    'as-far',
    'stade-mohammed-v',
    '2026-03-29',
    '20:00',
    20
  ),

  createMatch(
    'match-13',
    'raja-ca',
    'husa-agadir',
    'stade-mohammed-v',
    '2026-03-30',
    '18:00',
    20
  ),

  createMatch(
    'match-14',
    'rs-berkane',
    'ittihad-tanger',
    'stade-municipal-berkane',
    '2026-03-30',
    '16:00',
    20
  ),

  // Journée 21
  createMatch(
    'match-15',
    'as-far',
    'raja-ca',
    'complexe-moulay-abdellah',
    '2026-04-05',
    '20:00',
    21
  ),

  createMatch(
    'match-16',
    'husa-agadir',
    'wydad-ac',
    'stade-adrar',
    '2026-04-05',
    '18:00',
    21
  ),

  // Past matches (finished)
  createMatch(
    'match-17',
    'wydad-ac',
    'fus-rabat',
    'stade-mohammed-v',
    '2026-03-01',
    '20:00',
    16,
    'finished',
    { home: 2, away: 1 }
  ),

  createMatch(
    'match-18',
    'raja-ca',
    'rs-berkane',
    'stade-mohammed-v',
    '2026-03-02',
    '18:00',
    16,
    'finished',
    { home: 3, away: 0 }
  ),

  createMatch(
    'match-19',
    'as-far',
    'maghreb-fes',
    'complexe-moulay-abdellah',
    '2026-03-08',
    '20:00',
    17,
    'finished',
    { home: 1, away: 1 }
  ),

  createMatch(
    'match-20',
    'husa-agadir',
    'difaa-el-jadida',
    'stade-adrar',
    '2026-03-08',
    '18:00',
    17,
    'finished',
    { home: 2, away: 0 }
  ),
]

export function getMatchById(id: string): Match | undefined {
  return matches.find(match => match.id === id)
}

export function getUpcomingMatches(): Match[] {
  return matches
    .filter(match => match.status === 'upcoming')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

export function getMatchesByTeam(teamId: string): Match[] {
  return matches.filter(
    match => match.homeTeam.id === teamId || match.awayTeam.id === teamId
  )
}

export function getMatchesByStadium(stadiumId: string): Match[] {
  return matches.filter(match => match.stadium.id === stadiumId)
}

export function getMatchesByJournee(journee: number): Match[] {
  return matches.filter(match => match.journee === journee)
}
