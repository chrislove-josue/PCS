import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaComments } from 'react-icons/fa';
import { IoSearchOutline } from "react-icons/io5";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import logo from '../../assets/logo.svg';

const Nav = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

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
      className="Nav flex flex-col py-6 px-5 text-white font-bold gap-6 title"
      style={{
        background: `linear-gradient(180deg, #FF4500 -50%, #000000 100%)`
      }}
    >
      <div className="flex justify-between items-center w-full">
        <img src={logo} alt="Logo" className="w-16 h-auto" />

        {/* Icônes visibles sur mobile et ordinateur */}
        <div className="flex gap-3 items-center ml-auto">
          <div className="chat-icon text-lg">
            <FaComments />
          </div>
          <div className="search-icon text-lg">
            <IoSearchOutline />
          </div>
        </div>

        {/* Menu hamburger uniquement pour mobile */}
        <div className="lg:hidden flex items-center ml-4" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <button className="text-white">
            {isMobileMenuOpen ? '✖️' : '☰'}
          </button>
        </div>

        {/* Menu déroulant MON COMPTE sur ordinateur */}
        <div className="hidden lg:flex gap-3 items-center">
          <div className="dropdown relative text-2xl">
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
              <ul className="absolute w-60 text-xl dropdown-menu flex flex-col justify-center items-start  gap-10 p-5 text-white z-50 right-0 lg:text-xl" style={{ backgroundColor: '#451301' }}>
                <li><NavLink to="/players" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>JOUEURS</NavLink></li>
                <li><NavLink to="/referees" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ARBITRES</NavLink></li>
                <li><NavLink to="/coach" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>COACHS</NavLink></li>
                <li><NavLink to="/licenses" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>LICENCES</NavLink></li>
                <li><NavLink to="/franchises" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>FRANCHISES</NavLink></li>
                <li><NavLink to="/partners" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>PARTENAIRES</NavLink></li>
                <li><NavLink to="/pubs" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>PUBLICITÉS</NavLink></li>
                <li><NavLink to="/location" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>LOCATION DE TERRAINS</NavLink></li>
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Menu mobile ouvert */}
      {isMobileMenuOpen && (
        <div className="lg:hidden flex flex-col items-start gap-3 mt-4 text-white text-2xl">
          <NavLink to="/" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ACCUEIL</NavLink>
          <NavLink to="/concept" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>CONCEPT</NavLink>

          {/* Menu déroulant CALENDRIER */}
          <div className="dropdown relative">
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
              <ul className="dropdown-menu flex flex-col  gap-2 p-5 text-white z-10">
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
          <NavLink to="/transferts" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>TRANSFERTS/ACHATS DE JOUEURS</NavLink>

          {/* Menu déroulant ANNONCES */}
          <div className="dropdown relative">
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
              <ul className="dropdown-menu flex flex-col  gap-2 p-5 text-white z-10">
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
              </ul>
            )}
          </div>

          <NavLink to="/joinTeam" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>REJOINDRE L'ÉQUIPE</NavLink>
          <NavLink to="/newsList" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ACTUALITÉS</NavLink>
        </div>
      )}

      {/* Menu classique pour les écrans plus larges */}
      <div className="hidden lg:flex justify-end items-center text-2xl mt-6">
        <NavLink to="/" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ACCUEIL</NavLink>
        <NavLink to="/concept" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>CONCEPT</NavLink>
        <div className="dropdown relative">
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
            <ul className="dropdown-menu absolute p-5 text-white z-10 gap-10 flex flex-col bg-[#451301] text-xl">
              <li><NavLink to="/calendar" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>CALENDRIER</NavLink></li>
              <li><NavLink to="/resultsList" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>RÉSULTATS</NavLink></li>
            </ul>
          )}
        </div>
        <NavLink to="/teams" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ÉQUIPES</NavLink>
        <NavLink to="/shop" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>BOUTIQUE</NavLink>
        <NavLink to="/transferts" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>TRANSFERTS/ACHATS DE JOUEURS</NavLink>
        <div className="dropdown relative">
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
            <ul className="dropdown-menu absolute p-5 text-white z-50 gap-10 flex flex-col bg-[#451301] w-96 left-0 text-xl">
              <li><NavLink to="/findReferee" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>PROPOSER OU TROUVER UN ARBITRE</NavLink></li>
              <li><NavLink to="/findSoccerField" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>PROPOSER OU TROUVER UN TERRAIN</NavLink></li>
              <li><NavLink to="/organizeMatchesTournaments" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>PROPOSER OU ORGANISER MATCH OU TOURNOIS</NavLink></li>
            </ul>
          )}
        </div>
        <NavLink to="/joinTeam" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>REJOINDRE L'ÉQUIPE</NavLink>
        <NavLink to="/newsList" className={({ isActive }) => isActive ? 'bg-[#FF4500] px-2 py-4' : 'hover:bg-[#782101] px-2 py-4'}>ACTUALITÉS</NavLink>
      </div>
    </div>
  );
};

export default Nav;
