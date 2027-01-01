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

const CLASS_5_QUESTIONS = [
  // Section A – Mathematics (1–9)
  { id: 1, subject: 'Mathematics', question: 'What is the place value of 6 in the number 5,64,821?', options: ['6,000', '60,000', '600', '6,00,000'], correctAnswer: 1 },
  { id: 2, subject: 'Mathematics', question: 'What is the Roman numeral for 94?', options: ['XCIV', 'CXIV', 'LXXXXIV', 'XCVI'], correctAnswer: 0 },
  { id: 3, subject: 'Mathematics', question: 'What is the LCM of 12 and 18?', options: ['6', '24', '36', '72'], correctAnswer: 2 },
  { id: 4, subject: 'Mathematics', question: 'Add the fractions: 1/4 + 2/5 = ?', options: ['3/9', '13/20', '3/20', '7/20'], correctAnswer: 1 },
  { id: 5, subject: 'Mathematics', question: 'Convert 3.75 metres into centimetres.', options: ['37.5 cm', '375 cm', '3,750 cm', '0.375 cm'], correctAnswer: 1 },
  { id: 6, subject: 'Mathematics', question: 'What is the perimeter of a rectangle of length 14 cm and breadth 8 cm?', options: ['22 cm', '44 cm', '112 cm', '36 cm'], correctAnswer: 1 },
  { id: 7, subject: 'Mathematics', question: 'An angle measuring 125° is called a/an:', options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle'], correctAnswer: 2 },
  { id: 8, subject: 'Mathematics', question: 'If a car travels 240 km in 4 hours, what is its speed?', options: ['50 km/h', '60 km/h', '80 km/h', '40 km/h'], correctAnswer: 1 },
  { id: 9, subject: 'Mathematics', question: 'What is 25% of 80?', options: ['15', '20', '25', '40'], correctAnswer: 1 },

  // Section B – Science (10–18)
  { id: 10, subject: 'Science', question: 'Which part of a plant makes food using sunlight, water, and carbon dioxide?', options: ['Root', 'Stem', 'Leaf', 'Flower'], correctAnswer: 2 },
  { id: 11, subject: 'Science', question: 'Which organ pumps blood to all parts of the human body?', options: ['Lungs', 'Heart', 'Kidney', 'Stomach'], correctAnswer: 1 },
  { id: 12, subject: 'Science', question: 'Which vitamin helps in keeping our eyes healthy and prevents night blindness?', options: ['Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin D'], correctAnswer: 0 },
  { id: 13, subject: 'Science', question: 'What is the process of a liquid changing into a gas on heating called?', options: ['Condensation', 'Freezing', 'Evaporation', 'Melting'], correctAnswer: 2 },
  { id: 14, subject: 'Science', question: 'Which type of rock is formed by the cooling of molten lava?', options: ['Sedimentary rock', 'Igneous rock', 'Metamorphic rock', 'Limestone'], correctAnswer: 1 },
  { id: 15, subject: 'Science', question: 'Which disease is spread by the bite of a female Anopheles mosquito?', options: ['Typhoid', 'Malaria', 'Cholera', 'Tuberculosis'], correctAnswer: 1 },
  { id: 16, subject: 'Science', question: 'Which of the following is a renewable source of energy?', options: ['Coal', 'Petroleum', 'Solar energy', 'Natural gas'], correctAnswer: 2 },
  { id: 17, subject: 'Science', question: 'The longest bone in the human body is the:', options: ['Skull', 'Femur (thigh bone)', 'Rib', 'Spine'], correctAnswer: 1 },
  { id: 18, subject: 'Science', question: 'A seesaw in a playground is an example of which simple machine?', options: ['Pulley', 'Lever', 'Inclined plane', 'Screw'], correctAnswer: 1 },

  // Section C – English (19–27)
  { id: 19, subject: 'English', question: 'Choose the correct plural form of "Child":', options: ['Childs', 'Children', 'Childrens', 'Childes'], correctAnswer: 1 },
  { id: 20, subject: 'English', question: 'Identify the verb in the sentence: "The children played happily in the park."', options: ['children', 'played', 'happily', 'park'], correctAnswer: 1 },
  { id: 21, subject: 'English', question: 'Fill in the blank with the right article: She wants to buy _____ umbrella.', options: ['a', 'an', 'the', 'no article'], correctAnswer: 1 },
  { id: 22, subject: 'English', question: 'Choose the synonym (similar meaning) of "Huge":', options: ['Tiny', 'Enormous', 'Weak', 'Short'], correctAnswer: 1 },
  { id: 23, subject: 'English', question: 'Choose the antonym (opposite meaning) of "Polite":', options: ['Kind', 'Rude', 'Gentle', 'Honest'], correctAnswer: 1 },
  { id: 24, subject: 'English', question: 'Fill in the blank with the correct preposition: The book is lying _____ the table.', options: ['on', 'into', 'between', 'among'], correctAnswer: 0 },
  { id: 25, subject: 'English', question: 'Choose the correct tense form: Tomorrow, we _____ visit the science museum.', options: ['visited', 'will', 'are', 'have'], correctAnswer: 1 },
  { id: 26, subject: 'English', question: 'Choose the correctly spelled word:', options: ['Beautifull', 'Beautiful', 'Beutiful', 'Beautyful'], correctAnswer: 1 },
  { id: 27, subject: 'English', question: 'Identify the pronoun in the sentence: "Riya gave her notebook to Aman."', options: ['Riya', 'her', 'notebook', 'Aman'], correctAnswer: 1 },

  // Section D – Hindi (28–36)
  { id: 28, subject: 'Hindi', question: 'किसी व्यक्ति, वस्तु, स्थान या भाव के नाम को क्या कहते हैं?', options: ['सर्वनाम', 'संज्ञा', 'क्रिया', 'विशेषण'], correctAnswer: 1 },
  { id: 29, subject: 'Hindi', question: '‘सत्य’ शब्द का विलोम शब्द क्या है?', options: ['सच', 'असत्य', 'धर्म', 'न्याय'], correctAnswer: 1 },
  { id: 30, subject: 'Hindi', question: '‘फूल’ शब्द का पर्यायवाची शब्द कौन-सा है?', options: ['तरु', 'पुष्प', 'नीर', 'गगन'], correctAnswer: 1 },
  { id: 31, subject: 'Hindi', question: '‘तितली’ शब्द का बहुवचन रूप क्या है?', options: ['तितलिया', 'तितलियाँ', 'तितलों', 'तितली'], correctAnswer: 1 },
  { id: 32, subject: 'Hindi', question: '‘शेर’ शब्द का स्त्रीलिंग रूप क्या है?', options: ['शेरनी', 'शेरी', 'बाघिन', 'सिंह'], correctAnswer: 0 },
  { id: 33, subject: 'Hindi', question: '“रोहन ‘मीठा’ आम खा रहा है।” इस वाक्य में ‘मीठा’ शब्द क्या है?', options: ['संज्ञा', 'विशेषण', 'सर्वनाम', 'क्रिया'], correctAnswer: 1 },
  { id: 34, subject: 'Hindi', question: '‘दाँत खट्टे करना’ मुहावरे का सही अर्थ क्या है?', options: ['खट्टी चीज़ खाना', 'बुरी तरह हरा देना', 'खुश होना', 'मदद करना'], correctAnswer: 1 },
  { id: 35, subject: 'Hindi', question: 'हिंदी भाषा की लिपि कौन-सी है?', options: ['रोमन', 'देवनागरी', 'गुरुमुखी', 'फारसी'], correctAnswer: 1 },
  { id: 36, subject: 'Hindi', question: 'निम्नलिखित में से शुद्ध वर्तनी वाला शब्द चुनिए:', options: ['परिक्षा', 'परीक्षा', 'प्रीक्षा', 'परिछा'], correctAnswer: 1 },

  // Section E – Social Science (37–45)
  { id: 37, subject: 'Social Science', question: 'How many continents are there on the Earth?', options: ['Five', 'Six', 'Seven', 'Eight'], correctAnswer: 2 },
  { id: 38, subject: 'Social Science', question: 'Which is the largest ocean in the world?', options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'], correctAnswer: 2 },
  { id: 39, subject: 'Social Science', question: 'The spinning of the Earth on its own axis, which causes day and night, is called:', options: ['Rotation', 'Revolution', 'Orbit', 'Tilt'], correctAnswer: 0 },
  { id: 40, subject: 'Social Science', question: 'On a map, the top side always points toward which direction?', options: ['South', 'North', 'East', 'West'], correctAnswer: 1 },
  { id: 41, subject: 'Social Science', question: 'Who is known as the "Father of the Indian Constitution"?', options: ['Mahatma Gandhi', 'Dr. B. R. Ambedkar', 'Jawaharlal Nehru', 'Sardar Patel'], correctAnswer: 1 },
  { id: 42, subject: 'Social Science', question: 'The Taj Mahal is located in which city?', options: ['Jaipur', 'Agra', 'Delhi', 'Lucknow'], correctAnswer: 1 },
  { id: 43, subject: 'Social Science', question: 'Which is the largest desert in the world?', options: ['Thar Desert', 'Sahara Desert', 'Gobi Desert', 'Kalahari Desert'], correctAnswer: 1 },
  { id: 44, subject: 'Social Science', question: 'When does India celebrate Republic Day every year?', options: ['15 August', '26 January', '2 October', '14 November'], correctAnswer: 1 },
  { id: 45, subject: 'Social Science', question: 'A flat drawing of the whole Earth or a part of it on paper is called a:', options: ['Globe', 'Map', 'Compass', 'Chart'], correctAnswer: 1 },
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

// Scholarship test is for admission into the next class (Session 2027),
// so each target class is tested on the previous class's syllabus:
// Class 6 -> Class 5 paper | Class 7 -> Class 6 paper | Class 8 -> Class 7 paper | Class 9 -> Class 8 paper | Class 10 -> Class 9 paper
export const SCHOLARSHIP_QUESTIONS = {
  '6': CLASS_5_QUESTIONS,
  '7': CLASS_6_QUESTIONS,
  '8': CLASS_7_QUESTIONS,
  '9': CLASS_8_QUESTIONS,
  '10': CLASS_9_QUESTIONS,
};

export const getClassInfo = (classId) =>
  SCHOLARSHIP_CLASSES.find((cls) => cls.id === classId) || SCHOLARSHIP_CLASSES[0];

export const getQuestionsForClass = (classId) =>
  SCHOLARSHIP_QUESTIONS[classId] || CLASS_5_QUESTIONS;
