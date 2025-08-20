import React from 'react'
import Header from './Header';
import { Link } from 'react-router-dom';

function Offer() {






    const products = [
        {
            name: "Shirt",
            category: "Shirt",
            price: "5500",
            offerPrice: "4000",
            offer: "20",
            image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ-IzxAcafs1hzhGotFyfD5aaeNAoCKat2svNnFJ_uKzAjiw8YcGrU9InN-EGOLCo-NnBMjJFzRsZgDQN5jMVmwdZX5gRI9ZUj5nGBqoC3AZjCl_xPGy4mLLFs&usqp=CAc"
        },
        {

            name: "Pant",
            category: "Pant",
            price: "3500",
            offerPrice: "3000",
            offer: "10",
            image: "https://5.imimg.com/data5/SELLER/Default/2023/7/325793679/VG/QG/OO/112684275/mens-denim-jeans-pant-500x500.JPG"
        },
        {

            name: "Pant",
            category: "Pant",
            price: "4500",
            offerPrice: "4000",
            offer: "5",
            image: "https://5.imimg.com/data5/SELLER/Default/2023/7/325793679/VG/QG/OO/112684275/mens-denim-jeans-pant-500x500.JPG"
        },
        {

            name: "Shirt",
            category: "Shirt",
            price: "2000",
            offerPrice: "1000",
            offer: "10",
            image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ3WW3ZZZ70qQsw4o_OCa9nq0w758plrih4d5w0kwYcK5NPAjK7NbMY0vBZtTpQ1IAuHPwYDpAXge_FymQkyZY16BQ-x-gkIsEkSsv1iSRmvNzVGLD-U2o8px5WyiDbu1Zd8mbWhQw&usqp=CAc"
        },
        {

            name: "T shirt",
            category: "Shirt",
            price: "4000",
            offerPrice: "2000",
            offer: "20",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqTUfK0hWHOuTp2-nIpefDsNbm66E6aY68hw&s"
        },
        {

            name: "Pant",
            category: "Pant",
            price: "5300",
            offerPrice: "4000",
            offer: "10",
            image: "https://5.imimg.com/data5/KK/GX/MY-65344514/mens-jeans-500x500.jpg"
        }
    ];


    return (
        <>


            <Header />

            <div className='grid md:grid-cols-3 gap-3 pt-10 md:px-24'>
                {products.map((product) => (

                    <div className='flex gap-6 p-5 rounded-2xl shadow bg-yellow-50'>
                        <div >
                            <img src={product.image} alt="" className="w-[245px] h-[150px] object-cover" />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold mt-2">{product.name}</h2>
                            <p className="text-gray-500 mt-1 line-through">${product.price}</p>
                            <p className="text-red-500 font-bold text-xl">${product.offerPrice}</p>
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm mt-2 inline-block">
                                {product.offer}% OFF
                            </span>
                            <Link to={'/'}><button className='bg-green-500 ms-2 hover:bg-green-200 px-2'>Back</button></Link>
                        </div>




                    </div>


                ))}


            </div>









        </>
    )
}

export default Offer