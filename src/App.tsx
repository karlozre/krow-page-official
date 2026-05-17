import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Docs } from './sections/Docs/Docs';
import { Contact } from './sections/Contact/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Docs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
