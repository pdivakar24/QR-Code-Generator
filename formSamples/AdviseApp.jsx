import { useEffect, useState } from 'react';
import './AdviseApp.css';

export const AdviseApp = () => {
   const [advise,setAdvise]=useState("Click button to Get Advise");
   const [count,setCount]=useState(0);

   async function getAdvise(){
    const res = await fetch("https://api.adviceslip.com/advice");
    const data =await res.json();
    setAdvise(data.slip.advice);
    setCount((a)=>a+1);
   }
   useEffect(function(){
    getAdvise();
   },[]);
  return (
   <>
   <div>
    <h2>{advise}</h2>
   <button onClick={()=>getAdvise()}>Get Advise</button>
   <p>You read <b>{count}</b> of advise</p>
   </div>
   </>
 
  )
}
