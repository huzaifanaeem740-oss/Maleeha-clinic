import { Link } from "react-router-dom";
import {
  FaStethoscope,
  FaPills,
  FaFlask,
  FaUsers,
  FaHandshake,
  FaHospital,
  FaMapMarkerAlt,
  FaHeadset,
  FaPhoneAlt,
  FaClock,
  FaWhatsapp,
  FaArrowRight,
  FaHeartbeat,
  FaCheckCircle,
  FaUserMd,
  FaCalendarCheck,
} from "react-icons/fa";
import "./Home.css";

function Home() {
  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Maleeha+Clinic+Hala+New";

  // CHANGE: apni asal services likhein
  const services = [
    {
      icon: <FaStethoscope />,
      title: "General Checkup",
      text: "Complete examination and consultation for common health problems.",
    },
    {
      icon: <FaPills />,
      title: "Treatment & Medicines",
      text: "Proper diagnosis with the right treatment and guidance.",
    },
    {
      icon: <FaFlask />,
      title: "Lab Tests",
      text: "Basic tests and reports to help diagnose your condition.",
    },
    {
      icon: <FaUsers />,
      title: "Family Care",
      text: "Caring healthcare for every member of your family.",
    },
  ];

  const reasons = [
    {
      icon: <FaHandshake />,
      title: "Caring Staff",
      text: "Every patient is treated with respect and attention.",
    },
    {
      icon: <FaHospital />,
      title: "Comfortable Environment",
      text: "A clean and welcoming place for your treatment.",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Easy To Find",
      text: "Located in Hala New, near SDEO Office.",
    },
    {
      icon: <FaHeadset />,
      title: "Always Reachable",
      text: "Call or WhatsApp our team for any help.",
    },
  ];

  const highlights = [
    "Respectful and caring treatment",
    "Comfortable and clean environment",
    "Easy to reach in Hala New",
  ];

  return (
    <div className="home-page">
      {/* ---------- HERO ---------- */}
      <section className="home-hero">
        <video className="home-video" autoPlay muted loop playsInline>
          {/* CHANGE: agar alag video chahiye to yahan file ka naam badlein */}
          <source src="/about.mp4" type="video/mp4" />
        </video>
        <div className="home-overlay"></div>

        <div className="home-hero-content">
          
          <span className="home-hero-tag">WELCOME TO</span>
          <h1>MALEEHA CLINIC</h1>
          <p className="home-hero-place">HALA NEW</p>
          <div className="home-line"></div>
          <h3>Your Health, Our Priority</h3>

          <div className="home-hero-buttons">
            <a href="tel:+923096770006" className="home-btn home-btn-light">
              <FaPhoneAlt className="home-btn-icon" /> Call Now
            </a>
            <Link to="/contact" className="home-btn home-btn-outline">
              Contact Us <FaArrowRight className="home-btn-icon" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- QUICK INFO STRIP ---------- */}
      <section className="home-info">
        <div className="home-info-card">
          <div className="home-info-icon">
            <FaPhoneAlt />
          </div>
          <div>
            <span>CALL US</span>
            <a href="tel:+923096770006">0309 6770006</a>
          </div>
        </div>

        <div className="home-info-card">
          <div className="home-info-icon">
            <FaClock />
          </div>
          <div>
            <span>CLINIC TIMING</span>
            {/* CHANGE: asal timing likhein */}
            <p>Mon - Sun: 9:00 AM - 9:00 PM</p>
          </div>
        </div>

        <div className="home-info-card">
          <div className="home-info-icon">
            <FaMapMarkerAlt />
          </div>
          <div>
            <span>LOCATION</span>
            <p>Hala New, Matiari, Sindh</p>
          </div>
        </div>
      </section>

      {/* ---------- ABOUT PREVIEW ---------- */}
      <section className="home-about">
        <div className="home-about-photo">
          <img src="/clinic.png" alt="Maleeha Clinic Outside View" />
        </div>

        <div className="home-about-content">
          <span className="home-tag">ABOUT OUR CLINIC</span>
          <h2>
            Caring For You <br />
            <em>Every Step Of The Way</em>
          </h2>
          <p>
            Welcome to Maleeha Clinic, located in Hala New. Our aim is to
            provide patients with a comfortable environment and caring
            healthcare experience. We believe in treating every patient with
            respect, attention and care.
          </p>

          <ul className="home-about-list">
            {highlights.map((h) => (
              <li key={h}>
                <FaCheckCircle /> {h}
              </li>
            ))}
          </ul>

          <Link to="/about" className="home-btn home-btn-dark">
            Learn More About Us <FaArrowRight className="home-btn-icon" />
          </Link>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="home-services">
        <div className="home-heading">
          <span>WHAT WE OFFER</span>
          <h2>Our Services</h2>
          <p>Quality healthcare services for you and your family.</p>
        </div>

        <div className="home-services-grid">
          {services.map((s) => (
            <div className="home-service-card" key={s.title}>
              <div className="home-service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>

        <div className="home-center">
          <Link to="/services" className="home-btn home-btn-dark">
            View All Services <FaArrowRight className="home-btn-icon" />
          </Link>
        </div>
      </section>

      {/* ---------- WHY CHOOSE US ---------- */}
      <section className="home-why">
        <div className="home-heading">
          <span>WHY CHOOSE US</span>
          <h2>Your Health Matters To Us</h2>
          <p>Here is what makes Maleeha Clinic a trusted place for patients.</p>
        </div>

        <div className="home-why-grid">
          {reasons.map((r) => (
            <div className="home-why-item" key={r.title}>
              <div className="home-why-icon">{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- DOCTORS TEASER ---------- */}
      <section className="home-doctors">
        <div className="home-section-icon home-section-icon-light">
          <FaUserMd />
        </div>
        <span className="home-tag">OUR TEAM</span>
        <h2>Meet Our Doctors</h2>
        <p>
          Experienced and caring doctors are here to look after your health.
        </p>
        <Link to="/doctors" className="home-btn home-btn-dark">
          View Our Doctors <FaArrowRight className="home-btn-icon" />
        </Link>
      </section>

      {/* ---------- APPOINTMENT CTA ---------- */}
      <section className="home-cta">
        <div className="home-section-icon home-section-icon-gold">
          <FaCalendarCheck />
        </div>
        <span>NEED HELP?</span>
        <h2>Book Your Visit Today</h2>
        <p>Call or message our clinic team for assistance and information.</p>

        <div className="home-cta-buttons">
          <a href="tel:+923180496738" className="home-btn home-btn-light">
            <FaPhoneAlt className="home-btn-icon" /> +92 318 0496738
          </a>
          <a
            href="https://wa.me/923180496738"
            target="_blank"
            rel="noopener noreferrer"
            className="home-btn home-btn-outline"
          >
            <FaWhatsapp className="home-btn-icon" /> WhatsApp Us
          </a>
        </div>
      </section>

      {/* ---------- LOCATION ---------- */}
      <section className="home-location">
        <div className="home-location-text">
          <span className="home-tag">FIND US</span>
          <h2>Visit Maleeha Clinic</h2>
          <p>
            Near SDEO Office, Hala Old Naka, Qureshi Mohalla, Ahsan Memon
            Compound, Hala New, District Matiari, Sindh, Pakistan.
          </p>
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="home-btn home-btn-dark"
          >
            <FaMapMarkerAlt className="home-btn-icon" /> Get Directions
          </a>
        </div>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="home-map"
          aria-label="Open Maleeha Clinic in Google Maps"
        >
          <iframe
            title="Maleeha Clinic Map"
            src="https://maps.google.com/maps?q=Maleeha%20Clinic%20Hala%20New&t=&z=16&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            tabIndex="-1"
          ></iframe>
        </a>
      </section>
    </div>
  );
}

export default Home;