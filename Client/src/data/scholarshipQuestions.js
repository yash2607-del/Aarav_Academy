// Aarav Academy Scholarship Test (Session 2027) — Classes 6th to 10th
// 45 MCQs per class (9 each: Mathematics, Science, English, Hindi, Social Science)
// Overall time: 45 minutes per class (no per-question time restriction)

export const SCHOLARSHIP_SUBJECTS = [
  'Mathematics',
  'Science',
  'English',
  'Hindi',
  'Social Science',
];

export const SCHOLARSHIP_CLASSES = [
  { id: '6', label: 'Class 6', durationMinutes: 45, subjects: SCHOLARSHIP_SUBJECTS },
  { id: '7', label: 'Class 7', durationMinutes: 45, subjects: SCHOLARSHIP_SUBJECTS },
  { id: '8', label: 'Class 8', durationMinutes: 45, subjects: SCHOLARSHIP_SUBJECTS },
  { id: '9', label: 'Class 9', durationMinutes: 45, subjects: SCHOLARSHIP_SUBJECTS },
  { id: '10', label: 'Class 10', durationMinutes: 45, subjects: SCHOLARSHIP_SUBJECTS },
];

const CLASS_6_QUESTIONS = [
  // Section A – Mathematics (1–9)
  { id: 1, subject: 'Mathematics', question: 'The smallest prime number is:', options: ['0', '1', '2', '3'], correctAnswer: 2 },
  { id: 2, subject: 'Mathematics', question: 'The place value of 7 in 5,72,341 is:', options: ['700', '7,000', '70,000', '7,00,000'], correctAnswer: 2 },
  { id: 3, subject: 'Mathematics', question: 'Which of the following is equivalent to 3/4?', options: ['6/10', '9/12', '5/8', '4/6'], correctAnswer: 1 },
  { id: 4, subject: 'Mathematics', question: 'The perimeter of a square of side 8 cm is:', options: ['16 cm', '24 cm', '32 cm', '64 cm'], correctAnswer: 2 },
  { id: 5, subject: 'Mathematics', question: 'The HCF of 18 and 24 is:', options: ['3', '6', '9', '12'], correctAnswer: 1 },
  { id: 6, subject: 'Mathematics', question: 'The successor of 99,999 is:', options: ['99,998', '99,990', '1,00,000', '1,00,001'], correctAnswer: 2 },
  { id: 7, subject: 'Mathematics', question: 'An angle of 90° is called:', options: ['Acute angle', 'Obtuse angle', 'Right angle', 'Straight angle'], correctAnswer: 2 },
  { id: 8, subject: 'Mathematics', question: 'The first four multiples of 6 are:', options: ['6, 12, 18, 24', '1, 2, 3, 4', '6, 10, 14, 18', '12, 18, 24, 30'], correctAnswer: 0 },
  { id: 9, subject: 'Mathematics', question: 'If 5 notebooks cost ₹100, the cost of one notebook is:', options: ['₹10', '₹15', '₹20', '₹25'], correctAnswer: 2 },

  // Section B – Science (10–18)
  { id: 10, subject: 'Science', question: 'Which nutrient is mainly responsible for body-building?', options: ['Carbohydrates', 'Proteins', 'Fats', 'Vitamins'], correctAnswer: 1 },
  { id: 11, subject: 'Science', question: 'Which part of a plant absorbs water from soil?', options: ['Stem', 'Flower', 'Root', 'Fruit'], correctAnswer: 2 },
  { id: 12, subject: 'Science', question: 'Which of the following is a transparent material?', options: ['Wood', 'Cardboard', 'Clear glass', 'Stone'], correctAnswer: 2 },
  { id: 13, subject: 'Science', question: 'The process by which water changes into vapour is:', options: ['Condensation', 'Evaporation', 'Freezing', 'Melting'], correctAnswer: 1 },
  { id: 14, subject: 'Science', question: 'Which organ pumps blood throughout the human body?', options: ['Brain', 'Lungs', 'Heart', 'Kidney'], correctAnswer: 2 },
  { id: 15, subject: 'Science', question: 'Which of these is a natural fibre?', options: ['Nylon', 'Polyester', 'Cotton', 'Acrylic'], correctAnswer: 2 },
  { id: 16, subject: 'Science', question: 'Which gas is essential for burning?', options: ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Hydrogen'], correctAnswer: 1 },
  { id: 17, subject: 'Science', question: 'Which of the following is a magnetic material?', options: ['Plastic', 'Rubber', 'Iron', 'Wood'], correctAnswer: 2 },
  { id: 18, subject: 'Science', question: 'The main source of energy for Earth is:', options: ['Moon', 'Sun', 'Wind', 'Coal'], correctAnswer: 1 },

  // Section C – English (19–27)
  { id: 19, subject: 'English', question: 'Choose the correct synonym of “Brave”.', options: ['Cowardly', 'Courageous', 'Weak', 'Lazy'], correctAnswer: 1 },
  { id: 20, subject: 'English', question: 'Choose the correct plural of “Child”.', options: ['Childs', 'Childes', 'Children', 'Childrens'], correctAnswer: 2 },
  { id: 21, subject: 'English', question: 'Fill in the blank: She _____ to school every day.', options: ['go', 'goes', 'going', 'gone'], correctAnswer: 1 },
  { id: 22, subject: 'English', question: 'Identify the adjective: “The beautiful flower bloomed.”', options: ['Flower', 'Bloomed', 'Beautiful', 'The'], correctAnswer: 2 },
  { id: 23, subject: 'English', question: 'Choose the antonym of “Ancient”.', options: ['Old', 'Historic', 'Modern', 'Traditional'], correctAnswer: 2 },
  { id: 24, subject: 'English', question: 'Which is a proper noun?', options: ['City', 'Boy', 'Delhi', 'School'], correctAnswer: 2 },
  { id: 25, subject: 'English', question: 'Choose the correct article: He is _____ honest man.', options: ['A', 'An', 'The', 'No article'], correctAnswer: 1 },
  { id: 26, subject: 'English', question: 'Identify the verb: “Birds fly in the sky.”', options: ['Birds', 'Fly', 'Sky', 'The'], correctAnswer: 1 },
  { id: 27, subject: 'English', question: 'Choose the correctly spelt word:', options: ['Enviroment', 'Environment', 'Envirnment', 'Environmant'], correctAnswer: 1 },

  // Section D – Hindi (28–36)
  { id: 28, subject: 'Hindi', question: '‘सूर्य’ का पर्यायवाची शब्द कौन-सा है?', options: ['रवि', 'चंद्रमा', 'तारा', 'बादल'], correctAnswer: 0 },
  { id: 29, subject: 'Hindi', question: '‘दिन’ का विलोम शब्द कौन-सा है?', options: ['सुबह', 'दोपहर', 'रात', 'संध्या'], correctAnswer: 2 },
  { id: 30, subject: 'Hindi', question: '‘विद्यालय’ शब्द का सही अर्थ क्या है?', options: ['अस्पताल', 'शिक्षा प्राप्त करने का स्थान', 'बाज़ार', 'खेल का मैदान'], correctAnswer: 1 },
  { id: 31, subject: 'Hindi', question: '‘सुंदर’ का विलोम शब्द है:', options: ['मनोहर', 'आकर्षक', 'कुरूप', 'सुशील'], correctAnswer: 2 },
  { id: 32, subject: 'Hindi', question: '‘पुस्तक’ का बहुवचन रूप है:', options: ['पुस्तकें', 'पुस्तका', 'पुस्तकी', 'पुस्तकता'], correctAnswer: 0 },
  { id: 33, subject: 'Hindi', question: '‘जो पढ़ाता है’ उसके लिए एक शब्द है:', options: ['विद्यार्थी', 'अध्यापक', 'लेखक', 'पाठक'], correctAnswer: 1 },
  { id: 34, subject: 'Hindi', question: '‘कमल’ का पर्यायवाची शब्द है:', options: ['पंकज', 'पर्वत', 'सागर', 'आकाश'], correctAnswer: 0 },
  { id: 35, subject: 'Hindi', question: '‘राम खेल रहा है।’ वाक्य में क्रिया-पद कौन-सा है?', options: ['राम', 'खेल रहा है', 'खेल', 'राम खेल'], correctAnswer: 1 },
  { id: 36, subject: 'Hindi', question: '‘नाक कटना’ मुहावरे का सही अर्थ है:', options: ['घायल होना', 'अपमानित होना', 'प्रसन्न होना', 'बीमार होना'], correctAnswer: 1 },

  // Section E – Social Science (37–45)
  { id: 37, subject: 'Social Science', question: 'Which is the largest continent?', options: ['Africa', 'Asia', 'Europe', 'Australia'], correctAnswer: 1 },
  { id: 38, subject: 'Social Science', question: 'The Earth rotates on its:', options: ['Orbit', 'Axis', 'Equator', 'Pole star'], correctAnswer: 1 },
  { id: 39, subject: 'Social Science', question: 'Who is known as the Father of the Indian Constitution?', options: ['Mahatma Gandhi', 'Jawaharlal Nehru', 'Dr. B. R. Ambedkar', 'Sardar Patel'], correctAnswer: 2 },
  { id: 40, subject: 'Social Science', question: 'Which is the oldest Veda?', options: ['Samaveda', 'Rigveda', 'Yajurveda', 'Atharvaveda'], correctAnswer: 1 },
  { id: 41, subject: 'Social Science', question: 'The imaginary line dividing Earth into Northern and Southern Hemispheres is:', options: ['Tropic of Cancer', 'Equator', 'Prime Meridian', 'Arctic Circle'], correctAnswer: 1 },
  { id: 42, subject: 'Social Science', question: 'Which is the local self-government institution in a village?', options: ['Parliament', 'Gram Panchayat', 'Supreme Court', 'Municipal Corporation'], correctAnswer: 1 },
  { id: 43, subject: 'Social Science', question: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correctAnswer: 1 },
  { id: 44, subject: 'Social Science', question: 'The capital of India is:', options: ['Mumbai', 'Kolkata', 'New Delhi', 'Chennai'], correctAnswer: 2 },
  { id: 45, subject: 'Social Science', question: 'Which is the main occupation in many Indian villages?', options: ['Mining', 'Agriculture', 'Aviation', 'Shipbuilding'], correctAnswer: 1 },
];

const CLASS_7_QUESTIONS = [
  // Section A – Mathematics (1–9)
  { id: 1, subject: 'Mathematics', question: 'The additive inverse of -15 is:', options: ['-15', '15', '0', '1'], correctAnswer: 1 },
  { id: 2, subject: 'Mathematics', question: 'The value of (-8) + 15 - 6 is:', options: ['1', '-1', '7', '13'], correctAnswer: 0 },
  { id: 3, subject: 'Mathematics', question: 'The complement of 35° is:', options: ['45°', '55°', '65°', '145°'], correctAnswer: 1 },
  { id: 4, subject: 'Mathematics', question: 'If x + 12 = 25, then x is:', options: ['11', '12', '13', '14'], correctAnswer: 2 },
  { id: 5, subject: 'Mathematics', question: 'The ratio 20:30 in simplest form is:', options: ['1:2', '2:3', '3:4', '4:5'], correctAnswer: 1 },
  { id: 6, subject: 'Mathematics', question: 'The area of a rectangle of length 12 cm and breadth 5 cm is:', options: ['17 cm²', '34 cm²', '60 cm²', '120 cm²'], correctAnswer: 2 },
  { id: 7, subject: 'Mathematics', question: '25% of 240 is:', options: ['40', '50', '60', '80'], correctAnswer: 2 },
  { id: 8, subject: 'Mathematics', question: 'Which of the following is a rational number?', options: ['√2', 'π', '3/5', '√3'], correctAnswer: 2 },
  { id: 9, subject: 'Mathematics', question: 'The mean of 4, 6, 8, 10 and 12 is:', options: ['6', '7', '8', '10'], correctAnswer: 2 },

  // Section B – Science (10–18)
  { id: 10, subject: 'Science', question: 'Which part of the human digestive system absorbs most nutrients?', options: ['Stomach', 'Small intestine', 'Large intestine', 'Oesophagus'], correctAnswer: 1 },
  { id: 11, subject: 'Science', question: 'The process of taking in oxygen and releasing carbon dioxide is called:', options: ['Digestion', 'Respiration', 'Transportation', 'Excretion'], correctAnswer: 1 },
  { id: 12, subject: 'Science', question: 'Which acid is present in lemon?', options: ['Acetic acid', 'Citric acid', 'Lactic acid', 'Formic acid'], correctAnswer: 1 },
  { id: 13, subject: 'Science', question: 'Which metal is liquid at room temperature?', options: ['Iron', 'Copper', 'Mercury', 'Aluminium'], correctAnswer: 2 },
  { id: 14, subject: 'Science', question: 'The image formed by a plane mirror is:', options: ['Real and inverted', 'Virtual and erect', 'Real and enlarged', 'Inverted and diminished'], correctAnswer: 1 },
  { id: 15, subject: 'Science', question: 'Which gas is released during photosynthesis?', options: ['Nitrogen', 'Oxygen', 'Hydrogen', 'Carbon dioxide'], correctAnswer: 1 },
  { id: 16, subject: 'Science', question: 'Heat transfer through solids mainly takes place by:', options: ['Radiation', 'Convection', 'Conduction', 'Reflection'], correctAnswer: 2 },
  { id: 17, subject: 'Science', question: 'Which blood cells help in fighting infections?', options: ['RBCs', 'WBCs', 'Platelets', 'Plasma'], correctAnswer: 1 },
  { id: 18, subject: 'Science', question: 'The SI unit of speed is:', options: ['km', 'm/s', 'm', 'kg'], correctAnswer: 1 },

  // Section C – English (19–27)
  { id: 19, subject: 'English', question: 'Choose the correct passive voice: “She writes a letter.”', options: ['A letter is written by her.', 'A letter was written by her.', 'A letter has written by her.', 'A letter wrote by her.'], correctAnswer: 0 },
  { id: 20, subject: 'English', question: 'Choose the synonym of “Abundant”.', options: ['Scarce', 'Plentiful', 'Limited', 'Empty'], correctAnswer: 1 },
  { id: 21, subject: 'English', question: 'Fill in the blank: Neither of the boys _____ present.', options: ['are', 'were', 'is', 'have'], correctAnswer: 2 },
  { id: 22, subject: 'English', question: 'Identify the adverb: “He ran quickly.”', options: ['He', 'Ran', 'Quickly', 'None'], correctAnswer: 2 },
  { id: 23, subject: 'English', question: 'The antonym of “Generous” is:', options: ['Kind', 'Helpful', 'Selfish', 'Caring'], correctAnswer: 2 },
  { id: 24, subject: 'English', question: 'Choose the correct tense: “They _____ cricket since morning.”', options: ['play', 'played', 'have been playing', 'plays'], correctAnswer: 2 },
  { id: 25, subject: 'English', question: 'Choose the correctly spelt word:', options: ['Necessary', 'Neccessary', 'Necesary', 'Necessery'], correctAnswer: 0 },
  { id: 26, subject: 'English', question: '“A person who writes poems” is called:', options: ['Novelist', 'Poet', 'Editor', 'Painter'], correctAnswer: 1 },
  { id: 27, subject: 'English', question: 'Identify the conjunction: “I stayed home because it was raining.”', options: ['Stayed', 'Home', 'Because', 'Raining'], correctAnswer: 2 },

  // Section D – Hindi (28–36)
  { id: 28, subject: 'Hindi', question: '‘पृथ्वी’ का पर्यायवाची शब्द कौन-सा है?', options: ['धरा', 'गगन', 'पवन', 'अनल'], correctAnswer: 0 },
  { id: 29, subject: 'Hindi', question: '‘उन्नति’ का विलोम शब्द है:', options: ['प्रगति', 'अवनति', 'विकास', 'सफलता'], correctAnswer: 1 },
  { id: 30, subject: 'Hindi', question: '‘जो कभी न मरे’ उसके लिए एक शब्द है:', options: ['अमर', 'अज्ञानी', 'नश्वर', 'निर्बल'], correctAnswer: 0 },
  { id: 31, subject: 'Hindi', question: '‘आँखों का तारा’ मुहावरे का अर्थ है:', options: ['शत्रु', 'अत्यंत प्रिय व्यक्ति', 'चालाक व्यक्ति', 'क्रोधित व्यक्ति'], correctAnswer: 1 },
  { id: 32, subject: 'Hindi', question: '‘राजपुत्र’ में कौन-सा समास है?', options: ['द्वंद्व', 'बहुव्रीहि', 'तत्पुरुष', 'अव्ययीभाव'], correctAnswer: 2 },
  { id: 33, subject: 'Hindi', question: '‘मीठा’ शब्द का भाववाचक संज्ञा रूप है:', options: ['मिठाई', 'मिठास', 'मधुर', 'मीठापन'], correctAnswer: 1 },
  { id: 34, subject: 'Hindi', question: '‘वह पुस्तक पढ़ता है।’ वाक्य में सर्वनाम कौन-सा है?', options: ['वह', 'पुस्तक', 'पढ़ता', 'है'], correctAnswer: 0 },
  { id: 35, subject: 'Hindi', question: '‘नौ दो ग्यारह होना’ मुहावरे का अर्थ है:', options: ['हिसाब लगाना', 'भाग जाना', 'प्रसन्न होना', 'सो जाना'], correctAnswer: 1 },
  { id: 36, subject: 'Hindi', question: 'शुद्ध वर्तनी वाला शब्द चुनिए:', options: ['आशिर्वाद', 'आर्शीवाद', 'आशीर्वाद', 'आशीरवाद'], correctAnswer: 2 },

  // Section E – Social Science (37–45)
  { id: 37, subject: 'Social Science', question: 'The Tropic of Cancer passes through how many Indian states?', options: ['6', '7', '8', '9'], correctAnswer: 2 },
  { id: 38, subject: 'Social Science', question: 'Who founded the Mughal Empire in India?', options: ['Akbar', 'Babur', 'Humayun', 'Shah Jahan'], correctAnswer: 1 },
  { id: 39, subject: 'Social Science', question: 'The Constitution of India came into effect on:', options: ['15 August 1947', '26 January 1950', '2 October 1949', '26 November 1947'], correctAnswer: 1 },
  { id: 40, subject: 'Social Science', question: 'Which is the largest ocean?', options: ['Indian Ocean', 'Atlantic Ocean', 'Pacific Ocean', 'Arctic Ocean'], correctAnswer: 2 },
  { id: 41, subject: 'Social Science', question: 'The movement of Earth around the Sun is called:', options: ['Rotation', 'Revolution', 'Inclination', 'Reflection'], correctAnswer: 1 },
  { id: 42, subject: 'Social Science', question: 'Which institution makes laws at the national level in India?', options: ['Parliament', 'Gram Panchayat', 'Police', 'Municipal Council'], correctAnswer: 0 },
  { id: 43, subject: 'Social Science', question: 'The Delhi Sultanate was established by:', options: ['Qutb-ud-din Aibak', 'Akbar', 'Babur', 'Ashoka'], correctAnswer: 0 },
  { id: 44, subject: 'Social Science', question: 'Which of these is a renewable resource?', options: ['Coal', 'Petroleum', 'Solar energy', 'Natural gas'], correctAnswer: 2 },
  { id: 45, subject: 'Social Science', question: 'The head of a municipal corporation is generally called:', options: ['Governor', 'Mayor', 'Sarpanch', 'Chief Justice'], correctAnswer: 1 },
];

const CLASS_8_QUESTIONS = [
  // Section A – Mathematics (1–9)
  { id: 1, subject: 'Mathematics', question: 'The multiplicative inverse of -5/7 is:', options: ['5/7', '-7/5', '7/5', '-5/7'], correctAnswer: 1 },
  { id: 2, subject: 'Mathematics', question: 'The square root of 2025 is:', options: ['35', '40', '45', '55'], correctAnswer: 2 },
  { id: 3, subject: 'Mathematics', question: 'If 3x - 7 = 20, then x equals:', options: ['7', '8', '9', '10'], correctAnswer: 2 },
  { id: 4, subject: 'Mathematics', question: 'The cube of 6 is:', options: ['36', '126', '216', '256'], correctAnswer: 2 },
  { id: 5, subject: 'Mathematics', question: 'The sum of interior angles of a quadrilateral is:', options: ['180°', '270°', '360°', '540°'], correctAnswer: 2 },
  { id: 6, subject: 'Mathematics', question: 'A shirt marked ₹800 is sold at a 10% discount. Its selling price is:', options: ['₹700', '₹720', '₹740', '₹780'], correctAnswer: 1 },
  { id: 7, subject: 'Mathematics', question: 'The factorisation of x² - 25 is:', options: ['(x-5)(x+5)', '(x-5)²', '(x+5)²', 'x(x-25)'], correctAnswer: 0 },
  { id: 8, subject: 'Mathematics', question: 'If 12 workers complete a job in 10 days, how many days will 6 workers take at the same rate?', options: ['5', '10', '15', '20'], correctAnswer: 3 },
  { id: 9, subject: 'Mathematics', question: 'The probability of getting an even number on a fair die is:', options: ['1/6', '1/3', '1/2', '2/3'], correctAnswer: 2 },

  // Section B – Science (10–18)
  { id: 10, subject: 'Science', question: 'Which microorganism is used in making curd?', options: ['Yeast', 'Lactobacillus', 'Virus', 'Plasmodium'], correctAnswer: 1 },
  { id: 11, subject: 'Science', question: 'The basic structural and functional unit of life is:', options: ['Tissue', 'Organ', 'Cell', 'Organ system'], correctAnswer: 2 },
  { id: 12, subject: 'Science', question: 'Which of the following is a non-renewable source of energy?', options: ['Wind', 'Solar', 'Coal', 'Tidal energy'], correctAnswer: 2 },
  { id: 13, subject: 'Science', question: 'The process of conversion of liquid into solid is:', options: ['Evaporation', 'Condensation', 'Freezing', 'Sublimation'], correctAnswer: 2 },
  { id: 14, subject: 'Science', question: 'Which force opposes motion between two surfaces?', options: ['Gravity', 'Friction', 'Magnetic force', 'Electrostatic force'], correctAnswer: 1 },
  { id: 15, subject: 'Science', question: 'Which part of the cell controls its activities?', options: ['Cytoplasm', 'Nucleus', 'Cell wall', 'Vacuole'], correctAnswer: 1 },
  { id: 16, subject: 'Science', question: 'The chemical formula of water is:', options: ['CO₂', 'H₂O', 'O₂', 'H₂SO₄'], correctAnswer: 1 },
  { id: 17, subject: 'Science', question: 'Which metal is commonly used in electrical wires?', options: ['Sulphur', 'Copper', 'Carbon', 'Phosphorus'], correctAnswer: 1 },
  { id: 18, subject: 'Science', question: 'Sound cannot travel through:', options: ['Air', 'Water', 'Steel', 'Vacuum'], correctAnswer: 3 },

  // Section C – English (19–27)
  { id: 19, subject: 'English', question: 'Choose the correct indirect speech: He said, “I am busy.”', options: ['He said that I am busy.', 'He said that he was busy.', 'He says that he was busy.', 'He said he is busy.'], correctAnswer: 1 },
  { id: 20, subject: 'English', question: 'Choose the synonym of “Reluctant”.', options: ['Willing', 'Unwilling', 'Excited', 'Eager'], correctAnswer: 1 },
  { id: 21, subject: 'English', question: 'Fill in the blank: Each of the students _____ a notebook.', options: ['have', 'has', 'are', 'were'], correctAnswer: 1 },
  { id: 22, subject: 'English', question: 'Identify the figure of speech: “The wind whispered through the trees.”', options: ['Simile', 'Metaphor', 'Personification', 'Hyperbole'], correctAnswer: 2 },
  { id: 23, subject: 'English', question: 'Choose the antonym of “Expand”.', options: ['Increase', 'Extend', 'Contract', 'Enlarge'], correctAnswer: 2 },
  { id: 24, subject: 'English', question: 'Choose the correct preposition: She is good _____ mathematics.', options: ['in', 'at', 'on', 'by'], correctAnswer: 1 },
  { id: 25, subject: 'English', question: 'Identify the correctly spelt word:', options: ['Privilege', 'Privilage', 'Priviledge', 'Privelege'], correctAnswer: 0 },
  { id: 26, subject: 'English', question: 'The plural of “Phenomenon” is:', options: ['Phenomenons', 'Phenomena', 'Phenomenas', 'Phenomenies'], correctAnswer: 1 },
  { id: 27, subject: 'English', question: 'Choose the correct question tag: “You are coming, _____?”', options: ['are you', 'aren’t you', 'don’t you', 'isn’t it'], correctAnswer: 1 },

  // Section D – Hindi (28–36)
  { id: 28, subject: 'Hindi', question: '‘अग्नि’ का पर्यायवाची शब्द है:', options: ['अनल', 'नीर', 'पवन', 'गगन'], correctAnswer: 0 },
  { id: 29, subject: 'Hindi', question: '‘आशा’ का विलोम शब्द है:', options: ['विश्वास', 'निराशा', 'इच्छा', 'उत्साह'], correctAnswer: 1 },
  { id: 30, subject: 'Hindi', question: '‘जो सब कुछ जानता हो’ उसके लिए एक शब्द है:', options: ['सर्वज्ञ', 'अल्पज्ञ', 'अज्ञानी', 'विद्वान'], correctAnswer: 0 },
  { id: 31, subject: 'Hindi', question: '‘नीलकंठ’ में कौन-सा समास है?', options: ['द्विगु', 'द्वंद्व', 'बहुव्रीहि', 'अव्ययीभाव'], correctAnswer: 2 },
  { id: 32, subject: 'Hindi', question: '‘दाँत खट्टे करना’ मुहावरे का अर्थ है:', options: ['भोजन करना', 'बुरी तरह पराजित करना', 'हँसना', 'डर जाना'], correctAnswer: 1 },
  { id: 33, subject: 'Hindi', question: '‘परोपकार’ शब्द का सही अर्थ है:', options: ['अपना लाभ', 'दूसरों की भलाई', 'धन कमाना', 'विरोध करना'], correctAnswer: 1 },
  { id: 34, subject: 'Hindi', question: '‘गंगा बह रही है।’ वाक्य में व्यक्तिवाचक संज्ञा कौन-सी है?', options: ['बह रही', 'है', 'गंगा', 'रही'], correctAnswer: 2 },
  { id: 35, subject: 'Hindi', question: '‘कवि’ का स्त्रीलिंग रूप है:', options: ['कविनी', 'कवयित्री', 'कविता', 'कविका'], correctAnswer: 1 },
  { id: 36, subject: 'Hindi', question: 'शुद्ध वर्तनी वाला शब्द चुनिए:', options: ['उज्जवल', 'उज्वल', 'उज्ज्वल', 'उज्जवल्ल'], correctAnswer: 2 },

  // Section E – Social Science (37–45)
  { id: 37, subject: 'Social Science', question: 'The Permanent Settlement was introduced by:', options: ['Lord Dalhousie', 'Lord Cornwallis', 'Lord Curzon', 'Lord Wellesley'], correctAnswer: 1 },
  { id: 38, subject: 'Social Science', question: 'The Indian Parliament consists of:', options: ['Only Lok Sabha', 'Lok Sabha and Rajya Sabha', 'President and Lok Sabha only', 'Supreme Court and Parliament'], correctAnswer: 1 },
  { id: 39, subject: 'Social Science', question: 'Which soil is best suited for cotton cultivation?', options: ['Alluvial soil', 'Black soil', 'Laterite soil', 'Mountain soil'], correctAnswer: 1 },
  { id: 40, subject: 'Social Science', question: 'The Revolt of 1857 began at:', options: ['Delhi', 'Meerut', 'Kanpur', 'Lucknow'], correctAnswer: 1 },
  { id: 41, subject: 'Social Science', question: 'Which is the highest judicial body in India?', options: ['District Court', 'High Court', 'Supreme Court', 'Lok Adalat'], correctAnswer: 2 },
  { id: 42, subject: 'Social Science', question: 'Which latitude passes through the middle of India?', options: ['Equator', 'Tropic of Cancer', 'Tropic of Capricorn', 'Arctic Circle'], correctAnswer: 1 },
  { id: 43, subject: 'Social Science', question: 'The main purpose of the Constitution is to:', options: ['Regulate only trade', 'Establish rules and principles of governance', 'Control weather', 'Manage private businesses'], correctAnswer: 1 },
  { id: 44, subject: 'Social Science', question: 'Which of these is a human-made resource?', options: ['River', 'Forest', 'Bridge', 'Mineral'], correctAnswer: 2 },
  { id: 45, subject: 'Social Science', question: 'The headquarters of the United Nations is in:', options: ['London', 'Paris', 'New York', 'Geneva'], correctAnswer: 2 },
];

const CLASS_9_QUESTIONS = [
  // Section A – Mathematics (1–9)
  { id: 1, subject: 'Mathematics', question: 'The zero of the polynomial p(x) = 2x - 8 is:', options: ['2', '4', '6', '8'], correctAnswer: 1 },
  { id: 2, subject: 'Mathematics', question: 'The coordinates of a point on the y-axis are:', options: ['(x, 0)', '(0, y)', '(x, x)', '(y, y)'], correctAnswer: 1 },
  { id: 3, subject: 'Mathematics', question: 'The value of (a+b)² is:', options: ['a²+b²', 'a²+2ab+b²', 'a²-2ab+b²', 'a²-b²'], correctAnswer: 1 },
  { id: 4, subject: 'Mathematics', question: 'Two angles of a triangle are 50° and 60°. The third angle is:', options: ['60°', '70°', '80°', '90°'], correctAnswer: 1 },
  { id: 5, subject: 'Mathematics', question: 'The distance between (0, 0) and (3, 4) is:', options: ['3 units', '4 units', '5 units', '7 units'], correctAnswer: 2 },
  { id: 6, subject: 'Mathematics', question: 'The value of √144 + √81 is:', options: ['19', '20', '21', '22'], correctAnswer: 2 },
  { id: 7, subject: 'Mathematics', question: 'If the circumference of a circle is 44 cm, its radius is (π = 22/7):', options: ['5 cm', '7 cm', '14 cm', '21 cm'], correctAnswer: 1 },
  { id: 8, subject: 'Mathematics', question: 'The mean of 5, 10, 15, 20 and 25 is:', options: ['10', '12', '15', '20'], correctAnswer: 2 },
  { id: 9, subject: 'Mathematics', question: 'Which of the following is an irrational number?', options: ['0.5', '3/4', '√7', '2'], correctAnswer: 2 },

  // Section B – Science (10–18)
  { id: 10, subject: 'Science', question: 'The SI unit of acceleration is:', options: ['m/s', 'm/s²', 'kg m/s', 'Newton'], correctAnswer: 1 },
  { id: 11, subject: 'Science', question: 'Which cell organelle is known as the powerhouse of the cell?', options: ['Ribosome', 'Mitochondria', 'Nucleus', 'Golgi apparatus'], correctAnswer: 1 },
  { id: 12, subject: 'Science', question: 'Which of the following is a homogeneous mixture?', options: ['Soil', 'Oil and water', 'Salt solution', 'Sand and iron'], correctAnswer: 2 },
  { id: 13, subject: 'Science', question: 'The molecular mass of water is:', options: ['16 u', '17 u', '18 u', '20 u'], correctAnswer: 2 },
  { id: 14, subject: 'Science', question: 'Which law states that force equals mass multiplied by acceleration?', options: ['Newton’s First Law', 'Newton’s Second Law', 'Newton’s Third Law', 'Law of Gravitation'], correctAnswer: 1 },
  { id: 15, subject: 'Science', question: 'Which tissue transports water in plants?', options: ['Phloem', 'Xylem', 'Parenchyma', 'Epidermis'], correctAnswer: 1 },
  { id: 16, subject: 'Science', question: 'The pH of pure water at room temperature is approximately:', options: ['2', '5', '7', '10'], correctAnswer: 2 },
  { id: 17, subject: 'Science', question: 'Which of these is a vector quantity?', options: ['Distance', 'Speed', 'Mass', 'Velocity'], correctAnswer: 3 },
  { id: 18, subject: 'Science', question: 'The basic unit of heredity is:', options: ['Tissue', 'Gene', 'Organ', 'Cell membrane'], correctAnswer: 1 },

  // Section C – English (19–27)
  { id: 19, subject: 'English', question: 'Choose the correct reported speech: She said, “I have completed my work.”', options: ['She said that she completed my work.', 'She said that she had completed her work.', 'She says that she has completed work.', 'She said that I had completed work.'], correctAnswer: 1 },
  { id: 20, subject: 'English', question: 'Choose the synonym of “Meticulous”.', options: ['Careless', 'Thorough', 'Hasty', 'Negligent'], correctAnswer: 1 },
  { id: 21, subject: 'English', question: 'Choose the correct form: Neither the teacher nor the students _____ ready.', options: ['is', 'are', 'was', 'has'], correctAnswer: 1 },
  { id: 22, subject: 'English', question: 'Identify the figure of speech: “He is as brave as a lion.”', options: ['Metaphor', 'Simile', 'Irony', 'Personification'], correctAnswer: 1 },
  { id: 23, subject: 'English', question: 'The antonym of “Transparent” is:', options: ['Clear', 'Visible', 'Opaque', 'Bright'], correctAnswer: 2 },
  { id: 24, subject: 'English', question: 'Choose the correct modal: You _____ obey traffic rules.', options: ['might', 'must', 'could', 'would'], correctAnswer: 1 },
  { id: 25, subject: 'English', question: 'Choose the correctly spelt word:', options: ['Accomodation', 'Accommodation', 'Acommodation', 'Accommadation'], correctAnswer: 1 },
  { id: 26, subject: 'English', question: 'The word “benevolent” means:', options: ['Cruel', 'Kind and charitable', 'Selfish', 'Dishonest'], correctAnswer: 1 },
  { id: 27, subject: 'English', question: 'Choose the correct passive voice: “They are building a bridge.”', options: ['A bridge was built by them.', 'A bridge is being built by them.', 'A bridge has built by them.', 'A bridge builds by them.'], correctAnswer: 1 },

  // Section D – Hindi (28–36)
  { id: 28, subject: 'Hindi', question: '‘अभ्युदय’ का विलोम शब्द है:', options: ['उत्कर्ष', 'पतन', 'विकास', 'उन्नति'], correctAnswer: 1 },
  { id: 29, subject: 'Hindi', question: '‘जो दूसरों का भला करता हो’ उसके लिए एक शब्द है:', options: ['स्वार्थी', 'परोपकारी', 'निरंकुश', 'कृतघ्न'], correctAnswer: 1 },
  { id: 30, subject: 'Hindi', question: '‘चंद्रमा’ का पर्यायवाची शब्द है:', options: ['निशाकर', 'दिनकर', 'भास्कर', 'प्रभाकर'], correctAnswer: 0 },
  { id: 31, subject: 'Hindi', question: '‘यथाशक्ति’ में कौन-सा समास है?', options: ['द्वंद्व', 'तत्पुरुष', 'अव्ययीभाव', 'बहुव्रीहि'], correctAnswer: 2 },
  { id: 32, subject: 'Hindi', question: '‘आँखें दिखाना’ मुहावरे का अर्थ है:', options: ['प्रेम करना', 'धमकाना', 'रोना', 'प्रसन्न होना'], correctAnswer: 1 },
  { id: 33, subject: 'Hindi', question: '‘सज्जन’ का विलोम शब्द है:', options: ['महान', 'दुर्जन', 'विद्वान', 'सरल'], correctAnswer: 1 },
  { id: 34, subject: 'Hindi', question: '‘विद्यालय’ शब्द में कौन-सी संधि है?', options: ['गुण संधि', 'वृद्धि संधि', 'दीर्घ संधि', 'यण संधि'], correctAnswer: 2 },
  { id: 35, subject: 'Hindi', question: '‘वह धीरे-धीरे चलता है।’ वाक्य में क्रिया-विशेषण कौन-सा है?', options: ['वह', 'चलता', 'धीरे-धीरे', 'है'], correctAnswer: 2 },
  { id: 36, subject: 'Hindi', question: 'शुद्ध वाक्य चुनिए:', options: ['मेरे को पानी चाहिए।', 'मुझे पानी चाहिए।', 'मुझको पानी चाहिए हैं।', 'मैं पानी चाहिए।'], correctAnswer: 1 },

  // Section E – Social Science (37–45)
  { id: 37, subject: 'Social Science', question: 'The French Revolution began in:', options: ['1776', '1789', '1815', '1848'], correctAnswer: 1 },
  { id: 38, subject: 'Social Science', question: 'Which latitude divides Earth into two equal hemispheres?', options: ['Tropic of Cancer', 'Equator', 'Arctic Circle', 'Prime Meridian'], correctAnswer: 1 },
  { id: 39, subject: 'Social Science', question: 'The main occupation of people in Palampur is:', options: ['Fishing', 'Farming', 'Mining', 'Manufacturing cars'], correctAnswer: 1 },
  { id: 40, subject: 'Social Science', question: 'Who was the first President of independent India?', options: ['Dr. Rajendra Prasad', 'Dr. S. Radhakrishnan', 'Jawaharlal Nehru', 'Zakir Husain'], correctAnswer: 0 },
  { id: 41, subject: 'Social Science', question: 'The standard meridian of India is:', options: ['68°7′ E', '82°30′ E', '90° E', '75° E'], correctAnswer: 1 },
  { id: 42, subject: 'Social Science', question: 'Which body conducts elections in India?', options: ['Parliament', 'Election Commission', 'Supreme Court', 'Finance Commission'], correctAnswer: 1 },
  { id: 43, subject: 'Social Science', question: 'The Green Revolution in India mainly increased the production of:', options: ['Tea and coffee', 'Wheat and rice', 'Cotton and jute', 'Fruits and vegetables'], correctAnswer: 1 },
  { id: 44, subject: 'Social Science', question: 'Which is an example of a democratic right?', options: ['Right to vote', 'Right to rule without elections', 'Right to ignore laws', 'Right to discriminate'], correctAnswer: 0 },
  { id: 45, subject: 'Social Science', question: 'Which river is known as the Dakshin Ganga?', options: ['Krishna', 'Godavari', 'Narmada', 'Tapi'], correctAnswer: 1 },
];

const CLASS_10_QUESTIONS = [
  // Section A – Mathematics (1–9)
  { id: 1, subject: 'Mathematics', question: 'The roots of x² - 5x + 6 = 0 are:', options: ['1, 6', '2, 3', '-2, -3', '3, 4'], correctAnswer: 1 },
  { id: 2, subject: 'Mathematics', question: 'The common difference of the AP 3, 7, 11, 15... is:', options: ['2', '3', '4', '5'], correctAnswer: 2 },
  { id: 3, subject: 'Mathematics', question: 'The distance between (2, 3) and (5, 7) is:', options: ['3', '4', '5', '6'], correctAnswer: 2 },
  { id: 4, subject: 'Mathematics', question: 'sin 30° equals:', options: ['0', '1/2', '√3/2', '1'], correctAnswer: 1 },
  { id: 5, subject: 'Mathematics', question: 'The HCF of 96 and 404 is:', options: ['2', '4', '8', '12'], correctAnswer: 1 },
  { id: 6, subject: 'Mathematics', question: 'The discriminant of x² - 4x + 4 = 0 is:', options: ['0', '4', '8', '16'], correctAnswer: 0 },
  { id: 7, subject: 'Mathematics', question: 'The area of a circle with radius 7 cm is:', options: ['44 cm²', '77 cm²', '154 cm²', '308 cm²'], correctAnswer: 2 },
  { id: 8, subject: 'Mathematics', question: 'If the mean of 5 observations is 12, their total is:', options: ['50', '55', '60', '65'], correctAnswer: 2 },
  { id: 9, subject: 'Mathematics', question: 'The probability of an impossible event is:', options: ['0', '1', '1/2', '-1'], correctAnswer: 0 },

  // Section B – Science (10–18)
  { id: 10, subject: 'Science', question: 'Which gas is evolved when a metal reacts with a dilute acid?', options: ['Oxygen', 'Hydrogen', 'Nitrogen', 'Carbon dioxide'], correctAnswer: 1 },
  { id: 11, subject: 'Science', question: 'The functional group present in ethanol is:', options: ['–COOH', '–CHO', '–OH', '–CO–'], correctAnswer: 2 },
  { id: 12, subject: 'Science', question: 'The image formed by a convex mirror is always:', options: ['Real and inverted', 'Virtual and erect', 'Real and enlarged', 'Inverted and enlarged'], correctAnswer: 1 },
  { id: 13, subject: 'Science', question: 'Which hormone regulates blood sugar levels?', options: ['Thyroxine', 'Insulin', 'Adrenaline', 'Estrogen'], correctAnswer: 1 },
  { id: 14, subject: 'Science', question: 'The SI unit of electric resistance is:', options: ['Volt', 'Ampere', 'Ohm', 'Watt'], correctAnswer: 2 },
  { id: 15, subject: 'Science', question: 'Which part of the brain maintains body balance?', options: ['Cerebrum', 'Cerebellum', 'Medulla', 'Hypothalamus'], correctAnswer: 1 },
  { id: 16, subject: 'Science', question: 'The process of conversion of glucose into pyruvate occurs in:', options: ['Nucleus', 'Cytoplasm', 'Mitochondrial matrix only', 'Chloroplast'], correctAnswer: 1 },
  { id: 17, subject: 'Science', question: 'Which metal is extracted from bauxite?', options: ['Iron', 'Copper', 'Aluminium', 'Zinc'], correctAnswer: 2 },
  { id: 18, subject: 'Science', question: 'The magnetic field inside a long straight solenoid is approximately:', options: ['Zero everywhere', 'Uniform', 'Circular', 'Random'], correctAnswer: 1 },

  // Section C – English (19–27)
  { id: 19, subject: 'English', question: 'Choose the correct reported speech: He said, “I will help you.”', options: ['He said that he would help me.', 'He said that I will help you.', 'He says he would help me.', 'He said that he helps me.'], correctAnswer: 0 },
  { id: 20, subject: 'English', question: 'Choose the synonym of “Diligent”.', options: ['Lazy', 'Hardworking', 'Careless', 'Weak'], correctAnswer: 1 },
  { id: 21, subject: 'English', question: 'By next year, she _____ here for five years.', options: ['works', 'worked', 'will have been working', 'is working'], correctAnswer: 2 },
  { id: 22, subject: 'English', question: 'Identify the figure of speech: “The stars danced in the sky.”', options: ['Simile', 'Personification', 'Alliteration', 'Oxymoron'], correctAnswer: 1 },
  { id: 23, subject: 'English', question: 'The antonym of “Optimistic” is:', options: ['Hopeful', 'Positive', 'Pessimistic', 'Cheerful'], correctAnswer: 2 },
  { id: 24, subject: 'English', question: 'Choose the correct passive voice: “The police arrested the thief.”', options: ['The thief is arrested by the police.', 'The thief was arrested by the police.', 'The thief has arrested the police.', 'The thief arrested by police.'], correctAnswer: 1 },
  { id: 25, subject: 'English', question: 'Choose the correct spelling:', options: ['Entrepreneur', 'Entreprenuer', 'Enterpreneur', 'Entreprenur'], correctAnswer: 0 },
  { id: 26, subject: 'English', question: 'Choose the correct determiner: There is _____ milk left in the jug.', options: ['many', 'few', 'little', 'several'], correctAnswer: 2 },
  { id: 27, subject: 'English', question: '“To break the ice” means:', options: ['To damage something', 'To start a conversation', 'To become angry', 'To stop working'], correctAnswer: 1 },

  // Section D – Hindi (28–36)
  { id: 28, subject: 'Hindi', question: '‘निर्भीक’ का विलोम शब्द है:', options: ['साहसी', 'भीरु', 'निडर', 'वीर'], correctAnswer: 1 },
  { id: 29, subject: 'Hindi', question: '‘जिसका कोई शत्रु न हो’ उसके लिए एक शब्द है:', options: ['अजातशत्रु', 'सर्वज्ञ', 'निरक्षर', 'कृतघ्न'], correctAnswer: 0 },
  { id: 30, subject: 'Hindi', question: '‘सागर’ का पर्यायवाची शब्द है:', options: ['अनिल', 'वारिधि', 'पावक', 'गगन'], correctAnswer: 1 },
  { id: 31, subject: 'Hindi', question: '‘महात्मा’ शब्द में कौन-सी संधि है?', options: ['गुण संधि', 'दीर्घ संधि', 'वृद्धि संधि', 'यण संधि'], correctAnswer: 1 },
  { id: 32, subject: 'Hindi', question: '‘दूध का दूध और पानी का पानी करना’ मुहावरे का अर्थ है:', options: ['मिलावट करना', 'निष्पक्ष न्याय करना', 'बहस करना', 'विवाद बढ़ाना'], correctAnswer: 1 },
  { id: 33, subject: 'Hindi', question: '‘जिसे पढ़ा न जा सके’ उसके लिए एक शब्द है:', options: ['पठनीय', 'अपठनीय', 'लेखनीय', 'दर्शनीय'], correctAnswer: 1 },
  { id: 34, subject: 'Hindi', question: '‘अनुशासन’ शब्द में उपसर्ग है:', options: ['अनु', 'शासन', 'अन', 'शास'], correctAnswer: 0 },
  { id: 35, subject: 'Hindi', question: '‘वह बहुत तेज दौड़ता है।’ वाक्य में ‘बहुत’ शब्द क्या है?', options: ['संज्ञा', 'सर्वनाम', 'परिमाणवाचक क्रिया-विशेषण', 'विशेषण'], correctAnswer: 2 },
  { id: 36, subject: 'Hindi', question: 'शुद्ध वर्तनी वाला शब्द चुनिए:', options: ['प्रतियोगीता', 'प्रतियोगिता', 'प्रत्योगिता', 'प्रतियौगिता'], correctAnswer: 1 },

  // Section E – Social Science (37–45)
  { id: 37, subject: 'Social Science', question: 'The Non-Cooperation Movement was launched in:', options: ['1915', '1920', '1930', '1942'], correctAnswer: 1 },
  { id: 38, subject: 'Social Science', question: 'Which sector is also called the service sector?', options: ['Primary', 'Secondary', 'Tertiary', 'Agricultural'], correctAnswer: 2 },
  { id: 39, subject: 'Social Science', question: 'The power to interpret the Constitution primarily belongs to:', options: ['Executive', 'Judiciary', 'Legislature', 'Election Commission'], correctAnswer: 1 },
  { id: 40, subject: 'Social Science', question: 'Which crop is mainly grown in the Kharif season?', options: ['Wheat', 'Gram', 'Rice', 'Mustard'], correctAnswer: 2 },
  { id: 41, subject: 'Social Science', question: 'Which organisation regulates international trade rules?', options: ['WHO', 'WTO', 'UNESCO', 'UNICEF'], correctAnswer: 1 },
  { id: 42, subject: 'Social Science', question: 'The Civil Disobedience Movement began with:', options: ['Champaran Satyagraha', 'Dandi March', 'Quit India Movement', 'Swadeshi Movement'], correctAnswer: 1 },
  { id: 43, subject: 'Social Science', question: 'Which is an example of a formal source of credit in India?', options: ['Moneylender', 'Trader', 'Commercial bank', 'Employer'], correctAnswer: 2 },
  { id: 44, subject: 'Social Science', question: 'The main objective of federalism is:', options: ['Concentration of power', 'Division of power between levels of government', 'Removal of elections', 'Elimination of local government'], correctAnswer: 1 },
  { id: 45, subject: 'Social Science', question: 'Which of the following is a non-conventional source of energy?', options: ['Coal', 'Petroleum', 'Solar energy', 'Natural gas'], correctAnswer: 2 },
];

export const SCHOLARSHIP_QUESTIONS = {
  '6': CLASS_6_QUESTIONS,
  '7': CLASS_7_QUESTIONS,
  '8': CLASS_8_QUESTIONS,
  '9': CLASS_9_QUESTIONS,
  '10': CLASS_10_QUESTIONS,
};

export const getClassInfo = (classId) =>
  SCHOLARSHIP_CLASSES.find((cls) => cls.id === classId) || SCHOLARSHIP_CLASSES[0];

export const getQuestionsForClass = (classId) =>
  SCHOLARSHIP_QUESTIONS[classId] || CLASS_6_QUESTIONS;
