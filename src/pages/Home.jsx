import Hero from '../components/Hero';

function Home() {
  return (
    <>
      <Hero />
      <section id="home" className="home">
        <h1>Welcome to My Website</h1>
        <p>This is the home page of my website.</p>
      </section>
    </>
  );
}

export default Home;