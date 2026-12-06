
import { useState } from "react";
import "./Doctors.css";

const doctors = [
  {
    id: 1,
    name: "Dr. Kamran",
    qualification: "",
    image: "/dr1.webp",
    availability: "Appointment Available",
  },
  {
    id: 2,
    name: "Dr. Mushtaq Soomro",
    qualification: "MBBS, RMP",
    image: "/dr2.webp",
    availability: "Appointment Available",
  },
  {
    id: 3,
    name: "Dr. Sughand Memon",
    qualification: "MBBS, FCPS (Medicine), FCPS (Infectious Diseases)",
    image: "/dr3.webp",
    availability: "Sunday Only",
  },
];

function Doctors() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const handleAppointment = (e) => {
    e.preventDefault();

    const message = `
MALEEHA CLINIC - APPOINTMENT REQUEST

Doctor: ${selectedDoctor.name}
Patient Name: ${patientName}
Age: ${age}
Patient WhatsApp: ${whatsapp}

Clinic: Maleeha Clinic, Hala New
`;

    const url = `https://wa.me/923096770006?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

    setSelectedDoctor(null);
    setPatientName("");
    setAge("");
    setWhatsapp("");
  };

  return (
    <div className="doctors-page">

      {/* Heading */}
      <section className="doctors-heading">
        <span>MALEEHA CLINIC</span>
        <h1>GET APPOINTMENT</h1>
        <div className="doctors-line"></div>
        <p>
          Meet Our Doctors And Book Your Appointment
        </p>
      </section>

      {/* Information */}
      <section className="doctors-info">
        <h2>Your Health Matters To Us</h2>
        <p>
          At Maleeha Clinic, we welcome patients with care
          and attention. Choose your preferred doctor and
          request an appointment through WhatsApp.
        </p>
      </section>

      {/* Doctors Cards */}
      <section className="doctors-container">

        {doctors.map((doctor) => (
          <div className="doctor-card" key={doctor.id}>

            <div className="doctor-image">
             <img
  src={doctor.image}
  alt={doctor.name}
  loading="lazy"
  decoding="async"
  width="400"
  height="500"
/>
            </div>

            <div className="doctor-details">

              <h2>{doctor.name}</h2>

              {doctor.qualification && (
                <p className="doctor-qualification">
                  {doctor.qualification}
                </p>
              )}

              <span className="doctor-availability">
                {doctor.availability}
              </span>

              <button
                className="appointment-btn"
                onClick={() => setSelectedDoctor(doctor)}
              >
                Get Appointment
              </button>

            </div>

          </div>
        ))}

      </section>

      {/* Appointment Modal */}
      {selectedDoctor && (
        <div
          className="appointment-overlay"
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            className="appointment-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-modal"
              onClick={() => setSelectedDoctor(null)}
            >
              ×
            </button>

            <span className="modal-tag">
              MALEEHA CLINIC
            </span>

            <h2>Book Your Appointment</h2>

            <p className="selected-doctor">
              Doctor: <strong>{selectedDoctor.name}</strong>
            </p>

            <form onSubmit={handleAppointment}>

              <label>Patient Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                required
              />

              <label>Age</label>
              <input
                type="number"
                placeholder="Enter your age"
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />

              <label>WhatsApp Number</label>
              <input
                type="tel"
                placeholder="03XXXXXXXXX"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                pattern="03[0-9]{9}"
                title="Enter a valid Pakistani mobile number, e.g. 03001234567"
                required
              />

              <button
                type="submit"
                className="submit-appointment"
              >
                Enter 
              </button>

            </form>

            <p className="modal-note">
              Your appointment request will be prepared
              for WhatsApp.
            </p>

          </div>
        </div>
      )}

    </div>
  );
}

export default Doctors;
