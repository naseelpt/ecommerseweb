import React, { useEffect, useState } from 'react'
import aa from './ab'
import Header from './Header'
import { Link } from 'react-router-dom';

function Home() {

    const [product, setProduct] = useState([]);
    const [filtereddata, setFilteredData] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState('');
    const [sortOrder, setSortOrder] = useState('');
    



 




    const handleGenreChange = (e) => {
        const category = e.target.value;

        if (category === "ALL") setFilteredData(product);


        setSelectedGenre(category);

        const filtered = product.filter((students) => students.category === category);

        setFilteredData(filtered);
    };


    useEffect(() => {
        setProduct(aa)
        setFilteredData(aa)
    }, [])

    const products = [

        {
            value: 'Shirt',
            label: 'Shirt'
        },
        {
            value: 'Pant',
            label: 'Pant'
        }

    ];


    const handleSortChange = (e) => {
        const order = e.target.value;
        setSortOrder(order);

        let sortedData = [...filtereddata];

        if (order === "lowToHigh") {
            sortedData.sort((a, b) => parseInt(a.price) - parseInt(b.price));
        } else if (order === "highToLow") {
            sortedData.sort((a, b) => parseInt(b.price) - parseInt(a.price));
        }

        setFilteredData(sortedData);
    };


    








    return (
        <>



            <Header />




            <div className='md:mt-10 md:px-24 flex justify-between mt-15'>

                <div className='flex'>
                    <div className='bg-amber-200 h-10 font-medium flex md:w-52 w-24 justify-center md:px-2 ' >
                        <label htmlFor="genre"></label>
                        <select id="genre" value={selectedGenre} onChange={handleGenreChange}>
                            <option   >All</option>
                            {products.map((p) => (
                                <option value={p.value}>
                                    {p.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className='bg-amber-200 h-10 flex md:w-52 w-26 justify-center md:px-2 md:ms-24 ms-5'>
                        <label htmlFor="sort"></label>
                        <select id="sort" value={sortOrder} onChange={handleSortChange}>
                            <option value="">Sort by Price</option>
                            <option value="lowToHigh">Low to High</option>
                            <option value="highToLow">High to Low</option>
                        </select>
                    </div>

                    <Link to={'/offer'}><button className='bg-amber-200 p-2 ms-10 '>Offers</button></Link>


                </div>


                <div>
                    <Link to={'view'}>
                        <button className='font-medium bg-amber-200 px-4 py-2'>VIEW</button>

                    </Link>  
               </div>




            </div>

            <div className='grid  md:grid-cols-3 md:p-5  md:gap-3   pt-10 md:px-24'>
                {filtereddata.map((item) => (

                    <div className='flex gap-6 md:p-5 rounded-2xl shadow bg-yellow-100 justify-center items-center'>
                        <div >
                            <img src={item.image} alt="" className="md:w-[255px] w-52 h-36 md:p-0 p-5  md:h-[160px] object-cover" />
                        </div>

                        <div className='w-full mt-6'>

                            <h1 className='md:font-bold  font-medium'>id:{item.id}</h1>

                            <h1 className='md:font-bold  font-medium'>Name:{item.name}</h1>

                            <h1 className='md:font-bold font-medium'>Price:{item.price}</h1>

                            <div className='bg-amber-200 w-fit px-2 mt-2 rounded-md'>
                                <h1>{item.category}</h1>
                            </div>



                            <div className='flex gap-3'>
                                <div>
                                    <button className="flex items-center  bg-green-400 mt-2  p-2  rounded-lg shadow hover:bg-green-600">
                                        🛒 Cart

                                    </button>
                                </div>

                                <div>
                                    <button className="flex items-center  bg-green-400 mt-2  p-2  rounded-lg shadow hover:bg-green-600">
                                        ❤️ Wishlist

                                    </button>
                                </div>
                            </div>

                
 


                        </div>

                    </div>


                ))}


            </div>



        </>
    )
}

export default Home