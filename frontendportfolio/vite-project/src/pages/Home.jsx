// import React, { useEffect, useState } from 'react'
// import { getprofile } from '../service/HomeService';

// function Home() {
//     const[profile,setProfile]=useState({});
//    useEffect(() => {
//   getprofile()
//     .then(res => setProfile(res.data))
// }, []);
//   /*if(!profile.name)
//   {
//     return <h1>Loading...</h1>
//   }*/
//   return (
//     <div   style={{ 
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center"
//   }}>
//       <img src='C:\Users\WELCOME\OneDrive\Pictures\myphoto.jpg' alt='my image'/>
//         <h1>{profile.name}</h1>
//         <h3>{profile.work}</h3>
//     </div>
//   )
// }

// export default Home

// import React, { useEffect, useState } from 'react'
// import { getprofile } from '../service/HomeService'
// import myphoto from '../assets/myphoto.jpg'
// import bgimage from '../assets/bgimage.jpg'


// function Home() {
//   const [profile, setProfile] = useState(null)

//   useEffect(() => {
//     getprofile().then(res => setProfile(res.data))
//   }, [])

//   if (!profile) {
//     return <h1 style={{ textAlign: "center" }}>Loading...</h1>
//   }

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "center",
//          backgroundImage: `url(${bgimage})`,
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     backgroundRepeat: "no-repeat"
//       }}
//     >
//       <img src={myphoto} alt='Profile'   style={{
//     width: "160px",
//     height: "160px",
//     borderRadius: "50%",
//     objectFit: "cover",
//     border: "3px solid #ddd"
//   }}/>
//       <h1 style={{color:'#0961a8', fontSize:'70px'}}>{profile.name}</h1>
//       <h3>{profile.work}</h3>
//     </div>
//   )
// }

// export default Home

import React, { useEffect, useState } from 'react'
import { getprofile } from '../service/HomeService'
import myphoto from '../assets/myphoto.jpg'
import './Home.css'

import { Link } from 'react-router-dom'
function Home() {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    getprofile().then(res => setProfile(res.data))
  }, [])

  if (!profile) {
    return <h1 style={{ textAlign: "center" }}>Loading...</h1>
  }

  return (
   <div className="home-container">
  <div className="profile-card">

    <div className="profile-img-wrapper">
      <img src={myphoto} alt="Profile" className="profile-img" />
    </div>

    <h1 className="profile-name">{profile.name}</h1>

    <h3 className="profile-work">{profile.work}</h3>
    <div className='btn-container'>
   <Link to="/about">
   <button className='about-btn'>About me</button>
   </Link>
   <Link to="/project">
   <button className='about-btn'>View Project</button>
   </Link>
   </div>

  </div>
</div>

  )
}

export default Home
