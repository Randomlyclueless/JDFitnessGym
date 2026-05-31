import '../styles/Contact.css';
import BackButton from '../components/BackButton';

function Contact() {
  return (
    <div className="contact">
        <BackButton />
      <div className="noise"></div>
      <div className="glow glow--red"></div>
      <div className="glow glow--dim"></div>

      <div className="contact__container">

        <span className="contact__tag">
          CONTACT US
        </span>

        <h1 className="contact__title">
          Get In Touch
        </h1>

        <p className="contact__sub">
          We’re here to help you start your fitness journey.
        </p>

        <div className="contact__cards">

          <div className="contact__card">
            <h2>Call Us</h2>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact__card">
            <h2>Email Us</h2>
            <p>jdfitness@gmail.com</p>
          </div>

          <div className="contact__card">
            <h2>Visit Us</h2>
            <p>Pune, Maharashtra</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Contact;