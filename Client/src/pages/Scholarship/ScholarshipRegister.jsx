import React, { useState } from 'react';
import {
  FaArrowLeft,
  FaArrowRight,
  FaUser,
  FaUserTie,
  FaEnvelope,
  FaPhoneAlt,
  FaSchool,
  FaGraduationCap,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import logoImg from '../../assets/logo/logo_nobg.png';
import studentsBg from '../../assets/hero/about_us.png';
import {
  saveStudentToGoogleSheet,
  hasStudentAlreadyRegisteredLocally,
  markStudentRegisteredLocally,
  ACTIVE_STUDENT_KEY,
} from '../../services/googleSheetService';

const validatePhoneNumber = (phone) => {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  const normalized = cleaned.replace(/^(\+91|91(?=\d{10})|0(?=\d{10}))/, '');
  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return { valid: false, normalized };
  }
  if (/^(\d)\1{9}$/.test(normalized) || normalized === '9876543210') {
    return { valid: false, normalized };
  }
  return { valid: true, normalized };
};

const validateField = (fieldName, value) => {
  const trimmed = (value || '').trim();

  switch (fieldName) {
    case 'firstName': {
      if (!trimmed) return 'First name is required.';
      if (trimmed.length < 2) return 'First name must be at least 2 letters.';
      if (!/^[A-Za-z]+$/.test(trimmed)) return 'First name should contain only letters (no spaces).';
      return '';
    }
    case 'lastName': {
      if (!trimmed) return 'Last name is required.';
      if (trimmed.length < 2) return 'Last name must be at least 2 letters.';
      if (!/^[A-Za-z]+$/.test(trimmed)) return 'Last name should contain only letters (no spaces).';
      return '';
    }
    case 'parentName': {
      if (!trimmed) return "Father's / Parent's name is required.";
      if (trimmed.length < 2) return "Parent's name must be at least 2 characters.";
      if (!/^[A-Za-z.\s]+$/.test(trimmed)) return 'Name should contain only letters and spaces.';
      if ((trimmed.match(/[A-Za-z]/g) || []).length < 2) return 'Please enter a valid parent name.';
      return '';
    }
    case 'email': {
      if (!trimmed) return 'Email address is required.';
      if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
      return '';
    }
    case 'phone': {
      if (!trimmed) return 'Mobile number is required.';
      const { valid } = validatePhoneNumber(trimmed);
      if (!valid) return 'Enter a valid 10-digit Indian mobile number.';
      return '';
    }
    case 'school': {
      if (!trimmed) return 'School name is required.';
      if (trimmed.length < 3) return 'School name must be at least 3 characters.';
      if (!/[A-Za-z]{2,}/.test(trimmed)) return 'Please enter a valid school name.';
      return '';
    }
    case 'currentClass': {
      if (!trimmed) return 'Please select your current class.';
      return '';
    }
    case 'city': {
      if (!trimmed) return 'Area / City is required.';
      if (trimmed.length < 2 || !/[A-Za-z]{2,}/.test(trimmed)) {
        return 'Please enter a valid area or city name.';
      }
      return '';
    }
    default:
      return '';
  }
};

