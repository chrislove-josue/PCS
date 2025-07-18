import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
// import { FaComments } from 'react-icons/fa';
// import { IoSearchOutline } from "react-icons/io5";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import logo from '../../assets/logo.svg';

const Nav = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [ setIsMenuOpen] = useState(false);
  // const navigate = useNavigate();

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const getButtonClass = (menu) => {
    return `flex items-center px-2 py-4 ${openMenu === menu ? 'bg-[#782101]' : 'hover:bg-[#782101]'}`;
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleClickOutside = (e) => {
    if (!e.target.closest('.dropdown')) {
      setOpenMenu(null);
    }
  };

  // Ajoutez un écouteur d'événements pour détecter les clics en dehors du menu
  React.useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <div
      className="flex flex-col gap-4 py-6 text-white Nav  title "
      style={{
        background: `linear-gradient(180deg, #FF4500 -50%, #000000 100%)`
      }}
    >
      <div className="flex items-center justify-between w-full px-4 md:px-6 mx-auto max-w-6xl">
        <img src={logo} alt="Logo" className="w-16 h-auto" />

        {/* Icônes visibles sur mobile et ordinateur */}
        {/* <div className="flex items-center gap-3 ml-auto">
          <div className="text-xl chat-icon">
            <FaComments />
          </div>
          <div className="text-xl search-icon">
            <IoSearchOutline />
          </div>
        </div> */}

        {/* Menu hamburger uniquement pour mobile */}
        <div className="flex items-center ml-4 lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <button className="text-white">
            {isMobileMenuOpen ? '✖️' : '☰'}
          </button>
        </div>

        {/* Menu déroulant MON COMPTE sur ordinateur */}
        <div className="items-center hidden gap-3 lg:flex">
          <div className="relative text-2xl font-medium dropdown">
            <button
              className={getButtonClass('compte')}
              onClick={() => toggleMenu('compte')}
              aria-expanded={openMenu === 'compte'}
            >
              MON COMPTE
              {openMenu === 'compte' ? (
                <TiArrowSortedUp className="text-white" />
              ) : (
                <TiArrowSortedDown className="text-white" />
              )}
            </button>
            {openMenu === 'compte' && (
              <ul className="absolute right-0 z-50 flex flex-col items-start justify-center gap-10 p-5 text-xl text-white uppercase border-[#FF4500] border-2 w-60 dropdown-menu lg:text-xl" style={{ backgroundColor: '#451301' }}>
                <li><NavLink to="/players" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>JOUEURS</NavLink></li>
                <li><NavLink to="/referees" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ARBITRES</NavLink></li>
                <li><NavLink to="/coach" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>COACHS</NavLink></li>
                <li><NavLink to="/licenses" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>LICENCES</NavLink></li>
                <li><NavLink to="/franchises" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>FRANCHISES</NavLink></li>
                <li><NavLink to="/location" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>Club de football</NavLink></li>
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Menu mobile ouvert */}
      {isMobileMenuOpen && (
        <div className="flex flex-col mx-auto max-w-6xl items-start gap-3 mt-4 text-xl font-medium text-white lg:hidden">
          <NavLink to="/" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ACCUEIL</NavLink>
          <NavLink to="/concept" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>CONCEPT</NavLink>

          {/* Menu déroulant CALENDRIER */}
          <div className="relative dropdown">
            <button
              className={getButtonClass('calendar')}
              onClick={() => toggleMenu('calendar')}
              aria-expanded={openMenu === 'calendar'}
            >
              CALENDRIER
              {openMenu === 'calendar' ? (
                <TiArrowSortedUp className="text-white" />
              ) : (
                <TiArrowSortedDown className="text-white" />
              )}
            </button>
            {openMenu === 'calendar' && (
              <ul className="z-10 flex flex-col gap-2 p-5 text-white dropdown-menu">
                <NavLink
                  to="/calendar"
                  className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}
                  onClick={closeMenu}
                >
                  CALENDRIER
                </NavLink>
                <NavLink
                  to="/resultsList"
                  className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}
                  onClick={closeMenu}
                >
                  RÉSULTATS
                </NavLink>
              </ul>
            )}
          </div>

          {/* Autres menus */}
          <NavLink to="/teams" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ÉQUIPES</NavLink>
          <NavLink to="/shop" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>BOUTIQUE</NavLink>
          <NavLink to="/licence_franchise" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>DEVENIR LICENCE/FRANCHISE</NavLink>
          <NavLink to="/transferts" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>TRANSFERTS/ACHATS DE JOUEURS</NavLink>

          {/* Menu déroulant ANNONCES */}
          <div className="relative dropdown">
            <button
              className={getButtonClass('annonces')}
              onClick={() => toggleMenu('annonces')}
              aria-expanded={openMenu === 'annonces'}
            >
              ANNONCES
              {openMenu === 'annonces' ? (
                <TiArrowSortedUp className="text-white" />
              ) : (
                <TiArrowSortedDown className="text-white" />
              )}
            </button>
            {openMenu === 'annonces' && (
              <ul className="z-10 flex flex-col gap-2 p-5 text-white dropdown-menu uppercase">
                <NavLink
                  to="/findReferee"
                  className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}
                  onClick={closeMenu}
                >
                  PROPOSER OU TROUVER UN ARBITRE
                </NavLink>
                <NavLink
                  to="/findSoccerField"
                  className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}
                  onClick={closeMenu}
                >
                  PROPOSER OU TROUVER UN TERRAIN
                </NavLink>
                <NavLink
                  to="/organizeMatchesTournaments"
                  className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}
                  onClick={closeMenu}
                >
                  PROPOSER OU ORGANISER MATCH OU TOURNOIS
                </NavLink>
                <NavLink
                  to="/newspcs"
                  className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}
                  onClick={closeMenu}
                >
                  les annonces de la comptition pcs
                </NavLink>
              </ul>
            )}
          </div>

          <NavLink to="/joinTeam" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>REJOINDRE LA TEAM PCS</NavLink>
          <NavLink to="/newsList" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ACTUALITÉS</NavLink>
        </div>
      )}

      {/* Menu classique pour les écrans plus larges */}
      <div className="items-center mx-auto max-w-6xl justify-between hidden font-medium lg:text-[25px] xl:text-xl lg:flex">
        <NavLink to="/" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ACCUEIL</NavLink>
        <NavLink to="/concept" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>CONCEPT</NavLink>
        <div className="relative dropdown">
          <button
            className={getButtonClass('calendar')}
            onClick={() => toggleMenu('calendar')}
            aria-expanded={openMenu === 'calendar'}
          >
            CALENDRIER
            {openMenu === 'calendar' ? (
              <TiArrowSortedUp className="text-white" />
            ) : (
              <TiArrowSortedDown className="text-white" />
            )}
          </button>
          {openMenu === 'calendar' && (
            <ul className="dropdown-menu absolute z-30 p-5 text-white gap-10 flex flex-col bg-[#451301] text-xl">
            <li><NavLink to="/calendar" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>CALENDRIER</NavLink></li>
              <li><NavLink to="/resultsList" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>RÉSULTATS</NavLink></li>
            </ul>
          )}
        </div>
        <NavLink to="/teams" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ÉQUIPES</NavLink>
        <NavLink to="/shop" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>BOUTIQUE</NavLink>
        <NavLink to="/licence_franchise" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>DEVENIR LICENCE/FRANCHISE</NavLink>
        <NavLink to="/transferts" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>TRANSFERTS/ACHATS DE JOUEURS</NavLink>
        <div className="relative dropdown">
          <button
            className={getButtonClass('annonces')}
            onClick={() => toggleMenu('annonces')}
            aria-expanded={openMenu === 'annonces'}
          >
            ANNONCES
            {openMenu === 'annonces' ? (
              <TiArrowSortedUp className="text-white" />
            ) : (
              <TiArrowSortedDown className="text-white" />
            )}
          </button>
          {openMenu === 'annonces' && (
            <ul className="dropdown-menu absolute p-5 text-white z-50 gap-10 flex flex-col bg-[#451301] w-96 left-0 text-xl uppercase">
              <li><NavLink to="/findReferee" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>PROPOSER OU TROUVER UN ARBITRE</NavLink></li>
              <li><NavLink to="/findMatch" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>PROPOSER OU TROUVER  match ou tournois</NavLink></li>
              <li><NavLink to="/findSoccerField" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>PROPOSER OU TROUVER UN TERRAIN</NavLink></li>
              <li><NavLink to="/organizeMatchesTournaments" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>PROPOSER OU ORGANISER MATCH OU TOURNOIS</NavLink></li>
              <li><NavLink to="/newspcs" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>les annonces de la compétition pcs</NavLink></li>
            </ul>
          )}
        </div>
        <NavLink to="/joinTeam" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>REJOINDRE LA TEAM PCS</NavLink>
        <NavLink to="/newsList" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ACTUALITÉS</NavLink>
      </div>
    </div>
  );
};

export default Nav;
