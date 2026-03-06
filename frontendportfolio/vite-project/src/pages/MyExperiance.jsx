import React, { useEffect, useState } from 'react'
import { getexperiance } from '../service/ExperianceService';
import './MyExperiance.css'
function MyExperiance() {
    const[experiance,setExperiance]=useState(null);
    useEffect(()=>{
        getexperiance().then(res=>setExperiance(res.data));
    },[])
    if(!experiance){
        return <h1>Loading...</h1>
    }
  return (
    <div className="exp-container">

      <h1 className="exp-title">Experiance & Achievements</h1>

      <div className="exp-card">

        {/* LEFT — Hackathon */}
        <div className="exp-left">
          <h2 className="exp-heading">Achievements</h2>
          <p className="exp-text">{experiance.hackathon}</p>
        </div>

        {/* RIGHT — Looking Forward */}
        <div className="exp-right">
          <h2 className="exp-heading">Looking Forward</h2>
          <p className="exp-text">{experiance.lookingForward}</p>
        </div>

      </div>

    </div>
  )
}

export default MyExperiance