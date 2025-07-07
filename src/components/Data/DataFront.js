
import arbitre_profile from '../../assets/arbitre_profile.png';
import stade from '../../assets/stade.png';
import arbitre from '../../assets/arbitre_card.png';

export const stadiums = [
    {
        id: 1,
        name: "METLIFE STADIUM",
        address: "Avenue St Jean , 2355 , Cotonou",
        capacity: "7000",
        dimensions: "106x35",
        buil_year: "2021",
        image: stade,
        description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.",
        type:"Amical"
    },
    {
        id: 2,
        name: "FITNESS STADIUM",
        address: "Rue Jacques , 2355 , Cotonou",
        capacity: "17000",
        dimensions: "206x45",
        year: "2019",
        image: stade,
        description:"Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of de Finibus Bonorum et Malorum (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, Lorem ipsum dolor sit amet.., comes from a line in section 1.10.32.",
        type:"Tournoi"
    },
    {
        id: 3,
        name: "METLIFE STADIUM",
        address: "Avenue St Jean , 2355 , Cotonou",
        capacity: "7000",
        dimensions: "106x35",
        year: "2021",
        image: stade,
        description:"Le MetLife Stadium est un stade moderne situé à Avenue St Jean, 2355, Cotonou, conçu pour accueillir jusqu'à 17 000 spectateurs. Ce stade polyvalent est le cœur battant des événements sportifs et culturels de la région. Avec ses installations de pointe, il offre une expérience de qualité supérieure aux fans de sport, mais aussi un cadre idéal pour des concerts, des festivals et des événements communautaires.Le MetLife Stadium se distingue par son design contemporain et ses infrastructures adaptées aux besoins des équipes et des spectateurs. Il est devenu un lieu incontournable pour les passionnés de sport à Cotonou, ",
        type:"Tournoi"
    },
    {
        id: 4,
        name: "FITNESS STADIUM",
        address: "Rue Jacques , 2355 , Cotonou",
        capacity: "17000",
        dimensions: "206x45",
        year: "2019",
        image: stade,
        description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.",
        type:"Compétition"
    },
];


