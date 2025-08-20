import React, { useState } from 'react'
import l from './assets/lo.png'
import { Link } from 'react-router-dom'
import { BiMenu } from 'react-icons/bi';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>

      <div className='md:px-24 pt-10  '>

        <div className='bg-amber-100 px-24 w-full rounded-3xl'>

          <div className='md:px-10 flex justify-between'>

            <div className='md:-ms-0 -ms-20'>

              <img src={l} alt="" className='w-20  h-20' />

            </div>

            <div className='md:flex hidden  gap-4 py-5'>
              <Link to={'/'}> <h1 className='font-bold md:text-xl'>Home</h1></Link>
              <h1 className='font-bold md:text-xl'>Product</h1>
              <h1 className='font-bold md:text-xl'>contact</h1>

              <Link to={'login'}>
                <button className='bg-amber-500 p-2 rounded-4xl font-medium'>Login</button>

              </Link>
            </div>

          </div>

        </div>

         <div className="md:hidden -mt-14 ms-28  ps-52 ">

            <button onClick={() => setMenuOpen(!menuOpen)} className='bg-amber-300 '>
              <BiMenu size={20} />
            </button>

            {menuOpen && (
              <div className="mt-2 space-y-2 bg-amber-100 p-2 rounded">
                <Link to="/" className="block font-bold text-lg">Home</Link>
                <Link to="/product" className="block font-bold text-lg">Product</Link>
                <Link to="/contact" className="block font-bold text-lg">Contact</Link>
                <Link to="/login" className="block">
                  <button className="bg-amber-500  py-1 px-3 rounded">Login</button>
                </Link>
              </div>
            )}
          </div>







      </div>








    </>
  )
}

export default Header