import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import { toast } from 'react-toastify';
import './Contact.css';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkoeenvy';

const validatePhoneNumber = (phone) => {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  const normalized = cleaned.replace(/^(\+91|91(?=\d{10})|0(?=\d{10}))/, '');
  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return { valid: false, normalized };
  }
  if (/^(\d)\1{9}$/.test(normalized)) {
    return { valid: false, normalized };
  }
  return { valid: true, normalized };
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    grade: '',
    message: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone') {
      // Allow only digits, +, spaces, and hyphens
      const filtered = value.replace(/[^0-9+\-\s]/g, '');
      setFormData((prev) => ({ ...prev, phone: filtered }));
      if (phoneError) {
        const { valid } = validatePhoneNumber(filtered);
        if (valid || filtered.trim() === '') {
          setPhoneError('');
        }
      }
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      toast.error('Please enter your name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    const { valid: isValidPhone, normalized: normalizedPhone } = validatePhoneNumber(formData.phone);
    if (!isValidPhone) {
      const msg = 'Please enter a valid 10-digit mobile number (e.g., 9876543210).';
      setPhoneError(msg);
      toast.error(msg);
      return;
    }

    if (!formData.grade) {
      toast.error('Please select a grade/class.');
      return;
    }

    setPhoneError('');
    setIsLoading(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: `+91 ${normalizedPhone}`,
          class: formData.grade,
          message: trimmedMessage,
          _subject: `New Query from ${trimmedName} - Aarav Academy`,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        toast.success("Query sent successfully! We'll contact you soon.");
        setFormData({
          name: '',
          email: '',
          phone: '',
          grade: '',
          message: ''
        });
      } else {
        const errorMessage = Array.isArray(data.errors) && data.errors.length > 0
          ? data.errors.map((err) => err.message).join(', ')
          : data.error || data.message || 'Failed to send query. Please try again.';
        toast.error(errorMessage);
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="section-header text-center">
          <h1 className="section-title fw-bold" style={{ color: '#276eb9' }}>Get In Touch</h1>
          <h6 className="section-description" style={{ color: '#276eb9' }}>
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </h6>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <div className="info-item">
              <FaMapMarkerAlt className="info-icon" />
              <div>
                <h4>Address</h4>
                <p>D-250, Gali No- 54, Mahavir Enclave Part-3<br />Uttam Nagar, New Delhi - 110059</p>
              </div>
            </div>
            <div className="info-item">
              <FaPhone className="info-icon" style={{ transform: 'scaleX(-1)' }} />
              <div>
                <h4>Phone</h4>
                <p>Arvind Kumar: +91 9540772241</p>
              </div>
            </div>
            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <div>
                <h4>Email</h4>
                <p>Aaravacademy10@gmail.com</p>
              </div>
            </div>
            <div className="office-hours">
              <h4>Contact Timing</h4>
              <p>Monday to Sunday: 9:00 AM - 9:00 PM</p>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <h3>Send Us a Query</h3>
              
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  inputMode="numeric"
                  maxLength={15}
                  placeholder="Your Phone Number * (10 digits)"
                  value={formData.phone}
                  onChange={handleChange}
                  style={phoneError ? { borderColor: '#dc3545' } : undefined}
                  required
                />
                {phoneError && (
                  <small style={{ color: '#dc3545', display: 'block', marginTop: '6px', fontSize: '0.82rem' }}>
                    {phoneError}
                  </small>
                )}
              </div>
              <div className="form-group">
                <select
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Grade/Class *</option>
                  <option value="6">Class 6</option>
                  <option value="7">Class 7</option>
                  <option value="8">Class 8</option>
                  <option value="9">Class 9</option>
                  <option value="10">Class 10</option>
                  <option value="11">Class 11</option>
                  <option value="12">Class 12</option>
                  <option value="iit">IIT Foundation</option>
                  <option value="neet">NEET Foundation</option>
                </select>
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              <button type="submit" className="submit-btn" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span style={{ marginRight: '8px' }}>Sending...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="btn-icon" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
