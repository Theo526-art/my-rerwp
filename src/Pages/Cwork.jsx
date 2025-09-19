import {usename, useState} from "react";
//import Hero from '../component/Hero'
function Clicker() {
    const [count, setCount] =useState(0)
    const handleAddition = () => {
        setCount(count + 1)
    }
    const handleSub = () => {
        setCount(count - 1)
    }
    const handleReset = () =>{
        setCount(0)
    }
    return(
    <div className ="flex justify-center text-center mt-[100px]">
        <div className="text - center m-[20px]">
            <p className="text-[70px]">{count}</p>
            <button onClick ={handleAddition} className ="w-[200px] bg-[blue] rounded-[20px] h-[50px] cursor-pointer active:bg-amber-700 text-[30px]">+</button>
            <button onClick ={handleReset} className ="w-[200px] bg-[pink] rounded-[20px] h-[50px] cursor-pointer active:bg-amber-300 text-[30px]" >Reset</button>
            <button onClick ={handleSub} className ="w-[200px] bg-[blue] rounded-[20px] h-[50px] cursor-pointer active:bg-amber-700 text-[30px]" >-</button>
        </div>
        {/*<Hero/>*/}
    </div>
    )
}
export default Clicker