import "./Contact.css";

function Contact() {
  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Maleeha+Clinic+Hala+New";

  const contacts = [
    {
      name: "Ahsan Memon",
      role: "Compounder",
      text: "For clinic-related assistance and inquiries.",
      phone: "+92 318 0496738",
      tel: "+923180496738",
      wa: "923180496738",
    },
    {
      name: "Ayan Ahmed Memon",
      role: "Clinic Contact",
      text: "For general information and clinic inquiries.",
      phone: "0309 6770006",
      tel: "+923096770006",
      wa: "923096770006",
    },
  ];

  return (
    <div className="contact-page">
      {/* HERO WITH 4 IMAGES */}
      <section className="contact-hero">
        <div className="contact-hero-gallery">
          <img src="/shot1.webp" alt="Maleeha Clinic 1" />
          <img src="/shot2.webp" alt="Maleeha Clinic 2" />
          <img src="/shot3.webp" alt="Maleeha Clinic 3" />
          <img src="/shot4.webp" alt="Maleeha Clinic 4" />
        </div>

        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">
          <span className="contact-hero-tag">MALEEHA CLINIC</span>
          <h1>CONTACT US</h1>
          <div className="contact-line"></div>
          <p>We're Here To Help You</p>
        </div>
      </section>

      {/* CLINIC INFO */}
      <section className="contact-main">
        <div className="clinic-photo">
          <img src="/clinic.webp" alt="Maleeha Clinic Outside View" />
        </div>

        <div className="clinic-address">
          <span className="contact-tag">VISIT OUR CLINIC</span>
          <h2>Maleeha Clinic</h2>

          <p>
            Near SDEO Office, Hala Old Naka, Qureshi Mohalla, Ahsan Memon
            Compound, Hala New, District Matiari, Sindh, Pakistan.
          </p>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="direction-btn"
          >
            Get Directions
          </a>
        </div>
      </section>

      {/* PEOPLE */}
      <section className="contact-people">
        <div className="contact-heading">
          <span>WE ARE HERE FOR YOU</span>
          <h2>Get In Touch</h2>
          <p>Contact our clinic team for assistance and information.</p>
        </div>

        <div className="contact-cards">
          {contacts.map((c) => (
            <div className="contact-card" key={c.wa}>
              <div className="contact-icon">✚</div>
              <h3>{c.name}</h3>
              <span className="person-role">{c.role}</span>
              <p>{c.text}</p>

              <a href={`tel:${c.tel}`} className="contact-phone">
                {c.phone}
              </a>

              <a
                href={`https://wa.me/${c.wa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn"
              >
                WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* MAP */}
      <section className="contact-map-section">
        <div className="contact-heading">
          <span>FIND US</span>
          <h2>Our Location</h2>
          <p>Click the map below to open our location in Google Maps.</p>
        </div>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="map-preview-link"
          aria-label="Open Maleeha Clinic in Google Maps"
        >
          <iframe
            title="Maleeha Clinic Google Maps Preview"
            src="https://maps.google.com/maps?q=Maleeha%20Clinic%20Hala%20New&t=&z=16&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            tabIndex="-1"
          ></iframe>

          <div className="map-open-label">
            <span></span>
            <strong>Open in Google Maps</strong>
          </div>
        </a>
      </section>

      {/* BOTTOM */}
      <section className="contact-bottom">
        <span>MALEEHA CLINIC - HALA NEW</span>
        <h2>Your Health Matters To Us</h2>
        <p>We look forward to welcoming you.</p>
      </section>
    </div>
  );
}

export default Contact;