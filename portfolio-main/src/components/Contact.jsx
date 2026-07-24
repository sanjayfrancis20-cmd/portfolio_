import React, { useState, useEffect } from 'react';
import { API_URL } from '../config';

const DEFAULT_CONTACT = {
  phone: '(+91) 63804 27622',
  email: 'sanjayfrancis20@gmail.com',
  address: '172/16 Anbu Nagar, 13th Cross,\nCrawford, Trichy - 12'
};

export default function Contact(){
  const [contact, setContact] = useState(DEFAULT_CONTACT);
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/contact`)
      .then((res) => {
        if (!res.ok) throw new Error('API Error');
        return res.json();
      })
      .then((data) => {
        if (data && (data.phone || data.email || data.address)) {
          setContact(data);
        }
      })
      .catch((err) => console.log('Contact content fetch fallback:', err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('');
    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd.entries());
    
    fetch(`${API_URL}/contact/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to send message');
        return res.json();
      })
      .then(() => {
        setStatus('Thanks! Your message has been queued. I will get back to you shortly.');
        e.target.reset();
      })
      .catch((err) => {
        console.error('Error submitting form:', err);
        setStatus('Failed to send message. Please try again or reach out directly.');
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  return (
    <section id="contact" className="section">
      <div className="bg-container">
        <div className="contact-container">
          <div className="contact-box">
            <h2 className="heading">Let's Work Together</h2>
            <p className="para">Create efficient, collaborative environments where teams ship with confidence.</p>

            <div className="contact-detail">
              <i className="fas fa-phone"></i>
              <div className="detail">
                <p className="para">Phone</p>
                <p className="para">{contact.phone}</p>
              </div>
            </div>

            <div className="contact-detail">
              <i className="fas fa-envelope"></i>
              <div className="detail">
                <p className="para">Email</p>
                <p className="para">{contact.email}</p>
              </div>
            </div>

            <div className="contact-detail">
              <i className="fas fa-map-marker-alt"></i>
              <div className="detail">
                <p className="para">Address</p>
                <p className="para" style={{ whiteSpace: 'pre-line' }}>{contact.address}</p>
              </div>
            </div>
          </div>

          <div className="contact-box">
            <form id="contact-form" onSubmit={handleSubmit}>
              <h2 className="heading">Contact <span>Me!</span></h2>
              <div className="field-box">
                <input type="text" name="name" placeholder="Full Name" required disabled={submitting} />
                <input type="email" name="email" placeholder="Email Address" required disabled={submitting} />
                <input type="text" name="phone" placeholder="Phone Number" required disabled={submitting} />
                <input type="text" name="subject" placeholder="Email Subject" required disabled={submitting} />
                <textarea name="message" placeholder="Your Message" required disabled={submitting}></textarea>
              </div>
              <div className="btn-container">
                <button type="submit" className="btn" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
              {status && <p id="form-status" className="para" style={{marginTop:10}}>{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

