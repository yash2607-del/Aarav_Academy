import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  FaClock,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle,
  FaTimesCircle,
  FaMinusCircle,
  FaHome,
  FaPaperPlane,
  FaUserGraduate,
  FaEraser,
  FaVideo,
  FaVideoSlash,
  FaExclamationTriangle,
  FaExpand,
  FaCheck,
  FaBan,
  FaShareAlt,
  FaRedo,
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import logoImg from '../../assets/logo/logo_nobg.png';
import {
  getPracticeSubjectInfo,
  getPracticeTestInfo,
  getPracticeQuestions,
} from '../../data/practiceQuestions';
import {
  ACTIVE_PRACTICE_STUDENT_KEY,
  SELECTED_PRACTICE_KEY,
  saveStudentToGoogleSheet,
  markPracticeTestAttemptedLocally,
} from '../../services/googleSheetService';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];
const MAX_VIOLATIONS = 8;

const ConfettiPopper = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#38bdf8', '#fbbf24', '#22c55e', '#f43f5e', '#a855f7', '#ffffff', '#60a5fa'];
    const particles = [];

    const spawnBurst = (originX, originY, angleMin, angleMax, count) => {
      for (let i = 0; i < count; i++) {
        const angle = angleMin + Math.random() * (angleMax - angleMin);
        const speed = 6 + Math.random() * 10;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4,
          size: 6 + Math.random() * 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          vRot: (Math.random() - 0.5) * 14,
          opacity: 1,
          shape: Math.random() > 0.4 ? 'rect' : 'circle',
        });
      }
    };

    spawnBurst(0, window.innerHeight * 0.65, -Math.PI * 0.42, -Math.PI * 0.12, 70);
    spawnBurst(window.innerWidth, window.innerHeight * 0.65, -Math.PI * 0.88, -Math.PI * 0.58, 70);
    spawnBurst(window.innerWidth * 0.5, 0, Math.PI * 0.2, Math.PI * 0.8, 45);

    const startTime = performance.now();

    const draw = (now) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let active = 0;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.vx *= 0.99;
        p.rotation += p.vRot;
        if (elapsed > 2600) {
          p.opacity = Math.max(0, p.opacity - 0.02);
        }
        if (p.opacity > 0 && p.y < canvas.height + 40) {
          active += 1;
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          if (p.shape === 'rect') {
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.38, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (active > 0) {
        animId = requestAnimationFrame(draw);
      }
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 3000,
      }}
    />
  );
};

const formatTime = (totalSeconds) => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const isBrowserFullscreenSupported = () =>
  typeof document !== 'undefined' &&
  Boolean(
    document.documentElement.requestFullscreen ||
      document.documentElement.webkitRequestFullscreen ||
      document.documentElement.msRequestFullscreen
  );

const checkIsFullscreen = () =>
  typeof document !== 'undefined' &&
  Boolean(
    document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.msFullscreenElement
  );

const requestBrowserFullscreen = async () => {
  const el = document.documentElement;
  try {
    if (el.requestFullscreen) {
      await el.requestFullscreen();
      return true;
    }
    if (el.webkitRequestFullscreen) {
      el.webkitRequestFullscreen();
      return true;
    }
    if (el.msRequestFullscreen) {
      el.msRequestFullscreen();
      return true;
    }
  } catch {
    return false;
  }
  return false;
};

const exitBrowserFullscreen = () => {
  if (!checkIsFullscreen()) return;
  try {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  } catch {
    // ignore
  }
};

const shuffleArray = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    let randIdx;
    if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      randIdx = buf[0] % (i + 1);
    } else {
      randIdx = Math.floor(Math.random() * (i + 1));
    }
    [copy[i], copy[randIdx]] = [copy[randIdx], copy[i]];
  }
  return copy;
};

const buildShuffledQuestions = (rawQuestions) => {
  const shuffledQs = shuffleArray(rawQuestions);
  return shuffledQs.map((q) => {
    const indexedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctAnswer,
    }));
    const shuffledOptions = shuffleArray(indexedOptions);
    return {
      ...q,
      options: shuffledOptions.map((o) => o.text),
      correctAnswer: shuffledOptions.findIndex((o) => o.isCorrect),
    };
  });
};

const drawRoundedRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
};

