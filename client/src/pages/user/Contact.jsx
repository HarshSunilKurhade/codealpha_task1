import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="container">
        <h1 className="page-title">Contact Us</h1>

        <div className="contact-grid">
          <div className="contact-info card">
            <h2>Get in Touch</h2>
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h3>Address</h3>
                <p>Samarth College of Engineering<br />Pune, Maharashtra</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <h3>Phone</h3>
                <p>+91 123-456-7890</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h3>Email</h3>
                <p>canteen@samarth.edu</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">🕐</span>
              <div>
                <h3>Hours</h3>
                <p>Mon - Sat: 8:00 AM - 9:00 PM<br />Sunday: 9:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>

          <div className="contact-map card">
            <h2>Find Us</h2>
            <div className="map-container">
              <iframe
                title="Campus Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.7859376429876!2d74.475!3d18.735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc4626d57800001%3A0x1234567890abcdef!2sSamarth%20College%20of%20Engineering!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
