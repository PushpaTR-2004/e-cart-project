import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { FaRegEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa6";
import { AiOutlineEye } from "react-icons/ai";
import { AiOutlineEyeInvisible } from "react-icons/ai";

export default function Login() {
    const _Auth = getAuth()
    const navigator = useNavigate()
    let [text, setText] = useState(false)
    let [data, setData] = useState({
        email: "",
        password: ""
    })
    function handlingData(e) {
        let { value, name } = e.target

        setData({
            ...data,
            [name]: value
        })

    }
    async function handlingSubmit(e) {
        e.preventDefault()

        try {
            let user = await signInWithEmailAndPassword(_Auth, data.email, data.password)
            console.log(user);
            if (user.user.emailVerified) {

                toast.success("Login suceesful")
                window.location.assign("/")
                navigator('/')
            }
            else {
                toast.error("email not verfiyed")
            }
        }
        catch (err) {
            toast.error(err.message)
            setData({
                email:"",
                password:""
            })
        }
    }
    console.log(data)
    return (
        <section className='w-full h-[calc(100vh-85px)] 
        bg-radial-[at_25%_25%] from-white to-zinc-900 to-75%
        flex items-center justify-center flex-col  font-serif '>
            <h1 className='text-3xl text-black font-bold' >Login Page</h1>
            <main className='w-[400px] bg-white mt-5 p-5 rounded-3xl'>
                <form className='flex flex-col gap-2 text-black pb-1 ' onSubmit={handlingSubmit}>
                    <div >
                        <label className='font-medium'>UserEmail: </label><br />
                        <input type='text'
                            className='w-full pt-2 pl-3 pb-3 border border-black rounded-3xl'
                            placeholder='email'
                            value={data.email}
                            name='email'
                            onChange={handlingData} /><br></br>
                    </div>

                    <div >
                        <label className='font-medium'>Password: </label><br />
                        <div className='flex gap-30 w-full pt-2 pl-3 pb-3 border border-black rounded-3xl'>
                            <input
                                type={text ? "text" : "password"}
                                placeholder='password'
                                value={data.password}
                                name='password'
                                onChange={handlingData} />
                            <button className='w-full h-[30px] rounded-3xl align-center ' onClick={(e) => {
                                e.preventDefault()
                                return setText(!text)
                            }}>
                                {text ?  <AiOutlineEye className='w-full h-full' /> : <AiOutlineEyeInvisible className='w-full h-full' />}
                            </button>
                        </div>
                        <br></br>
                    </div>
                    <input type='submit' className='w-full h-[50px] bg-blue-600 text-white rounded-3xl' />
                </form>
            </main>
        </section>
    )
}
