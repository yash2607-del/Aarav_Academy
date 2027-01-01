// Google Sheets integration for Scholarship Test student registrations & results.
// Paste your deployed Google Apps Script Web App URL in Client/.env as:
//   VITE_GOOGLE_SHEET_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
// Or paste it directly as the fallback string below.

export const GOOGLE_SHEET_WEBAPP_URL =
  import.meta.env.VITE_GOOGLE_SHEET_URL ||
  'https://script.google.com/macros/s/AKfycbxHEK59hSseoW0fk0QmrPNaC8VO4RoGdVJ6gnmYsyhJ4-89HKdA09lGuW1z2wKEstS7dA/exec';

// Dedicated Google Apps Script Web App URL for Class 10 Practice Sheet Tests.
export const PRACTICE_SHEET_WEBAPP_URL =
  import.meta.env.VITE_PRACTICE_SHEET_URL ||
  'https://script.google.com/macros/s/AKfycbzoBQXd9VQYDKRV4oaY5c1gFAeWw5kfUfNKM5jBc-4Y0-difxyLGYC6apWN7ksiRinZ/exec';

const LEGACY_KEYS = ['aarav_scholarship_submissions', 'aarav_scholarship_taken_students'];
const TAKEN_STUDENTS_KEY = 'aarav_scholarship_taken_students_v2';
const TAKEN_PRACTICE_KEY = 'aarav_practice_taken_tests_v1';
export const ACTIVE_STUDENT_KEY = 'aarav_scholarship_active_student';
export const SELECTED_CLASS_KEY = 'aarav_scholarship_selected_class';
export const ACTIVE_PRACTICE_STUDENT_KEY = 'aarav_practice_active_student';
export const SELECTED_PRACTICE_KEY = 'aarav_practice_selected_test';

// Clear any stale pre-reset localStorage records so deleted Google Sheet rows are never fetched
try {
  LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
} catch {
  // ignore storage access errors
}

