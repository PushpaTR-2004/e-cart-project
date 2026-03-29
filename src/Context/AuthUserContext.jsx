import React, { Children, createContext, useContext, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { _Auth } from '../Backend/BackendBaas'
import toast from 'react-hot-toast'
import { myCart } from './CartContext'


export let AuthUser = createContext()

const AuthUserContext = ({ children }) => {

    let [userData, setUserData] = useState()
    
        let {cart} = useContext(myCart);

    function logout(){
        signOut(_Auth)
        setUserData(null)
        
        toast.success("logout sucessfull")

    }
    let data = onAuthStateChanged(_Auth, (user)=> {
        console.log(user);
        if(user && user.emailVerified) {
            setUserData(user);
        } else {
            setUserData(null)
        }
    },[])

    return (
        <div>
            <AuthUser.Provider value={{userData,logout}}>
                {children}
            </AuthUser.Provider>
        </div>
    )
}

export default AuthUserContext