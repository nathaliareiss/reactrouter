
import './App.css';
import { BrowserRouter, Routes, Route, Navigate} from "react-router-dom";

//pages
import About from './pages/About.js'
import Home from './pages/Home.js'
//components
import Navbar from './Components/Navbar.js';
import Products from "./pages/Products";
import Informa from './pages/Informa.js';
import NotFound from './pages/NotFound.js'
import SearchForm from './Components/SearchForm.js';
import Search from './pages/Search.js';


function App() {
  return (
    <div className="App">
      <h1>React Router</h1>
      <BrowserRouter>
      <Navbar />
      <SearchForm />
        <Routes>
            <Route path = "/" element = {<Home />} />  
            <Route path = "/about" element = {<About />} />  
            <Route path = "/products/:id/informa" element = {<Informa />}/>
            <Route path = "/products/:id" element = {<Products/>}/>
            <Route path = "/search" element = {<Search/>} />
            <Route path = "/company" element = {<Navigate to = "/about"/>} />
            <Route path = "*" element = {<NotFound />}/>
           

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
