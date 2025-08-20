import React from 'react'
import { Link } from 'react-router-dom'

function Cart({cart}) {
  return (
    

      <div className='md:px-24 pt-10'>
        <h1 className='text-2xl font-bold mb-5'>Cart Items</h1>

        {cart.length === 0 ? (
            <p>No items in cart</p>
        ) : (
            <div className='grid md:grid-cols-3 md:gap-3'>
                {cart.map((item, index) => (
                    <div key={index} className='flex flex-col items-center gap-2 p-3 rounded shadow bg-yellow-100'>
                        <img src={item.image} alt="" className="w-52 h-36 object-cover" />
                        <h2 className='font-bold'>{item.name}</h2>
                        <p>Price: {item.price}</p>
                        <div className='bg-amber-200 w-fit px-2 mt-1 rounded-md'>
                            <h3>{item.category}</h3>
                        </div>
                    </div>
                ))}
            </div>
        )}

        <Link to='/'>
            <button className='mt-5 bg-blue-500 text-white px-4 py-2 rounded'>Back to Home</button>
        </Link>
    </div>
    
    
    
    
  
  )
}

export default Cart