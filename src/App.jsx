import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Skills from "./Skills"; 
import Projects from "./Projects";
import Contact from "./contact";
import Footer from "./footer";
import "./App.css";
function App(){
  return(
    <div>
      <Navbar/>
      <Home/>
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  );
}
export default App;
