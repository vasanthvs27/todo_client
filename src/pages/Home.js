import React,{useState} from 'react'
import '../pages/Home.css'

const Home = () => {
  const[count,setCounter]=useState(0);  
  const inc = () => {
    setCounter(count+1);
  }
  return (
    <div className="Home">
      <div className="counter">
        <h1>Counter App</h1>
        <h2>{count}</h2>
        <button onClick={inc}>CLicK mEE</button>
      </div>
    </div>
  )
}

export default Home