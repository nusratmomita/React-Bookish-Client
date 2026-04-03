import React, { useContext } from 'react';
import siteLogo from '../assets/siteLogo.png';
import { Link, NavLink } from 'react-router';
import './Header.css';
import { toast } from 'react-toastify';
import { AuthContext } from '../Authentication/AuthContext';
import { FiLogOut } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";

const Header = () => {

    const {user , handleLogout} = useContext(AuthContext);

    const handleSignOut = () => {
        handleLogout()
        .then(()=>{
            toast.success("You've logged out successfully" );
        })
        .catch(()=>{
        })
    }

    return (
        <div className="navbar bg-[#ffffff] shadow-sm px-10 sticky z-50 top-0">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="text-[#000000] text-6xl font-bold lg:text-6xl menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {
                            user && user?.email ?
                            <>
                                <li className='navLinks'><NavLink to="/">Home</NavLink></li>
                                <li className='navLinks lg:ml-10'><NavLink to="/allBooks">All Todos</NavLink></li>
                                {/* <li className='navLinks lg:ml-10'><NavLink to="/addBooks">Add Books</NavLink></li>
                                <li className='navLinks lg:ml-10'><NavLink to="/myBooks">My Books</NavLink></li> */}
                                <li className='navLinks lg:ml-10'><NavLink to="/dashboard">Dashboard</NavLink></li>
                            </>
                            :
                            <>
                                <li className='navLinks'><NavLink to="/">Home</NavLink></li>
                                <li className='navLinks lg:ml-10'><NavLink to="/allBooks">All Todos</NavLink></li>
                                <li className='navLinks lg:ml-10'><NavLink to="/login">Login</NavLink></li>
                                <li className='navLinks lg:ml-10'><NavLink to="/register">Register</NavLink></li>
                            </>
                        }
                    </ul>
                </div>
                <img className="hidden lg:block object-cover" src={siteLogo} alt="siteLogo" />
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className=" menu-horizontal text-[#000002] text-xl font-semibold">
                   {
                        user && user?.email ?
                        <>
                            <li className='navLinks'><NavLink to="/">Home</NavLink></li>
                            <li className='navLinks lg:ml-10'><NavLink to="/allBooks">All Todos</NavLink></li>
                            {/* <li className='navLinks lg:ml-10'><NavLink to="/addBooks">Add Books</NavLink></li>
                            <li className='navLinks lg:ml-10'><NavLink to="/myBooks">My Books</NavLink></li> */}
                            <li className='navLinks lg:ml-10'><NavLink to="/dashboard">Dashboard</NavLink></li>
                        </>
                        :
                        <>
                            <li className='navLinks'><NavLink to="/">Home</NavLink></li>
                            <li className='navLinks lg:ml-10'><NavLink to="/allBooks">All Todos</NavLink></li>
                            <li className='navLinks lg:ml-10'><NavLink to="/login">Login</NavLink></li>
                            <li className='navLinks lg:ml-10'><NavLink to="/register">Register</NavLink></li>
                        </>
                    }
                </ul>
            </div>
            <div className="ml-10 navbar-end ">
                <div className='hidden lg:flex  px-6 rounded-3xl  py-1 gap-2 lg:gap-4 justify-center Books-center'>
                    {
                        user && user?.email ?
                        <>
                            <h1 className='text-[#2D336B] text-xl font-bold whitespace-nowrap'>Hi,{user?.displayName ? user?.displayName : "User"}</h1>
                        </>
                        :
                        <h1 className='text-[#2D336B] text-xl font-bold whitespace-nowrap'>Hi,BookWorm</h1>
                    }
                </div>
                {
                    (user && user?.email) ?
                    <button className="p-2 flex gap-2 bg-[#2D336B] text-white rounded-xl justify-center items-center cursor-pointer hover:bg-transparent hover:text-[#2D336B] text-md border border-transparent hover:border-[#2D336B] group" onClick={handleSignOut} ><FiLogOut className='text-white group-hover:text-[#2D336B] ml-2' size={15}></FiLogOut>Logout</button>
                    :
                    "" 
                }
            </div>
        </div>
    );
};

export default Header;