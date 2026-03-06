import React, { useEffect, useState } from 'react'
import { getproject } from '../service/ProjectService';
import "./Project.css"

function Project() {
    const[project,setProject]=useState(null);

    useEffect(()=>{
        getproject().then(res=>setProject(res.data));
    },[]);
    if(!project){
        return <h1>Loading...</h1>
    }
  return (
  <div className="project-container">
  <h1 className="project-title">Project</h1>

  <div className="project-card">
    <p className="project-name">{project.name}</p>

    <div className="project-tech">
      {project.tech.map((t,index)=>(
        <p key={index}>{t}</p>
      ))}
    </div>

    <div className="project-btn">
      <a href="https://github.com/Kamalimurugesan12/Tanjore_tourism">
        View Project
      </a>
    </div>
  </div>
</div>
  )
}

export default Project