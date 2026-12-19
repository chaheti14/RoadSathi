import './App.css';
import LiveMap from "./LiveMap";
import "leaflet/dist/leaflet.css";
import AdminDashboard from './AdminDashboard';

import { useState } from 'react';

import {
  collection,
  addDoc,
  serverTimestamp
} from 'firebase/firestore';

import { db } from './firebase';

function App() {
  const [showDashboard, setShowDashboard] = useState(false);
  
  const [loading, setLoading] = useState(false);

const [formData, setFormData] = useState({
  hazardType: '',
  location: '',
  description: '',
  image: null,
  latitude: null,
longitude: null,
});
const handleChange = (e) => {
  const { name, value, files } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: files ? files[0] : value
  }));
};
const getCurrentLocation = () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
        );

        const data = await response.json();

        setFormData((prev) => ({
          ...prev,
          location: data.display_name || `${latitude}, ${longitude}`,
          latitude: latitude,
          longitude: longitude
        }));

      } catch (error) {
        setFormData((prev) => ({
          ...prev,
          location: `${latitude}, ${longitude}`,
          latitude: latitude,
          longitude: longitude
        }));
      }
    },
    () => {
      alert("Unable to detect location. Allow location access.");
    }
  );
};
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.hazardType || !formData.location ||
      !formData.description) {
    alert('Please fill all required fields.');
    return;
  }

  try {
    setLoading(true);

    await addDoc(collection(db, 'reports'), {
      hazardType: formData.hazardType,
      location: formData.location,
      description: formData.description,
      imageName: formData.image ? formData.image.name : '',
      latitude: formData.latitude,
      longitude: formData.longitude,
      status: 'Pending',
      createdAt: serverTimestamp()
      
    });

    alert('Road hazard reported successfully!');

    setFormData({
      hazardType: '',
      location: '',
      description: '',
      image: null
    });

    e.target.reset();

  } catch (error) {
    console.error('Firebase Error:', error);
    alert('Report submission failed. Please try again.');

  } finally {
    setLoading(false);
  }
  
};
if (showDashboard) {
  return <AdminDashboard />;
}
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">🛣️</span>
          RoadSathi
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <a href="#report" className="nav-button">
          Report Hazard
        </a>
        <button
  type="button"
  className="nav-button"
  onClick={() => setShowDashboard(true)}
>
  Admin Dashboard
</button>
      </nav>


      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">

          <span className="hero-tag">
            🚦 SMART ROAD SAFETY PLATFORM
          </span>

          <h1>
            Safer Roads,<br />
            <span>Better Tomorrow.</span>
          </h1>

          <p>
            Together, let's make our roads safer.
            Report road hazards, spread awareness
            and help prevent accidents with RoadSathi.
          </p>

          <div className="hero-buttons">
            <a href="#report" className="primary-btn">
              Report a Hazard →
            </a>

            <a href="#how-it-works" className="secondary-btn">
              Learn More
            </a>
          </div>

          <div className="hero-note">
            ✓ Report hazards &nbsp;&nbsp;
            ✓ Support safer roads
          </div>

        </div>

        <div className="hero-visual">
          <div className="road-circle">
            <div className="road">🚗</div>
            <span className="traffic-light">🚦</span>
          </div>

          <div className="floating-card">
            🛡️ Safety Starts With Us
          </div>
        </div>

      </section>
      <section style={{ textAlign: "center", padding: "20px" }}>
  <a
    href="tel:112"
    className="submit-btn"
    style={{
      backgroundColor: "#dc2626",
      color: "white",
      textDecoration: "none",
      padding: "12px 25px",
      display: "inline-block",
      borderRadius: "8px"
    }}
  >
    🚨 Emergency Help – Call 112
  </a>
</section>


      {/* FEATURES SECTION */}
      <section className="features section" id="features">

        <div className="section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Making Roads Safer Together</h2>
          <p>
            Simple tools that help communities
            identify and report road hazards.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Report Hazards</h3>
            <p>
              Report potholes, damaged roads and
              other dangerous road conditions.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📸</div>
            <h3>Upload Evidence</h3>
            <p>
              Share images of road hazards to
              provide better information.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Analysis</h3>
            <p>
              AI-powered hazard identification
              and risk assessment.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Safer Communities</h3>
            <p>
              Encourage people to contribute
              towards safer roads.
            </p>
          </div>

        </div>
      </section>


      {/* HOW IT WORKS */}
      <section className="how-section section" id="how-it-works">

        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Three Simple Steps</h2>
          <p>
            Help improve road safety in just a few steps.
          </p>
        </div>

        <div className="steps">

          <div className="step-card">
            <div className="step-number">01</div>
            <h3>Identify</h3>
            <p>
              Find a pothole, damaged road
              or any other hazard.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <h3>Report</h3>
            <p>
              Submit the hazard details
              with its location and image.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <h3>Make a Difference</h3>
            <p>
              Help create awareness and
              contribute to safer roads.
            </p>
          </div>

        </div>
      </section>

      <LiveMap />
      {/* CALL TO ACTION */}
     {/* REPORT HAZARD SECTION */}

<section className="report-section section" id="report">

  <div className="section-heading">

    <span>TAKE ACTION</span>

    <h2>Report a Road Hazard</h2>

    <p>
      Help us identify dangerous roads and make
      our communities safer.
    </p>

  </div>

  <form className="report-form" onSubmit={handleSubmit}>

    <div className="form-group">
      <label>Hazard Type *</label>

      <select
        name="hazardType"
        value={formData.hazardType}
        onChange={handleChange}
        required
      >
        <option value="">Select Hazard Type</option>
        <option value="Pothole">Pothole</option>
        <option value="Damaged Road">Damaged Road</option>
        <option value="Broken Streetlight">Broken Streetlight</option>
        <option value="Open Manhole">Open Manhole</option>
        <option value="Waterlogging">Waterlogging</option>
        <option value="Accident Prone Area">Accident Prone Area</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div className="form-group">
      <label>Location *</label>

      <input
        type="text"
        name="location"
        placeholder="Enter road or area location"
        value={formData.location}
        onChange={handleChange}
        required
      />
    </div>
    <button
  type="button"
  onClick={getCurrentLocation}
  className="submit-btn"
>
  📍 Use My Current Location
</button>

    <div className="form-group">
      <label>Description *</label>

      <textarea
        name="description"
        placeholder="Describe the road hazard..."
        value={formData.description}
        onChange={handleChange}
        required
      />
    </div>

    <div className="form-group">
      <label>Upload Image (Optional)</label>

      <input
        type="file"
        name="image"
        accept="image/*"
        onChange={handleChange}
      />
    </div>

    <button
      type="submit"
      className="submit-btn"
      disabled={loading}
    >
      {loading ? 'Submitting...' : 'Submit Hazard Report →'}
    </button>

  </form>

</section>


      {/* ABOUT */}
      <section className="about section" id="about">
        <h2>About RoadSathi</h2>

        <p>
          RoadSathi is a road safety initiative designed
          to connect citizens with technology.
          Our goal is to make road hazard reporting
          easier and encourage safer roads for everyone.
        </p>
      </section>


      {/* FOOTER */}
      <footer className="footer">
        <h3>🛣️ RoadSathi</h3>
        <p>Safer Roads, Better Tomorrow.</p>
        <p className="copyright">
          © 2026 RoadSathi. Building a safer tomorrow.
        </p>
      </footer>

    </div>
  );
}

export default App;
