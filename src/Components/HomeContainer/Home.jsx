import React, { createContext, useEffect, useState } from 'react'
import HomeContentCard from './HomeContentCard';
import axios from 'axios'
import { useOutletContext } from 'react-router-dom';
import Hero from './HeroComponents/Hero';


export default function Home() {
    let [data, setData] = useState([])

    let [filter, setFilterData] = useState([])
    let search = useOutletContext()

    const[loading,setLoading]=useState(true)

    console.log("This is home" + search)

    async function fetchingData() {
        // let data = await fetch('https://fakestoreapi.com/products')
        // let finalData = await data.json();
        // setData(finalData)

        let data = await axios.get('https://fakestoreapi.com/products')
        // console.log(data)
        setData(data.data)
        setLoading(false)
    }

    // * Search button code
    let filterProduct = data.filter((product) => {
        return product.category.toLowerCase().includes(search);
    })

    console.log("total number " + filterProduct.length);

    // * category button
    function category(searchData) {
        let filtered = data.filter((product) =>
            product.category.toLowerCase().includes(searchData.toLowerCase())
        );
        setFilterData(filtered);
    }

    let displayProducts = filter.length > 0 ? filter : data

    useEffect(() => {
        fetchingData()
    }, [])
    console.log(data)
   if(loading){
    return(
        <div className='flex justify-center items-center h-screen'>
            <div className='animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500'>
                
            </div>
        </div>
    )
   }

    return (
        <>
            <div className='h-13 flex justify-end gap-5 pr-9 font-semibold bg-[#76dbed] '>

                <button onClick={() => category("men's clothing")}>Mens</button>
                <button onClick={() => category("women's clothing")}>Women</button>
                <button onClick={() => category("jewelery")}>Jewellery</button>
                <button onClick={() => category("electronics")}>Electronics</button>
                <button onClick={() => setFilterData([])}>All</button>

            </div>
            <div className='m-2 mb-0'>
                <Hero />
            </div>
            <div className='w-full h-full bg-color[#fce4ec] bg-[#fce4ec]
        flex flex-wrap gap-20 pt-20 justify-center pb-5'>
                {
                    displayProducts.map((items) => <HomeContentCard
                        ImgUrl={items.image} title={items.title} desc={items.description} price={items.price} id={items.id} />)
                }
            </div>
        </>
    )
}