const ScholarshipRegister = ({ onBackToHome, onRegistered }) => {
  const [formData, setFormData] = useState(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(ACTIVE_STUDENT_KEY) || 'null');
      if (saved) {
        const parts = String(saved.name || '').trim().split(/\s+/);
        return {
          firstName: saved.firstName || parts[0] || '',
          lastName: saved.lastName || parts.slice(1).join(' ') || '',
          parentName: saved.parentName || '',
          email: saved.email || '',
          phone: saved.rawPhone || '',
          school: saved.school || '',
          currentClass: saved.currentClass || '',
          city: saved.city || '',
        };
      }
    } catch {
      // ignore invalid session data
    }
    return {
      firstName: '',
      lastName: '',
      parentName: '',
      email: '',
      phone: '',
      school: '',
      currentClass: '',
      city: '',
    };
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === 'phone') {
      nextValue = value.replace(/[^0-9+\-\s]/g, '');
    } else if (name === 'firstName' || name === 'lastName') {
      nextValue = value.replace(/[^A-Za-z]/g, '');
    } else if (name === 'parentName') {
      nextValue = value.replace(/[^A-Za-z.\s]/g, '');
    }

    setFormData((prev) => ({ ...prev, [name]: nextValue }));

    if (errors[name]) {
      const fieldError = validateField(name, nextValue);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fieldsToValidate = ['firstName', 'lastName', 'parentName', 'email', 'phone', 'school', 'currentClass', 'city'];
    const nextErrors = {};
    let firstError = '';

    fieldsToValidate.forEach((field) => {
      const errMsg = validateField(field, formData[field]);
      if (errMsg) {
        nextErrors[field] = errMsg;
        if (!firstError) firstError = errMsg;
      }
    });

    setErrors(nextErrors);

    if (firstError) {
      toast.error(firstError);
      return;
    }

    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const fullName = `${firstName} ${lastName}`;
    const { normalized: normalizedPhone } = validatePhoneNumber(formData.phone);

    // Block repeat attempts locally on this browser
    if (
      hasStudentAlreadyRegisteredLocally({
        name: fullName,
        email: formData.email.trim(),
        phone: normalizedPhone,
      })
    ) {
      toast.error('This student has already taken/registered for the Scholarship Test and cannot attempt it again.');
      return;
    }

    setIsSubmitting(true);

    const studentRecord = {
      action: 'register',
      firstName,
      lastName,
      name: fullName,
      parentName: formData.parentName.trim(),
      email: formData.email.trim(),
      phone: `+91 ${normalizedPhone}`,
      rawPhone: normalizedPhone,
      school: formData.school.trim(),
      currentClass: formData.currentClass,
      city: formData.city.trim(),
      session: '2027',
    };

    try {
      const result = await saveStudentToGoogleSheet(studentRecord);

      if (result.duplicate) {
        markStudentRegisteredLocally({
          name: studentRecord.name,
          email: studentRecord.email,
          phone: normalizedPhone,
        });
        toast.error(
          result.message ||
            'This student has already registered for the Scholarship Test and cannot take it again.'
        );
        return;
      }

      markStudentRegisteredLocally({
        name: studentRecord.name,
        email: studentRecord.email,
        phone: normalizedPhone,
      });
      sessionStorage.setItem(ACTIVE_STUDENT_KEY, JSON.stringify(studentRecord));

      if (result.ok) {
        toast.success('Registration successful! Choose your test class to begin.');
        if (typeof onRegistered === 'function') {
          onRegistered(studentRecord);
        }
      } else {
        toast.error('Could not sync to Google Sheet, but proceeding to test.');
        if (typeof onRegistered === 'function') {
          onRegistered(studentRecord);
        }
      }
    } catch (err) {
      console.error('Scholarship registration error:', err);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="scholarship-reg-page">
      <style>{`
        .scholarship-reg-page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #002347 0%, #003c75 45%, #00529e 100%);
          padding: 1.75rem 1.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: "Inter", sans-serif;
        }

        .scholarship-reg-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.14;
          pointer-events: none;
          z-index: 0;
        }

        .scholarship-reg-grid {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
          z-index: 0;
        }

        .scholarship-back-btn {
          position: absolute;
          top: 22px;
          left: 24px;
          z-index: 10;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.55rem 1.1rem;
          border-radius: 50px;
          background: rgba(255, 255, 255, 0.14);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.28);
          color: #ffffff;
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .scholarship-back-btn:hover {
          background: #ffffff;
          color: #003c75;
          transform: translateY(-2px);
        }

        .reg-layout {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 930px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 240px;
          gap: 1.5rem;
          align-items: start;
        }

        .scholarship-reg-card {
          width: 100%;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 24px 60px rgba(0, 18, 45, 0.45);
          padding: 1.45rem 1.85rem 1.5rem;
        }

        /* Right Vertical Roadmap */
        .reg-roadmap-sidebar {
          background: rgba(255, 255, 255, 0.98);
          border-radius: 18px;
          padding: 1.4rem 1.25rem;
          box-shadow: 0 18px 45px rgba(0, 18, 45, 0.3);
        }

        .reg-roadmap-title {
          font-size: 0.78rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          color: #64748b;
          margin-bottom: 1.1rem;
        }

        .reg-roadmap-list {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .reg-roadmap-step {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          position: relative;
          padding-bottom: 1.2rem;
        }

        .reg-roadmap-step:last-child {
          padding-bottom: 0;
        }

        .reg-roadmap-step:not(:last-child)::after {
          content: '';
          position: absolute;
          left: 14px;
          top: 30px;
          bottom: 2px;
          width: 2px;
          background: #dbe4f0;
        }

        .reg-roadmap-circle {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 800;
          flex-shrink: 0;
          background: #eef4fb;
          color: #64748b;
          border: 2px solid #dbe4f0;
        }

        .reg-roadmap-step.active .reg-roadmap-circle {
          background: #00529e;
          color: #ffffff;
          border-color: #00529e;
          box-shadow: 0 0 0 4px rgba(0, 82, 158, 0.16);
        }

        .reg-roadmap-step-text {
          padding-top: 3px;
        }

        .reg-roadmap-step-label {
          font-size: 0.85rem;
          font-weight: 700;
          color: #334155;
          line-height: 1.25;
        }

        .reg-roadmap-step.active .reg-roadmap-step-label {
          color: #003c75;
        }

        .reg-roadmap-step-sub {
          font-size: 0.74rem;
          color: #64748b;
          margin-top: 2px;
        }

        .reg-header {
          text-align: center;
          margin-bottom: 1rem;
        }

        .reg-logo-row {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 0.35rem;
        }

        .reg-logo-box {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 2px solid #00264d;
          background: #ffffff;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .reg-logo-box img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .reg-field-label {
          display: block;
          font-size: 0.79rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 0.22rem;
        }

        .reg-input-wrap {
          position: relative;
        }

        .reg-input-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #7b93b0;
          font-size: 0.85rem;
          pointer-events: none;
        }

        .reg-input,
        .reg-select {
          width: 100%;
          padding: 0.56rem 0.85rem 0.56rem 2.35rem;
          font-size: 0.9rem;
          border: 1.5px solid #dbe4f0;
          border-radius: 10px;
          background: #f8fafd;
          color: #1e293b;
          outline: none;
          transition: all 0.2s ease;
        }

        .reg-input:focus,
        .reg-select:focus {
          border-color: #00529e;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(0, 82, 158, 0.12);
        }

        .reg-input.input-invalid,
        .reg-select.input-invalid {
          border-color: #dc3545;
          background: #fff8f8;
        }

        .reg-input.input-invalid:focus,
        .reg-select.input-invalid:focus {
          box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.14);
        }

        .reg-field-error {
          display: block;
          color: #dc3545;
          font-size: 0.74rem;
          font-weight: 500;
          margin-top: 3px;
          line-height: 1.25;
        }

        .reg-submit-btn {
          width: 100%;
          margin-top: 1rem;
          padding: 0.72rem 1.4rem;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #00529e 0%, #003c75 100%);
          color: #ffffff;
          font-size: 0.94rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(0, 60, 117, 0.3);
          transition: all 0.24s ease;
        }

        .reg-submit-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #0060b8 0%, #004687 100%);
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(0, 60, 117, 0.42);
        }

        .reg-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        @media (max-width: 991.98px) {
          .scholarship-reg-page {
            padding: 1.15rem 0.85rem 2rem;
            justify-content: flex-start;
          }
          .scholarship-back-btn {
            position: static;
            align-self: flex-start;
            margin-bottom: 0.8rem;
            padding: 0.45rem 0.95rem;
            font-size: 0.82rem;
          }
          .reg-layout {
            grid-template-columns: 1fr;
            max-width: 600px;
            gap: 0.9rem;
          }
          .scholarship-reg-card {
            padding: 1.3rem 1.1rem 1.35rem;
            border-radius: 16px;
          }
          .reg-roadmap-sidebar {
            order: -1;
            padding: 0.95rem 0.85rem;
            border-radius: 16px;
          }
          .reg-roadmap-title {
            margin-bottom: 0.65rem;
            font-size: 0.72rem;
            text-align: center;
          }
          .reg-roadmap-list {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            align-items: start;
            gap: 0.25rem;
          }
          .reg-roadmap-step {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 0.35rem;
            padding-bottom: 0;
          }
          .reg-roadmap-step:not(:last-child)::after {
            left: calc(50% + 16px);
            right: calc(-50% + 16px);
            top: 14px;
            bottom: auto;
            width: auto;
            height: 2px;
          }
          .reg-roadmap-circle {
            width: 28px;
            height: 28px;
            font-size: 0.76rem;
            position: relative;
            z-index: 1;
          }
          .reg-roadmap-step-text {
            padding-top: 0;
          }
          .reg-roadmap-step-label {
            font-size: 0.74rem;
          }
          .reg-roadmap-step-sub {
            display: none;
          }
        }

        @media (max-width: 575.98px) {
          .reg-roadmap-step-label {
            font-size: 0.7rem;
          }
        }
      `}</style>

      <img src={studentsBg} alt="" className="scholarship-reg-bg" />
      <div className="scholarship-reg-grid" />

      <button type="button" className="scholarship-back-btn" onClick={onBackToHome}>
        <FaArrowLeft />
        <span>Back to Home</span>
      </button>

      <div className="reg-layout">
        <div className="scholarship-reg-card">
          <div className="reg-header">
          <div className="reg-logo-row">
            <div className="reg-logo-box">
              <img src={logoImg} alt="Aarav Academy Logo" />
            </div>
            <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
              <div style={{ fontWeight: 800, color: '#00264d', fontSize: '1.1rem', letterSpacing: '0.4px' }}>
                AARAV ACADEMY
              </div>
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>
                Scholarship Test Registration
              </div>
            </div>
          </div>
          <p className="text-muted mb-0" style={{ fontSize: '0.84rem' }}>
            Please fill in all mandatory details below to unlock the Scholarship Test.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-2">
            <div className="col-md-6">
              <label className="reg-field-label">First Name *</label>
              <div className="reg-input-wrap">
                <FaUser className="reg-input-icon" />
                <input
                  type="text"
                  name="firstName"
                  maxLength={30}
                  className={`reg-input ${errors.firstName ? 'input-invalid' : ''}`}
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              {errors.firstName && <small className="reg-field-error">{errors.firstName}</small>}
            </div>

            <div className="col-md-6">
              <label className="reg-field-label">Last Name *</label>
              <div className="reg-input-wrap">
                <FaUser className="reg-input-icon" />
                <input
                  type="text"
                  name="lastName"
                  maxLength={30}
                  className={`reg-input ${errors.lastName ? 'input-invalid' : ''}`}
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              {errors.lastName && <small className="reg-field-error">{errors.lastName}</small>}
            </div>

            <div className="col-md-6">
              <label className="reg-field-label">Father&apos;s / Parent&apos;s Name *</label>
              <div className="reg-input-wrap">
                <FaUserTie className="reg-input-icon" />
                <input
                  type="text"
                  name="parentName"
                  maxLength={60}
                  className={`reg-input ${errors.parentName ? 'input-invalid' : ''}`}
                  placeholder="Enter parent's name"
                  value={formData.parentName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              {errors.parentName && <small className="reg-field-error">{errors.parentName}</small>}
            </div>

            <div className="col-md-6">
              <label className="reg-field-label">Mobile Number * (10 digits)</label>
              <div className="reg-input-wrap">
                <FaPhoneAlt className="reg-input-icon" />
                <input
                  type="tel"
                  name="phone"
                  inputMode="numeric"
                  maxLength={15}
                  className={`reg-input ${errors.phone ? 'input-invalid' : ''}`}
                  placeholder="e.g., 9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              {errors.phone && <small className="reg-field-error">{errors.phone}</small>}
            </div>

            <div className="col-md-6">
              <label className="reg-field-label">Email Address *</label>
              <div className="reg-input-wrap">
                <FaEnvelope className="reg-input-icon" />
                <input
                  type="email"
                  name="email"
                  maxLength={100}
                  className={`reg-input ${errors.email ? 'input-invalid' : ''}`}
                  placeholder="student@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              {errors.email && <small className="reg-field-error">{errors.email}</small>}
            </div>

            <div className="col-md-6">
              <label className="reg-field-label">Current Class *</label>
              <div className="reg-input-wrap">
                <FaGraduationCap className="reg-input-icon" />
                <select
                  name="currentClass"
                  className={`reg-select ${errors.currentClass ? 'input-invalid' : ''}`}
                  value={formData.currentClass}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                >
                  <option value="">Select Current Class</option>
                  <option value="Class 6">Class 6</option>
                  <option value="Class 7">Class 7</option>
                  <option value="Class 8">Class 8</option>
                  <option value="Class 9">Class 9</option>
                  <option value="Class 10">Class 10</option>
                </select>
              </div>
              {errors.currentClass && <small className="reg-field-error">{errors.currentClass}</small>}
            </div>

            <div className="col-md-6">
              <label className="reg-field-label">School Name *</label>
              <div className="reg-input-wrap">
                <FaSchool className="reg-input-icon" />
                <input
                  type="text"
                  name="school"
                  maxLength={100}
                  className={`reg-input ${errors.school ? 'input-invalid' : ''}`}
                  placeholder="Enter school name"
                  value={formData.school}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              {errors.school && <small className="reg-field-error">{errors.school}</small>}
            </div>

            <div className="col-md-6">
              <label className="reg-field-label">Area / City *</label>
              <div className="reg-input-wrap">
                <FaMapMarkerAlt className="reg-input-icon" />
                <input
                  type="text"
                  name="city"
                  maxLength={100}
                  className={`reg-input ${errors.city ? 'input-invalid' : ''}`}
                  placeholder="e.g., Uttam Nagar, New Delhi"
                  value={formData.city}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              {errors.city && <small className="reg-field-error">{errors.city}</small>}
            </div>
          </div>

          <button type="submit" className="reg-submit-btn" disabled={isSubmitting}>
            <span>{isSubmitting ? 'Saving Details...' : 'Start Test'}</span>
            {!isSubmitting && <FaArrowRight />}
          </button>
        </form>
        </div>

        {/* Right Side: Vertical Roadmap */}
        <aside className="reg-roadmap-sidebar">
          <div className="reg-roadmap-title">Test Progress</div>
          <div className="reg-roadmap-list">
            <div className="reg-roadmap-step active">
              <div className="reg-roadmap-circle">1</div>
              <div className="reg-roadmap-step-text">
                <div className="reg-roadmap-step-label">Student Details</div>
                <div className="reg-roadmap-step-sub">Fill registration form</div>
              </div>
            </div>

            <div className="reg-roadmap-step">
              <div className="reg-roadmap-circle">2</div>
              <div className="reg-roadmap-step-text">
                <div className="reg-roadmap-step-label">Select Class</div>
                <div className="reg-roadmap-step-sub">Choose your test level</div>
              </div>
            </div>

            <div className="reg-roadmap-step">
              <div className="reg-roadmap-circle">3</div>
              <div className="reg-roadmap-step-text">
                <div className="reg-roadmap-step-label">Start Test</div>
                <div className="reg-roadmap-step-sub">Attempt MCQ exam</div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ScholarshipRegister;
