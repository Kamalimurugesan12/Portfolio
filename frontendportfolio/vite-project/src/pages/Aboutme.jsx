

import React, { useEffect, useState } from 'react';
import { getaboutme } from '../service/AboutServicepage';
import './Aboutme.css'



function Aboutme() {
  const [about, setAbout] = useState(null);

  useEffect(() => {
    getaboutme()
      .then(res => setAbout(res.data))
      .catch(err => console.error("Error fetching Aboutme:", err));
  }, []);

  if (!about) return <h2>Loading...</h2>;

  return (
   <div className="about-container">

  <h1 className="about-title">About Me</h1>

  <div className="about-card">

    
    <div className="about-left">
      <h2 className="about-heading">Educational Journey</h2>
      <p className="about-text">{about.education}</p>

      <h2 className="about-heading">Interests</h2>
      <p className="about-text">{about.interest}</p>
    </div>

    
    <div className="about-right">
      <h2 className="about-heading">Beyond Coding</h2>
      <p className="about-pretext">{about.beyondcoding}</p>
    </div>

  </div>

</div>


  );
}

export default Aboutme;
