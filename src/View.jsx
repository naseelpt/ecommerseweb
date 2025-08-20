import React, { useEffect, useState } from 'react'
import Header from './Header'
import { Link } from 'react-router-dom'

function View() {

    const [produc, setProduct] = useState([])



    useEffect(() => {

        fetch("http://localhost:5000/students")
            .then((res) => res.json())
            .then((data) => setProduct(data))
    })

    const removeItem = (id) => {
        fetch(`http://localhost:5000/students/${id}`, {
            method: "DELETE"
        }, [])
    }


    return (
        <>


            <Header />

            <div className=' px-24 mt-12 py-12'>
                <Link to={'/add'}> <button className=' bg-amber-400 p-3 font-bold '>Add Details</button></Link>

            </div>

            <div className='grid md:grid-cols-3 gap-3 pt-10 md:px-24'>
                {produc.map((item) => (

                    <div className='flex gap-6 p-5 rounded-2xl shadow bg-yellow-50'>
                        <div >
                            <img src={item.image} alt="" className="md:w-[245px] w-52 p-3 md:h-[150px] object-cover" />
                        </div>

                        <div className='w-full mt-4'>

                            <h1 className='font-bold'>id:{item.id}</h1>

                            <h1 className='font-bold'>Name:{item.name}</h1>

                            <h1 className='font-bold'>Price:{item.price}</h1>

                            <h1 className='font-bold'>
                                Offer: <span className="line-through">{item.offer}</span>
                            </h1>


                            <div className='bg-amber-200 w-fit px-2 mt-2 rounded-md'>
                                <h1>{item.category}</h1>
                            </div>

                            <div className='flex gap-2 mt-2'>
                                <div>
                                    <Link to={`/update/${item.id}`}><button className='bg-amber-400 px-2 rounded-2xl '>update</button></Link>

                                </div>

                                <div>
                                    <button onClick={() => removeItem(item.id)} className='bg-amber-400 px-2 rounded-2xl '>delete</button>

                                </div>

                                <div>
                                    <Link to={'/'}><button className='bg-amber-400 px-2 rounded-2xl '>Back</button></Link>

                                </div>





                            </div>

                        </div>

                    </div>


                ))}


            </div>









        </>
    )
}

export default View