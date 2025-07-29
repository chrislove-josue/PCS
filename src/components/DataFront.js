// src/components/DataFront.js
import product1 from '../assets/product1.svg';  // Ajoutez les importations des images
import product2 from '../assets/product2.svg';
import product3 from '../assets/product3.svg';
import product4 from '../assets/product4.svg';
import product5 from '../assets/product5.svg';
// import product6 from '../assets/product6.svg';


import maillotMbappe from '../assets/maillotMbappe.svg';
import thibaut from '../assets/thibaut.svg';
import lamine from '../assets/lamine.svg';
import messi from '../assets/messi.svg';
import mbappe from '../assets/mbappe.svg';
import ronaldo from '../assets/ronaldo.svg';
import junior from '../assets/junior.svg';
import hakimi from '../assets/hakimi.svg';
import benzema from '../assets/benzema.svg';
import jude from '../assets/jude.svg';



export const articlesData = [
  {
    id: 1,
    imageUrl: '/assets/images/public/christiano_red.jpeg',
    date: '10 Mai 2023',
    title: 'Titre de l\'article sur deux lignes',
    description: 'Cet article présente une analyse approfondie des performances de l\'équipe au cours du dernier match. Il examine les statistiques des joueurs, les moments clés et les décisions tactiques qui ont marqué la rencontre. Une lecture incontournable pour les passionnés de football.',
    category: 'Football',
  },
  {
    id: 2,
    imageUrl: '/assets/images/public/kids_playing.png',
    date: '19 Mai 2023',
    title: 'Titre de l\'article sur la ligue junior',
    description: 'Dans cet article, nous explorons les avantages de l\'activité physique chez les jeunes enfants. Nous discutons des bienfaits du sport pour leur développement, leur santé mentale et leur capacité à travailler en équipe, tout en présentant des exemples de jeux adaptés aux plus jeunes.',
    category: 'Football',
  },
  {
    id: 3,
    imageUrl: '/assets/images/public/brazilian_man.jpg',
    date: '25 Mai 2023',
    title: 'Titre de l\'article sur deux lignes',
    description: 'Cet article met en lumière l\'importance de la culture brésilienne dans le monde du football, en se concentrant sur l\'héritage et l\'influence des grands joueurs brésiliens qui ont marqué l\'histoire du sport. De Pelé à Neymar, découvrez comment le Brésil a façonné le football mondial.',
    category: 'Football',
  },
  { 
    id: 4,
    imageUrl: '/assets/images/public/french_mr.jpg',
    date: '15 Mai 2023',
    title: 'Titre de l\'article sur deux lignes',
    description: 'Dans cet article, nous analysons l\'évolution du football français, de ses racines historiques à sa domination contemporaine sur la scène internationale. Nous revenons sur les moments clés et les figures emblématiques qui ont marqué l\'histoire de ce sport en France.',
    category: 'Football',
  },
  {
    id: 5,
    imageUrl: '/assets/images/public/christiano_red.jpeg',
    date: '01 Juin 2023',
    title: 'Les secrets d\'un terrain de football réussi',
    description: 'Cet article explore les différents éléments qui contribuent à la qualité d\'un terrain de football, de la surface de jeu aux conditions météorologiques et à l\'entretien. Nous découvrons également l\'impact de ces facteurs sur les performances des joueurs.',
    category: 'Football',
  },
  {
    id: 6,
    imageUrl: '/assets/images/public/kids_playing.png',
    date: '05 Juin 2023',
    title: 'L\'importance du travail d\'équipe en football',
    description: 'Dans cet article, nous examinons comment une bonne coordination entre les joueurs et une stratégie bien définie peuvent mener une équipe à la victoire. Les meilleurs exemples de l\'histoire du football seront analysés.',
    category: 'Football',
  },
  {
    id: 7,
    imageUrl: '/assets/images/public/brazilian_man.jpg',
    date: '12 Juin 2023',
    title: 'Les plus grands stades de football au monde',
    description: 'Découvrez les stades emblématiques qui ont marqué l\'histoire du football, de la Maracana au Camp Nou, en passant par l\'Allianz Arena. Nous vous emmenons dans un tour du monde des lieux les plus mythiques du football.',
    category: 'Football',
  },
  {
    id: 8,
    imageUrl: '/assets/images/public/french_mr.jpg',
    date: '18 Juin 2023',
    title: 'Les jeunes prodiges du football',
    description: 'Cet article met en lumière les jeunes talents qui révolutionnent le monde du football. De Kylian Mbappé à Erling Haaland, nous explorons ce qui fait d\'eux des joueurs d\'exception.',
    category: 'Football',
  },
  {
    id: 9,
    imageUrl: '/assets/images/public/christiano_red.jpeg',
    date: '20 Juin 2023',
    title: 'L\'impact des supporters dans un match de football',
    description: 'Les supporters jouent un rôle essentiel dans l\'atmosphère d\'un match. Cet article analyse l\'influence que peuvent avoir les fans sur les performances des joueurs et l\'issue d\'un match.',
    category: 'Football',
  },
  {
    id: 10,
    imageUrl: '/assets/images/public/kids_playing.png',
    date: '25 Juin 2023',
    title: 'Le football féminin en pleine ascension',
    description: 'Le football féminin connaît une croissance rapide à l\'échelle mondiale. Cet article explore les raisons de cette popularité croissante et les défis auxquels les joueuses doivent faire face.',
    category: 'Football',
  },
  {
    id: 11,
    imageUrl: '/assets/images/public/brazilian_man.jpg',
    date: '30 Juin 2023',
    title: 'Les tactiques modernes en football',
    description: 'Les stratégies de jeu évoluent constamment. Dans cet article, nous analysons les tactiques modernes adoptées par les meilleurs entraîneurs et leur impact sur les résultats des équipes.',
    category: 'Générale',
  },
  {
    id: 12,
    imageUrl: '/assets/images/public/french_mr.jpg',
    date: '05 Juillet 2023',
    title: 'L\'histoire du football : de ses origines à aujourd\'hui',
    description: 'Ce voyage à travers l\'histoire du football retrace les grandes étapes de ce sport, des premières formes de jeu en Angleterre aux compétitions mondiales modernes.',
    category: 'Générale',
  },
  {
    id: 13,
    imageUrl: '/assets/images/public/christiano_red.jpeg',
    date: '10 Juillet 2023',
    title: 'Les moments les plus tendus d\'un match : les tirs au but',
    description: 'Les tirs au but peuvent décider du sort d\'une équipe. Cet article revient sur les matchs les plus mémorables où les tirs au but ont marqué l\'histoire.',
    category: 'Générale',
  },
  {
    id: 14,
    imageUrl: '/assets/images/public/kids_playing.png',
    date: '15 Juillet 2023',
    title: 'Le rôle crucial de l\'entraîneur dans la préparation d\'une équipe',
    description: 'Cet article se concentre sur l\'importance de l\'entraîneur dans la préparation physique et mentale des joueurs, ainsi que sur la création de stratégies efficaces pour les matchs.',
    category: 'Générale',
  },
  {
    id: 15,
    imageUrl: '/assets/images/public/brazilian_man.jpg',
    date: '20 Juillet 2023',
    title: 'L\'évolution du football à travers les époques',
    description: 'De l\'époque des matchs en plein air à l\'ère des stades modernes, cet article explore l\'évolution du football au fil du temps et comment il est devenu ce qu\'il est aujourd\'hui.',
    category: 'Générale',
  },
  {
    id: 16,
    imageUrl: '/assets/images/public/french_mr.jpg',
    date: '25 Juillet 2022023',
    title: 'Les équipements essentiels pour un joueur de football',
    description: 'Dans cet article, nous passons en revue les équipements indispensables pour jouer au football, des crampons aux gants de gardien, en expliquant leur rôle et leur évolution.',
    category: 'Générale',
  },
  {
    id: 17,
    imageUrl: '/assets/images/public/christiano_red.jpeg',
    date: '30 Juillet 2023',
    title: 'Les légendes du football qui ont marqué l\'histoire',
    description: 'Cet article se penche sur les figures légendaires du football, comme Pelé, Maradona, et Zidane, et sur leur influence sur le sport et la culture mondiale.',
    category: 'Générale',
  },
  {
    id: 18,
    imageUrl: '/assets/images/public/kids_playing.png',
    date: '05 Août 2023',
    title: 'L\'importance de la préparation physique pour les footballeurs',
    description: 'Les footballeurs professionnels suivent des régimes d\'entraînement intensifs. Cet article explore les différents types de préparation physique nécessaires pour exceller dans ce sport.',
    category: 'Générale',
  },
  {
    id: 19,
    imageUrl: '/assets/images/public/brazilian_man.jpg',
    date: '10 Août 2023',
    title: 'Les trophées les plus prestigieux du football mondial',
    description: 'La Ligue des Champions, la Coupe du Monde, la Copa América... cet article présente les trophées les plus convoités du football et ce qu\'ils représentent pour les équipes et les joueurs.',
    category: 'Générale',
  },
  {
    id: 20,
    imageUrl: '/assets/images/public/french_mr.jpg',
    date: '15 Août 2023',
    title: 'L\'art du gardien de but : techniques et entraînement',
    description: 'Le gardien de but est un joueur clé sur le terrain. Cet article explore les techniques et les stratégies utilisées par les meilleurs gardiens pour arrêter les tirs et sécuriser leur équipe.',
    category: 'Générale',
  }
];




