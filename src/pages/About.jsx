import "./About.css";

function About() {
  return (
    <div className="about-page">
      {/* Video Hero Section */}
      <section className="about-hero">
        <img className="about-video" src="/tog.webp" alt="About Maleeha Clinic" />

        <div className="about-overlay"></div>

        <div className="about-hero-content">
          <span>WELCOME TO</span>
          <h1>MALEEHA CLINIC</h1>
          <p>HALA NEW</p>
          <div className="about-line"></div>
          <h3>Together for a Safer , Healthier , Stronger HALA.</h3>
        </div>
      </section>

      {/* About Clinic Section */}
      <section className="about-intro">
        <div className="about-image">
          {/* Peeche blur video (sirf side bharne ke liye) */}
          <video
            className="about-image-bg"
            src="/full.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />

          {/* Aage poori video, bina cut ke */}
          <video
            className="about-image-main"
            src="/full.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        <div className="about-content">
          <span className="about-tag">ABOUT OUR CLINIC</span>

          <h2>
            Welcome To <br />
            <span>Maleeha Clinic</span>
          </h2>

          <p>
            Welcome to Maleeha Clinic, located in Hala New. Our aim is to
            provide patients with a comfortable environment and caring
            healthcare experience. We believe in treating every patient with
            respect, attention and care.
          </p>

          <p>
            Your health and well-being matter to us. We welcome you to Maleeha
            Clinic.
          </p>

          <div className="about-location">
            <span>LOCATION</span>
            <h3>Hala New, Pakistan</h3>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <span>OUR COMMITMENT</span>
        <h2>Care With Compassion</h2>
        <p>
          Every patient deserves attention, respect and a caring healthcare
          experience.
        </p>
      </section>
    </div>
  );
}

export default About;