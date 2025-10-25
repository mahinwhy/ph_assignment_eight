import React from 'react';
import { Link, NavLink } from 'react-router';
import logoImage from '../../assets/logo.png'
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
    const links = <>
        <nav className='flex flex-col gap-8 text-base font-semibold lg:flex-row'>
            <NavLink to='/'><li className=''>Home</li></NavLink>
            <NavLink to='/about'><li className=''>Apps</li></NavLink>
            <NavLink to='/readList'><li className=''>Installations</li></NavLink>
        </nav>
    </>

    const logo = <>
        <Link to='/' className='flex gap-1 items-center'>
            <img src={logoImage} alt="" />
            <a className="p-0 text-base font-bold bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">HERO.IO</a>
        </Link>
    </>
    return (
        <div className="navbar bg-white max-w-6xl mx-auto">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                {logo}
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                <a href='https://github.com/mahinwhy' target='_blank' className="btn text-white bg-gradient-to-br from-[#632EE3] to-[#9F62F2]"><FaGithub />Contribute</a>
            </div>
        </div>
    );
};

export default Navbar;