import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import Header from './Header';

function Update() {

    const { id } = useParams("")
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [category, setCategory] = useState("");
    const [offer, setOffer] = useState("")




    const handleSubmit = (e) => {

        e.preventDefault();
        const datas = { id, name, price,offer, category, image }
        console.log(datas);


        fetch(`http://localhost:5000/students/${id}`, {

            method: 'PUT',
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(datas)

        })
            .then((res) => console.log(res))
            .catch((err) => console.log(err.message))


    }

    useEffect(() => {
        fetch(`http://localhost:5000/students/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setName(data.name);
                setPrice(data.price);
                setImage(data.image);
                setCategory(data.category);
            })
            .catch((err) => console.log(err));
    }, [id]);
    return (
        <>

        <Header/>


            <div className='flex justify-center items-center p-5 '>

                <form className='bg-amber-50 px-20 py-2' onSubmit={handleSubmit}>

                    <h1 className='font-mono '>id</h1>
                    <input type="text" placeholder='id' className='w-72 border-2 rounded-2xl px-3 border-black shadow-2xl' value={id} onChange={e => setId(e.target.value)} />

                    <h1 className='font-bold '>name</h1>
                    <input type="text" placeholder='item' className='w-72 border-2 rounded-2xl px-3 border-black shadow-2xl' value={name} onChange={e => setName(e.target.value)} />

                    <h1 className='font-bold '>price</h1>
                    <input type="text" placeholder='author' className='w-72 border-2 rounded-2xl px-3 border-black shadow-2xl' value={price} onChange={e => setPrice(e.target.value)} />

                    <h1 className='font-bold '>offer</h1>
                    <input type="text" placeholder='offer' className='w-72 border-2 rounded-2xl px-3 border-black shadow-2xl' value={offer} onChange={e => setOffer(e.target.value)} />

                    <h1 className='font-bold '>category</h1>
                    <input type="text" placeholder='genre' className='w-72 border-2 rounded-2xl px-3 border-black shadow-2xl' value={category} onChange={e => setCategory(e.target.value)} />

                    <h1 className='font-bold '>image</h1>
                    <input type="text" placeholder='image' className='w-72 border-2 rounded-2xl px-3 border-black shadow-2xl' value={image} onChange={e => setImage(e.target.value)} />



                    <div className='py-2 flex gap-2'>
                        <button onClick={handleSubmit} className='font-bold px-3 text-white bg-blue-900 shadow'>save</button>
                        <Link to={"/view"}>  <button className='font-bold px-3 text-white  bg-red-900 shadow'>back</button></Link>
                    </div>

                </form>

            </div>



        </>
    )
}

export default Update