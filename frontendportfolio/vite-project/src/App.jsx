// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


// import React from 'react';
// import Home from './pages/Home';
// import Aboutme from './pages/Aboutme';

// function App() {
//   return (
//     <div>
//       <Home />
//       <Aboutme />
//     </div>
//   );
// }

// export default App;

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './pages/Navbar';
import Home from './pages/Home';
import Aboutme from './pages/Aboutme';
import MyExperiance from './pages/MyExperiance';
import MySkill from './pages/MySkill';
import Project from './pages/Project';
import Contactme from './pages/Contactme';

function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutme />} />
        <Route path='/experiance' element={<MyExperiance/>}/>
        <Route path='/skills' element={<MySkill/>}/>
        <Route path='/project' element={<Project/>}/>
        <Route path='/contact' element={<Contactme/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;


