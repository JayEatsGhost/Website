import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <main>
        <section id="home">
          <h1>Welcome to My Website</h1>
          <p>This is the home page of my website.</p>
        </section>

        <section id="about">
          <h1>About Me</h1>
          <p>Hello names Jay, Nice to meet ya. I love working with various medias to funnle my creative spirit into. This site will show you the various skills i have and projects I have created over the years.</p>
        </section>

        <section id="contact">
          <h1>Contact Me</h1>
          <p>Feel Free to send me iquiries at jj.mejia042@gmail.com</p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;