import React from 'react';
import { NavLink } from 'react-router';

const NavBar = () => {
  return (
   <>
   
   <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <a className="btn btn-ghost text-xl"><NavLink to="/">SUNDURY</NavLink></a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><NavLink to="/">Home</NavLink></li>
      <li><NavLink to="/About">About</NavLink></li>
      <li><NavLink to="/Contuct">Contuct</NavLink></li>
    </ul>
  </div>
  <div className="navbar-end">
    <button className='btn '><NavLink to="/Loging">Loging</NavLink></button>
  </div>
</div>
   
   
   </>
  );
};

export default NavBar;