export const referees = [
  
    {
      id: 1,
      fullName: "Jean Jacques",
      certification: "Nouvellement Diplômé",
      year: 25,
      language: "Français, Fon",
      level: "Ligue 1 Bénin, Coupe Du Monde;",
      type_referee: "Arbitre Central",
      nationality:"Béninoise",
      description:"Robert Junior est un arbitre de football de 35 ans avec 6 ans d'expérience dans le domaine. Certifié par la Fédération Béninoise de Football, il officie principalement dans les ligues nationales et a déjà arbitré plusieurs matchs importants, y compris des finales de coupe et des qualifications de championnat. Reconnu pour son impartialité et son calme sous pression Robert est respecté par les joueurs et entraîneurs pour sa gestion équitable des matchs. Il a su se distinguer par sa capacité à prendre des décisions justes même dans des situations complexes. ",
      experience: 1,
      qualification: "Arbitre Professionnel",
      image: arbitre,
      profile:arbitre_profile,
    },
    {
      id: 2,
      fullName: "Jeannet DUPONT",
      certification: "Nouvellement Diplômé",
      year: 25,
      language: "Français, Fon",
      level: "Ligue 1 Bénin; Coupe Du Monde; LaLiga; ",
      type_referee: "Arbitre Central",
      nationality:"Béninoise",
      description:"The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from de Finibus Bonorum et Malorum by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.",
      experience: 8,
      qualification: "certifié par FIFA",
      image: arbitre,
      profile:arbitre_profile,
    },
    {
      id: 3,
      fullName: "Jean Jacques",
      certification: "Nouvellement Diplômé",
      year: 25,
      language: "Français, Fon",
      level: "Ligue 1 Bénin, La Liga, CAN",
      type_referee: "Arbitre Central",
      nationality:"Béninoise",
      description:"Robert Junior est un arbitre de football de 35 ans avec 6 ans d'expérience dans le domaine. Certifié par la Fédération Béninoise de Football, il officie principalement dans les ligues nationales et a déjà arbitré plusieurs matchs importants, y compris des finales de coupe et des qualifications de championnat. Reconnu pour son impartialité et son calme sous pression Robert est respecté par les joueurs et entraîneurs pour sa gestion équitable des matchs. Il a su se distinguer par sa capacité à prendre des décisions justes même dans des situations complexes. ",
      experience: 1,
      qualification: "Nouvellement diplômé",
      image: arbitre,
      profile:arbitre_profile,
    },
  ];
  

  export const tournaments = [
    {
      id: 1,
      name: "Tournoi Amateur",
      announce: "Annonce Public",
      details: "Tournoi pour réperer les jeunes talents et pouvoir les faire intégré dans des équipes senior pour l’envisagement d’une carriere pro",
      image: stade,
      description:"Plusieurs variations de Lorem Ipsum peuvent être trouvées ici ou là, mais la majeure partie d'entre elles a été altérée par l'addition d'humour ou de mots aléatoires qui ne ressemblent pas une seconde à du texte standard. Si vous voulez utiliser un passage du Lorem Ipsum, vous devez être sûr qu'il n'y a rien d'embarrassant caché dans le texte. Tous les générateurs de Lorem Ipsum sur Internet tendent à reproduire le même extrait sans fin, ce qui fait de lipsum.com le seul vrai générateur de Lorem Ipsum. Iil utilise un dictionnaire de plus de 200 mots latins, en combinaison de plusieurs structures de phrases, pour générer un Lorem Ipsum irréprochable. Le Lorem Ipsum ainsi obtenu ne contient aucune répétition, ni ne contient des mots farfelus, ou des touches d'humour."
    },
    {
      id: 2,
      name: "Tournoi InterContineent",
      announce: "Sous demannde",
      details: "récompense pour les meileurs joueurs de toute les équipes  pour réperer les jeunes talents et pouvoir",
      image: stade,
      description:"On sait depuis longtemps que travailler avec du texte lisible et contenant du sens est source de distractions, et empêche de se concentrer sur la mise en page elle-même. L'avantage du Lorem Ipsum sur un texte générique comme 'Du texte. Du texte. Du texte.' est qu'il possède une distribution de lettres plus ou moins normale, et en tout cas comparable avec celle du français standard. De nombreuses suites logicielles de mise en page ou éditeurs de sites Web ont fait du Lorem Ipsum leur faux texte par défaut, et une recherche pour 'Lorem Ipsum' vous conduira vers de nombreux sites qui n'en sont encore qu'à leur phase de construction. Plusieurs versions sont apparues avec le temps, parfois par accident, souvent intentionnellement (histoire d'y rajouter de petits clins d'oeil, voire des phrases embarassantes)."
    },
    {
      id: 3,
      name: "Ligue Nationale Pro",
      announce: "Annonce Privée",
      details: "Tournoi pour réperer les jeunes talents et pouvoir les faire intégré dans des équipes senior pour l’envisagement d’une carriere prorécompense pour les meileurs joueurs de toute les équipes  ",
      image: stade,
      description:"Contrairement à une opinion répandue, le Lorem Ipsum n'est pas simplement du texte aléatoire. Il trouve ses racines dans une oeuvre de la littérature latine classique datant de 45 av. J.-C., le rendant vieux de 2000 ans. Un professeur du Hampden-Sydney College, en Virginie, s'est intéressé à un des mots latins les plus obscurs, consectetur, extrait d'un passage du Lorem Ipsum, et en étudiant tous les usages de ce mot dans la littérature classique, découvrit la source incontestable du Lorem Ipsum. Il provient en fait des sections 1.10.32 et 1.10.33 du De Finibus Bonorum et Malorum (Des Suprêmes Biens et des Suprêmes Maux) de Cicéron. Cet ouvrage, très populaire pendant la Renaissance, est un traité sur la théorie de l'éthique. Les premières lignes du Lorem Ipsum, Lorem ipsum dolor sit amet..., proviennent de la section 1.10.32."
    },
  ];
