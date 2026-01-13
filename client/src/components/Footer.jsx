import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Kontaktinformationen */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p> Email: </p> 
        </div>

        {/* Copyright */}
        <div className="footer-section">
          <p>
            © {new Date().getFullYear()} Gamification Lab. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
