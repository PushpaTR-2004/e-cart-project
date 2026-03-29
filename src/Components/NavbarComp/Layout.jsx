import React, { useState } from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import {  Toaster } from 'react-hot-toast'
import Footer from '../FooterContainer/Footer'

export default function Layout() {
    let [search,setSearch] = useState("")
    return (
        <>
            <Navbar search={search} setSearch={setSearch} />
            <Outlet context={search} />
            <Footer/>
            <Toaster/>
        </>
    )
}
