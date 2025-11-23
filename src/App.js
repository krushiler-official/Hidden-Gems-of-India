import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Explore from './pages/Explore';
import About from './pages/About';
import Feedback from './pages/Feedback';
import NorthIndia from './pages/NorthIndia';
import SouthIndia from './pages/SouthIndia';
import EastIndia from './pages/EastIndia';
import WestIndia from './pages/WestIndia';
import NortheastIndia from './pages/NortheastIndia';
import Notfound from './pages/Notfound';
import Signup from './pages/Signup';
import Login from './pages/Login';


function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path='/' element={<HomePage/>} />
          <Route path='/explore' element={<Explore/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/feedback' element={<Feedback/>} />
          <Route path='/north-india' element={<NorthIndia/>} />
          <Route path='/south-india' element={<SouthIndia/>} />
          <Route path='/east-india' element={<EastIndia/>} />
          <Route path='/west-india' element={<WestIndia/>} />
          <Route path='/northeast-india' element={<NortheastIndia/>} />
          <Route path="/signup" element={<Signup />} />
           <Route path="/login" element={<Login />} />
          <Route path="*" element={<Notfound />} />
           
        </Routes>
      </div>
    </BrowserRouter>
  );
}


export default App;
