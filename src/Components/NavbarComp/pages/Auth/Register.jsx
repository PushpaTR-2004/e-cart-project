import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth'
import React, { useContext, useState } from 'react'
import { _Auth } from '../../../../Backend/BackendBaas'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { FaRegEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa6";
import { AiOutlineEye } from "react-icons/ai";
import { AiOutlineEyeInvisible } from "react-icons/ai";
import { AuthUser } from '../../../../Context/AuthUserContext'

export default function Register() {

  
  let navigator = useNavigate();
  let [text, setText] = useState({
    pass: false,
    con: false
  })

  let [data, setData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  let dataa = useContext(AuthUser)
  console.log(dataa)
  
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
      if (data.password === data.confirmPassword) {
        let { email, password } = data
        let finalData = await createUserWithEmailAndPassword(_Auth, email, password);
        console.log(finalData)

        
        let emailVeryfication = await sendEmailVerification(finalData.user)
        // confirm("Email verfication sent")
        toast.success("Email Verfication sent")
        navigator("/login")
        
        updateProfile(finalData.user,{
          displayName:data.username,
          photoURL:"https://cdn-icons-png.freepik.com/512/10337/10337609.png"
        })
      } 
      else {
        console.log("Unmatched Passwords")
        setData({
          password:"",
          confirmPassword:""
        })
      }
    }
    catch(err) {
      console.log(err);
      toast.error(err.message.slice(15,))
    }

  }
  function onhandlingPassword(e) {
    e.preventDefault()
    let { name } = e.currentTarget

    setText({
      ...text,
      [name]: !text[name]
    })
  }
  return (
    <section className='w-full h-[calc(100vh-75px)] bg-radial-[at_25%_25%] from-white to-zinc-900 to-75%
    flex items-center justify-center flex-col pt-10 font-serif'>
      <h1 className='text-3xl text-black font-bold'>Register</h1>
      <main className='w-[400px] bg-white mt-5 p-5 rounded-3xl'>
        <form className='flex flex-col gap-2 text-black pb-1 ' onSubmit={handlingSubmit}>
          <div>
            <label className='font-medium'>UserName:</label><br />
            <input
              className='w-full pt-2 pl-3 pb-3 border border-black rounded-3xl'
              type='text'
              placeholder='Username'
              name="username"
              value={data.username}
              onChange={handlingData} /><br />
          </div>


          <div>
            <label className='font-medium'>UserEmail:</label><br />
            <input type='text'
              className='w-full pt-2 pl-3 pb-3 border border-black rounded-3xl'
              placeholder='UserEmail'
              name="email"
              value={data.email}
              onChange={handlingData} />

            <br />
          </div>

          <div>
            <label className='font-medium'>Password:</label><br />
            <div className='flex gap-30 w-full pt-2 pl-3 pb-3 border border-black rounded-3xl'>
              <input type={text.pass ? "text" : "password"}
                placeholder='password'
                value={data.password}
                name='password'
                onChange={handlingData} />
              <button
                type="button"
                name="pass"
                value={text.pass}
                className='w-full h-[30px] rounded-3xl align-center'
                onClick={onhandlingPassword}>
                {text.pass ? <AiOutlineEye className='w-full h-full' /> : <AiOutlineEyeInvisible className='w-full h-full' />}
              </button>
            </div>

          </div>

          <div>
            <label className='font-medium'>Confirm Password: </label><br />
            <div className='flex gap-30 w-full pt-2 pl-3 pb-3 border border-black rounded-3xl'>
              <input type={text.con ? "text" : "password"}
                placeholder='confirmPassword'
                name="confirmPassword"
                value={data.confirmPassword}
                onChange={handlingData} />
              <button
                type="button"
                name='con'
                value={text.con}
                className='w-full h-[30px] rounded-3xl align-center'
                onClick={onhandlingPassword}>
                {text.con ?  <AiOutlineEye className='w-full h-full' /> : <AiOutlineEyeInvisible className='w-full h-full' />}
              </button>
            </div>
          </div>
          <input type='submit' className='w-full h-[50px] bg-purple-400 text-white rounded-3xl' />
        </form>
      </main>
    </section>

  )
}
