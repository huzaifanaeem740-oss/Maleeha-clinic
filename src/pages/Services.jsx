
import "./Services.css";

function Services() {
  return (
    <div className="services-page">

      {/* Page Heading */}
      <section className="services-hero">
        <span>MALEEHA CLINIC</span>
        <h1>OUR SERVICES</h1>
        <div className="services-line"></div>
        <p>Quality Healthcare With Care And Compassion</p>
      </section>

      {/* Digital X-Ray */}
      <section className="service-section">
        <div className="service-media">
        
<video
  src="/video xray.mp4"
  autoPlay
  muted
  loop
  playsInline
  preload="none"
  poster="/xray-poster.webp"
  disablePictureInPicture
/>
        </div>

        <div className="service-content">
          <span className="service-tag">01 / DIAGNOSTIC SERVICE</span>
          <h2>HASEEB DIGITAL X-RAY</h2>
          <p>
            Digital X-ray facility with light backup
            availability, allowing X-rays to be performed
            even during power outages.
          </p>
          <p>
            Home X-ray services are also available for
            patients who prefer the convenience of
            getting an X-ray at home.
          </p>
          <a href="tel:03113114186" className="service-contact">
            Call: 0311 3114186
          </a>
        </div>
      </section>

      {/* BP Check */}
      <section className="service-section reverse">
        <div className="service-media">
          <img src="/bp.webp" alt="Blood Pressure Machine" />
        </div>

        <div className="service-content">
          <span className="service-tag">02 / HEALTH CHECK</span>
          <h2>BLOOD PRESSURE CHECK</h2>
          <p>
            Keep track of your blood pressure with our
            convenient BP checking facility.
            Regular monitoring can help you stay aware
            of your cardiovascular health.
          </p>
        </div>
      </section>

      {/* Sugar Check */}
      <section className="service-section">
        <div className="service-media">
          <img src="/sugar.webp" alt="Blood Sugar Testing Machine" />
        </div>

        <div className="service-content">
          <span className="service-tag">03 / HEALTH CHECK</span>
          <h2>BLOOD SUGAR CHECK</h2>
          <p>
            Check your blood glucose levels with our
            convenient sugar testing facility.
            Regular testing helps you monitor and
            manage your blood sugar levels.
          </p>
        </div>
      </section>

      {/* Nebulization */}
      <section className="service-section reverse">
        <div className="service-media">
          <img src="/Nabulize.webp" alt="Nebulizer Machine" />
        </div>

        <div className="service-content">
          <span className="service-tag">04 / RESPIRATORY CARE</span>
          <h2>NEBULIZATION FACILITY</h2>
          <p>
            Maleeha Clinic provides a nebulization
            facility for patients who require inhaled
            respiratory treatment as advised by
            their healthcare provider.
          </p>
        </div>
      </section>

      {/* Medical Store */}
      <section className="medical-store">
        <span>05 / EXTRA FACILITY</span>
        <h2>MEDICAL STORE AVAILABLE</h2>
        <p>
          For your convenience, Maleeha Clinic also
          features an in-house medical store where
          patients can conveniently access essential
          medicines and healthcare products.
        </p>
      </section>

    </div>
  );
}

export default Services;
