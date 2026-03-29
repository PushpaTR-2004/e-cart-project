import React, { useState } from 'react'
import { FaMinus, FaPlus } from "react-icons/fa6";

const Counter = () => {
    let [counter, setCounter] = useState(0);
    return (
        <>
            <button onClick={() => counter > 0 ? setCounter(counter - 1) : setCounter(0)}><FaMinus className=' font-bold' /></button>
            <span>{counter}</span>
            <button onClick={() => setCounter(counter + 1)}><FaPlus /></button>
        </>
    )
}

export default Counter