export const imageData = [
    { url: '/assets/images/public/fifa.svg', title: 'FIFA' },
    { url: '/assets/images/public/eurosport.svg', title: 'Eurosport' },
    { url: '/assets/images/public/fifa.svg', title: 'FIFA' },
    { url: '/assets/images/public/eurosport.svg', title: 'Eurosport' },
    { url: '/assets/images/public/nike.svg', title: 'Nike' },
    { url: '/assets/images/public/fifa.svg', title: 'FIFA' },
    { url: '/assets/images/public/nike.svg', title: 'Nike' },
    { url: '/assets/images/public/eurosport.svg', title: 'Eurosport' },
    { url: '/assets/images/public/nike.svg', title: 'Nike' },
    { url: '/assets/images/public/eurosport.svg', title: 'Eurosport' },
    { url: '/assets/images/public/nike.svg', title: 'Nike' },
  ];

  export const matchesData = [
    {
      id: 1,
      time: "18:20",
      homeTeam: {
        name: "Argentina",
        flag: "ar",
        score: 1
      },
      awayTeam: {
        name: "Italy",
        flag: "it",
        score: 2
      },
      venue: "Le Parc des Princes",
      competition: "FIFA Women's World Cup",
      matchday: "16e Journée"
    },
    {
      id: 2,
      time: "18:20",
      homeTeam: {
        name: "Argentina",
        flag: "ar",
        score: 1
      },
      awayTeam: {
        name: "Italy",
        flag: "it",
        score: 2
      },
      venue: "Le Parc des Princes",
      competition: "FIFA Women's World Cup",
      matchday: "16e Journée"
    },
    {
      id: 3,
      time: "18:20",
      homeTeam: {
        name: "Argentina",
        flag: "ar",
        score: 1
      },
      awayTeam: {
        name: "Italy",
        flag: "it",
        score: 2
      },
      venue: "Le Parc des Princes",
      competition: "FIFA Women's World Cup",
      matchday: "16e Journée"
    }


    // // //
];