const normalizeText = (val) =>
  String(val || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');

const normalizeFirstName = (firstName, fullName) => {
  const f = normalizeText(firstName);
  if (f) return f.split(' ')[0];
  const full = normalizeText(fullName);
  return full ? full.split(' ')[0] : '';
};

const normalizeClass = (val) => normalizeText(val);

const normalizeEmail = (val) => String(val || '').trim().toLowerCase();

const normalizePhone = (val) => String(val || '').replace(/\D/g, '').slice(-10);

// Composite student identity check that blocks repeat attempts while allowing:
// - Different students with the same name in different classes (with different phone/email)
// - Siblings & twins sharing the same parent's phone/email (different student names)
export const isSameStudentRecord = (existing, candidate) => {
  const eName = normalizeText(existing.name);
  const cName = normalizeText(candidate.name);
  const eFirst = normalizeFirstName(existing.firstName, existing.name);
  const cFirst = normalizeFirstName(candidate.firstName, candidate.name);
  const eClass = normalizeClass(existing.currentClass);
  const cClass = normalizeClass(candidate.currentClass);
  const eEmail = normalizeEmail(existing.email);
  const cEmail = normalizeEmail(candidate.email);
  const ePhone = normalizePhone(existing.phone);
  const cPhone = normalizePhone(candidate.phone);

  const sameFullName = Boolean(eName && cName && eName === cName);
  const sameFirstName = Boolean(eFirst && cFirst && eFirst === cFirst);
  const sameClass = Boolean(eClass && cClass && eClass === cClass);
  const sameEmail = Boolean(eEmail && cEmail && eEmail === cEmail);
  const samePhone = Boolean(ePhone && cPhone && ePhone === cPhone);

  return (
    // 1. Same full name + same class (strictly blocked, even with different phone/email/parent/school)
    (sameFullName && sameClass) ||
    // 2. Same full name + same phone (blocks even if student changes class/email)
    (sameFullName && samePhone) ||
    // 3. Same full name + same email (blocks even if student changes class/phone)
    (sameFullName && sameEmail) ||
    // 4. Same first name + same class + same phone (blocks surname tweaks; still allows twins/siblings)
    (sameFirstName && sameClass && samePhone) ||
    // 5. Same first name + same class + same email (blocks surname tweaks; still allows twins/siblings)
    (sameFirstName && sameClass && sameEmail)
  );
};

export const hasStudentAlreadyRegisteredLocally = (candidate) => {
  try {
    const taken = JSON.parse(localStorage.getItem(TAKEN_STUDENTS_KEY) || '[]');
    return taken.some((entry) => isSameStudentRecord(entry, candidate));
  } catch {
    return false;
  }
};

export const markStudentRegisteredLocally = ({
  firstName,
  name,
  parentName,
  currentClass,
  email,
  phone,
}) => {
  try {
    const taken = JSON.parse(localStorage.getItem(TAKEN_STUDENTS_KEY) || '[]');
    const record = {
      firstName: normalizeFirstName(firstName, name),
      name: normalizeText(name),
      parentName: normalizeText(parentName),
      currentClass: normalizeClass(currentClass),
      email: normalizeEmail(email),
      phone: normalizePhone(phone),
    };
    const exists = taken.some((entry) => isSameStudentRecord(entry, record));
    if (!exists) {
      taken.push(record);
      localStorage.setItem(TAKEN_STUDENTS_KEY, JSON.stringify(taken));
    }
  } catch (err) {
    console.error('Failed to record student locally:', err);
  }
};

export const hasPracticeTestAttemptedLocally = (candidate) => {
  try {
    const taken = JSON.parse(localStorage.getItem(TAKEN_PRACTICE_KEY) || '[]');
    const targetSubject = normalizeText(candidate.subject);
    const targetTest = normalizeText(candidate.testName);
    return taken.some(
      (entry) =>
        isSameStudentRecord(entry, candidate) &&
        normalizeText(entry.subject) === targetSubject &&
        normalizeText(entry.testName) === targetTest
    );
  } catch {
    return false;
  }
};

export const markPracticeTestAttemptedLocally = ({
  firstName,
  name,
  parentName,
  currentClass,
  email,
  phone,
  subject,
  testName,
}) => {
  try {
    const taken = JSON.parse(localStorage.getItem(TAKEN_PRACTICE_KEY) || '[]');
    const record = {
      firstName: normalizeFirstName(firstName, name),
      name: normalizeText(name),
      parentName: normalizeText(parentName),
      currentClass: normalizeClass(currentClass || 'Class 10'),
      email: normalizeEmail(email),
      phone: normalizePhone(phone),
      subject: normalizeText(subject),
      testName: normalizeText(testName),
    };
    const exists = taken.some(
      (entry) =>
        isSameStudentRecord(entry, record) &&
        normalizeText(entry.subject) === record.subject &&
        normalizeText(entry.testName) === record.testName
    );
    if (!exists) {
      taken.push(record);
      localStorage.setItem(TAKEN_PRACTICE_KEY, JSON.stringify(taken));
    }
  } catch (err) {
    console.error('Failed to record practice attempt locally:', err);
  }
};

export const saveStudentToGoogleSheet = async (payload) => {
  const safePhone =
    typeof payload.phone === 'string' && payload.phone.trim().startsWith('+')
      ? `'${payload.phone.trim()}`
      : payload.phone;

  const isPractice = payload.sheetName === 'Practice_Tests';
  const targetUrl = isPractice ? PRACTICE_SHEET_WEBAPP_URL : GOOGLE_SHEET_WEBAPP_URL;

  const record = {
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    sheetName: isPractice ? 'Practice_Tests' : 'Scholarship_Test',
    ...payload,
    phone: safePhone,
  };

  if (!targetUrl) {
    console.warn('Google Sheet Web App URL is not configured yet.');
    return { ok: true, syncedToSheet: false };
  }

  try {
    // Using text/plain avoids CORS preflight while still allowing us to verify the JSON response
    const response = await fetch(targetUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(record),
    });

    const text = await response.text();
    let parsed = {};
    try {
      parsed = JSON.parse(text);
    } catch {
      console.error('Google Sheet Web App returned non-JSON response:', text.slice(0, 200));
      return { ok: false, syncedToSheet: false, error: 'Sheet Web App access is not set to Anyone.' };
    }

    if (parsed.duplicate) {
      return {
        ok: false,
        duplicate: true,
        syncedToSheet: false,
        message: parsed.message || 'This student has already registered and cannot take the test again.',
      };
    }

    if (response.ok && parsed.ok) {
      return { ok: true, syncedToSheet: true };
    }

    return { ok: false, syncedToSheet: false, error: parsed.error || 'Failed to save to Google Sheet.' };
  } catch (err) {
    console.error('Error sending scholarship data to Google Sheet:', err);
    return { ok: false, syncedToSheet: false, error: err };
  }
};
