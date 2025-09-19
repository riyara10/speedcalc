import React, {useState} from 'react'

function SpeedCalculator() {
  const [speed,setSpeed]=useState('');
  const [distance,setDistance]=useState('');
  const [time,setTime]=useState('');
  const [result,setResult]=useState('');
  const calculate=()=>{
   if(distance !== '' && time!== '' &&speed ===''){
    const d=parseFloat(distance)
    const t=parseFloat(time)
    const s=d/t
    setResult(s)
   }
   else if(speed !== '' && time!== '' && distance === ''){
    const s=parseFloat(speed)
    const t=parseFloat(time)
    const d= s*t
    setResult(d) 
  }
  else if(distance!=='' && speed!=='' && time===''){
    const d=parseFloat(distance)
    const s=parseFloat(speed)
    const t= d/s
    setResult(t)
  }
  else{
        setResult("Provide values")
  }
  }
  
  return (
      <div>
      <h1>Speed Calculator</h1>
      <label>Distance: <input type="number" value={distance} onChange={(e) => setDistance(e.target.value)} /></label><br/>
      <label>Time: <input type="number" value={time} onChange={(e) => setTime(e.target.value)} /></label><br/>
      <label>Speed: <input type="number" value={speed} onChange={(e) => setSpeed(e.target.value)} /></label><br/>
      <button onClick={calculate}>Calculate</button>
      <p>{result}</p>
    </div>
  )
}

export default SpeedCalculator