export  const teamsCategories = [
  {
    id: 1,
    title: "Phase nationale"
  },
  {
    id: 2,
    title: "Région"
  },
  {
    id: 3,
    title: "Département"
  }
];

export const datesData = 
[
    { "id": 1, "date": "2025-01-23" },
    { "id": 2, "date": "2025-01-24" },
    { "id": 3, "date": "2025-01-25" },
    { "id": 4, "date": "2025-01-26" },
    { "id": 5, "date": "2025-01-27" },
    { "id": 6, "date": "2025-01-28" },
    { "id": 7, "date": "2025-01-29" },
    { "id": 8, "date": "2025-01-30" },
    { "id": 9, "date": "2025-01-31" },
    { "id": 10, "date": "2025-02-01" },
    { "id": 11, "date": "2025-02-02" },
    { "id": 12, "date": "2025-02-03" },
    { "id": 13, "date": "2025-02-04" },
    { "id": 14, "date": "2025-02-05" },
    { "id": 15, "date": "2025-02-06" },
    { "id": 16, "date": "2025-02-07" },
    { "id": 17, "date": "2025-02-08" },
    { "id": 18, "date": "2025-02-09" },
    { "id": 19, "date": "2025-02-10" },
    { "id": 20, "date": "2025-02-11" },
    { "id": 21, "date": "2025-02-12" },
    { "id": 22, "date": "2025-02-13" },
    { "id": 23, "date": "2025-02-14" },
    { "id": 24, "date": "2025-02-15" },
    { "id": 25, "date": "2025-02-16" },
    { "id": 26, "date": "2025-02-17" },
    { "id": 27, "date": "2025-02-18" },
    { "id": 28, "date": "2025-02-19" },
    { "id": 29, "date": "2025-02-20" },
    { "id": 30, "date": "2025-02-21" }
  ] ;
  
 export const teams = [
    // Catégorie Region
    {
      id: 1,
      name: "Bordeaux Bègles",
      logo: "/path/to/bordeaux-logo.png",
      flag: "/path/to/bordeaux-flag.png",
      category: "Region",
      stats: {
        PTS: 12,
        J: 14,
        G: 11,
        N: 1,
        P: 2,
        B: 4,
      },
    },
    {
      id: 2,
      name: "Lyon",
      logo: "/path/to/lyon-logo.png",
      flag: "/path/to/lyon-flag.png",
      category: "Region",
      stats: {
        PTS: 18,
        J: 14,
        G: 13,
        N: 2,
        P: 1,
        B: 3,
      },
    },
    {
      id: 3,
      name: "Marseille",
      logo: "/path/to/marseille-logo.png",
      flag: "/path/to/marseille-flag.png",
      category: "Region",
      stats: {
        PTS: 16,
        J: 14,
        G: 12,
        N: 2,
        P: 0,
        B: 4,
      },
    },
    {
      id: 4,
      name: "Nantes",
      logo: "/path/to/nantes-logo.png",
      flag: "/path/to/nantes-flag.png",
      category: "Region",
      stats: {
        PTS: 10,
        J: 14,
        G: 9,
        N: 1,
        P: 4,
        B: 3,
      },
    },
    {
      id: 5,
      name: "Nice",
      logo: "/path/to/nice-logo.png",
      flag: "/path/to/nice-flag.png",
      category: "Region",
      stats: {
        PTS: 13,
        J: 14,
        G: 11,
        N: 2,
        P: 1,
        B: 4,
      },
    },
    {
      id: 6,
      name: "Strasbourg",
      logo: "/path/to/strasbourg-logo.png",
      flag: "/path/to/strasbourg-flag.png",
      category: "Region",
      stats: {
        PTS: 14,
        J: 14,
        G: 10,
        N: 3,
        P: 1,
        B: 4,
      },
    },

    // Catégorie Département
    {
      id: 7,
      name: "Toulouse",
      logo: "/path/to/toulouse-logo.png",
      flag: "/path/to/toulouse-flag.png",
      category: "Département",
      stats: {
        PTS: 15,
        J: 14,
        G: 13,
        N: 0,
        P: 1,
        B: 2,
      },
    },
    {
      id: 8,
      name: "Paris",
      logo: "/path/to/paris-logo.png",
      flag: "/path/to/paris-flag.png",
      category: "Département",
      stats: {
        PTS: 18,
        J: 14,
        G: 14,
        N: 0,
        P: 0,
        B: 2,
      },
    },
    {
      id: 9,
      name: "Lille",
      logo: "/path/to/lille-logo.png",
      flag: "/path/to/lille-flag.png",
      category: "Département",
      stats: {
        PTS: 13,
        J: 14,
        G: 11,
        N: 1,
        P: 2,
        B: 3,
      },
    },
    {
      id: 10,
      name: "Rennes",
      logo: "/path/to/rennes-logo.png",
      flag: "/path/to/rennes-flag.png",
      category: "Département",
      stats: {
        PTS: 14,
        J: 14,
        G: 12,
        N: 0,
        P: 2,
        B: 4,
      },
    },
    {
      id: 11,
      name: "Brest",
      logo: "/path/to/brest-logo.png",
      flag: "/path/to/brest-flag.png",
      category: "Département",
      stats: {
        PTS: 11,
        J: 14,
        G: 9,
        N: 1,
        P: 4,
        B: 3,
      },
    },
    {
      id: 12,
      name: "Nantes",
      logo: "/path/to/nantes-logo.png",
      flag: "/path/to/nantes-flag.png",
      category: "Département",
      stats: {
        PTS: 14,
        J: 14,
        G: 10,
        N: 2,
        P: 2,
        B: 3,
      },
    },
  ];

  export const matchData = [
    // Nationale
    {
      id: 1,
      time: "18:20",
      homeTeam: { name: "Argentina", flag: "ar", score: 1 },
      awayTeam: { name: "Italy", flag: "it", score: 2 },
      venue: "Le Parc des Princes",
      competition: "FIFA Women's World Cup",
      matchday: "16e Journée",
      category: "Phase Nationale"
    },
    {
      id: 2,
      time: "20:00",
      homeTeam: { name: "Brazil", flag: "br", score: 3 },
      awayTeam: { name: "Germany", flag: "de", score: 1 },
      venue: "Maracanã Stadium",
      competition: "FIFA Women's World Cup",
      matchday: "16e Journée",
      category: "Phase Nationale"
    },
    {
      id: 3,
      time: "18:30",
      homeTeam: { name: "France", flag: "fr", score: 2 },
      awayTeam: { name: "Netherlands", flag: "nl", score: 0 },
      venue: "Stade de France",
      competition: "Euro 2024",
      matchday: "16e Journée",
      category: "Phase Nationale"
    },
    {
      id: 4,
      time: "19:00",
      homeTeam: { name: "Spain", flag: "es", score: 4 },
      awayTeam: { name: "Portugal", flag: "pt", score: 2 },
      venue: "Estadio Santiago Bernabéu",
      competition: "UEFA Nations League",
      matchday: "16e Journée",
      category: "Phase Nationale"
    },
    {
      id: 5,
      time: "21:00",
      homeTeam: { name: "England", flag: "gb", score: 3 },
      awayTeam: { name: "Belgium", flag: "be", score: 1 },
      venue: "Wembley Stadium",
      competition: "UEFA Euro 2024",
      matchday: "16e Journée",
      category: "Phase Nationale"
    },
    // Régionale
    {
      id: 6,
      time: "17:00",
      homeTeam: { name: "Lyon", flag: "fr", score: 2 },
      awayTeam: { name: "Marseille", flag: "fr", score: 1 },
      venue: "Parc Olympique Lyonnais",
      competition: "Ligue 1",
      matchday: "Journée 10",
      category: "Phase Régionale"
    },
    {
      id: 7,
      time: "16:30",
      homeTeam: { name: "Bordeaux", flag: "fr", score: 1 },
      awayTeam: { name: "Toulouse", flag: "fr", score: 3 },
      venue: "Stade de Bordeaux",
      competition: "Ligue 1",
      matchday: "Journée 11",
      category: "Phase Régionale"
    },
    {
      id: 8,
      time: "19:30",
      homeTeam: { name: "Nice", flag: "fr", score: 2 },
      awayTeam: { name: "Saint-Étienne", flag: "fr", score: 2 },
      venue: "Allianz Riviera",
      competition: "Ligue 1",
      matchday: "Journée 12",
      category: "Phase Régionale"
    },
    {
      id: 9,
      time: "18:00",
      homeTeam: { name: "Lille", flag: "fr", score: 1 },
      awayTeam: { name: "Lyon", flag: "fr", score: 2 },
      venue: "Stade Pierre-Mauroy",
      competition: "Ligue 1",
      matchday: "Journée 13",
      category: "Phase Régionale"
    },
    {
      id: 10,
      time: "20:00",
      homeTeam: { name: "Monaco", flag: "fr", score: 3 },
      awayTeam: { name: "Marseille", flag: "fr", score: 2 },
      venue: "Stade Louis II",
      competition: "Ligue 1",
      matchday: "Journée 14",
      category: "Phase Régionale"
    },
    // Départementale
    {
      id: 11,
      time: "14:00",
      homeTeam: { name: "Paris 16", flag: "fr", score: 2 },
      awayTeam: { name: "Paris 15", flag: "fr", score: 0 },
      venue: "Stade Jean Bouin",
      competition: "Championnat Départemental",
      matchday: "Journée 5",
      category: "Phase Départementale"
    },
    {
      id: 12,
      time: "15:30",
      homeTeam: { name: "Rouen", flag: "fr", score: 1 },
      awayTeam: { name: "Le Havre", flag: "fr", score: 2 },
      venue: "Stade Robert Diochon",
      competition: "Championnat Départemental",
      matchday: "Journée 6",
      category: "Phase Départementale"
    },
    {
      id: 13,
      time: "16:00",
      homeTeam: { name: "Lille 2", flag: "fr", score: 3 },
      awayTeam: { name: "Lens", flag: "fr", score: 1 },
      venue: "Stade Pierre-Mauroy",
      competition: "Championnat Départemental",
      matchday: "Journée 7",
      category: "Phase Départementale"
    },
    {
      id: 14,
      time: "14:30",
      homeTeam: { name: "Marseille 2", flag: "fr", score: 0 },
      awayTeam: { name: "Avignon", flag: "fr", score: 2 },
      venue: "Stade de la Pomme",
      competition: "Championnat Départemental",
      matchday: "Journée 8",
      category: "Phase Départementale"
    },
    {
      id: 15,
      time: "17:30",
      homeTeam: { name: "Nice 2", flag: "fr", score: 2 },
      awayTeam: { name: "Antibes", flag: "fr", score: 1 },
      venue: "Allianz Riviera",
      competition: "Championnat Départemental",
      matchday: "Journée 9",
      category: "Phase Départementale"
    },
    {
      id: 16,
      time: "16:00",
      homeTeam: { name: "Strasbourg 2", flag: "fr", score: 4 },
      awayTeam: { name: "Mulhouse", flag: "fr", score: 0 },
      venue: "Stade de la Meinau",
      competition: "Championnat Départemental",
      matchday: "Journée 10",
      category: "Phase Départementale"
    },
    {
      id: 17,
      time: "14:30",
      homeTeam: { name: "Bordeaux 2", flag: "fr", score: 3 },
      awayTeam: { name: "Pau", flag: "fr", score: 1 },
      venue: "Stade de Bordeaux",
      competition: "Championnat Départemental",
      matchday: "Journée 11",
      category: "Phase Départementale"
    },
    {
      id: 18,
      time: "13:30",
      homeTeam: { name: "Angers", flag: "fr", score: 0 },
      awayTeam: { name: "Nantes 2", flag: "fr", score: 2 },
      venue: "Stade Jean-Bouin",
      competition: "Championnat Départemental",
      matchday: "Journée 12",
      category: "Phase Départementale"
    },
    {
      id: 19,
      time: "15:00",
      homeTeam: { name: "Toulouse 2", flag: "fr", score: 2 },
      awayTeam: { name: "Montpellier", flag: "fr", score: 3 },
      venue: "Stade de Toulouse",
      competition: "Championnat Départemental",
      matchday: "Journée 13",
      category: "Phase Départementale"
    },
    {
      id: 20,
      time: "17:00",
      homeTeam: { name: "Cannes", flag: "fr", score: 1 },
      awayTeam: { name: "Grasse", flag: "fr", score: 2 },
      venue: "Stade Pierre-Mauroy",
      competition: "Championnat Départemental",
      matchday: "Journée 14",
      category: "Phase Départementale"
    }
  ];

