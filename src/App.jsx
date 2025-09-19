import Spark from './utils/Spark';
import Navbar from './components/Navbar';
import Main from './components/Main';
import Social from './components/Social';
import EdExAch from './components/EdExAch';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import GetInTouch from './components/GetInTouch';
import Footer from './components/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <>
      <Spark />
      <Navbar />
      <Main />
      <Social />
      <EdExAch />
      <Skills />
      <Projects />
      <Services />
      <GetInTouch />
      <Footer />
    </>
  )
}

export default App
