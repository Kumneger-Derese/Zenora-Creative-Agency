import About from './components/About.jsx'
import Awards from './components/Awards.jsx'
import Hero from './components/Hero.jsx'
import Process from './components/Process.jsx'
import Projects from './components/Projects.jsx'
import Testimonial from "./components/Testimonial.jsx";
import CallToAction from "./components/CallToAction.jsx";
import Footer from "./components/Footer.jsx";

const App = () => {
    return (
        <div className={'bg-dark overflow-hidden'}>
            <Hero/>

            <div className='px-8'>
                <About/>
                <Projects/>
            </div>

            <Process/>

            <div className='px-8'>
                <Awards/>
                <Testimonial/>
            </div>

            <CallToAction/>

            <div className={'px-8'}>
                <Footer/>
            </div>
        </div>
    )
}

export default App
