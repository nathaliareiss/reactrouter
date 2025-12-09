
import './App.css';
import {BrowserRouter, Routes, Route} from "react-router";

//pages
import About from './pages/About.js'
import Home from './pages/Home'

//components
import Navbar from './Components/Navbar.js';


function App() {
  return (
    <div className="App">
      <h1>React Router</h1>
      <BrowserRouter>
      <Navbar />
        <Routes>
            <Route path = "/" element = {<Home />} />  
            <Route path = "/about" element = {<About />} />  
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
