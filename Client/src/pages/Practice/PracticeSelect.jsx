import React, { useEffect, useState } from 'react';
import {
  FaArrowLeft,
  FaArrowRight,
  FaBookOpen,
  FaClock,
  FaListOl,
  FaCheckCircle,
  FaClipboardList,
  FaFileAlt,
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import logoImg from '../../assets/logo/logo_nobg.png';
import {
  PRACTICE_SUBJECTS,
  PRACTICE_TEST_OPTIONS,
  getPracticeQuestions,
} from '../../data/practiceQuestions';
import {
  ACTIVE_PRACTICE_STUDENT_KEY,
  SELECTED_PRACTICE_KEY,
  saveStudentToGoogleSheet,
  hasPracticeTestAttemptedLocally,
} from '../../services/googleSheetService';

const PracticeSelect = ({ onBackToHome, onStartExam }) => {
  const [student] = useState(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(ACTIVE_PRACTICE_STUDENT_KEY) || 'null');
      return saved && saved.name ? saved : null;
    } catch {
      return null;
    }
  });
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [selectedTestId, setSelectedTestId] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    if (!student) {
      toast.info('Please fill in your details first to take a Practice Sheet Test.');
      if (typeof onBackToHome === 'function') {
        onBackToHome();
      }
    }
  }, [student, onBackToHome]);

  const selectedSubjectInfo = PRACTICE_SUBJECTS.find((s) => s.id === selectedSubjectId);
  const selectedTestInfo = PRACTICE_TEST_OPTIONS.find((t) => t.id === selectedTestId);
  const questionCount =
    selectedSubjectId && selectedTestId
      ? getPracticeQuestions(selectedSubjectId, selectedTestId).length
      : 0;

  const handleProceed = async (e) => {
    e.preventDefault();
    if (!selectedSubjectId) {
      toast.error('Please choose a subject.');
      return;
    }
    if (!selectedTestId) {
      toast.error('Please choose Test 1 or Test 2.');
      return;
    }
    if (!student) return;

    setIsChecking(true);
    try {
      const subjectLabel = selectedSubjectInfo?.label || selectedSubjectId;
      const testLabel = selectedTestInfo?.label || selectedTestId;

      const checkResult = await saveStudentToGoogleSheet({
        sheetName: 'Practice_Tests',
        action: 'check',
        firstName: student.firstName,
        lastName: student.lastName,
        name: student.name,
        parentName: student.parentName,
        email: student.email,
        phone: student.phone,
        school: student.school,
        currentClass: 'Class 10',
        city: student.city,
        subject: subjectLabel,
        testName: testLabel,
      });

      if (checkResult.duplicate) {
        toast.error(
          checkResult.message ||
            `You have already attempted Class 10 ${subjectLabel} (${testLabel}). Please choose another test.`
        );
        return;
      }

      if (!checkResult.syncedToSheet) {
        if (
          hasPracticeTestAttemptedLocally({
            firstName: student.firstName,
            name: student.name,
            parentName: student.parentName,
            currentClass: 'Class 10',
            email: student.email,
            phone: student.rawPhone || student.phone,
            subject: subjectLabel,
            testName: testLabel,
          })
        ) {
          toast.error(
            `You have already attempted Class 10 ${subjectLabel} (${testLabel}). Please choose another test.`
          );
          return;
        }
      }

      // Request fullscreen directly on user gesture
      const rootEl = document.documentElement;
      if (rootEl.requestFullscreen) {
        rootEl.requestFullscreen().catch(() => {});
      } else if (rootEl.webkitRequestFullscreen) {
        try {
          rootEl.webkitRequestFullscreen();
        } catch {
          // ignore if unsupported
        }
      }

      const selection = { subjectId: selectedSubjectId, testId: selectedTestId };
      sessionStorage.setItem(SELECTED_PRACTICE_KEY, JSON.stringify(selection));
      if (typeof onStartExam === 'function') {
        onStartExam(selection);
      }
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="scholarship-class-page">
      <style>{`
        .scholarship-class-page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #002347 0%, #003c75 45%, #00529e 100%);
          padding: 4.75rem 1.5rem 2.5rem;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          font-family: "Inter", sans-serif;
        }

        .scholarship-class-grid {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
        }

        .class-back-btn {
          position: absolute;
          top: 20px;
          left: 24px;
          z-index: 10;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.52rem 1.05rem;
          border-radius: 50px;
          background: #ffffff;
          border: 1.5px solid #ffffff;
          color: #003c75;
          font-size: 0.86rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(0, 18, 45, 0.2);
          transition: all 0.22s ease;
        }

        .class-back-btn:hover {
          background: #eaf3fc;
          transform: translateY(-2px);
        }

        .class-layout {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1060px;
          display: grid;
          grid-template-columns: 230px minmax(0, 440px) 275px;
          justify-content: center;
          gap: 1.5rem;
          align-items: start;
          margin-top: 1rem;
        }

        .roadmap-sidebar {
          background: rgba(255, 255, 255, 0.98);
          border-radius: 18px;
          padding: 1.4rem 1.25rem;
          box-shadow: 0 18px 45px rgba(0, 18, 45, 0.3);
        }

        .roadmap-title {
          font-size: 0.78rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          color: #64748b;
          margin-bottom: 1.1rem;
        }

        .roadmap-list {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .roadmap-step {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          position: relative;
          padding-bottom: 1.2rem;
        }

        .roadmap-step:last-child {
          padding-bottom: 0;
        }

        .roadmap-step:not(:last-child)::after {
          content: '';
          position: absolute;
          left: 14px;
          top: 30px;
          bottom: 2px;
          width: 2px;
          background: #dbe4f0;
        }

        .roadmap-step.done:not(:last-child)::after {
          background: #22c55e;
        }

        .roadmap-circle {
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

        .roadmap-step.done .roadmap-circle {
          background: #dcfce7;
          color: #15803d;
          border-color: #22c55e;
        }

        .roadmap-step.active .roadmap-circle {
          background: #00529e;
          color: #ffffff;
          border-color: #00529e;
          box-shadow: 0 0 0 4px rgba(0, 82, 158, 0.16);
        }

        .roadmap-step-text {
          padding-top: 3px;
        }

        .roadmap-step-label {
          font-size: 0.85rem;
          font-weight: 700;
          color: #334155;
          line-height: 1.25;
        }

        .roadmap-step.active .roadmap-step-label {
          color: #003c75;
        }

        .roadmap-step.done .roadmap-step-label {
          color: #15803d;
        }

        .roadmap-step-sub {
          font-size: 0.74rem;
          color: #64748b;
          margin-top: 2px;
        }

        .class-select-card {
          width: 100%;
          max-width: 440px;
          margin: 0 auto;
          background: #ffffff;
          border-radius: 18px;
          box-shadow: 0 20px 50px rgba(0, 18, 45, 0.38);
          padding: 1.5rem 1.6rem 1.55rem;
        }

        .class-dropdown {
          width: 100%;
          max-width: 340px;
          display: block;
          margin: 0 auto;
          padding: 0.65rem 0.85rem;
          font-size: 0.92rem;
          font-weight: 600;
          border: 2px solid #cbd5e1;
          border-radius: 10px;
          background: #f8fafd;
          color: #0f172a;
          outline: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .class-dropdown:focus {
          border-color: #00529e;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(0, 82, 158, 0.12);
        }

        .practice-test-choice-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.7rem;
          max-width: 340px;
          margin: 0 auto;
        }

        .practice-test-choice-btn {
          padding: 0.65rem 0.85rem;
          border-radius: 10px;
          border: 2px solid #cbd5e1;
          background: #f8fafd;
          color: #1e293b;
          font-size: 0.88rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          cursor: pointer;
          transition: all 0.18s ease;
        }

        .practice-test-choice-btn:hover {
          border-color: #00529e;
          background: #eef6ff;
          color: #003c75;
        }

        .practice-test-choice-btn.selected {
          border-color: #00529e;
          background: #00529e;
          color: #ffffff;
          box-shadow: 0 6px 14px rgba(0, 82, 158, 0.26);
        }

        .class-preview-box {
          margin: 1rem auto 0;
          max-width: 340px;
          padding: 0.85rem 1rem;
          border-radius: 12px;
          background: #f0f7ff;
          border: 1px solid #bfdbfe;
          text-align: left;
        }

        .class-preview-meta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.55rem;
        }

        .class-preview-stat {
          background: #ffffff;
          border-radius: 8px;
          padding: 0.35rem 0.65rem;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.78rem;
          color: #1e293b;
          border: 1px solid #dbeafe;
          white-space: nowrap;
        }

        .class-proceed-btn {
          margin: 1.15rem auto 0;
          padding: 0.66rem 1.45rem;
          border: 2px solid #00529e;
          border-radius: 10px;
          background: #ffffff;
          color: #00529e;
          font-size: 0.86rem;
          font-weight: 700;
          letter-spacing: 0.4px;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          cursor: pointer;
          box-shadow: 0 5px 14px rgba(0, 60, 117, 0.12);
          transition: all 0.22s ease;
        }

        .class-proceed-btn:hover:not(:disabled) {
          background: #00529e;
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(0, 60, 117, 0.3);
        }

        .class-proceed-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          box-shadow: none;
        }

        .instructions-sidebar {
          background: #ffffff;
          border-radius: 18px;
          padding: 1.4rem 1.35rem;
          box-shadow: 0 18px 45px rgba(0, 18, 45, 0.3);
          align-self: start;
        }

        .instructions-heading {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.95rem;
          font-weight: 800;
          color: #00264d;
          margin-bottom: 0.85rem;
          padding-bottom: 0.65rem;
          border-bottom: 1px solid #e2e8f0;
        }

        .instructions-list {
          margin: 0;
          padding-left: 1.1rem;
          font-size: 0.84rem;
          color: #334155;
          line-height: 1.55;
        }

        .instructions-list li {
          margin-bottom: 0.5rem;
        }

        .instructions-list li:last-child {
          margin-bottom: 0;
        }

        @media (max-width: 1120px) and (min-width: 992px) {
          .class-layout {
            grid-template-columns: 205px minmax(0, 420px) 245px;
            gap: 1rem;
          }
        }

        @media (max-width: 991.98px) {
          .scholarship-class-page {
            padding: 1.25rem 0.9rem 2rem;
            flex-direction: column;
            align-items: center;
          }
          .class-back-btn {
            position: static;
            align-self: flex-start;
            margin-bottom: 0.85rem;
            padding: 0.45rem 0.95rem;
            font-size: 0.82rem;
          }
          .class-layout {
            grid-template-columns: 1fr;
            max-width: 600px;
            gap: 0.95rem;
            margin-top: 0;
          }
          .roadmap-sidebar {
            order: -1;
            padding: 0.95rem 1rem;
            border-radius: 16px;
          }
          .roadmap-title {
            margin-bottom: 0.7rem;
            font-size: 0.72rem;
            text-align: center;
          }
          .roadmap-list {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            align-items: start;
            gap: 0.25rem;
          }
          .roadmap-step {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 0.35rem;
            padding-bottom: 0;
          }
          .roadmap-step:not(:last-child)::after {
            left: calc(50% + 16px);
            right: calc(-50% + 16px);
            top: 14px;
            bottom: auto;
            width: auto;
            height: 2px;
          }
          .roadmap-circle {
            width: 28px;
            height: 28px;
            font-size: 0.76rem;
            position: relative;
            z-index: 1;
          }
          .roadmap-step-text {
            padding-top: 0;
          }
          .roadmap-step-label {
            font-size: 0.76rem;
          }
          .roadmap-step-sub {
            display: none;
          }
          .class-select-card {
            max-width: 100%;
            padding: 1.4rem 1.15rem;
            border-radius: 16px;
          }
          .instructions-sidebar {
            border-radius: 16px;
            padding: 1.2rem 1.15rem;
          }
        }

        @media (max-width: 575.98px) {
          .roadmap-step-label {
            font-size: 0.7rem;
          }
          .class-dropdown,
          .practice-test-choice-grid,
          .class-preview-box {
            max-width: 100%;
          }
          .class-proceed-btn {
            width: 100%;
            font-size: 0.84rem;
          }
        }
      `}</style>

      <div className="scholarship-class-grid" />

      <button type="button" className="class-back-btn" onClick={onBackToHome}>
        <FaArrowLeft />
        <span>Back to Home</span>
      </button>

      <div className="class-layout">
        {/* Left Side: Vertical Step Roadmap */}
        <aside className="roadmap-sidebar">
          <div className="roadmap-title">Test Progress</div>
          <div className="roadmap-list">
            <div className="roadmap-step done">
              <div className="roadmap-circle">
                <FaCheckCircle />
              </div>
              <div className="roadmap-step-text">
                <div className="roadmap-step-label">Details Saved</div>
                <div className="roadmap-step-sub">Class 10 student info</div>
              </div>
            </div>

            <div className="roadmap-step active">
              <div className="roadmap-circle">2</div>
              <div className="roadmap-step-text">
                <div className="roadmap-step-label">Select Subject &amp; Test</div>
                <div className="roadmap-step-sub">Choose subject &amp; Test 1 / 2</div>
              </div>
            </div>

            <div className="roadmap-step">
              <div className="roadmap-circle">3</div>
              <div className="roadmap-step-text">
                <div className="roadmap-step-label">Start Test</div>
                <div className="roadmap-step-sub">Attempt Class 10 MCQs</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Center: Subject & Test 1 / Test 2 Selection Card */}
        <section className="class-select-card">
          <div className="text-center mb-3">
            <div
              style={{
                width: '52px',
                height: '52px',
                margin: '0 auto 0.65rem',
                borderRadius: '13px',
                border: '2px solid #00264d',
                background: '#ffffff',
                padding: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img src={logoImg} alt="Aarav Academy" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <h3 className="fw-bold mb-1" style={{ color: '#00264d' }}>
              Welcome{student?.name ? `, ${student.name}` : ''}!
            </h3>
            <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>
              Choose a subject and test for your <strong>Class 10 Practice Sheet Test</strong>.
            </p>
          </div>

          <form onSubmit={handleProceed} className="text-center">
            <label
              htmlFor="practice-subject-dropdown"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                fontSize: '0.84rem',
                fontWeight: 700,
                color: '#003c75',
                marginBottom: '0.45rem',
              }}
            >
              <FaBookOpen />
              <span>Choose Subject (Class 10) *</span>
            </label>

            <select
              id="practice-subject-dropdown"
              className="class-dropdown"
              value={selectedSubjectId}
              onChange={(e) => {
                setSelectedSubjectId(e.target.value);
                setSelectedTestId('');
              }}
              required
            >
              <option value="">-- Select Subject --</option>
              {PRACTICE_SUBJECTS.map((subj) => (
                <option key={subj.id} value={subj.id}>
                  {subj.label}
                </option>
              ))}
            </select>

            {selectedSubjectId && (
              <div style={{ marginTop: '0.95rem' }}>
                <div
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: '#003c75',
                    marginBottom: '0.45rem',
                  }}
                >
                  Choose Practice Paper *
                </div>
                <div className="practice-test-choice-grid">
                  {PRACTICE_TEST_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`practice-test-choice-btn ${
                        selectedTestId === opt.id ? 'selected' : ''
                      }`}
                      onClick={() => setSelectedTestId(opt.id)}
                    >
                      <FaFileAlt />
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedSubjectInfo && selectedTestInfo && (
              <div className="class-preview-box">
                <div style={{ fontWeight: 700, color: '#003c75', fontSize: '0.86rem' }}>
                  Class 10 &bull; {selectedSubjectInfo.label} ({selectedTestInfo.label})
                </div>
                <div className="class-preview-meta-row">
                  <div className="class-preview-stat">
                    <FaListOl style={{ color: '#00529e' }} />
                    <span>
                      <strong>{questionCount}</strong> Questions
                    </span>
                  </div>
                  <div className="class-preview-stat">
                    <FaClock style={{ color: '#00529e' }} />
                    <span>
                      <strong>{selectedSubjectInfo.durationMinutes}</strong> Minutes
                    </span>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="class-proceed-btn"
              disabled={!selectedSubjectId || !selectedTestId || isChecking}
            >
              <span>{isChecking ? 'Checking...' : 'Proceed to Practice Test'}</span>
              {!isChecking && <FaArrowRight />}
            </button>
          </form>
        </section>

        {/* Right Top: Test Instructions Card */}
        <aside className="instructions-sidebar">
          <div className="instructions-heading">
            <FaClipboardList style={{ color: '#00529e' }} />
            <span>Test Instructions</span>
          </div>
          <ul className="instructions-list">
            <li>Exclusively designed for <strong>Class 10</strong> students across 5 core subjects (2 tests per subject).</li>
            <li>All questions are Multiple Choice Questions (MCQs) with 4 options and no negative marking.</li>
            <li>You can navigate freely between questions using the Question Palette.</li>
            <li>The test will auto-submit when the timer finishes.</li>
            <li><strong>Mandatory Fullscreen &amp; Camera Proctoring:</strong> Fullscreen mode and camera permission are compulsory on all devices to take this test.</li>
            <li><strong>Strict Warning:</strong> Exiting fullscreen, copying, pasting, taking screenshots, right-clicking, or switching tabs is strictly prohibited and will automatically remove and <strong>disqualify</strong> you from the test.</li>
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default PracticeSelect;
