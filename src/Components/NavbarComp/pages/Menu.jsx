import React, { useContext } from 'react'
import { CiSearch } from "react-icons/ci";
import { Link, NavLink } from 'react-router-dom';
import { AuthUser } from '../../../Context/AuthUserContext';
import { FaShoppingCart } from "react-icons/fa";
import { myCart } from '../../../Context/CartContext';

const Menu = ({ search, setSearch }) => {
    let {cart} = useContext(myCart);
    let {userData,logout} = useContext(AuthUser);


    function validUser() {
        return(
            <div className='flex gap-5'>
                <section className='flex gap-5'>
                    <img src={userData?.photoURL} className='w-9 rounded-full'></img>
                    <h1>{userData?.displayName}</h1>
                </section>
                <NavLink to="/cart" className='flex'> <FaShoppingCart className='text-orange-500 text-3xl'/><span>{cart.length}</span></NavLink>
                <button className='text-white' onClick={logout}>LOGOUT</button>
            </div>
        )
    }
    function invalidUser() {
        return (
            <>

                <Link to="/login" className='text-white'>Login</Link>
                <Link to="/register" className='text-white'>Register</Link>

            </>
        )
    }


    return (

        <div className='flex gap-5'>
            <form className='relative'>
                <CiSearch className='absolute top-1.5 left-3' />
                <input type="text " placeholder='search' className='border-none bg-[#aaa7a745] pl-10 
                    rounded-[40px] outline-none' onChange={(e) => setSearch(e.target.value)} />
            </form>

            <div className="right-nav flex gap-10">
                <Link to="/" >Home</Link>
            </div>

            {
                userData?.emailVerified ? validUser() : invalidUser()
            }

        </div>

    )
}

export default Menu