export const categoriesData = {
  title: "Catégories de magasins",
  categories: [
    { id: 1, title: "Maillots" },
    { id: 2, title: "Bagagerie" },
    { id: 3, title: "Ballons" },
    { id: 4, title: "Maillots" },
    { id: 5, title: "Bagagerie" },
    { id: 6, title: "Vêtements de Sport" },
    { id: 7, title: "Chaussures de Football" },
    { id: 8, title: "Accessoires de Joueur" },
    { id: 9, title: "Équipement entraînement" },
    { id: 10, title: "Accessoires de Supporter" }
  ]
};

export const productsData = [
  {
    id: 1,
    categoryId: 1,
    name: "Chaussures moulées",
    price: 100.00,
    rating: 4,
    image: product1,
    description: "Chaussures de football professionnelles avec crampons moulés",
    sizes: ["38", "39", "40", "41", "42"],
    colors: ["Noir", "Blanc"],
    features: [
      "Semelle en TPU haute performance",
      "Matériau synthétique respirant",
      "Poids léger : 220g"
    ]
  },
  {
    id: 2,
    categoryId: 2,
    name: "Gourde d'eau",
    price: 35.00,
    rating: 4,
    image: product2,
    description: "Gourde sportive isotherme 750ml",
    features: [
      "Capacité : 750ml",
      "Conservation du froid 24h",
      "Sans BPA"
    ]
  },
  {
    id: 3,
    categoryId: 3,
    name: "Porte clés",
    price: 20.00,
    rating: 4,
    image: product3,
    description: "Porte-clés officiel du club",
    colors: ["Blanc", "Bleu"]
  },
  {
    id: 4,
    categoryId: 4,
    name: "Maillot du Real Madrid",
    price: 100.00,
    rating: 4,
    image: product4,
    description: "Maillot domicile saison 2023/2024",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blanc"],
    features: [
      "100% polyester recyclé",
      "Logo brodé",
      "Technologie Dry-Fit"
    ],

    
    additionalImages: [
      product4, // Remplacez par d'autres images si disponibles
      product4  // Idem
    ]
  },
  {
    id: 5,
    categoryId: 5,
    name: "Trophée du vainqueur",
    price: 100.00,
    rating: 5,
    image: product5,
    description: "Trophée professionnel du vainqueur",
    features: [
      "Surface texturée pour une meilleure adhérence",
      "Panneaux thermocollés",
      "Poids FIFA standard"
    ]
  },

   {
    id: 6,
    categoryId: 6,
    name: "Chaussures de football",
    price: 100.00,
    rating: 4,
    image: product1,
    description: "Chaussures de football professionnelles avec crampons moulés",
    sizes: ["38", "39", "40", "41", "42"],
    colors: ["Noir", "Blanc"],
    features: [
      "Semelle en TPU haute performance",
      "Matériau synthétique respirant",
      "Poids léger : 220g"
    ]
  }
];



