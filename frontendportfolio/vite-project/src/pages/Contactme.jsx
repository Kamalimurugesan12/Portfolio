import React, { useEffect, useState } from 'react'
import { getcontact } from '../service/Contactme';
import "./Contactme.css"
function Contactme() {
    const[contact,setContact]=useState(null);
    useEffect(()=>{
        getcontact().then(res=>setContact(res.data));
    },[]);
    if(!contact){
        return <h1>Loading...</h1>
    }
  return (
   <div className="contact-container">

  <h1 className="contact-title">Get In Touch</h1>

  <div className="contact-grid">

    {contact.contact.map((c, index) => {

      if (c.includes("@")) {
        return (
          <a key={index} href={`mailto:${c}`} className="contact-card">
            <div className="contact-icon">✉</div>
            <div className="contact-info">
              <h3>Email</h3>
              <p>{c}</p>
            </div>
          </a>
        );
      }

      if (/^[0-9]+$/.test(c)) {
        return (
          <a key={index} href={`tel:${c}`} className="contact-card">
            <div className="contact-icon">📞</div>
            <div className="contact-info">
              <h3>Phone</h3>
              <p>{c}</p>
            </div>
          </a>
        );
      }

      if (c.includes("linkedin")) {
        return (
          <a key={index} href={c} target="_blank" rel="noreferrer" className="contact-card">
            <div className="contact-icon">in</div>
            <div className="contact-info">
              <h3>LinkedIn</h3>
              <p>Connect with me</p>
            </div>
          </a>
        );
      }

      if (c.includes("github")) {
        return (
          <a key={index} href={c} target="_blank" rel="noreferrer" className="contact-card">
            <div className="contact-icon">🐱</div>
            <div className="contact-info">
              <h3>GitHub</h3>
              <p>View my code</p>
            </div>
          </a>
        );
      }

      return null;
    })}

  </div>

  {/* Looking Forward Section */}
  <div className="contact-forward">
    <h3>Looking Forward</h3>
    <p>{contact.more}</p>
  </div>

</div>
  )
}

export default Contactme