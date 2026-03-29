import React, { useContext, useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { myCart } from '../../Context/CartContext'

const ProductDetails = () => {
    let dynamicData = useParams()
    let [specificData, setSpecificData] = useState({})

    let navigate = useNavigate()
    let { addCart } = useContext(myCart)

    async function fetchingData() {
        let data = await fetch(`https://fakestoreapi.com/products/${dynamicData.id}`)
        let finalData = await data.json();
        setSpecificData(finalData)
    }

    useEffect(() => {
        fetchingData()
    }, [dynamicData.id])  

    console.log(specificData)

    // & add cart function
    function addToCart() {
        if (!specificData?.id) {   
            toast.error("Product not loaded yet")
            return;
        }
        toast.success("Added to cart")
        addCart(specificData)
        
    }

    return (
        <div className='w-full h-[100vh] flex flex-col justify-center items-center'>
            
            <Toaster /> 

            <img src={specificData?.image} className='w-[300px]' />

            <div className='w-[300px] flex justify-between m-3'>
                <h1 className='text-black font-semibold'>
                    Price: <span className='text-pink-500'>-60%</span> ${specificData?.price}
                </h1>

                <h1>
                    Rating:
                    <span className='text-yellow-400'>
                        {"★".repeat(Math.round(specificData?.rating?.rate || 0))}
                    </span>
                    <span className='text-black'>
                        {"★".repeat(5 - Math.round(specificData?.rating?.rate || 0))}
                    </span>
                </h1>
            </div>

         
            <h1 className='underline underline-offset-1 text-black text-2xl text-[#3e3d3d] mb-3'>
                {specificData?.title}
            </h1>

           
            <h1 className='w-[500px] text-justify text-black'>
                {specificData?.description}
            </h1>

            <section className='flex gap-2.5'>
                <Link to="/">
                    <button className='w-[100px] px-2 py-1 cursor-pointer mt-3 border-none shadow-xl bg-blue-500 rounded-md text-white'>
                        Close
                    </button>
                </Link>

                <button
                    className='px-2 py-1 cursor-pointer mt-3 border-none shadow-xl bg-red-500 rounded-md text-white'
                    onClick={addToCart}
                >
                    Add to Cart
                </button>
            </section>
        </div>
    )
}

export default ProductDetails