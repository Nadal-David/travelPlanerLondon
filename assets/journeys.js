// Présentation des trajets à partir des horaires et indications déjà notés.
// Aucun horaire d’arrivée de vol retour n’a été ajouté : il n’était pas fourni.
const journeys = {
  arrival: {
    label: 'Toulouse · Stansted · Stratford · Snoozebox',
    legs: [
      { mode: 'plane', service: 'Ryanair · FR296', date: '30 déc.', from: 'Toulouse', to: 'Stansted', departure: '21:50', arrival: '22:45', departureLabel: 'Départ · heure française', arrivalLabel: 'Arrivée · heure locale' },
      { mode: 'bus', service: 'National Express · A9', date: '31 déc.', from: 'Stansted', to: 'Stratford · Westfield', departure: '00:45', arrival: '01:30', arrivalLabel: 'Arrivée prévue', reserved: true, notes: ['Descente : Stop X, Montfichet Road.'] },
      { mode: 'walk', service: 'À pied', from: 'Stop X · Westfield', to: 'Snoozebox Olympic Park', duration: '19 min · 1,6 km', notes: ['Réception 24h/24.', 'Taxi possible si pluie ou fatigue.'] },
    ],
    linksFrom: 'arrival',
  },
  hotel: {
    label: 'Hôtel · DLR · métro',
    legs: [
      { mode: 'walk', service: 'À pied', from: 'Snoozebox', to: 'Pudding Mill Lane', duration: 'Environ 100 m' },
      { mode: 'train', service: 'DLR', line: 'dlr', from: 'Pudding Mill Lane', to: 'Stratford' },
    ],
    connections: [
      { line: 'jubilee', service: 'Jubilee', destination: 'Westminster ou London Bridge' },
      { line: 'central', service: 'Central', destination: 'Oxford Street' },
    ],
    linksFrom: 'hotel',
  },
  fireworksReturn: {
    label: 'Retour après le feu',
    duration: '45–75 min ou plus avec la foule',
    notice: 'Suivre le personnel vers une station ouverte après le feu.',
    legs: [
      { mode: 'train', service: 'Central line', line: 'central', from: 'Holborn', to: 'Stratford', notes: ['Direction est : Epping / Hainault.'] },
      { mode: 'train', service: 'DLR', line: 'dlr', from: 'Stratford', to: 'Pudding Mill Lane', duration: '1 arrêt', notes: ['Direction Canary Wharf.'] },
      { mode: 'walk', service: 'À pied', from: 'Pudding Mill Lane', to: 'Snoozebox', duration: '1–2 min · 100 m' },
    ],
    alternative: 'Si le DLR ne circule pas : marcher depuis Stratford, 1,8 km / 21 min.',
    linksFrom: 'returnAfterFireworks',
  },
  airportWalk: {
    label: 'Accès au bus du retour',
    legs: [
      { mode: 'walk', service: 'À pied · via London Bridge', from: 'Borough Market', to: 'Liverpool Street · Stop G', departure: '13:15', duration: '25 min · 2 km', notes: ['Stop G sur Bishopsgate, en face de Brushfield Street.', 'Objectif : être à l’arrêt vers 14:05–14:10.'] },
    ],
    notice: 'Pas de détour par l’hôtel : aucun bagage à récupérer.',
    linksFrom: 'airportReturn',
  },
  airportBus: {
    label: 'Stansted · vol retour',
    legs: [
      { mode: 'bus', service: 'National Express', date: '3 janv.', from: 'Liverpool Street · Stop G', to: 'Stansted', departure: '14:25', arrival: '15:45', arrivalLabel: 'Arrivée estimée', reserved: true, notes: ['Horaire d’arrivée à vérifier sur le billet.'] },
      { mode: 'plane', service: 'Ryanair · FR295', date: '3 janv.', from: 'Stansted', to: 'Vol retour', departure: '19:05', notes: ['Être à l’aéroport avant 16:05 ; garder de la marge avant le vol.'] },
    ],
  },
  januaryDeparture: {
    label: 'Départ sans l’option Tate Modern',
    notice: 'Si matinée tranquille : départ de l’hôtel à 11:00. Ce trajet remplace l’option musée du matin.',
    legs: [
      { mode: 'train', service: 'DLR', line: 'dlr', from: 'Pudding Mill Lane', to: 'Stratford' },
      { mode: 'train', service: 'Jubilee line', line: 'jubilee', from: 'Stratford', to: 'Green Park' },
      { mode: 'walk', service: 'À pied', from: 'Green Park', to: 'Piccadilly · parade', notes: ['Rejoindre Piccadilly vers 12h–12h30.'] },
    ],
  },
  januaryReturn: {
    label: 'King’s Cross · Snoozebox',
    legs: [
      { mode: 'train', service: 'Piccadilly line', line: 'piccadilly', from: 'King’s Cross St Pancras', to: 'Holborn' },
      { mode: 'train', service: 'Central line', line: 'central', from: 'Holborn', to: 'Stratford' },
      { mode: 'train', service: 'DLR', line: 'dlr', from: 'Stratford', to: 'Pudding Mill Lane', notes: ['Direction Canary Wharf.'] },
      { mode: 'walk', service: 'À pied', from: 'Pudding Mill Lane', to: 'Snoozebox', duration: 'Environ 100 m' },
    ],
    notice: 'Vérifier les perturbations TfL du jour férié. Retour plus tôt possible selon la fatigue.',
  },
  winterReturn: {
    label: 'Winter Wonderland · hôtel',
    legs: [
      { mode: 'walk', service: 'Sortie Gold / Red Gate', from: 'Winter Wonderland', to: 'Marble Arch', duration: '8–10 min · 900–1200 m', notes: ['Distance et temps indicatifs selon la sortie.'] },
      { mode: 'train', service: 'Central line', line: 'central', from: 'Marble Arch', to: 'Stratford' },
    ],
    notice: 'Puis retour au Snoozebox depuis Stratford, comme indiqué dans le trajet hôtel.',
  },
  sundayDeparture: {
    label: 'Hôtel · Tower Bridge',
    notice: 'Check-out du Snoozebox avant 11h.',
    legs: [
      { mode: 'train', service: 'DLR', line: 'dlr', from: 'Pudding Mill Lane', to: 'Stratford' },
      { mode: 'train', service: 'Jubilee line', line: 'jubilee', from: 'Stratford', to: 'London Bridge' },
      { mode: 'walk', service: 'À pied · le long de la Tamise', from: 'London Bridge', to: 'Tower Bridge', notes: ['Poursuivre ensuite vers la rive nord.'] },
    ],
  },
};

const stepJourneys = {
  '1-Départ de l’hôtel': 'januaryDeparture',
  '1-Retour au Snoozebox': 'januaryReturn',
  '2-Retour à Stratford': 'winterReturn',
  '3-Check-out et Tower Bridge': 'sundayDeparture',
  '3-Départ vers Liverpool Street': 'airportWalk',
  '3-National Express → Stansted': 'airportBus',
};
