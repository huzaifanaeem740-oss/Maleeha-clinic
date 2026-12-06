
import "./Footer.css";

function Footer() {
  return (
    <footer className="clinic-footer">

      <div className="footer-content">

        <div className="footer-brand">
          <img src="/logo.webp" alt="Maleeha Clinic Logo" />

          <h2>MALEEHA CLINIC</h2>

          <p>Quality Care With Compassion</p>

          <span>Hala New, Pakistan</span>
        </div>

        <div className="footer-social">
          <h3>CONNECT WITH US</h3>

          <p>Follow Maleeha Clinic on social media</p>

          <div className="social-icons">

            {/* Instagram */}
            <a
              href="https://www.instagram.com/maleeha__clinic_hala_new?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="social-icon"
            >
              <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="18" cy="6" r="1" fill="currentColor"/>
              </svg>
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@maleehaclinichalanew0?is_from_webapp=1&sender_device=pc"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="social-icon"
            >
              <svg viewBox="0 0 24 24">
                <path d="M16 3c.3 2.5 1.8 4 4 4.2v3.2c-1.7 0-3.1-.5-4.3-1.4v6.3a6 6 0 1 1-6-6c.4 0 .8 0 1.2.1v3.3a3 3 0 1 0 1.5 2.6V3z"/>
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/profile.php?id=61591376919357"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="social-icon"
            >
              <svg viewBox="0 0 24 24">
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2V13H10v8z"/>
              </svg>
            </a>

          </div>
        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Maleeha Clinic. All Rights Reserved.
        </p>

        <p className="designed-by">
          Designed By
          <span> Faraz Qureshi | Ayan Memon</span>
        </p>

      </div>

    </footer>
  );
}

export default Footer;
