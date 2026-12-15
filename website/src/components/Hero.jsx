import "./Hero.css";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <p className="hero-greeting">Hello, my name is</p>
                <h1>Jay Mejia</h1>
                <h2>A Programmer and an Artist</h2>
                <p className="hero-description">
                    I am a passionate web developer and designer, creating beautiful and functional websites.
                </p>
                <div className="hero-buttons">
                    <a href="#programming" className="hero-button">
                        Programming Work
                    </a>

                    <a href="#creative" className="hero-button secondary">
                        Creative Work
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Hero;