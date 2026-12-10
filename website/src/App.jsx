import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home">
          <h1>Welcome to My Website</h1>
          <p>This is the home page of my website.</p>
        </section>

        <section id="about">
          <h1>About Us</h1>
          <p>This section contains information about us.</p>
        </section>

        <section id="contact">
          <h1>Contact Us</h1>
          <p>This section contains contact information.</p>
        </section>
      </main>
    </>
  );
}

export default App;