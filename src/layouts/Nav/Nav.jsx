import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  TiArrowSortedDown,
  TiArrowSortedUp
} from "react-icons/ti";
import { FiMenu, FiX, FiShoppingCart } from "react-icons/fi";
import { FaPlus, FaMinus } from "react-icons/fa";
import logo from "../../assets/logo.png";

const activeClass = "bg-[#FF4500] px-2 py-2";
const inactiveClass = "hover:bg-[#782101] px-2 py-2";

const DropdownMenu = ({ isOpen, items, closeMenu, extraClass = '', style, isMobile = false }) => {
  if (!isOpen) return null;
  return (
    <ul
      className={`${isMobile
        ? "flex flex-col w-full bg-[#451301] text-white rounded-md"
        : "absolute z-50 flex flex-col p-1.5 text-white uppercase"} ${extraClass}`}
      style={style}
    >
      {items.map(({ to, label, onClick }, i) => (
        <li key={i}>
          <NavLink
            to={to}
            className={({ isActive }) =>
              `${isActive ? activeClass : inactiveClass} block px-2 py-2 lg:py-0`
            }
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
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Maillot du Real", price: 100, quantity: 2, img: "/images/maillot.jpg" },
    { id: 2, name: "Porte - clé", price: 20, quantity: 2, img: "/images/cle.jpg" },
    { id: 3, name: "Gourde d’eau", price: 35, quantity: 2, img: "/images/gourde.jpg" },
  ]);

  const toggleMenu = (menu) => setOpenMenu(openMenu === menu ? null : menu);
  const handleClickOutside = (e) => {
    if (!e.target.closest(".dropdown")) setOpenMenu(null);
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const compteItems = [
    { to: "/players", label: "JOUEURS" },
    { to: "/referees", label: "ARBITRES" },
    { to: "/coach", label: "COACHS" },
    { to: "/licenses", label: "LICENCES" },
    { to: "/franchises", label: "FRANCHISES" },
    { to: "/location", label: "Club de football" },
  ];

  const annoncesItems = [
    { to: "/findReferee", label: "PROPOSER OU TROUVER UN ARBITRE" },
    { to: "/findSoccerField", label: "PROPOSER OU TROUVER UN TERRAIN" },
    { to: "/findMatch", label: "PROPOSER OU TROUVER MATCH OU TOURNOIS" },
    { to: "/newsList", label: "les annonces de la compétition pcs" },
  ];

  const getButtonClass = (menu) =>
    `flex items-center px-4 py-4 ${openMenu === menu ? 'bg-[#782101]' : 'hover:bg-[#782101]'}`;

  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div
      className="relative flex flex-col gap-4 py-6 text-white Nav title"
      style={{ background: "linear-gradient(180deg, #FF4500 -50%, #000000 100%)" }}
    >
      <div className="flex items-center justify-between w-full px-4 mx-auto max-w-8xl lg:px-20">
        {/* Logo */}
        <div className="relative flex items-center justify-center w-20 h-20">
          <div className="absolute inset-0 bg-black rounded-full"></div>
          <img src={logo} alt="Logo" className="relative object-contain w-16 h-auto" />
        </div>

        {/* Icons mobile */}
        <div className="flex items-center gap-4 ml-4 lg:hidden">
          {/* Panier */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative text-2xl text-white focus:outline-none"
          >
            <FiShoppingCart />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 px-1 text-xs bg-[#FF4500] rounded-full">
                {cartItems.length}
              </span>
            )}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-3xl text-white focus:outline-none"
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Desktop menu compte */}
        <div className="items-center hidden gap-3 lg:flex">
          <div className="relative flex items-center gap-4 text-2xl font-medium dropdown">
            {/* Icône panier (desktop) - déplacée avant "MON COMPTE" */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative text-2xl text-white hover:text-[#FF4500] transition"
            >
              <FiShoppingCart />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 px-1 text-xs bg-[#FF4500] rounded-full">
                  {cartItems.length}
                </span>
              )}
            </button>

            {/* Bouton MON COMPTE */}
            <button
              className={getButtonClass("compte")}
              onClick={() => toggleMenu("compte")}
              aria-expanded={openMenu === "compte"}
            >
              MON COMPTE
              {openMenu === "compte" ? (
                <TiArrowSortedUp className="text-white" />
              ) : (
                <TiArrowSortedDown className="text-white" />
              )}
            </button>

            {/* Menu déroulant du compte */}
            <DropdownMenu
              isOpen={openMenu === "compte"}
              items={compteItems}
              extraClass="w-60 lg:text-xl top-full left-0 mt-2 shadow-lg rounded-md"
              style={{ backgroundColor: "#451301", position: "absolute" }}
            />

          </div>
        </div>


      </div>

      {/* ----------- PANIER LATÉRAL ----------- */}
      <div
        className={`fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        onClick={() => setIsCartOpen(false)} // clic sur le fond ferme le panier
      >
        <div
          className={`relative w-96 bg-[#0e0e0e] text-white h-full p-6 overflow-y-auto transform transition-transform duration-300 ${isCartOpen ? "translate-x-0" : "translate-x-full"
            }`}
          onClick={(e) => e.stopPropagation()} // empêche la propagation du clic au fond
        >
          <button
            className="absolute text-2xl top-4 right-4"
            onClick={() => setIsCartOpen(false)}
          >
            <FiX />
          </button>

          <h2 className="text-2xl font-bold text-[#FF4500] mb-6">Panier</h2>

          {cartItems.length === 0 ? (
            <p className="text-gray-400">Votre panier est vide.</p>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 pb-3 border-b border-gray-700">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="object-cover w-16 h-16 rounded-md"
                  />
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold">{item.name}</h3>
                    <p className="text-xs text-gray-400">{item.price.toFixed(2)}€</p>
                    <div className="flex items-center mt-1">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="px-2 py-1 bg-[#FF4500] text-white text-xs"
                      >
                        <FaMinus />
                      </button>
                      <span className="px-3">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="px-2 py-1 bg-[#FF4500] text-white text-xs"
                      >
                        <FaPlus />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[#FF4500] font-semibold">
                      {(item.price * item.quantity).toFixed(2)}€
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="mt-1 text-xs text-gray-400 hover:text-white"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <hr className="my-4 border-gray-700" />
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Sous-total</span>
            <span className="font-semibold text-[#FF4500]">{total.toFixed(2)}€</span>
          </div>

          <div className="flex gap-3 mt-6">
            <button className="w-1/2 border border-[#FF4500] text-[#FF4500] py-2 rounded hover:bg-[#FF4500] hover:text-white transition">
              Voir le panier
            </button>
            <button className="w-1/2 bg-[#FF4500] text-white py-2 rounded hover:bg-[#782101] transition">
              Passer au paiement
            </button>
          </div>
        </div>
      </div>


      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="flex flex-col items-start max-w-6xl gap-3 mx-auto mt-4 text-xl font-medium text-white lg:hidden">
          <NavLink to="/" className={({ isActive }) => isActive ? activeClass : inactiveClass}>ACCUEIL</NavLink>
          <NavLink to="/concept" className={({ isActive }) => isActive ? activeClass : inactiveClass}>CONCEPT</NavLink>
          <NavLink to="/calendar" className={({ isActive }) => isActive ? activeClass : inactiveClass}>CALENDRIER</NavLink>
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
              isMobile={true}
            />
          </div>

          <NavLink to="/joinTeam" className={({ isActive }) => isActive ? activeClass : inactiveClass}>REJOINDRE LA TEAM PCS</NavLink>
          <NavLink to="/newsList" className={({ isActive }) => isActive ? activeClass : inactiveClass}>ACTUALITÉS</NavLink>
        </div>
      )}

      {/* DESKTOP MENU */}
      <div className="items-center mx-auto max-w-8xl justify-between hidden font-medium lg:text-[20px] xl:text-[22px] lg:flex">
        <NavLink to="/" className={({ isActive }) => isActive ? activeClass : inactiveClass}>ACCUEIL</NavLink>
        <NavLink to="/concept" className={({ isActive }) => isActive ? activeClass : inactiveClass}>CONCEPT</NavLink>
        <NavLink to="/calendar" className={({ isActive }) => isActive ? activeClass : inactiveClass}>CALENDRIER</NavLink>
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
// Related portions of src/layouts/footer/index.jsx: