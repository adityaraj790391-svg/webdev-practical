import React from "react";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import {BrowserRouter, Link, Route, Routes} from "react-router-dom";
import Form from "./components/Form";

function App() {

  return (
    <div className=''>
      <Form />

      <nav>
            <Link to = '/'>Home</Link>
            <Link to = '/about'>About</Link>
            <Link to = '/contact'>Contact</Link>
      </nav>

      <div>

        <Routes>
          <Route path = '/' element={<Home/>}/>
          <Route path = '/about' element={<About/>}/>
          <Route path = '/contact' element={<Contact/>}/>
        </Routes>
    
      </div>
    </div>
  );
}

export default App;

