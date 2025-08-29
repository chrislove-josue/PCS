import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import logo from '../../assets/logo.svg';
import { FiMenu, FiX } from 'react-icons/fi';

const activeClass = "bg-[#FF4500] px-2 py-4";
const inactiveClass = "hover:bg-[#782101] px-2 py-4";

const DropdownMenu = ({ isOpen, items, closeMenu, extraClass = '', style }) => {
  if (!isOpen) return null;
  return (
    <ul className={`dropdown-menu absolute z-50 flex flex-col gap-10 p-5 text-white uppercase ${extraClass}`} style={style}>
      {items.map(({ to, label, onClick }, i) => (
        <li key={i}>
          <NavLink
            to={to}
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
            onClick={onClick || closeMenu}
          >
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

const Nav = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const handleClickOutside = (e) => {
    if (!e.target.closest('.dropdown')) {
      setOpenMenu(null);
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const compteItems = [
    { to: "/players", label: "JOUEURS" },
    { to: "/referees", label: "ARBITRES" },
    { to: "/coach", label: "COACHS" },
    { to: "/licenses", label: "LICENCES" },
    { to: "/franchises", label: "FRANCHISES" },
    { to: "/location", label: "Club de football" },
  ];

  const calendarItems = [
    { to: "/calendar", label: "CALENDRIER" },
    { to: "/resultsList", label: "RÉSULTATS" },
  ];

  const annoncesItems = [
    { to: "/findReferee", label: "PROPOSER OU TROUVER UN ARBITRE" },
    { to: "/findSoccerField", label: "PROPOSER OU TROUVER UN TERRAIN" },
    { to: "/organizeMatchesTournaments", label: "PROPOSER OU ORGANISER MATCH OU TOURNOIS" },
    { to: "/newspcs", label: "les annonces de la compétition pcs" },
  ];

  const getButtonClass = (menu) =>
    `flex items-center px-2 py-4 ${openMenu === menu ? 'bg-[#782101]' : 'hover:bg-[#782101]'}`;

  return (
    <div
      className="flex flex-col gap-4 py-6 text-white Nav title"
      style={{ background: "linear-gradient(180deg, #FF4500 -50%, #000000 100%)" }}
    >
      <div className="flex items-center justify-between w-full max-w-6xl px-4 mx-auto">
        <img src={logo} alt="Logo" className="w-16 h-auto" />

        <div className="flex items-center ml-4 lg:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-3xl text-white focus:outline-none"
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Desktop menu compte */}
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
            <DropdownMenu
              isOpen={openMenu === 'compte'}
              items={compteItems}
              extraClass="w-60 lg:text-xl"
              style={{ backgroundColor: '#451301' }}
            />
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="flex flex-col items-start max-w-6xl gap-3 mx-auto mt-4 text-xl font-medium text-white lg:hidden">
          <NavLink to="/" className={({ isActive }) => isActive ? activeClass : inactiveClass}>ACCUEIL</NavLink>
          <NavLink to="/concept" className={({ isActive }) => isActive ? activeClass : inactiveClass}>CONCEPT</NavLink>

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
            <DropdownMenu
              isOpen={openMenu === 'calendar'}
              items={calendarItems}
              closeMenu={() => setOpenMenu(null)}
              extraClass="z-10 gap-2 p-5"
            />
          </div>

          <NavLink to="/teams" className={({ isActive }) => isActive ? activeClass : inactiveClass}>ÉQUIPES</NavLink>
          <NavLink to="/shop" className={({ isActive }) => isActive ? activeClass : inactiveClass}>BOUTIQUE</NavLink>
          <NavLink to="/licence_franchise" className={({ isActive }) => isActive ? activeClass : inactiveClass}>DEVENIR LICENCE/FRANCHISE</NavLink>
          <NavLink to="/transferts" className={({ isActive }) => isActive ? activeClass : inactiveClass}>TRANSFERTS/ACHATS DE JOUEURS</NavLink>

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
            <DropdownMenu
              isOpen={openMenu === 'annonces'}
              items={annoncesItems}
              closeMenu={() => setOpenMenu(null)}
              extraClass="z-10 gap-2 p-5 uppercase"
            />
          </div>

          <NavLink to="/joinTeam" className={({ isActive }) => isActive ? activeClass : inactiveClass}>REJOINDRE LA TEAM PCS</NavLink>
          <NavLink to="/newsList" className={({ isActive }) => isActive ? activeClass : inactiveClass}>ACTUALITÉS</NavLink>
        </div>
      )}

      {/* Desktop full menu */}
      <div className="items-center mx-auto max-w-6xl 4xl:max-w-9xl justify-between hidden font-medium lg:text-[25px] xl:text-xl lg:flex">
        <NavLink to="/" className={({ isActive }) => isActive ? activeClass : inactiveClass}>ACCUEIL</NavLink>
        <NavLink to="/concept" className={({ isActive }) => isActive ? activeClass : inactiveClass}>CONCEPT</NavLink>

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
          <DropdownMenu
            isOpen={openMenu === 'calendar'}
            items={calendarItems}
            extraClass="bg-[#451301] w-auto flex-col gap-10 p-5 text-xl"
          />
        </div>

        <NavLink to="/teams" className={({ isActive }) => isActive ? activeClass : inactiveClass}>ÉQUIPES</NavLink>
        <NavLink to="/shop" className={({ isActive }) => isActive ? activeClass : inactiveClass}>BOUTIQUE</NavLink>
        <NavLink to="/licence_franchise" className={({ isActive }) => isActive ? activeClass : inactiveClass}>DEVENIR LICENCE/FRANCHISE</NavLink>
        <NavLink to="/transferts" className={({ isActive }) => isActive ? activeClass : inactiveClass}>TRANSFERTS/ACHATS DE JOUEURS</NavLink>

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
          <DropdownMenu
            isOpen={openMenu === 'annonces'}
            items={[
              { to: "/findReferee", label: "PROPOSER OU TROUVER UN ARBITRE" },
              { to: "/findMatch", label: "PROPOSER OU TROUVER match ou tournois" },
              { to: "/findSoccerField", label: "PROPOSER OU TROUVER UN TERRAIN" },
              { to: "/organizeMatchesTournaments", label: "PROPOSER OU ORGANISER MATCH OU TOURNOIS" },
              { to: "/newspcs", label: "les annonces de la compétition pcs" },
            ]}
            extraClass="bg-[#451301] w-96 left-0 flex-col gap-10 p-5 text-xl uppercase"
          />
        </div>

        <NavLink to="/joinTeam" className={({ isActive }) => isActive ? activeClass : inactiveClass}>REJOINDRE LA TEAM PCS</NavLink>
        <NavLink to="/newsList" className={({ isActive }) => isActive ? activeClass : inactiveClass}>ACTUALITÉS</NavLink>
      </div>
    </div>
  );
};

export default Nav;
