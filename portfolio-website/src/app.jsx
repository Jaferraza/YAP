import Navbar from "./navbar.jsx";
import About from "./about.jsx";
import Footer from "./footer.jsx";
import Skills from "./skills.jsx";
import Hero from "./hero.jsx";
import Projects from "./projects.jsx";
import Contact from "./contact.jsx";


export default function App() {
    return(
        <>
            <Navbar/>
            <Hero/>
            <About/>
            <Skills/>
            <Projects/>
            <Contact/>
            <Footer/>
        </>
    );
}