const generatePracticeResultImageBlob = ({ studentName, subjectLabel, testLabel, summary }) =>
  new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1080);
    bgGrad.addColorStop(0, '#002347');
    bgGrad.addColorStop(0.5, '#003c75');
    bgGrad.addColorStop(1, '#00529e');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1080, 1080);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    for (let x = 36; x < 1080; x += 48) {
      for (let y = 36; y < 1080; y += 48) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.save();
    ctx.shadowColor = 'rgba(0, 18, 45, 0.45)';
    ctx.shadowBlur = 45;
    ctx.shadowOffsetY = 18;
    drawRoundedRect(ctx, 90, 95, 900, 890, 36);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    const finishDrawing = (loadedLogo) => {
      drawRoundedRect(ctx, 486, 145, 108, 108, 22);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#00264d';
      ctx.stroke();

      if (loadedLogo) {
        ctx.drawImage(loadedLogo, 500, 159, 80, 80);
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = '#00264d';
      ctx.font = '800 34px Inter, Segoe UI, Arial, sans-serif';
      ctx.fillText('AARAV ACADEMY', 540, 305);

      ctx.fillStyle = '#64748b';
      ctx.font = '700 22px Inter, Segoe UI, Arial, sans-serif';
      ctx.fillText('CLASS 10 PRACTICE SHEET TEST RESULT', 540, 344);

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(220, 376);
      ctx.lineTo(860, 376);
      ctx.stroke();

      const heading = summary.percentage >= 40 ? 'Congratulations!' : 'Well Tried!';
      ctx.fillStyle = '#00264d';
      ctx.font = '800 46px Inter, Segoe UI, Arial, sans-serif';
      ctx.fillText(heading, 540, 448);

      ctx.fillStyle = '#0f172a';
      ctx.font = '700 34px Inter, Segoe UI, Arial, sans-serif';
      ctx.fillText(`${studentName || 'Student'}  •  Class 10`, 540, 504);

      ctx.fillStyle = '#475569';
      ctx.font = '600 24px Inter, Segoe UI, Arial, sans-serif';
      ctx.fillText(`${subjectLabel}  —  ${testLabel}`, 540, 544);

      drawRoundedRect(ctx, 210, 576, 660, 92, 46);
      ctx.fillStyle = summary.percentage >= 40 ? '#dcfce7' : '#eaf3fc';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = summary.percentage >= 40 ? '#22c55e' : '#00529e';
      ctx.stroke();

      ctx.fillStyle = summary.percentage >= 40 ? '#15803d' : '#00529e';
      ctx.font = '800 34px Inter, Segoe UI, Arial, sans-serif';
      ctx.fillText(`Score: ${summary.correct} / ${summary.total}`, 540, 634);

      const stats = [
        { label: 'Correct', value: String(summary.correct), color: '#15803d' },
        { label: 'Incorrect', value: String(summary.wrong), color: '#b91c1c' },
        { label: 'Not Answered', value: String(summary.unanswered), color: '#475569' },
      ];
      const boxW = 240;
      const boxH = 140;
      const startX = 165;
      const gap = 15;
      stats.forEach((st, i) => {
        const bx = startX + i * (boxW + gap);
        drawRoundedRect(ctx, bx, 704, boxW, boxH, 20);
        ctx.fillStyle = '#f8fafc';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#e2e8f0';
        ctx.stroke();

        ctx.fillStyle = st.color;
        ctx.font = '800 46px Inter, Segoe UI, Arial, sans-serif';
        ctx.fillText(st.value, bx + boxW / 2, 774);

        ctx.fillStyle = '#64748b';
        ctx.font = '600 22px Inter, Segoe UI, Arial, sans-serif';
        ctx.fillText(st.label, bx + boxW / 2, 818);
      });

      ctx.fillStyle = '#64748b';
      ctx.font = '600 22px Inter, Segoe UI, Arial, sans-serif';
      ctx.fillText(
        `Date: ${new Date().toLocaleDateString('en-IN')}  •  aaravacademy.in`,
        540,
        915
      );

      canvas.toBlob((blob) => resolve(blob), 'image/png', 1);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => finishDrawing(img);
    img.onerror = () => finishDrawing(null);
    img.src = logoImg;
  });

const PracticeTest = ({
  selectedPractice: propSelection,
  onBackToHome,
  onBackToRegister,
  onBackToSelect,
}) => {
  const [student, setStudent] = useState(null);
  const [selection, setSelection] = useState(propSelection || null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDisqualified, setIsDisqualified] = useState(false);
  const [resultSummary, setResultSummary] = useState(null);
  const [isSharing, setIsSharing] = useState(false);
  const [isScreenBlackout, setIsScreenBlackout] = useState(false);
  const [blackoutMessage, setBlackoutMessage] = useState('');
  const [cameraStatus, setCameraStatus] = useState('requesting');
  const [fullscreenSupported] = useState(() => isBrowserFullscreenSupported());
  const [isFullscreen, setIsFullscreen] = useState(() => checkIsFullscreen());
  const [hasEnteredExamOnce, setHasEnteredExamOnce] = useState(false);
  const hasLoggedTestStartRef = useRef(false);
  const hasSubmittedRef = useRef(false);
  const answersRef = useRef({});
  const registerViolationRef = useRef(null);
  const finalizeTestRef = useRef(null);
  const violationsRef = useRef(0);
  const lastViolationAtRef = useRef(0);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const blackoutTimerRef = useRef(null);

  const isProctoringReady =
    cameraStatus === 'active' && (!fullscreenSupported || isFullscreen);

  useEffect(() => {
    try {
      const savedStudent = JSON.parse(
        sessionStorage.getItem(ACTIVE_PRACTICE_STUDENT_KEY) || 'null'
      );
      let resolvedSelection = propSelection;
      if (!resolvedSelection || !resolvedSelection.subjectId || !resolvedSelection.testId) {
        resolvedSelection = JSON.parse(
          sessionStorage.getItem(SELECTED_PRACTICE_KEY) || 'null'
        );
      }

      if (!savedStudent || !savedStudent.name) {
        toast.info('Please complete registration first to start the Practice Test.');
        if (typeof onBackToRegister === 'function') {
          onBackToRegister();
        }
        return;
      }

      if (!resolvedSelection || !resolvedSelection.subjectId || !resolvedSelection.testId) {
        toast.info('Please select a subject and test first.');
        if (typeof onBackToSelect === 'function') {
          onBackToSelect();
        }
        return;
      }

      setStudent(savedStudent);
      setSelection(resolvedSelection);

      const subjInfo = getPracticeSubjectInfo(resolvedSelection.subjectId);
      const rawQs = getPracticeQuestions(
        resolvedSelection.subjectId,
        resolvedSelection.testId
      );
      setQuestions(buildShuffledQuestions(rawQs));
      setCurrentIndex(0);
      setAnswers({});
      setTimeLeft((subjInfo.durationMinutes || 40) * 60);
    } catch {
      if (typeof onBackToRegister === 'function') {
        onBackToRegister();
      }
    }
  }, [propSelection, onBackToRegister, onBackToSelect]);

  const subjectInfo = selection?.subjectId
    ? getPracticeSubjectInfo(selection.subjectId)
    : null;
  const testInfo = selection?.testId ? getPracticeTestInfo(selection.testId) : null;

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const finalizeTest = useCallback(
    async (autoSubmitted = false) => {
      if (hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;

      let correct = 0;
      let wrong = 0;
      let unanswered = 0;
      const wrongQuestions = [];

      questions.forEach((q, idx) => {
        const selected = answers[idx];
        if (selected === undefined) {
          unanswered += 1;
        } else if (selected === q.correctAnswer) {
          correct += 1;
        } else {
          wrong += 1;
          wrongQuestions.push({
            qNumber: idx + 1,
            question: q.question,
            selectedOption: q.options[selected],
            correctOption: q.options[q.correctAnswer],
          });
        }
      });

      const total = questions.length;
      const attempted = total - unanswered;
      const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

      const summary = {
        total,
        attempted,
        correct,
        wrong,
        unanswered,
        percentage,
        wrongQuestions,
      };

      setResultSummary(summary);
      setIsSubmitted(true);
      setShowConfirmModal(false);
      stopCamera();
      exitBrowserFullscreen();
      sessionStorage.removeItem(SELECTED_PRACTICE_KEY);

      if (autoSubmitted) {
        toast.info('Time is up! Your Practice Sheet Test has been submitted automatically.');
      } else {
        toast.success('Practice Sheet Test submitted successfully!');
      }

      if (student && subjectInfo && testInfo) {
        const res = await saveStudentToGoogleSheet({
          sheetName: 'Practice_Tests',
          action: 'result',
          firstName: student.firstName,
          lastName: student.lastName,
          name: student.name,
          parentName: student.parentName,
          email: student.email,
          phone: student.phone,
          school: student.school,
          currentClass: 'Class 10',
          city: student.city,
          subject: subjectInfo.label,
          testName: testInfo.label,
          attemptedQuestions: `${attempted}/${total}`,
          score: `${correct}/${total}`,
          correctCount: correct,
          incorrectCount: wrong,
          unansweredCount: unanswered,
          percentage: `${percentage}%`,
          status: 'Completed',
          violations: violationsRef.current,
        });
        if (!res.syncedToSheet) {
          markPracticeTestAttemptedLocally({
            firstName: student.firstName,
            name: student.name,
            parentName: student.parentName,
            currentClass: 'Class 10',
            email: student.email,
            phone: student.rawPhone || student.phone,
            subject: subjectInfo.label,
            testName: testInfo.label,
          });
        }
      }
    },
    [answers, questions, student, subjectInfo, testInfo, stopCamera]
  );

  const disqualifyStudent = useCallback(async () => {
    if (hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;

    if (blackoutTimerRef.current) {
      window.clearTimeout(blackoutTimerRef.current);
    }
    setIsScreenBlackout(false);
    setShowConfirmModal(false);
    setIsDisqualified(true);
    setIsSubmitted(true);
    stopCamera();
    exitBrowserFullscreen();
    sessionStorage.removeItem(SELECTED_PRACTICE_KEY);

    toast.error('You have violated the test rules and you are disqualified.');

      if (student && subjectInfo && testInfo) {
        const total = questions.length;
        const attempted = Object.keys(answersRef.current).length;
        const res = await saveStudentToGoogleSheet({
          sheetName: 'Practice_Tests',
          action: 'result',
          firstName: student.firstName,
          lastName: student.lastName,
          name: student.name,
          parentName: student.parentName,
          email: student.email,
          phone: student.phone,
          school: student.school,
          currentClass: 'Class 10',
          city: student.city,
          subject: subjectInfo.label,
          testName: testInfo.label,
          attemptedQuestions: `${attempted}/${total}`,
          score: `0/${total}`,
          correctCount: 0,
          incorrectCount: 0,
          unansweredCount: total - attempted,
          percentage: '0%',
          status: 'Disqualified',
          violations: violationsRef.current,
        });
        if (!res.syncedToSheet) {
          markPracticeTestAttemptedLocally({
            firstName: student.firstName,
            name: student.name,
            parentName: student.parentName,
            currentClass: 'Class 10',
            email: student.email,
            phone: student.rawPhone || student.phone,
            subject: subjectInfo.label,
            testName: testInfo.label,
          });
        }
      }
    },
    [stopCamera, student, subjectInfo, testInfo, questions.length]
  );

  const registerViolation = useCallback(
    (reason) => {
      if (hasSubmittedRef.current) return;
      const now = Date.now();
      if (now - lastViolationAtRef.current < 1200) return;
      lastViolationAtRef.current = now;

      const nextCount = violationsRef.current + 1;
      violationsRef.current = nextCount;

      if (nextCount >= MAX_VIOLATIONS) {
        disqualifyStudent();
      } else {
        toast.error(`Warning: ${reason}`);
      }
    },
    [disqualifyStudent]
  );

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    registerViolationRef.current = registerViolation;
  }, [registerViolation]);

  useEffect(() => {
    finalizeTestRef.current = finalizeTest;
  }, [finalizeTest]);

  const requestCameraPermission = useCallback(async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraStatus('denied');
      toast.error('Camera is required for this Practice Sheet Test.');
      return false;
    }
    setCameraStatus('requesting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 360 } },
        audio: false,
      });
      if (hasSubmittedRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return false;
      }
      stopCamera();
      streamRef.current = stream;
      stream.getVideoTracks().forEach((track) => {
        track.onended = () => {
          if (!hasSubmittedRef.current) {
            setCameraStatus('denied');
            registerViolationRef.current?.('Camera was turned off during the test.');
          }
        };
      });
      setCameraStatus('active');
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      return true;
    } catch {
      setCameraStatus('denied');
      toast.error('Camera permission is compulsory to take the Practice Sheet Test.');
      return false;
    }
  }, [stopCamera]);

  const hasSelection = Boolean(selection);

  useEffect(() => {
    if (!hasSelection || isSubmitted) {
      stopCamera();
      return;
    }
    requestCameraPermission();
  }, [hasSelection, isSubmitted, requestCameraPermission, stopCamera]);

  // Only stop camera and exit fullscreen when unmounting the exam page completely
  useEffect(() => {
    return () => {
      stopCamera();
      exitBrowserFullscreen();
    };
  }, [stopCamera]);

  useEffect(() => {
    if (!hasSelection || isSubmitted || !fullscreenSupported) return;

    const handleFullscreenChange = () => {
      const currentlyFull = checkIsFullscreen();
      setIsFullscreen(currentlyFull);
      if (!currentlyFull && hasEnteredExamOnce && !hasSubmittedRef.current) {
        registerViolationRef.current?.('Exiting fullscreen mode is not allowed!');
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);
    setIsFullscreen(checkIsFullscreen());

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, [hasSelection, isSubmitted, fullscreenSupported, hasEnteredExamOnce]);

  // Lock this specific (Student + Subject + Test) on Google Sheet ONLY once exam officially opens
  useEffect(() => {
    if (!isProctoringReady || hasEnteredExamOnce || !student || !subjectInfo || !testInfo) {
      return;
    }

    setHasEnteredExamOnce(true);

    if (hasLoggedTestStartRef.current) return;
    hasLoggedTestStartRef.current = true;

    const attemptIdentity = {
      firstName: student.firstName,
      name: student.name,
      parentName: student.parentName,
      currentClass: 'Class 10',
      email: student.email,
      phone: student.rawPhone || student.phone,
      subject: subjectInfo.label,
      testName: testInfo.label,
    };

    saveStudentToGoogleSheet({
      sheetName: 'Practice_Tests',
      action: 'start',
      firstName: student.firstName,
      lastName: student.lastName,
      name: student.name,
      parentName: student.parentName,
      email: student.email,
      phone: student.phone,
      school: student.school,
      currentClass: 'Class 10',
      city: student.city,
      subject: subjectInfo.label,
      testName: testInfo.label,
    }).then((res) => {
      if (res.duplicate) {
        hasSubmittedRef.current = true;
        stopCamera();
        exitBrowserFullscreen();
        sessionStorage.removeItem(SELECTED_PRACTICE_KEY);
        toast.error(
          res.message ||
            `You have already attempted Class 10 ${subjectInfo.label} (${testInfo.label}).`
        );
        if (typeof onBackToSelect === 'function') {
          onBackToSelect();
        }
        return;
      }

      if (!res.syncedToSheet) {
        markPracticeTestAttemptedLocally(attemptIdentity);
      }
    });
  }, [
    isProctoringReady,
    hasEnteredExamOnce,
    student,
    subjectInfo,
    testInfo,
    stopCamera,
    onBackToSelect,
  ]);

  const handleEnableCompulsoryProctoring = async () => {
    if (fullscreenSupported && !checkIsFullscreen()) {
      const ok = await requestBrowserFullscreen();
      setIsFullscreen(ok || checkIsFullscreen());
      if (!ok && !checkIsFullscreen()) {
        toast.error('Please allow Fullscreen mode to proceed with the test.');
      }
    }
    if (cameraStatus !== 'active') {
      await requestCameraPermission();
    }
  };

  useEffect(() => {
    if (cameraStatus === 'active' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraStatus, isProctoringReady]);

  // Anti-cheat protections identical to Scholarship Test
  useEffect(() => {
    if (!selection || isSubmitted || !isProctoringReady) return;

    const triggerBlackout = (reason, durationMs = 2600) => {
      setBlackoutMessage(reason);
      setIsScreenBlackout(true);
      if (blackoutTimerRef.current) {
        window.clearTimeout(blackoutTimerRef.current);
      }
      blackoutTimerRef.current = window.setTimeout(() => {
        setIsScreenBlackout(false);
      }, durationMs);
    };

    const blockCopyPaste = (e) => {
      e.preventDefault();
      registerViolation('Copying or pasting is strictly prohibited!');
    };

    const blockContextMenu = (e) => {
      e.preventDefault();
      registerViolation('Right-click is disabled during the test.');
    };

    const handleKeyDown = (e) => {
      const key = (e.key || '').toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      if (
        e.key === 'PrintScreen' ||
        e.keyCode === 44 ||
        (e.metaKey && e.shiftKey && ['3', '4', '5', 's'].includes(key)) ||
        (ctrlOrMeta && key === 'p')
      ) {
        e.preventDefault();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('').catch(() => {});
        }
        triggerBlackout(
          'Screenshot / Screen Capture is strictly prohibited! Unfair means will lead to disqualification.'
        );
        registerViolation('Screenshot attempt detected and blocked!');
        return;
      }

      if (
        (ctrlOrMeta && ['c', 'v', 'x', 'a', 'u', 's'].includes(key)) ||
        e.key === 'F12' ||
        (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c'].includes(key))
      ) {
        e.preventDefault();
        registerViolation('Blocked keyboard shortcut detected!');
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'PrintScreen' || e.keyCode === 44) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('').catch(() => {});
        }
        triggerBlackout(
          'Screenshot detected and blocked! Unfair means will lead to disqualification.'
        );
        registerViolation('Screenshot attempt detected and blocked!');
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerBlackout(
          'Tab switch / screen capture detected! Stay on the test window or you may be disqualified.',
          3000
        );
        registerViolation('Tab switching is not allowed during the test!');
      }
    };

    const handleWindowBlur = () => {
      triggerBlackout(
        'Screen focus lost! Taking screenshots or switching apps is strictly prohibited.',
        2500
      );
      registerViolation('Window focus lost / switching apps is not allowed!');
    };

    const handleTouchStart = (e) => {
      if (e.touches && e.touches.length >= 3) {
        e.preventDefault();
        triggerBlackout(
          'Screenshot gesture detected and blocked! Unfair means will lead to disqualification.',
          3000
        );
        registerViolation('Multi-finger screenshot gesture detected!');
      }
    };

    document.addEventListener('copy', blockCopyPaste);
    document.addEventListener('cut', blockCopyPaste);
    document.addEventListener('paste', blockCopyPaste);
    document.addEventListener('contextmenu', blockContextMenu);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keyup', handleKeyUp, true);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('touchstart', handleTouchStart, { passive: false, capture: true });

    return () => {
      document.removeEventListener('copy', blockCopyPaste);
      document.removeEventListener('cut', blockCopyPaste);
      document.removeEventListener('paste', blockCopyPaste);
      document.removeEventListener('contextmenu', blockContextMenu);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('keyup', handleKeyUp, true);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('touchstart', handleTouchStart, true);
      if (blackoutTimerRef.current) {
        window.clearTimeout(blackoutTimerRef.current);
      }
    };
  }, [selection, isSubmitted, isProctoringReady, registerViolation]);

  // Countdown Timer
  const hasTimeLeft = timeLeft > 0;
  useEffect(() => {
    if (!hasSelection || isSubmitted || !isProctoringReady || !hasTimeLeft) return;

    const timerId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          finalizeTestRef.current?.(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [hasSelection, isSubmitted, isProctoringReady, hasTimeLeft]);

  const handleSelectOption = (optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));
  };

  const handleClearResponse = () => {
    setAnswers((prev) => {
      const updated = { ...prev };
      delete updated[currentIndex];
      return updated;
    });
  };

  if (!student || !subjectInfo || !testInfo || questions.length === 0) {
    return null;
  }

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const currentQuestion = questions[currentIndex];
  const progressPct = Math.round((answeredCount / questions.length) * 100);

  if (isDisqualified) {
    return (
      <div className="scholarship-result-page">
        <style>{`
          .scholarship-result-page {
            min-height: 100vh;
            width: 100%;
            background: linear-gradient(135deg, #2b0909 0%, #5c1111 45%, #7f1d1d 100%);
            padding: 1.5rem 1.25rem;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: "Inter", sans-serif;
          }
          .disqualified-card {
            width: 100%;
            max-width: 490px;
            background: #ffffff;
            border-radius: 20px;
            padding: 2rem 1.85rem 1.85rem;
            box-shadow: 0 24px 60px rgba(0, 0, 0, 0.48);
            text-align: center;
          }
          .disqualified-icon {
            width: 64px;
            height: 64px;
            margin: 0 auto 0.9rem;
            border-radius: 50%;
            background: #fee2e2;
            color: #dc2626;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.9rem;
          }
          .disqualified-home-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            padding: 0.68rem 1.7rem;
            border: 2px solid #00529e;
            border-radius: 50px;
            background: #ffffff;
            color: #00529e;
            font-weight: 700;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.22s ease;
          }
          .disqualified-home-btn:hover {
            background: #00529e;
            color: #ffffff;
            transform: translateY(-2px);
          }
        `}</style>

        <div className="disqualified-card">
          <div className="disqualified-icon">
            <FaBan />
          </div>
          <h2 className="fw-bold mb-2" style={{ color: '#991b1b', fontSize: '1.5rem' }}>
            You Are Disqualified
          </h2>
          <p style={{ color: '#1e293b', fontWeight: 600, fontSize: '0.96rem', marginBottom: '0.65rem' }}>
            {student.name} &bull; Class 10 &bull; {subjectInfo.shortLabel} ({testInfo.label})
          </p>
          <p style={{ color: '#475569', fontSize: '0.94rem', lineHeight: 1.55, marginBottom: '1.4rem' }}>
            You have violated the test rules and have been removed from the{' '}
            <strong>Aarav Academy Practice Sheet Test</strong>. You are{' '}
            <strong style={{ color: '#dc2626' }}>disqualified</strong>.
          </p>
          <div>
            <button type="button" className="disqualified-home-btn" onClick={onBackToHome}>
              <FaHome />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isSubmitted && resultSummary) {
    const handleShareResult = async () => {
      if (isSharing) return;
      setIsSharing(true);
      try {
        const blob = await generatePracticeResultImageBlob({
          studentName: student.name,
          subjectLabel: subjectInfo.label,
          testLabel: testInfo.label,
          summary: resultSummary,
        });

        if (!blob) {
          toast.error('Could not generate result image. Please try again.');
          return;
        }

        const safeName = (student.name || 'Student').replace(/[^a-z0-9]+/gi, '_');
        const fileName = `Aarav_Academy_Class10_${subjectInfo.shortLabel}_${testInfo.id}_${safeName}.png`;
        const file = new File([blob], fileName, { type: 'image/png' });
        const shareText = `I completed Aarav Academy Class 10 ${subjectInfo.label} (${testInfo.label}) — Correct: ${resultSummary.correct}, Incorrect: ${resultSummary.wrong}, Not Answered: ${resultSummary.unanswered}!`;

        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `Aarav Academy Class 10 ${subjectInfo.label} Result`,
            text: shareText,
            files: [file],
          });
          toast.success('Result shared successfully!');
        } else {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = fileName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
          toast.success('Result photo downloaded! You can share it on social media or save it as proof.');
        }
      } catch (err) {
        if (err?.name !== 'AbortError') {
          console.error('Share result error:', err);
          toast.error('Unable to share result right now. Please try again.');
        }
      } finally {
        setIsSharing(false);
      }
    };

    return (
      <div className="scholarship-result-page">
        {resultSummary.percentage >= 40 && <ConfettiPopper />}
        <style>{`
          .scholarship-result-page {
            min-height: 100vh;
            width: 100%;
            background: linear-gradient(135deg, #002347 0%, #003c75 45%, #00529e 100%);
            padding: 1.5rem 1.25rem;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: "Inter", sans-serif;
          }
          .result-card {
            width: 100%;
            max-width: 600px;
            background: #ffffff;
            border-radius: 20px;
            padding: 1.85rem 1.85rem 1.7rem;
            box-shadow: 0 24px 60px rgba(0, 18, 45, 0.45);
            text-align: center;
            position: relative;
            z-index: 2;
          }
          .result-stats-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.6rem;
            margin: 1rem 0 1.1rem;
          }
          .result-stat-box {
            border-radius: 12px;
            padding: 0.65rem 0.35rem;
            border: 1px solid #e2e8f0;
            background: #f8fafc;
            min-width: 0;
          }
          .wrong-review-box {
            text-align: left;
            margin: 0.25rem 0 1.25rem;
            border: 1px solid #fecaca;
            background: #fffafa;
            border-radius: 14px;
            padding: 0.9rem 1rem;
          }
          .wrong-review-title {
            font-size: 0.85rem;
            font-weight: 800;
            color: #991b1b;
            margin-bottom: 0.6rem;
            display: flex;
            align-items: center;
            gap: 0.4rem;
          }
          .wrong-review-list {
            max-height: 240px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
            padding-right: 4px;
          }
          .wrong-review-item {
            background: #ffffff;
            border: 1px solid #fee2e2;
            border-radius: 10px;
            padding: 0.65rem 0.8rem;
            font-size: 0.82rem;
            line-height: 1.45;
          }
          .wrong-review-q {
            font-weight: 700;
            color: #0f172a;
            margin-bottom: 0.32rem;
          }
          .wrong-review-ans {
            font-size: 0.78rem;
            margin: 0.14rem 0;
          }
          .result-home-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.45rem;
            padding: 0.64rem 1.3rem;
            border: 2px solid #00529e;
            border-radius: 50px;
            background: #ffffff;
            color: #00529e;
            font-weight: 700;
            font-size: 0.88rem;
            cursor: pointer;
            box-shadow: 0 6px 16px rgba(0, 60, 117, 0.14);
            transition: all 0.22s ease;
          }
          .result-home-btn:hover {
            transform: translateY(-2px);
            background: #00529e;
            color: #ffffff;
          }
          @media (max-width: 575.98px) {
            .result-card {
              padding: 1.6rem 1.25rem;
            }
          }
        `}</style>

        <div className="result-card">
          <div
            style={{
              width: '48px',
              height: '48px',
              margin: '0 auto 0.85rem',
              borderRadius: '12px',
              border: '2px solid #00264d',
              padding: '5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img src={logoImg} alt="Aarav Academy" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>

          <h2 className="fw-bold mb-1" style={{ color: '#00264d', fontSize: '1.55rem' }}>
            {resultSummary.percentage >= 40
              ? `Congratulations, ${student.name}!`
              : `Well Tried, ${student.name}!`}
          </h2>

          <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.4rem' }}>
            Class 10 &bull; {subjectInfo.label} ({testInfo.label})
          </p>

          <div className="result-stats-grid">
            <div className="result-stat-box">
              <FaCheckCircle style={{ color: '#16a34a', fontSize: '1.1rem', marginBottom: '3px' }} />
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#15803d' }}>
                {resultSummary.correct}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Correct</div>
            </div>
            <div className="result-stat-box">
              <FaTimesCircle style={{ color: '#dc2626', fontSize: '1.1rem', marginBottom: '3px' }} />
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#b91c1c' }}>
                {resultSummary.wrong}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Incorrect</div>
            </div>
            <div className="result-stat-box">
              <FaMinusCircle style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '3px' }} />
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#475569' }}>
                {resultSummary.unanswered}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Not Answered</div>
            </div>
          </div>

          {resultSummary.wrongQuestions && resultSummary.wrongQuestions.length > 0 ? (
            <div className="wrong-review-box">
              <div className="wrong-review-title">
                <FaTimesCircle />
                <span>Incorrect Questions ({resultSummary.wrongQuestions.length})</span>
              </div>
              <div className="wrong-review-list">
                {resultSummary.wrongQuestions.map((item) => (
                  <div key={item.qNumber} className="wrong-review-item">
                    <div className="wrong-review-q">
                      Q{item.qNumber}. {item.question}
                    </div>
                    <div className="wrong-review-ans" style={{ color: '#b91c1c' }}>
                      <strong>Your Answer:</strong> {item.selectedOption}
                    </div>
                    <div className="wrong-review-ans" style={{ color: '#15803d' }}>
                      <strong>Correct Answer:</strong> {item.correctOption}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            resultSummary.correct > 0 && (
              <p
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#15803d',
                  marginBottom: '1.15rem',
                }}
              >
                No incorrect answers &mdash; great accuracy!
              </p>
            )
          )}

          <p
            style={{
              fontSize: '0.9rem',
              color: '#475569',
              marginBottom: '1.4rem',
              lineHeight: 1.55,
            }}
          >
            {resultSummary.percentage >= 75
              ? 'Excellent performance! Keep practicing for your Class 10 board exams.'
              : resultSummary.percentage >= 40
              ? 'Good effort! Practice more papers to boost your board exam score.'
              : 'Keep practicing! Attempt the other subject papers to strengthen your preparation.'}
          </p>

          <div className="d-flex justify-content-center align-items-center gap-2 flex-wrap">
            <button
              type="button"
              className="result-home-btn"
              onClick={handleShareResult}
              disabled={isSharing}
            >
              <FaShareAlt />
              <span>{isSharing ? 'Preparing...' : 'Share'}</span>
            </button>
            <button type="button" className="result-home-btn" onClick={onBackToSelect}>
              <FaRedo />
              <span>Another Test</span>
            </button>
            <button type="button" className="result-home-btn" onClick={onBackToHome}>
              <FaHome />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const timerColor =
    timeLeft <= 60 ? '#dc2626' : timeLeft <= 300 ? '#d97706' : '#ffffff';

  return (
    <div className="exam-page">
      <style>{`
        .exam-page {
          min-height: 100vh;
          background: #ffffff;
          font-family: "Inter", sans-serif;
          display: flex;
          flex-direction: column;
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
        }

        @media print {
          .exam-page {
            display: none !important;
          }
        }

        .proctor-blackout {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: #000000;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem;
          gap: 0.85rem;
        }

        .proctor-gate-backdrop {
          position: fixed;
          inset: 0;
          z-index: 99990;
          background: rgba(0, 24, 54, 0.94);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.25rem;
        }

        .proctor-gate-card {
          width: 100%;
          max-width: 440px;
          background: #ffffff;
          border-radius: 18px;
          padding: 1.75rem 1.65rem;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
          text-align: center;
        }

        .proctor-check-list {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          margin: 1.15rem 0 1.35rem;
          text-align: left;
        }

        .proctor-check-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.65rem 0.85rem;
          border-radius: 10px;
          border: 1.5px solid #e2e8f0;
          background: #f8fafc;
          font-size: 0.86rem;
          font-weight: 600;
          color: #1e293b;
        }

        .proctor-check-item.ok {
          border-color: #86efac;
          background: #f0fdf4;
          color: #166534;
        }

        .proctor-check-item.missing {
          border-color: #fca5a5;
          background: #fef2f2;
          color: #991b1b;
        }

        .proctor-cam-box {
          margin-top: 0.9rem;
          padding-top: 0.85rem;
          border-top: 1px solid #e2e8f0;
        }

        .proctor-cam-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.74rem;
          font-weight: 700;
          color: #334155;
          margin-bottom: 0.45rem;
        }

        .proctor-live-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #dc2626;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }

        .proctor-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #dc2626;
          animation: proctorBlink 1.2s infinite;
        }

        @keyframes proctorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }

        .proctor-video-wrap {
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 12px;
          overflow: hidden;
          background: #0f172a;
          border: 1.5px solid #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .proctor-video-wrap video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transform: scaleX(-1);
          display: block;
        }

        .exam-watermark-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
          display: flex;
          flex-wrap: wrap;
          align-content: space-around;
          justify-content: space-around;
          opacity: 0.055;
        }

        .exam-watermark-text {
          transform: rotate(-24deg);
          font-size: 0.85rem;
          font-weight: 800;
          color: #00264d;
          white-space: nowrap;
          padding: 1.4rem 1.2rem;
          letter-spacing: 0.6px;
        }

        .exam-topbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: linear-gradient(135deg, #003c75 0%, #00529e 100%);
          color: #ffffff;
          padding: 0.75rem 1.5rem;
          box-shadow: 0 4px 16px rgba(0, 35, 75, 0.22);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .exam-brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .exam-logo {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background: #ffffff;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .exam-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .exam-topbar-right {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex-wrap: wrap;
        }

        .exam-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.25);
          padding: 0.42rem 0.9rem;
          border-radius: 50px;
          font-size: 0.86rem;
          font-weight: 600;
        }

        .exam-submit-top-btn {
          background: #ffffff;
          color: #00529e;
          border: 1.5px solid #ffffff;
          padding: 0.46rem 1.15rem;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.86rem;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
          transition: all 0.2s ease;
        }

        .exam-submit-top-btn:hover {
          background: #eaf3fc;
          color: #003c75;
          transform: translateY(-1px);
        }

        .exam-body {
          flex: 1;
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 1.75rem 1.25rem 2.5rem;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 310px;
          gap: 1.5rem;
          align-items: start;
          align-content: start;
        }

        .exam-question-card {
          position: relative;
          overflow: hidden;
          background: #ffffff;
          border-radius: 18px;
          padding: 1.85rem 2rem;
          box-shadow: 0 8px 28px rgba(15, 23, 42, 0.08);
          border: 1px solid #e2e8f0;
        }

        .exam-question-card > *:not(.exam-watermark-layer) {
          position: relative;
          z-index: 2;
        }

        .exam-progress-track {
          height: 6px;
          width: 100%;
          background: #e2e8f0;
          border-radius: 99px;
          overflow: hidden;
          margin-bottom: 1.35rem;
        }

        .exam-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #00529e, #38bdf8);
          border-radius: 99px;
          transition: width 0.3s ease;
        }

        .exam-q-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-bottom: 1.1rem;
        }

        .exam-q-number {
          font-size: 0.85rem;
          font-weight: 700;
          color: #00529e;
          background: #eaf3fc;
          padding: 0.32rem 0.85rem;
          border-radius: 50px;
        }

        .exam-q-subject {
          font-size: 0.78rem;
          font-weight: 600;
          color: #475569;
          background: #f1f5f9;
          padding: 0.28rem 0.75rem;
          border-radius: 50px;
        }

        .exam-q-text {
          font-size: 1.16rem;
          font-weight: 600;
          color: #0f172a;
          line-height: 1.55;
          margin-bottom: 1.5rem;
        }

        .exam-options-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .exam-option-btn {
          width: 100%;
          text-align: left;
          padding: 0.95rem 1.15rem;
          border-radius: 12px;
          border: 1.5px solid #dbe4f0;
          background: #f8fafd;
          color: #1e293b;
          display: flex;
          align-items: center;
          gap: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 0.98rem;
          font-weight: 500;
        }

        .exam-option-btn:hover {
          border-color: #00529e;
          background: #f0f7ff;
        }

        .exam-option-btn.selected {
          border-color: #00529e;
          background: #e6f1fc;
          color: #00264d;
          font-weight: 600;
          box-shadow: 0 0 0 3px rgba(0, 82, 158, 0.14);
        }

        .exam-option-badge {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: #ffffff;
          border: 1.5px solid #cbd5e1;
          color: #334155;
          font-weight: 700;
          font-size: 0.88rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .exam-option-btn.selected .exam-option-badge {
          background: #00529e;
          border-color: #00529e;
          color: #ffffff;
        }

        .exam-nav-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-top: 1.85rem;
          padding-top: 1.25rem;
          border-top: 1px solid #e2e8f0;
        }

        .exam-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.68rem 1.2rem;
          border-radius: 10px;
          border: 1.5px solid #cbd5e1;
          background: #ffffff;
          color: #334155;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .exam-btn-secondary:hover:not(:disabled) {
          border-color: #00529e;
          color: #00529e;
        }

        .exam-btn-secondary:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .exam-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.68rem 1.4rem;
          border-radius: 10px;
          border: 1.5px solid #00529e;
          background: #ffffff;
          color: #00529e;
          font-weight: 700;
          font-size: 0.92rem;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 60, 117, 0.1);
          transition: all 0.2s ease;
        }

        .exam-btn-primary:hover {
          background: #00529e;
          color: #ffffff;
          transform: translateY(-1px);
        }

        .exam-palette-card {
          background: #ffffff;
          border-radius: 18px;
          padding: 1.4rem 1.35rem;
          box-shadow: 0 8px 28px rgba(15, 23, 42, 0.08);
          border: 1px solid #e2e8f0;
          position: sticky;
          top: 86px;
        }

        .palette-subject-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          margin: 0.75rem 0 0.65rem;
        }

        .palette-subject-tab {
          border: 1.5px solid #dbe4f0;
          background: #f8fafc;
          color: #334155;
          border-radius: 8px;
          padding: 0.28rem 0.55rem;
          font-size: 0.73rem;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          transition: all 0.18s ease;
        }

        .palette-subject-tab:hover {
          border-color: #00529e;
          color: #00529e;
        }

        .palette-subject-tab.completed {
          border-color: #86efac;
          background: #f0fdf4;
          color: #166534;
        }

        .palette-subject-tab.active {
          border-color: #00529e;
          background: #00529e;
          color: #ffffff;
        }

        .palette-subject-count {
          font-size: 0.67rem;
          opacity: 0.85;
        }

        .palette-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0.5rem;
          max-height: 310px;
          overflow-y: auto;
          padding: 2px;
          margin: 0.5rem 0 0.85rem;
        }

        .palette-num-btn {
          height: 38px;
          border-radius: 9px;
          border: 1.5px solid #cbd5e1;
          background: #f8fafc;
          color: #334155;
          font-weight: 700;
          font-size: 0.86rem;
          cursor: pointer;
          transition: all 0.18s ease;
        }

        .palette-num-btn.answered {
          background: #dcfce7;
          border-color: #22c55e;
          color: #166534;
        }

        .palette-num-btn.current {
          background: #00529e;
          border-color: #00529e;
          color: #ffffff;
          box-shadow: 0 4px 10px rgba(0, 82, 158, 0.35);
        }

        .palette-legend {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          font-size: 0.76rem;
          color: #475569;
          margin-bottom: 1.15rem;
        }

        .legend-dot {
          width: 12px;
          height: 12px;
          border-radius: 4px;
          display: inline-block;
          margin-right: 5px;
          vertical-align: middle;
        }

        .confirm-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.25rem;
        }

        .confirm-modal-card {
          width: 100%;
          max-width: 430px;
          background: #ffffff;
          border-radius: 18px;
          padding: 1.85rem;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
          text-align: center;
        }

        @media (max-width: 991.98px) {
          .exam-topbar {
            padding: 0.65rem 0.9rem;
            gap: 0.55rem;
          }
          .exam-brand {
            gap: 0.55rem;
            width: 100%;
          }
          .exam-logo {
            width: 34px;
            height: 34px;
          }
          .exam-brand > div:last-child {
            font-size: 0.88rem !important;
            line-height: 1.2;
          }
          .exam-topbar-right {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            flex-wrap: nowrap;
            gap: 0.5rem;
          }
          .exam-pill {
            padding: 0.32rem 0.65rem;
            font-size: 0.78rem;
            white-space: nowrap;
          }
          .exam-pill-student {
            min-width: 0;
            overflow: hidden;
          }
          .exam-pill-student span {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .exam-submit-top-btn {
            padding: 0.35rem 0.8rem;
            font-size: 0.78rem;
            white-space: nowrap;
            flex-shrink: 0;
          }
          .exam-body {
            grid-template-columns: 1fr;
            max-width: 680px;
            padding: 0.85rem 0.85rem 1.75rem;
            gap: 0.75rem;
            align-content: start;
          }
          .exam-palette-card {
            order: -1;
            position: static;
            padding: 1rem;
            border-radius: 14px;
          }
          .proctor-cam-box {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.85rem;
            margin-top: 0.75rem;
            padding-top: 0.75rem;
          }
          .proctor-cam-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.25rem;
            margin-bottom: 0;
          }
          .proctor-video-wrap {
            width: 165px;
            aspect-ratio: 4 / 3;
            flex-shrink: 0;
          }
          .palette-grid {
            grid-template-columns: repeat(8, minmax(0, 1fr));
            gap: 0.35rem;
            max-height: 155px;
            margin: 0.65rem 0;
          }
          .palette-num-btn {
            height: 32px;
            font-size: 0.78rem;
          }
          .exam-question-card {
            padding: 1.2rem 1rem;
            border-radius: 14px;
          }
          .exam-q-text {
            font-size: 1rem;
            margin-bottom: 1.15rem;
          }
          .exam-option-btn {
            padding: 0.8rem 0.9rem;
            font-size: 0.92rem;
            gap: 0.7rem;
          }
          .exam-option-badge {
            width: 28px;
            height: 28px;
            font-size: 0.82rem;
          }
          .exam-nav-footer {
            display: grid;
            grid-template-columns: 1fr auto 1fr;
            align-items: center;
            gap: 0.45rem;
            margin-top: 1.25rem;
            padding-top: 1rem;
          }
          .exam-nav-footer-actions {
            display: contents !important;
          }
          .exam-nav-footer .exam-btn-secondary,
          .exam-nav-footer .exam-btn-primary {
            justify-content: center;
            padding: 0.54rem 0.65rem;
            font-size: 0.78rem;
            white-space: nowrap;
            gap: 0.3rem;
          }
        }

        @media (max-width: 399.98px) {
          .exam-brand > div:last-child {
            font-size: 0.78rem !important;
          }
          .exam-pill {
            padding: 0.28rem 0.5rem;
            font-size: 0.72rem;
            gap: 0.3rem;
          }
          .exam-submit-top-btn {
            padding: 0.3rem 0.62rem;
            font-size: 0.72rem;
            gap: 0.3rem;
          }
          .exam-nav-footer .exam-btn-secondary,
          .exam-nav-footer .exam-btn-primary {
            padding: 0.5rem 0.45rem;
            font-size: 0.73rem;
          }
        }
      `}</style>

      {/* Exam Top Bar */}
      <header className="exam-topbar">
        <div className="exam-brand">
          <div className="exam-logo">
            <img src={logoImg} alt="Aarav Academy" />
          </div>
          <div style={{ fontWeight: 800, fontSize: '1.02rem', letterSpacing: '0.4px' }}>
            CLASS 10 PRACTICE TEST &bull; {subjectInfo.shortLabel.toUpperCase()} ({testInfo.label.toUpperCase()})
          </div>
        </div>

        <div className="exam-topbar-right">
          <span className="exam-pill exam-pill-student">
            <FaUserGraduate style={{ flexShrink: 0 }} />
            <span>{student.name} &bull; Class 10</span>
          </span>
          <span className="exam-pill" style={{ color: timerColor }}>
            <FaClock />
            <span>{formatTime(timeLeft)}</span>
          </span>
          <button
            type="button"
            className="exam-submit-top-btn"
            onClick={() => setShowConfirmModal(true)}
          >
            <FaPaperPlane />
            <span>Submit Test</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="exam-body">
        <section className="exam-question-card">
          <div className="exam-watermark-layer" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, wIdx) => (
              <span key={wIdx} className="exam-watermark-text">
                {student.name} &bull; {student.phone} &bull; Aarav Academy
              </span>
            ))}
          </div>

          <div className="exam-progress-track">
            <div className="exam-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="exam-q-header">
            <span className="exam-q-number">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span className="exam-q-subject">
              {subjectInfo.label} &bull; {testInfo.label}
            </span>
          </div>

          <div className="exam-q-text">{currentQuestion.question}</div>

          <div className="exam-options-list">
            {currentQuestion.options.map((optionText, optIdx) => {
              const isSelected = answers[currentIndex] === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  className={`exam-option-btn ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelectOption(optIdx)}
                >
                  <span className="exam-option-badge">{OPTION_LABELS[optIdx]}</span>
                  <span>{optionText}</span>
                </button>
              );
            })}
          </div>

          <div className="exam-nav-footer">
            <button
              type="button"
              className="exam-btn-secondary"
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
            >
              <FaChevronLeft />
              <span>Previous</span>
            </button>

            <div className="d-flex align-items-center gap-2 flex-wrap exam-nav-footer-actions">
              <button
                type="button"
                className="exam-btn-secondary"
                onClick={handleClearResponse}
                disabled={answers[currentIndex] === undefined}
              >
                <FaEraser />
                <span>Clear</span>
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  className="exam-btn-primary"
                  onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                >
                  <span>Save &amp; Next</span>
                  <FaChevronRight />
                </button>
              ) : (
                <button
                  type="button"
                  className="exam-btn-primary"
                  onClick={() => setShowConfirmModal(true)}
                >
                  <FaPaperPlane />
                  <span>Submit Test</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Question Palette Sidebar */}
        <aside className="exam-palette-card">
          <h6 className="fw-bold mb-1" style={{ color: '#00264d' }}>
            Question Palette
          </h6>
          <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
            Answered: <strong style={{ color: '#15803d' }}>{answeredCount}</strong> &nbsp;|&nbsp; Remaining:{' '}
            <strong style={{ color: '#0f172a' }}>{unansweredCount}</strong>
          </div>

          <div className="palette-grid">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[idx] !== undefined;
              const classes = [
                'palette-num-btn',
                isAnswered ? 'answered' : '',
                isCurrent ? 'current' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  key={q.id || idx}
                  type="button"
                  className={classes}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to question ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="palette-legend" style={{ marginBottom: 0 }}>
            <span>
              <span className="legend-dot" style={{ background: '#00529e' }} />
              Current
            </span>
            <span>
              <span className="legend-dot" style={{ background: '#dcfce7', border: '1px solid #22c55e' }} />
              Answered
            </span>
            <span>
              <span className="legend-dot" style={{ background: '#f8fafc', border: '1px solid #cbd5e1' }} />
              Not Answered
            </span>
          </div>

          {/* Live Proctoring Camera Preview */}
          <div className="proctor-cam-box">
            <div className="proctor-cam-header">
              <span>Proctoring Monitor</span>
              {cameraStatus === 'active' ? (
                <span className="proctor-live-badge">
                  <span className="proctor-live-dot" /> Live
                </span>
              ) : (
                <span style={{ color: '#dc2626', fontSize: '0.7rem', fontWeight: 700 }}>
                  {cameraStatus === 'requesting' ? 'Starting...' : 'Camera Off'}
                </span>
              )}
            </div>
            <div className="proctor-video-wrap">
              {cameraStatus === 'active' ? (
                <video ref={videoRef} autoPlay playsInline muted />
              ) : (
                <div style={{ color: '#94a3b8', fontSize: '0.74rem', textAlign: 'center', padding: '0.5rem' }}>
                  {cameraStatus === 'requesting' ? (
                    <FaVideo style={{ fontSize: '1.1rem', display: 'block', margin: '0 auto 3px' }} />
                  ) : (
                    <FaVideoSlash style={{ fontSize: '1.1rem', display: 'block', margin: '0 auto 3px', color: '#f87171' }} />
                  )}
                  <span>{cameraStatus === 'requesting' ? 'Allow camera' : 'Camera blocked'}</span>
                </div>
              )}
            </div>
          </div>
        </aside>
      </main>

      {/* Compulsory Fullscreen & Camera Gate */}
      {!isProctoringReady && (
        <div className="proctor-gate-backdrop">
          <div className="proctor-gate-card">
            <div
              style={{
                width: '50px',
                height: '50px',
                margin: '0 auto 0.75rem',
                borderRadius: '14px',
                background: '#eaf3fc',
                color: '#00529e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.35rem',
              }}
            >
              <FaExpand />
            </div>

            <h4 className="fw-bold mb-1" style={{ color: '#00264d' }}>
              {hasEnteredExamOnce ? 'Exam Paused — Proctoring Required' : 'Proctoring Setup Required'}
            </h4>
            <p className="text-muted mb-0" style={{ fontSize: '0.86rem', lineHeight: 1.45 }}>
              Both <strong>Camera Access</strong> and <strong>Fullscreen Mode</strong> are compulsory to attempt the Practice Sheet Test.
            </p>

            <div className="proctor-check-list">
              <div className={`proctor-check-item ${cameraStatus === 'active' ? 'ok' : 'missing'}`}>
                <span className="d-inline-flex align-items-center gap-2">
                  <FaVideo /> Camera Permission
                </span>
                <span>
                  {cameraStatus === 'active' ? (
                    <><FaCheck /> Enabled</>
                  ) : cameraStatus === 'requesting' ? (
                    'Requesting...'
                  ) : (
                    'Required'
                  )}
                </span>
              </div>

              {fullscreenSupported && (
                <div className={`proctor-check-item ${isFullscreen ? 'ok' : 'missing'}`}>
                  <span className="d-inline-flex align-items-center gap-2">
                    <FaExpand /> Fullscreen Mode
                  </span>
                  <span>
                    {isFullscreen ? (
                      <><FaCheck /> Active</>
                    ) : (
                      'Required'
                    )}
                  </span>
                </div>
              )}
            </div>

            {cameraStatus === 'denied' && (
              <p style={{ fontSize: '0.78rem', color: '#b91c1c', marginBottom: '0.9rem' }}>
                If you previously blocked camera access, please allow Camera in your browser&apos;s site settings and click the button below.
              </p>
            )}

            <button
              type="button"
              className="exam-btn-primary w-100 justify-content-center"
              onClick={handleEnableCompulsoryProctoring}
            >
              <FaExpand />
              <span>
                {cameraStatus !== 'active' && fullscreenSupported && !isFullscreen
                  ? 'Enable Camera & Enter Fullscreen'
                  : cameraStatus !== 'active'
                  ? 'Allow Camera Permission'
                  : 'Enter Fullscreen & Continue'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Blackout Screen */}
      {isScreenBlackout && (
        <div className="proctor-blackout">
          <FaExclamationTriangle style={{ fontSize: '2.6rem', color: '#ef4444' }} />
          <h4 className="fw-bold mb-0">Screen Protected</h4>
          <p style={{ maxWidth: '420px', color: '#cbd5e1', fontSize: '0.92rem', margin: 0 }}>
            {blackoutMessage || 'Screenshots and switching screens are strictly prohibited. Unfair means will lead to disqualification.'}
          </p>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showConfirmModal && (
        <div
          className="confirm-modal-backdrop"
          onClick={() => setShowConfirmModal(false)}
        >
          <div
            className="confirm-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="fw-bold mb-2" style={{ color: '#00264d' }}>
              Submit Practice Test?
            </h4>
            <p className="text-muted mb-3" style={{ fontSize: '0.92rem' }}>
              You have answered <strong>{answeredCount}</strong> out of{' '}
              <strong>{questions.length}</strong> questions.
              {unansweredCount > 0 && (
                <>
                  {' '}
                  You still have <strong>{unansweredCount}</strong> unanswered question
                  {unansweredCount > 1 ? 's' : ''}.
                </>
              )}
            </p>
            <div className="d-flex justify-content-center gap-2 mt-3">
              <button
                type="button"
                className="exam-btn-secondary"
                onClick={() => setShowConfirmModal(false)}
              >
                Review Again
              </button>
              <button
                type="button"
                className="exam-btn-primary"
                onClick={() => finalizeTest(false)}
              >
                Yes, Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PracticeTest;
