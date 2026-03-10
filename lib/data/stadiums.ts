import { Stadium } from '@/lib/types'

export const stadiums: Stadium[] = [
  {
    id: 'stade-mohammed-v',
    name: 'Stade Mohammed V',
    city: 'Casablanca',
    capacity: 67000,
    image: '/stadiums/mohammed-v.jpg',
    address: 'Boulevard des Sports, Casablanca',
    description: 'Le Stade Mohammed V est le plus grand stade du Maroc et l\'antre du Wydad AC et du Raja CA. Rénové pour la CAN 2025, il offre une atmosphère électrique lors des derbies casablancais.',
    sections: [
      { id: 'tribune-honneur', name: 'Tribune d\'Honneur', capacity: 8000, price: 500, color: '#c4a35a', available: 450 },
      { id: 'tribune-presidentielle', name: 'Tribune Présidentielle', capacity: 5000, price: 400, color: '#1a472a', available: 280 },
      { id: 'tribune-est', name: 'Tribune Est', capacity: 18000, price: 150, color: '#2563eb', available: 1200 },
      { id: 'tribune-ouest', name: 'Tribune Ouest', capacity: 18000, price: 150, color: '#dc2626', available: 980 },
      { id: 'virage-nord', name: 'Virage Nord', capacity: 9000, price: 80, color: '#16a34a', available: 650 },
      { id: 'virage-sud', name: 'Virage Sud', capacity: 9000, price: 80, color: '#f97316', available: 720 }
    ]
  },
  {
    id: 'complexe-moulay-abdellah',
    name: 'Complexe Sportif Moulay Abdellah',
    city: 'Rabat',
    capacity: 52000,
    image: '/stadiums/moulay-abdellah.jpg',
    address: 'Avenue Ibn Sina, Rabat',
    description: 'Le Complexe Moulay Abdellah est le stade principal de la capitale Rabat. Il accueille les matchs de l\'AS FAR et du FUS Rabat ainsi que certains matchs de l\'équipe nationale.',
    sections: [
      { id: 'tribune-honneur', name: 'Tribune d\'Honneur', capacity: 6000, price: 400, color: '#c4a35a', available: 380 },
      { id: 'tribune-couverte', name: 'Tribune Couverte', capacity: 12000, price: 200, color: '#1a472a', available: 850 },
      { id: 'tribune-est', name: 'Tribune Est', capacity: 14000, price: 120, color: '#2563eb', available: 920 },
      { id: 'tribune-ouest', name: 'Tribune Ouest', capacity: 14000, price: 120, color: '#dc2626', available: 1100 },
      { id: 'virage-nord', name: 'Virage Nord', capacity: 3000, price: 60, color: '#16a34a', available: 280 },
      { id: 'virage-sud', name: 'Virage Sud', capacity: 3000, price: 60, color: '#f97316', available: 320 }
    ]
  },
  {
    id: 'stade-adrar',
    name: 'Stade Adrar',
    city: 'Agadir',
    capacity: 45480,
    image: '/stadiums/adrar.jpg',
    address: 'Quartier Adrar, Agadir',
    description: 'Le Stade Adrar est l\'un des stades les plus modernes d\'Afrique. Construit pour le Championnat du Monde des Clubs 2013, il offre des installations de premier ordre.',
    sections: [
      { id: 'tribune-honneur', name: 'Tribune d\'Honneur', capacity: 5000, price: 350, color: '#c4a35a', available: 320 },
      { id: 'tribune-couverte', name: 'Tribune Couverte', capacity: 10000, price: 180, color: '#1a472a', available: 720 },
      { id: 'tribune-est', name: 'Tribune Est', capacity: 12000, price: 100, color: '#2563eb', available: 850 },
      { id: 'tribune-ouest', name: 'Tribune Ouest', capacity: 12000, price: 100, color: '#dc2626', available: 920 },
      { id: 'virage-nord', name: 'Virage Nord', capacity: 3240, price: 50, color: '#16a34a', available: 280 },
      { id: 'virage-sud', name: 'Virage Sud', capacity: 3240, price: 50, color: '#f97316', available: 310 }
    ]
  },
  {
    id: 'grand-stade-de-tanger',
    name: 'Grand Stade de Tanger',
    city: 'Tanger',
    capacity: 45000,
    image: '/stadiums/tanger.jpg',
    address: 'Zone Gzenaya, Tanger',
    description: 'Le Grand Stade de Tanger est une enceinte moderne construite pour les grands événements sportifs. Il accueille l\'Ittihad de Tanger et des matchs internationaux.',
    sections: [
      { id: 'tribune-honneur', name: 'Tribune d\'Honneur', capacity: 5000, price: 350, color: '#c4a35a', available: 290 },
      { id: 'tribune-couverte', name: 'Tribune Couverte', capacity: 10000, price: 180, color: '#1a472a', available: 680 },
      { id: 'tribune-est', name: 'Tribune Est', capacity: 12000, price: 100, color: '#2563eb', available: 780 },
      { id: 'tribune-ouest', name: 'Tribune Ouest', capacity: 12000, price: 100, color: '#dc2626', available: 820 },
      { id: 'virage-nord', name: 'Virage Nord', capacity: 3000, price: 50, color: '#16a34a', available: 250 },
      { id: 'virage-sud', name: 'Virage Sud', capacity: 3000, price: 50, color: '#f97316', available: 280 }
    ]
  },
  {
    id: 'stade-de-fes',
    name: 'Stade de Fès',
    city: 'Fès',
    capacity: 45000,
    image: '/stadiums/fes.jpg',
    address: 'Route de Sefrou, Fès',
    description: 'Le Stade de Fès est une enceinte moderne qui accueille les matchs du Maghreb de Fès. Inauguré en 2007, il est l\'un des joyaux architecturaux du football marocain.',
    sections: [
      { id: 'tribune-honneur', name: 'Tribune d\'Honneur', capacity: 5000, price: 300, color: '#c4a35a', available: 340 },
      { id: 'tribune-couverte', name: 'Tribune Couverte', capacity: 10000, price: 150, color: '#1a472a', available: 750 },
      { id: 'tribune-est', name: 'Tribune Est', capacity: 12000, price: 80, color: '#2563eb', available: 920 },
      { id: 'tribune-ouest', name: 'Tribune Ouest', capacity: 12000, price: 80, color: '#dc2626', available: 880 },
      { id: 'virage-nord', name: 'Virage Nord', capacity: 3000, price: 40, color: '#16a34a', available: 290 },
      { id: 'virage-sud', name: 'Virage Sud', capacity: 3000, price: 40, color: '#f97316', available: 320 }
    ]
  },
  {
    id: 'stade-municipal-berkane',
    name: 'Stade Municipal de Berkane',
    city: 'Berkane',
    capacity: 15000,
    image: '/stadiums/berkane.jpg',
    address: 'Avenue Mohammed V, Berkane',
    description: 'Le Stade Municipal de Berkane est l\'antre de la Renaissance de Berkane, vainqueur de la Coupe de la Confédération CAF. Malgré sa taille modeste, l\'atmosphère y est intense.',
    sections: [
      { id: 'tribune-honneur', name: 'Tribune d\'Honneur', capacity: 2000, price: 200, color: '#c4a35a', available: 150 },
      { id: 'tribune-couverte', name: 'Tribune Couverte', capacity: 4000, price: 100, color: '#1a472a', available: 320 },
      { id: 'tribune-est', name: 'Tribune Est', capacity: 4000, price: 60, color: '#2563eb', available: 280 },
      { id: 'tribune-ouest', name: 'Tribune Ouest', capacity: 4000, price: 60, color: '#dc2626', available: 310 },
      { id: 'virage-sud', name: 'Virage Sud', capacity: 1000, price: 30, color: '#f97316', available: 120 }
    ]
  },
  {
    id: 'stade-el-abdi',
    name: 'Stade El Abdi',
    city: 'El Jadida',
    capacity: 20000,
    image: '/stadiums/el-jadida.jpg',
    address: 'Avenue El Abdi, El Jadida',
    description: 'Le Stade El Abdi est le domicile du Difaâ d\'El Jadida. Situé dans la cité portuaire, il offre une ambiance chaleureuse pour les matchs à domicile.',
    sections: [
      { id: 'tribune-honneur', name: 'Tribune d\'Honneur', capacity: 2500, price: 180, color: '#c4a35a', available: 180 },
      { id: 'tribune-couverte', name: 'Tribune Couverte', capacity: 5000, price: 100, color: '#1a472a', available: 380 },
      { id: 'tribune-est', name: 'Tribune Est', capacity: 5000, price: 60, color: '#2563eb', available: 320 },
      { id: 'tribune-ouest', name: 'Tribune Ouest', capacity: 5000, price: 60, color: '#dc2626', available: 350 },
      { id: 'virage-nord', name: 'Virage Nord', capacity: 1250, price: 30, color: '#16a34a', available: 110 },
      { id: 'virage-sud', name: 'Virage Sud', capacity: 1250, price: 30, color: '#f97316', available: 130 }
    ]
  },
  {
    id: 'stade-el-massira',
    name: 'Stade El Massira',
    city: 'Safi',
    capacity: 20000,
    image: '/stadiums/safi.jpg',
    address: 'Avenue Hassan II, Safi',
    description: 'Le Stade El Massira accueille les matchs de l\'Olympic de Safi, l\'un des plus anciens clubs du Maroc. Le stade est un véritable symbole de la ville.',
    sections: [
      { id: 'tribune-honneur', name: 'Tribune d\'Honneur', capacity: 2500, price: 150, color: '#c4a35a', available: 190 },
      { id: 'tribune-couverte', name: 'Tribune Couverte', capacity: 5000, price: 80, color: '#1a472a', available: 420 },
      { id: 'tribune-est', name: 'Tribune Est', capacity: 5000, price: 50, color: '#2563eb', available: 380 },
      { id: 'tribune-ouest', name: 'Tribune Ouest', capacity: 5000, price: 50, color: '#dc2626', available: 350 },
      { id: 'virage-nord', name: 'Virage Nord', capacity: 1250, price: 25, color: '#16a34a', available: 120 },
      { id: 'virage-sud', name: 'Virage Sud', capacity: 1250, price: 25, color: '#f97316', available: 140 }
    ]
  }
]

export function getStadiumById(id: string): Stadium | undefined {
  return stadiums.find(stadium => stadium.id === id)
}

export function getStadiumByCity(city: string): Stadium | undefined {
  return stadiums.find(stadium => stadium.city.toLowerCase() === city.toLowerCase())
}