export const playersData = [
  {
    id: 1,
    name: "Kylian MBAPPE",
    role: "Joueur Français",
    value: "90M€",
    description: "Kylian Mbappé est un footballeur français évoluant au poste d’attaquant. Il est considéré comme l’un des meilleurs joueurs du monde.",
    image: maillotMbappe,
  },
  {
    id: 2,
    name: "Thibaut",
    role: "Joueur Français",
    value: "90M€",
    description: "Thibaut Courtois est un gardien de but belge, réputé pour ses performances exceptionnelles avec son équipe.",
    image: thibaut,
  },
  {
    id: 3,
    name: "Lamine",
    role: "Joueur Français",
    value: "90M€",
    description: "Lamine Yamal est un jeune prodige espagnol évoluant au poste d’attaquant, avec un grand avenir devant lui.",
    image: lamine,
  },
  {
    id: 4,
    name: "Messi",
    role: "Joueur Français",
    value: "90M€",
    description: "Lionel Messi est un footballeur argentin légendaire, considéré comme l'un des meilleurs joueurs de tous les temps.",
    image: messi,
  },
  {
    id: 5,
    name: "Kylian MBAPPE",
    role: "Joueur Français",
    value: "90M€",
    description: "Kylian Mbappé est un footballeur français évoluant au poste d’attaquant.",
    image: mbappe,
  },
  {
    id: 6,
    name: "Ronaldo",
    role: "Joueur Français",
    value: "90M€",
    description: "Cristiano Ronaldo est un joueur portugais renommé pour sa puissance physique et ses exploits en attaque.",
    image: ronaldo,
  },
  {
    id: 7,
    name: "Junior",
    role: "Joueur Français",
    value: "90M€",
    description: "Vini est un footballeur brésilien réputé pour sa créativité et ses dribbles spectaculaires.",
    image: junior,
  },
  {
    id: 8,
    name: "Hakimi",
    role: "Joueur Français",
    value: "90M€",
    description: "Achraf Hakimi est un défenseur marocain connu pour sa rapidité et ses capacités offensives sur le flanc droit.",
    image: hakimi,
  },
  {
    id: 9,
    name: "Benzema",
    role: "Joueur Français",
    value: "90M€",
    description: "Karim Benzema est un attaquant français, célèbre pour ses qualités techniques et son intelligence de jeu.",
    image: benzema,
  },
  {
    id: 10,
    name: "Jude",
    role: "Joueur Français",
    value: "90M€",
    description: "Jude Bellingham est un jeune milieu de terrain anglais, reconnu pour son dynamisme et sa vision du jeu.",
    image: jude,
  }
];
