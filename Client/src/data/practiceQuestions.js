// Aarav Academy Class 10 Practice Sheet Tests
// 5 Subjects (Mathematics, Science, English, Social Science, Hindi) x 2 Tests each = 400 MCQs (40 per test)

export const PRACTICE_SUBJECTS = [
  { id: 'maths', label: 'Mathematics', shortLabel: 'Maths', durationMinutes: 40 },
  { id: 'science', label: 'Science', shortLabel: 'Science', durationMinutes: 40 },
  { id: 'english', label: 'English', shortLabel: 'English', durationMinutes: 40 },
  { id: 'sst', label: 'Social Science (SST)', shortLabel: 'SST', durationMinutes: 40 },
  { id: 'hindi', label: 'Hindi', shortLabel: 'Hindi', durationMinutes: 40 },
];

export const PRACTICE_TEST_OPTIONS = [
  { id: 'test1', label: 'Test 1' },
  { id: 'test2', label: 'Test 2' },
];

const PRACTICE_QUESTIONS_MAP = {
  "maths": {
    "test1": [
      {
        "id": 1,
        "subject": "Mathematics",
        "question": "If the HCF of 65 and 117 is expressed as 65m − 117, then the value of m is:",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "correctAnswer": 0
      },
      {
        "id": 2,
        "subject": "Mathematics",
        "question": "The decimal expansion of 13/(2² × 5³) terminates after:",
        "options": [
          "2 decimal places",
          "3 decimal places",
          "4 decimal places",
          "5 decimal places"
        ],
        "correctAnswer": 1
      },
      {
        "id": 3,
        "subject": "Mathematics",
        "question": "If the HCF of two positive integers is 12 and their product is 5184, their LCM is:",
        "options": [
          "324",
          "432",
          "468",
          "512"
        ],
        "correctAnswer": 1
      },
      {
        "id": 4,
        "subject": "Mathematics",
        "question": "Which of the following numbers is irrational?",
        "options": [
          "√49",
          "0.125",
          "√18",
          "22/7"
        ],
        "correctAnswer": 2
      },
      {
        "id": 5,
        "subject": "Mathematics",
        "question": "If the zeroes of the polynomial x² − 5x + k are equal, then the value of k is:",
        "options": [
          "5",
          "10",
          "25/4",
          "25"
        ],
        "correctAnswer": 2
      },
      {
        "id": 6,
        "subject": "Mathematics",
        "question": "If α and β are the zeroes of 2x² − 7x + 3, then α² + β² equals:",
        "options": [
          "37/4",
          "25/4",
          "31/4",
          "49/4"
        ],
        "correctAnswer": 0
      },
      {
        "id": 7,
        "subject": "Mathematics",
        "question": "If one zero of x² − 6x + k is twice the other, then k is:",
        "options": [
          "6",
          "8",
          "9",
          "12"
        ],
        "correctAnswer": 1
      },
      {
        "id": 8,
        "subject": "Mathematics",
        "question": "The graph of a quadratic polynomial intersects the x-axis at two distinct points when:",
        "options": [
          "Discriminant is zero",
          "Discriminant is negative",
          "Discriminant is positive",
          "Discriminant is always zero"
        ],
        "correctAnswer": 2
      },
      {
        "id": 9,
        "subject": "Mathematics",
        "question": "For what value of k will 2x + 3y = 7 and 4x + ky = 14 have infinitely many solutions?",
        "options": [
          "3",
          "6",
          "7",
          "9"
        ],
        "correctAnswer": 1
      },
      {
        "id": 10,
        "subject": "Mathematics",
        "question": "If x + y = 10 and x − y = 4, then x² − y² is:",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "correctAnswer": 2
      },
      {
        "id": 11,
        "subject": "Mathematics",
        "question": "The pair 3x + 2y = 5 and 6x + 4y = 12 represents:",
        "options": [
          "Intersecting lines",
          "Coincident lines",
          "Parallel lines",
          "Perpendicular lines"
        ],
        "correctAnswer": 2
      },
      {
        "id": 12,
        "subject": "Mathematics",
        "question": "The sum of two numbers is 35 and their difference is 7. Their product is:",
        "options": [
          "264",
          "294",
          "306",
          "315"
        ],
        "correctAnswer": 1
      },
      {
        "id": 13,
        "subject": "Mathematics",
        "question": "The roots of 2x² − 5x − 3 = 0 are:",
        "options": [
          "3, −1/2",
          "−3, 1/2",
          "2, −3",
          "1, 3"
        ],
        "correctAnswer": 0
      },
      {
        "id": 14,
        "subject": "Mathematics",
        "question": "If the roots of x² − 2(k + 1)x + k² = 0 are equal, then k is:",
        "options": [
          "−1/2",
          "1",
          "2",
          "3"
        ],
        "correctAnswer": 0
      },
      {
        "id": 15,
        "subject": "Mathematics",
        "question": "The nature of roots of 3x² − 2√6x + 2 = 0 is:",
        "options": [
          "Two distinct real roots",
          "Equal real roots",
          "No real roots",
          "One zero root"
        ],
        "correctAnswer": 1
      },
      {
        "id": 16,
        "subject": "Mathematics",
        "question": "The product of two consecutive positive integers is 306. The larger integer is:",
        "options": [
          "16",
          "17",
          "18",
          "19"
        ],
        "correctAnswer": 2
      },
      {
        "id": 17,
        "subject": "Mathematics",
        "question": "The 20th term of the AP 7, 11, 15, 19, … is:",
        "options": [
          "79",
          "81",
          "83",
          "85"
        ],
        "correctAnswer": 2
      },
      {
        "id": 18,
        "subject": "Mathematics",
        "question": "If the sum of the first n terms of an AP is 3n² + 5n, then its common difference is:",
        "options": [
          "3",
          "5",
          "6",
          "8"
        ],
        "correctAnswer": 2
      },
      {
        "id": 19,
        "subject": "Mathematics",
        "question": "Which term of the AP 5, 9, 13, 17, … is 121?",
        "options": [
          "28th",
          "29th",
          "30th",
          "31st"
        ],
        "correctAnswer": 1
      },
      {
        "id": 20,
        "subject": "Mathematics",
        "question": "The sum of the first 25 terms of the AP 2, 5, 8, 11, … is:",
        "options": [
          "925",
          "950",
          "975",
          "1000"
        ],
        "correctAnswer": 1
      },
      {
        "id": 21,
        "subject": "Mathematics",
        "question": "If two similar triangles have corresponding sides in the ratio 3:5, then the ratio of their areas is:",
        "options": [
          "3:5",
          "6:10",
          "9:25",
          "25:9"
        ],
        "correctAnswer": 2
      },
      {
        "id": 22,
        "subject": "Mathematics",
        "question": "In a right triangle, if one side is 8 cm and the hypotenuse is 17 cm, the other side is:",
        "options": [
          "12 cm",
          "13 cm",
          "15 cm",
          "16 cm"
        ],
        "correctAnswer": 2
      },
      {
        "id": 23,
        "subject": "Mathematics",
        "question": "If a line divides two sides of a triangle in the same ratio, then the line is:",
        "options": [
          "Perpendicular to the third side",
          "Parallel to the third side",
          "Equal to the third side",
          "Twice the third side"
        ],
        "correctAnswer": 1
      },
      {
        "id": 24,
        "subject": "Mathematics",
        "question": "The sides of two similar triangles are in the ratio 4:7. If the perimeter of the smaller triangle is 36 cm, the perimeter of the larger triangle is:",
        "options": [
          "49 cm",
          "56 cm",
          "63 cm",
          "72 cm"
        ],
        "correctAnswer": 2
      },
      {
        "id": 25,
        "subject": "Mathematics",
        "question": "The distance between the points (−3, 4) and (5, −2) is:",
        "options": [
          "8 units",
          "9 units",
          "10 units",
          "12 units"
        ],
        "correctAnswer": 2
      },
      {
        "id": 26,
        "subject": "Mathematics",
        "question": "The point dividing the line segment joining (2, 3) and (8, 9) internally in the ratio 1:2 is:",
        "options": [
          "(3, 4)",
          "(4, 5)",
          "(5, 6)",
          "(6, 7)"
        ],
        "correctAnswer": 1
      },
      {
        "id": 27,
        "subject": "Mathematics",
        "question": "The area of the triangle formed by (0, 0), (4, 0) and (0, 6) is:",
        "options": [
          "10 sq. units",
          "12 sq. units",
          "14 sq. units",
          "24 sq. units"
        ],
        "correctAnswer": 1
      },
      {
        "id": 28,
        "subject": "Mathematics",
        "question": "If the distance between (x, 0) and (0, 12) is 13 units, then the possible values of x are:",
        "options": [
          "±3",
          "±4",
          "±5",
          "±6"
        ],
        "correctAnswer": 2
      },
      {
        "id": 29,
        "subject": "Mathematics",
        "question": "If sin θ = 3/5, where θ is acute, then tan θ is:",
        "options": [
          "3/4",
          "4/3",
          "3/5",
          "5/4"
        ],
        "correctAnswer": 0
      },
      {
        "id": 30,
        "subject": "Mathematics",
        "question": "The value of (sin² 30° + cos² 60°)/tan 45° is:",
        "options": [
          "1/4",
          "1/2",
          "1",
          "2"
        ],
        "correctAnswer": 1
      },
      {
        "id": 31,
        "subject": "Mathematics",
        "question": "If sec θ + tan θ = 3, then sec θ − tan θ equals:",
        "options": [
          "3",
          "1",
          "1/3",
          "1/9"
        ],
        "correctAnswer": 2
      },
      {
        "id": 32,
        "subject": "Mathematics",
        "question": "The value of sin 30° cos 60° + cos 30° sin 60° is:",
        "options": [
          "0",
          "1/2",
          "√3/2",
          "1"
        ],
        "correctAnswer": 3
      },
      {
        "id": 33,
        "subject": "Mathematics",
        "question": "The length of a tangent drawn from a point 13 cm away from the centre of a circle of radius 5 cm is:",
        "options": [
          "8 cm",
          "10 cm",
          "12 cm",
          "13 cm"
        ],
        "correctAnswer": 2
      },
      {
        "id": 34,
        "subject": "Mathematics",
        "question": "The area of a sector of a circle with radius 14 cm and angle 90° is:",
        "options": [
          "144 cm²",
          "154 cm²",
          "164 cm²",
          "176 cm²"
        ],
        "correctAnswer": 1
      },
      {
        "id": 35,
        "subject": "Mathematics",
        "question": "The volume of a cone with radius 3 cm and height 4 cm is:",
        "options": [
          "12π cm³",
          "18π cm³",
          "24π cm³",
          "36π cm³"
        ],
        "correctAnswer": 0
      },
      {
        "id": 36,
        "subject": "Mathematics",
        "question": "A sphere has a radius of 7 cm. Its total surface area is:",
        "options": [
          "308 cm²",
          "462 cm²",
          "616 cm²",
          "784 cm²"
        ],
        "correctAnswer": 2
      },
      {
        "id": 37,
        "subject": "Mathematics",
        "question": "The mean of the first five odd natural numbers is:",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "correctAnswer": 1
      },
      {
        "id": 38,
        "subject": "Mathematics",
        "question": "If the median of the observations 3, 7, x, 11, 15 is 9, and the observations are in ascending order, then x is:",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "correctAnswer": 2
      },
      {
        "id": 39,
        "subject": "Mathematics",
        "question": "A card is drawn randomly from a well-shuffled deck of 52 cards. The probability of getting a red king is:",
        "options": [
          "1/13",
          "1/26",
          "1/52",
          "2/13"
        ],
        "correctAnswer": 1
      },
      {
        "id": 40,
        "subject": "Mathematics",
        "question": "Two dice are thrown simultaneously. The probability that their sum is 9 is:",
        "options": [
          "1/9",
          "1/12",
          "1/6",
          "2/9"
        ],
        "correctAnswer": 1
      }
    ],
    "test2": [
      {
        "id": 1,
        "subject": "Mathematics",
        "question": "If the HCF of 96 and 404 is expressed as 96m − 404, find m.",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "correctAnswer": 1
      },
      {
        "id": 2,
        "subject": "Mathematics",
        "question": "The decimal expansion of 13/2■ × 5² will terminate after at most how many decimal places?",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "correctAnswer": 2
      },
      {
        "id": 3,
        "subject": "Mathematics",
        "question": "If α and β are the zeroes of 2x² − 7x + 3, then α² + β² equals:",
        "options": [
          "25/4",
          "37/4",
          "31/4",
          "49/4"
        ],
        "correctAnswer": 1
      },
      {
        "id": 4,
        "subject": "Mathematics",
        "question": "A quadratic polynomial whose zeroes are −3 and 5 and leading coefficient is 2 is:",
        "options": [
          "2x² − 4x − 30",
          "2x² + 4x − 30",
          "2x² − 2x − 15",
          "x² − 2x − 15"
        ],
        "correctAnswer": 0
      },
      {
        "id": 5,
        "subject": "Mathematics",
        "question": "For what value of k will the pair 3x + 2y = 5 and 6x + ky = 10 have infinitely many solutions?",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "correctAnswer": 2
      },
      {
        "id": 6,
        "subject": "Mathematics",
        "question": "The lines represented by 4x − 6y = 9 and 2x − 3y = 7 are:",
        "options": [
          "coincident",
          "parallel and distinct",
          "intersecting",
          "perpendicular"
        ],
        "correctAnswer": 1
      },
      {
        "id": 7,
        "subject": "Mathematics",
        "question": "If the roots of x² − 8x + k = 0 differ by 2, then k is:",
        "options": [
          "12",
          "14",
          "15",
          "16"
        ],
        "correctAnswer": 2
      },
      {
        "id": 8,
        "subject": "Mathematics",
        "question": "The equation (p − 1)x² + 4x + 1 = 0 has equal roots when p equals:",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "correctAnswer": 1
      },
      {
        "id": 9,
        "subject": "Mathematics",
        "question": "The 12th term of an AP is 37 and its common difference is 3. Its first term is:",
        "options": [
          "1",
          "4",
          "7",
          "10"
        ],
        "correctAnswer": 1
      },
      {
        "id": 10,
        "subject": "Mathematics",
        "question": "How many terms of the AP 7, 11, 15, ... have a sum of 310?",
        "options": [
          "10",
          "11",
          "12",
          "13"
        ],
        "correctAnswer": 2
      },
      {
        "id": 11,
        "subject": "Mathematics",
        "question": "If the ratio of corresponding sides of two similar triangles is 3:5, the ratio of their areas is:",
        "options": [
          "3:5",
          "6:10",
          "9:25",
          "25:9"
        ],
        "correctAnswer": 2
      },
      {
        "id": 12,
        "subject": "Mathematics",
        "question": "In ∆ABC, DE ■ BC, AD:DB = 2:3. Then the ratio of area of ∆ADE to trapezium DBCE is:",
        "options": [
          "2:3",
          "4:21",
          "4:25",
          "3:5"
        ],
        "correctAnswer": 1
      },
      {
        "id": 13,
        "subject": "Mathematics",
        "question": "The distance between points (a, 0) and (0, a) is:",
        "options": [
          "a",
          "a√2",
          "2a",
          "a²"
        ],
        "correctAnswer": 1
      },
      {
        "id": 14,
        "subject": "Mathematics",
        "question": "The point dividing the segment joining (−2, 4) and (6, −8) internally in the ratio 1:3 is:",
        "options": [
          "(0, 1)",
          "(1, 0)",
          "(2, −2)",
          "(−1, 2)"
        ],
        "correctAnswer": 0
      },
      {
        "id": 15,
        "subject": "Mathematics",
        "question": "If tan θ = 3/4 for an acute angle, then (sin θ + cos θ)² equals:",
        "options": [
          "1",
          "49/25",
          "7/5",
          "25/49"
        ],
        "correctAnswer": 1
      },
      {
        "id": 16,
        "subject": "Mathematics",
        "question": "The value of (1 − cos²A)/sin²A, for an angle where the expression is defined, is:",
        "options": [
          "0",
          "1",
          "sin A",
          "cos A"
        ],
        "correctAnswer": 1
      },
      {
        "id": 17,
        "subject": "Mathematics",
        "question": "If sec θ + tan θ = 5, then sec θ − tan θ is:",
        "options": [
          "1/5",
          "1/10",
          "5",
          "25"
        ],
        "correctAnswer": 0
      },
      {
        "id": 18,
        "subject": "Mathematics",
        "question": "From the top of a 20 m building, the angle of depression of a car is 30°. The horizontal distance of the car from the building is:",
        "options": [
          "10√3 m",
          "20√3 m",
          "20 m",
          "40 m"
        ],
        "correctAnswer": 1
      },
      {
        "id": 19,
        "subject": "Mathematics",
        "question": "A tangent at point P of a circle with centre O makes an angle of:",
        "options": [
          "30° with OP",
          "45° with OP",
          "60° with OP",
          "90° with OP"
        ],
        "correctAnswer": 3
      },
      {
        "id": 20,
        "subject": "Mathematics",
        "question": "From an external point, two tangents to a circle are drawn. If one tangent is 8.5 cm, the other is:",
        "options": [
          "4.25 cm",
          "8.5 cm",
          "17 cm",
          "cannot be determined"
        ],
        "correctAnswer": 1
      },
      {
        "id": 21,
        "subject": "Mathematics",
        "question": "A wheel makes 500 revolutions to cover 1.1 km. Its radius is (use π = 22/7):",
        "options": [
          "35 cm",
          "70 cm",
          "28 cm",
          "14 cm"
        ],
        "correctAnswer": 0
      },
      {
        "id": 22,
        "subject": "Mathematics",
        "question": "A sector of radius 21 cm has arc length 11 cm. Its area is:",
        "options": [
          "110 cm²",
          "115.5 cm²",
          "121 cm²",
          "231 cm²"
        ],
        "correctAnswer": 1
      },
      {
        "id": 23,
        "subject": "Mathematics",
        "question": "A solid hemisphere of radius r is melted into a cone of the same radius. The height of the cone is:",
        "options": [
          "r",
          "2r",
          "4r/3",
          "3r/2"
        ],
        "correctAnswer": 2
      },
      {
        "id": 24,
        "subject": "Mathematics",
        "question": "A cylinder and a cone have equal base radius and equal height. The ratio of their volumes is:",
        "options": [
          "1:3",
          "2:3",
          "3:1",
          "1:1"
        ],
        "correctAnswer": 2
      },
      {
        "id": 25,
        "subject": "Mathematics",
        "question": "The median of a grouped distribution lies in the class whose cumulative frequency first exceeds:",
        "options": [
          "N/4",
          "N/2",
          "3N/4",
          "N"
        ],
        "correctAnswer": 1
      },
      {
        "id": 26,
        "subject": "Mathematics",
        "question": "If the mean of 10 observations is 18 and one observation 24 is replaced by 14, the new mean is:",
        "options": [
          "17",
          "18",
          "19",
          "20"
        ],
        "correctAnswer": 0
      },
      {
        "id": 27,
        "subject": "Mathematics",
        "question": "The empirical relation among mean, median and mode is:",
        "options": [
          "Mode = 3 Median − 2 Mean",
          "Mode = 2 Mean − 3 Median",
          "Mean = 3 Mode − 2 Median",
          "Median = 3 Mean − 2 Mode"
        ],
        "correctAnswer": 0
      },
      {
        "id": 28,
        "subject": "Mathematics",
        "question": "A number is selected at random from 1 to 30. The probability that it is a multiple of 4 or 5 is:",
        "options": [
          "1/3",
          "2/5",
          "7/15",
          "1/2"
        ],
        "correctAnswer": 2
      },
      {
        "id": 29,
        "subject": "Mathematics",
        "question": "Two coins are tossed together. The probability of getting at least one tail is:",
        "options": [
          "1/4",
          "1/2",
          "3/4",
          "1"
        ],
        "correctAnswer": 2
      },
      {
        "id": 30,
        "subject": "Mathematics",
        "question": "A bag contains 5 red, 3 blue and 2 green balls. One ball is drawn. The probability that it is not blue is:",
        "options": [
          "3/10",
          "1/2",
          "7/10",
          "4/5"
        ],
        "correctAnswer": 2
      },
      {
        "id": 31,
        "subject": "Mathematics",
        "question": "If the sum of two numbers is 18 and their product is 77, the positive difference between them is:",
        "options": [
          "2",
          "4",
          "6",
          "8"
        ],
        "correctAnswer": 1
      },
      {
        "id": 32,
        "subject": "Mathematics",
        "question": "The pair of equations 2x + 3y = 13 and 3x − 2y = 0 has solution:",
        "options": [
          "(2, 3)",
          "(3, 2)",
          "(1, 4)",
          "(4, 1)"
        ],
        "correctAnswer": 0
      },
      {
        "id": 33,
        "subject": "Mathematics",
        "question": "If one zero of 3x² + px − 4 is the reciprocal of the other, then p is:",
        "options": [
          "−1",
          "0",
          "1",
          "4"
        ],
        "correctAnswer": 1
      },
      {
        "id": 34,
        "subject": "Mathematics",
        "question": "The 5th term from the end of the AP 3, 8, 13, ..., 98 is:",
        "options": [
          "73",
          "78",
          "83",
          "88"
        ],
        "correctAnswer": 1
      },
      {
        "id": 35,
        "subject": "Mathematics",
        "question": "If the sides of two similar triangles are in ratio 4:7, and the smaller triangle has perimeter 36 cm, the larger perimeter is:",
        "options": [
          "49 cm",
          "56 cm",
          "63 cm",
          "72 cm"
        ],
        "correctAnswer": 2
      },
      {
        "id": 36,
        "subject": "Mathematics",
        "question": "The area of a triangle with vertices (0, 0), (6, 0) and (0, 4) is:",
        "options": [
          "10 sq units",
          "12 sq units",
          "20 sq units",
          "24 sq units"
        ],
        "correctAnswer": 1
      },
      {
        "id": 37,
        "subject": "Mathematics",
        "question": "If 2sin²θ = 1 for an acute angle θ, then θ equals:",
        "options": [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        "correctAnswer": 1
      },
      {
        "id": 38,
        "subject": "Mathematics",
        "question": "The length of an arc subtending 60° at the centre of a circle of radius 6 cm is:",
        "options": [
          "π cm",
          "2π cm",
          "3π cm",
          "6π cm"
        ],
        "correctAnswer": 1
      },
      {
        "id": 39,
        "subject": "Mathematics",
        "question": "A cone has slant height 13 cm and radius 5 cm. Its curved surface area is:",
        "options": [
          "50π cm²",
          "60π cm²",
          "65π cm²",
          "75π cm²"
        ],
        "correctAnswer": 2
      },
      {
        "id": 40,
        "subject": "Mathematics",
        "question": "If the probability of an event is 0.08, the probability of its complementary event is:",
        "options": [
          "0.08",
          "0.80",
          "0.90",
          "0.92"
        ],
        "correctAnswer": 3
      }
    ]
  },
  "science": {
    "test1": [
      {
        "id": 1,
        "subject": "Science",
        "question": "When ferrous sulphate crystals are heated, the solid residue formed is:",
        "options": [
          "FeO",
          "Fe■O■",
          "Fe■O■",
          "FeS"
        ],
        "correctAnswer": 1
      },
      {
        "id": 2,
        "subject": "Science",
        "question": "Which of the following reactions represents a displacement reaction?",
        "options": [
          "CaO + H■O → Ca(OH)■",
          "AgNO■ + NaCl → AgCl + NaNO■",
          "Zn + CuSO■ → ZnSO■ + Cu",
          "2H■ + O■ → 2H■O"
        ],
        "correctAnswer": 2
      },
      {
        "id": 3,
        "subject": "Science",
        "question": "In the reaction CuO + H■ → Cu + H■O, which substance is oxidised?",
        "options": [
          "CuO",
          "H■",
          "Cu",
          "H■O"
        ],
        "correctAnswer": 1
      },
      {
        "id": 4,
        "subject": "Science",
        "question": "A reaction in which heat is absorbed from the surroundings is called:",
        "options": [
          "Exothermic reaction",
          "Combination reaction",
          "Endothermic reaction",
          "Displacement reaction"
        ],
        "correctAnswer": 2
      },
      {
        "id": 5,
        "subject": "Science",
        "question": "A solution has a pH of 3. If it is diluted with water, its pH will:",
        "options": [
          "Decrease",
          "Increase towards 7",
          "Remain exactly 3",
          "Become zero"
        ],
        "correctAnswer": 1
      },
      {
        "id": 6,
        "subject": "Science",
        "question": "Which gas is released when dilute hydrochloric acid reacts with sodium carbonate?",
        "options": [
          "Hydrogen",
          "Oxygen",
          "Carbon dioxide",
          "Nitrogen"
        ],
        "correctAnswer": 2
      },
      {
        "id": 7,
        "subject": "Science",
        "question": "Plaster of Paris is chemically represented as:",
        "options": [
          "CaSO■·2H■O",
          "CaSO■·½H■O",
          "CaCO■",
          "CaOCl■"
        ],
        "correctAnswer": 1
      },
      {
        "id": 8,
        "subject": "Science",
        "question": "Which of the following salts is used for removing permanent hardness of water?",
        "options": [
          "Baking soda",
          "Washing soda",
          "Bleaching powder",
          "Common salt"
        ],
        "correctAnswer": 1
      },
      {
        "id": 9,
        "subject": "Science",
        "question": "Which metal is generally stored in kerosene because it reacts vigorously with air and water?",
        "options": [
          "Copper",
          "Iron",
          "Sodium",
          "Silver"
        ],
        "correctAnswer": 2
      },
      {
        "id": 10,
        "subject": "Science",
        "question": "Which of the following oxides is amphoteric?",
        "options": [
          "Na■O",
          "MgO",
          "Al■O■",
          "CO■"
        ],
        "correctAnswer": 2
      },
      {
        "id": 11,
        "subject": "Science",
        "question": "During the electrolytic refining of copper, pure copper is deposited at the:",
        "options": [
          "Anode",
          "Cathode",
          "Electrolyte surface",
          "Bottom of the container"
        ],
        "correctAnswer": 1
      },
      {
        "id": 12,
        "subject": "Science",
        "question": "Ionic compounds generally have high melting points because:",
        "options": [
          "They contain weak intermolecular forces.",
          "They have strong electrostatic forces between ions.",
          "They contain only neutral atoms.",
          "They are always soluble in water."
        ],
        "correctAnswer": 1
      },
      {
        "id": 13,
        "subject": "Science",
        "question": "Which of the following compounds belongs to the same homologous series as ethanol?",
        "options": [
          "Methanoic acid",
          "Propanol",
          "Ethene",
          "Ethanal"
        ],
        "correctAnswer": 1
      },
      {
        "id": 14,
        "subject": "Science",
        "question": "The functional group present in ethanoic acid is:",
        "options": [
          "–OH",
          "–CHO",
          "–COOH",
          "–CO–"
        ],
        "correctAnswer": 2
      },
      {
        "id": 15,
        "subject": "Science",
        "question": "Which reaction is used to convert unsaturated hydrocarbons into saturated hydrocarbons?",
        "options": [
          "Substitution",
          "Addition",
          "Oxidation",
          "Neutralisation"
        ],
        "correctAnswer": 1
      },
      {
        "id": 16,
        "subject": "Science",
        "question": "Soap is less effective in hard water because:",
        "options": [
          "It evaporates quickly.",
          "It forms insoluble salts with calcium and magnesium ions.",
          "It becomes acidic.",
          "It reacts with oxygen."
        ],
        "correctAnswer": 1
      },
      {
        "id": 17,
        "subject": "Science",
        "question": "Which part of the nephron is primarily responsible for ultrafiltration of blood?",
        "options": [
          "Loop of Henle",
          "Glomerulus",
          "Collecting duct",
          "Ureter"
        ],
        "correctAnswer": 1
      },
      {
        "id": 18,
        "subject": "Science",
        "question": "In human beings, the maximum absorption of digested food takes place in the:",
        "options": [
          "Stomach",
          "Large intestine",
          "Small intestine",
          "Oesophagus"
        ],
        "correctAnswer": 2
      },
      {
        "id": 19,
        "subject": "Science",
        "question": "During vigorous exercise, insufficient oxygen supply to muscle cells may result in the formation of:",
        "options": [
          "Ethanol and carbon dioxide",
          "Lactic acid",
          "Acetic acid",
          "Glucose"
        ],
        "correctAnswer": 1
      },
      {
        "id": 20,
        "subject": "Science",
        "question": "Which tissue transports food from leaves to other parts of a plant?",
        "options": [
          "Xylem",
          "Phloem",
          "Epidermis",
          "Meristem"
        ],
        "correctAnswer": 1
      },
      {
        "id": 21,
        "subject": "Science",
        "question": "Which part of the brain controls involuntary activities such as blood pressure and vomiting?",
        "options": [
          "Cerebrum",
          "Cerebellum",
          "Medulla",
          "Hypothalamus"
        ],
        "correctAnswer": 2
      },
      {
        "id": 22,
        "subject": "Science",
        "question": "The movement of a plant shoot towards light is called:",
        "options": [
          "Geotropism",
          "Hydrotropism",
          "Phototropism",
          "Chemotropism"
        ],
        "correctAnswer": 2
      },
      {
        "id": 23,
        "subject": "Science",
        "question": "Which hormone is responsible for lowering blood glucose levels?",
        "options": [
          "Adrenaline",
          "Thyroxine",
          "Insulin",
          "Growth hormone"
        ],
        "correctAnswer": 2
      },
      {
        "id": 24,
        "subject": "Science",
        "question": "The gap between two neurons through which nerve impulses are transmitted chemically is called:",
        "options": [
          "Axon",
          "Synapse",
          "Dendrite",
          "Receptor"
        ],
        "correctAnswer": 1
      },
      {
        "id": 25,
        "subject": "Science",
        "question": "Which method of reproduction is commonly used by Hydra?",
        "options": [
          "Binary fission",
          "Budding",
          "Fragmentation",
          "Spore formation"
        ],
        "correctAnswer": 1
      },
      {
        "id": 26,
        "subject": "Science",
        "question": "In human females, fertilisation normally takes place in the:",
        "options": [
          "Uterus",
          "Ovary",
          "Fallopian tube",
          "Cervix"
        ],
        "correctAnswer": 2
      },
      {
        "id": 27,
        "subject": "Science",
        "question": "Which contraceptive method also helps reduce the risk of sexually transmitted infections?",
        "options": [
          "Oral contraceptive pills",
          "Copper-T",
          "Condom",
          "Surgical sterilisation"
        ],
        "correctAnswer": 2
      },
      {
        "id": 28,
        "subject": "Science",
        "question": "The transfer of pollen grains from the anther to the stigma is called:",
        "options": [
          "Fertilisation",
          "Pollination",
          "Germination",
          "Implantation"
        ],
        "correctAnswer": 1
      },
      {
        "id": 29,
        "subject": "Science",
        "question": "If a pure tall pea plant (TT) is crossed with a pure dwarf pea plant (tt), the F■ generation will contain:",
        "options": [
          "All dwarf plants",
          "All tall plants",
          "50% tall and 50% dwarf",
          "75% tall and 25% dwarf"
        ],
        "correctAnswer": 1
      },
      {
        "id": 30,
        "subject": "Science",
        "question": "In humans, the sex of a child is determined by:",
        "options": [
          "The chromosome contributed by the mother only",
          "The chromosome contributed by the father",
          "Environmental temperature",
          "The mother's age"
        ],
        "correctAnswer": 1
      },
      {
        "id": 31,
        "subject": "Science",
        "question": "Which of the following is an acquired trait?",
        "options": [
          "Eye colour",
          "Natural hair texture",
          "Muscular development due to exercise",
          "Blood group"
        ],
        "correctAnswer": 2
      },
      {
        "id": 32,
        "subject": "Science",
        "question": "If two heterozygous tall pea plants (Tt × Tt) are crossed, the probability of obtaining a dwarf plant is:",
        "options": [
          "0%",
          "25%",
          "50%",
          "75%"
        ],
        "correctAnswer": 1
      },
      {
        "id": 33,
        "subject": "Science",
        "question": "An object is placed at the centre of curvature of a concave mirror. The image formed is:",
        "options": [
          "Virtual, erect and enlarged",
          "Real, inverted and same size",
          "Real, erect and diminished",
          "Virtual, inverted and same size"
        ],
        "correctAnswer": 1
      },
      {
        "id": 34,
        "subject": "Science",
        "question": "The power of a convex lens having focal length 25 cm is:",
        "options": [
          "+2 D",
          "+4 D",
          "−2 D",
          "−4 D"
        ],
        "correctAnswer": 1
      },
      {
        "id": 35,
        "subject": "Science",
        "question": "Two resistors of 6 Ω and 3 Ω are connected in parallel. Their equivalent resistance is:",
        "options": [
          "2 Ω",
          "3 Ω",
          "6 Ω",
          "9 Ω"
        ],
        "correctAnswer": 0
      },
      {
        "id": 36,
        "subject": "Science",
        "question": "An electric appliance operates at 220 V and draws a current of 2 A. Its power is:",
        "options": [
          "110 W",
          "220 W",
          "440 W",
          "880 W"
        ],
        "correctAnswer": 2
      },
      {
        "id": 37,
        "subject": "Science",
        "question": "The direction of magnetic field around a straight current-carrying conductor is determined by:",
        "options": [
          "Fleming's left-hand rule",
          "Fleming's right-hand rule",
          "Right-hand thumb rule",
          "Ohm's law"
        ],
        "correctAnswer": 2
      },
      {
        "id": 38,
        "subject": "Science",
        "question": "The magnetic field inside a long current-carrying solenoid is:",
        "options": [
          "Zero everywhere",
          "Nearly uniform",
          "Circular and non-uniform",
          "Always perpendicular to its axis"
        ],
        "correctAnswer": 1
      },
      {
        "id": 39,
        "subject": "Science",
        "question": "Which of the following is biodegradable?",
        "options": [
          "Plastic bottle",
          "Aluminium foil",
          "Vegetable peels",
          "Glass pieces"
        ],
        "correctAnswer": 2
      },
      {
        "id": 40,
        "subject": "Science",
        "question": "The ozone layer protects living organisms by absorbing most of the Sun's harmful:",
        "options": [
          "Infrared radiation",
          "Ultraviolet radiation",
          "Radio waves",
          "Visible light"
        ],
        "correctAnswer": 1
      }
    ],
    "test2": [
      {
        "id": 1,
        "subject": "Science",
        "question": "A student mixes aqueous solutions of lead nitrate and potassium iodide. The yellow solid formed is an example of:",
        "options": [
          "A neutralisation product",
          "A precipitate formed by double displacement",
          "A gas evolved in a redox reaction",
          "A soluble salt"
        ],
        "correctAnswer": 1
      },
      {
        "id": 2,
        "subject": "Science",
        "question": "A reaction in which oxidation and reduction occur simultaneously is called:",
        "options": [
          "Combination reaction",
          "Thermal decomposition",
          "Redox reaction",
          "Displacement reaction"
        ],
        "correctAnswer": 2
      },
      {
        "id": 3,
        "subject": "Science",
        "question": "Which observation most clearly indicates that a chemical change has occurred when copper powder is heated in air?",
        "options": [
          "The powder turns black",
          "The powder melts into a liquid",
          "Its mass becomes zero",
          "It changes into a gas"
        ],
        "correctAnswer": 0
      },
      {
        "id": 4,
        "subject": "Science",
        "question": "A solution turns blue litmus red and reacts with a metal to release a gas. The gas is most likely:",
        "options": [
          "Oxygen",
          "Hydrogen",
          "Carbon dioxide",
          "Nitrogen"
        ],
        "correctAnswer": 1
      },
      {
        "id": 5,
        "subject": "Science",
        "question": "A solution has pH 3. It is diluted with a large amount of water. Its pH will generally:",
        "options": [
          "Decrease towards 1",
          "Remain exactly 3",
          "Increase towards 7",
          "Become 14"
        ],
        "correctAnswer": 2
      },
      {
        "id": 6,
        "subject": "Science",
        "question": "Which salt is commonly used to remove permanent hardness of water?",
        "options": [
          "Sodium carbonate",
          "Sodium chloride",
          "Calcium sulphate",
          "Copper sulphate"
        ],
        "correctAnswer": 0
      },
      {
        "id": 7,
        "subject": "Science",
        "question": "An element X forms an oxide X■O■. The usual valency of X is:",
        "options": [
          "1",
          "2",
          "3",
          "6"
        ],
        "correctAnswer": 2
      },
      {
        "id": 8,
        "subject": "Science",
        "question": "Which property makes graphite suitable for use as an electrode?",
        "options": [
          "It is extremely hard",
          "It conducts electricity",
          "It dissolves in water",
          "It is a good thermal insulator"
        ],
        "correctAnswer": 1
      },
      {
        "id": 9,
        "subject": "Science",
        "question": "An organic compound has the formula C■H■. It belongs to which homologous series?",
        "options": [
          "Alkanes",
          "Alkynes",
          "Alkenes",
          "Alcohols"
        ],
        "correctAnswer": 2
      },
      {
        "id": 10,
        "subject": "Science",
        "question": "The conversion of ethanol into ethanoic acid is an example of:",
        "options": [
          "Oxidation",
          "Addition",
          "Substitution",
          "Neutralisation"
        ],
        "correctAnswer": 0
      },
      {
        "id": 11,
        "subject": "Science",
        "question": "Which part of the human digestive system absorbs most digested nutrients?",
        "options": [
          "Stomach",
          "Small intestine",
          "Large intestine",
          "Oesophagus"
        ],
        "correctAnswer": 1
      },
      {
        "id": 12,
        "subject": "Science",
        "question": "In human beings, the filtration of blood to form urine takes place in the:",
        "options": [
          "Alveoli",
          "Nephrons",
          "Villi",
          "Neurons"
        ],
        "correctAnswer": 1
      },
      {
        "id": 13,
        "subject": "Science",
        "question": "Which feature of alveoli makes gas exchange efficient?",
        "options": [
          "Thick muscular walls",
          "Small surface area",
          "Large surface area and thin walls",
          "Absence of blood capillaries"
        ],
        "correctAnswer": 2
      },
      {
        "id": 14,
        "subject": "Science",
        "question": "During vigorous exercise, muscle cells may produce:",
        "options": [
          "Ethanol and carbon dioxide",
          "Lactic acid",
          "Oxygen and water",
          "Starch"
        ],
        "correctAnswer": 1
      },
      {
        "id": 15,
        "subject": "Science",
        "question": "Which plant hormone is mainly associated with cell elongation and bending towards light?",
        "options": [
          "Auxin",
          "Insulin",
          "Adrenaline",
          "Thyroxine"
        ],
        "correctAnswer": 0
      },
      {
        "id": 16,
        "subject": "Science",
        "question": "A person’s blood glucose level is regulated mainly by:",
        "options": [
          "Thyroxine",
          "Insulin",
          "Oestrogen",
          "Growth hormone"
        ],
        "correctAnswer": 1
      },
      {
        "id": 17,
        "subject": "Science",
        "question": "The gap between two neurons is called the:",
        "options": [
          "Axon",
          "Synapse",
          "Dendrite",
          "Receptor"
        ],
        "correctAnswer": 1
      },
      {
        "id": 18,
        "subject": "Science",
        "question": "Which method of reproduction in plants involves the transfer of pollen grains to the stigma?",
        "options": [
          "Fertilisation",
          "Pollination",
          "Germination",
          "Budding"
        ],
        "correctAnswer": 1
      },
      {
        "id": 19,
        "subject": "Science",
        "question": "In humans, fertilisation normally takes place in the:",
        "options": [
          "Uterus",
          "Ovary",
          "Oviduct (fallopian tube)",
          "Cervix"
        ],
        "correctAnswer": 2
      },
      {
        "id": 20,
        "subject": "Science",
        "question": "If a tall pea plant (Tt) is crossed with a dwarf plant (tt), what fraction of offspring is expected to be dwarf?",
        "options": [
          "All",
          "One-half",
          "One-fourth",
          "None"
        ],
        "correctAnswer": 1
      },
      {
        "id": 21,
        "subject": "Science",
        "question": "The sex of a human child is genetically determined by the:",
        "options": [
          "Mother’s ovum alone",
          "Father’s sperm carrying X or Y chromosome",
          "Nutrition of the mother",
          "Blood group of the parents"
        ],
        "correctAnswer": 1
      },
      {
        "id": 22,
        "subject": "Science",
        "question": "A ray passing through the optical centre of a thin convex lens:",
        "options": [
          "Bends towards the principal axis",
          "Bends away from the principal axis",
          "Passes undeviated",
          "Is reflected backwards"
        ],
        "correctAnswer": 2
      },
      {
        "id": 23,
        "subject": "Science",
        "question": "An object is placed at 2F■ of a convex lens. The image is formed:",
        "options": [
          "At F■, diminished",
          "At 2F■, same size",
          "At infinity, enlarged",
          "Between F■ and 2F■, virtual"
        ],
        "correctAnswer": 1
      },
      {
        "id": 24,
        "subject": "Science",
        "question": "The power of a lens of focal length −0.5 m is:",
        "options": [
          "+2 D",
          "−2 D",
          "+0.5 D",
          "−0.5 D"
        ],
        "correctAnswer": 1
      },
      {
        "id": 25,
        "subject": "Science",
        "question": "A student can see nearby objects clearly but distant objects appear blurred. The defect is:",
        "options": [
          "Hypermetropia",
          "Myopia",
          "Presbyopia",
          "Cataract"
        ],
        "correctAnswer": 1
      },
      {
        "id": 26,
        "subject": "Science",
        "question": "The sky appears blue mainly due to:",
        "options": [
          "Reflection by oceans",
          "Dispersion by water droplets",
          "Scattering of shorter wavelengths of sunlight",
          "Absorption of blue light by air"
        ],
        "correctAnswer": 2
      },
      {
        "id": 27,
        "subject": "Science",
        "question": "A wire of resistance R is stretched to twice its original length without changing its volume. Its new resistance is:",
        "options": [
          "R/2",
          "2R",
          "4R",
          "8R"
        ],
        "correctAnswer": 2
      },
      {
        "id": 28,
        "subject": "Science",
        "question": "Three resistors of 2 Ω, 3 Ω and 6 Ω are connected in parallel. Their equivalent resistance is:",
        "options": [
          "1 Ω",
          "2 Ω",
          "3 Ω",
          "11 Ω"
        ],
        "correctAnswer": 0
      },
      {
        "id": 29,
        "subject": "Science",
        "question": "An electric appliance is rated 220 V, 1100 W. The current drawn at its rated voltage is:",
        "options": [
          "2 A",
          "5 A",
          "10 A",
          "22 A"
        ],
        "correctAnswer": 1
      },
      {
        "id": 30,
        "subject": "Science",
        "question": "A 100 W bulb is used for 5 hours. The electrical energy consumed is:",
        "options": [
          "0.2 kWh",
          "0.5 kWh",
          "2 kWh",
          "5 kWh"
        ],
        "correctAnswer": 1
      },
      {
        "id": 31,
        "subject": "Science",
        "question": "The magnetic field at the centre of a circular current-carrying coil becomes stronger if:",
        "options": [
          "Current is reduced",
          "Number of turns is increased",
          "Radius is increased greatly",
          "The coil is disconnected"
        ],
        "correctAnswer": 1
      },
      {
        "id": 32,
        "subject": "Science",
        "question": "A current-carrying conductor placed in a magnetic field experiences a force. The direction of this force is given by:",
        "options": [
          "Right-hand thumb rule",
          "Fleming’s left-hand rule",
          "Fleming’s right-hand rule",
          "Ohm’s law"
        ],
        "correctAnswer": 1
      },
      {
        "id": 33,
        "subject": "Science",
        "question": "In a domestic electric circuit, the earth wire is connected to the:",
        "options": [
          "Metallic body of the appliance",
          "Live terminal only",
          "Neutral terminal only",
          "Fuse element"
        ],
        "correctAnswer": 0
      },
      {
        "id": 34,
        "subject": "Science",
        "question": "Which practice best reduces the risk of overloading in a household circuit?",
        "options": [
          "Connecting many high-power devices to one socket",
          "Using correctly rated wiring and separate circuits for heavy loads",
          "Replacing a fuse with thick wire",
          "Removing the earth connection"
        ],
        "correctAnswer": 1
      },
      {
        "id": 35,
        "subject": "Science",
        "question": "Which trophic level generally receives the greatest amount of energy in a food chain?",
        "options": [
          "Primary consumers",
          "Secondary consumers",
          "Producers",
          "Top carnivores"
        ],
        "correctAnswer": 2
      },
      {
        "id": 36,
        "subject": "Science",
        "question": "If decomposers were removed from an ecosystem, which process would be most directly affected?",
        "options": [
          "Photosynthesis",
          "Recycling of nutrients",
          "Sunlight absorption",
          "Pollination"
        ],
        "correctAnswer": 1
      },
      {
        "id": 37,
        "subject": "Science",
        "question": "Which of the following is an example of a non-biodegradable pollutant?",
        "options": [
          "Paper",
          "Cotton cloth",
          "Fruit peel",
          "Polythene"
        ],
        "correctAnswer": 3
      },
      {
        "id": 38,
        "subject": "Science",
        "question": "The ozone layer is depleted mainly by compounds that release:",
        "options": [
          "Chlorine radicals",
          "Oxygen molecules",
          "Nitrogen gas",
          "Water vapour"
        ],
        "correctAnswer": 0
      },
      {
        "id": 39,
        "subject": "Science",
        "question": "A convex mirror is preferred as a rear-view mirror because it:",
        "options": [
          "Forms enlarged real images",
          "Provides a wider field of view",
          "Always forms inverted images",
          "Has a very short focal length"
        ],
        "correctAnswer": 1
      },
      {
        "id": 40,
        "subject": "Science",
        "question": "When a current of 0.5 A flows through a conductor for 2 minutes, the charge passing through it is:",
        "options": [
          "30 C",
          "60 C",
          "120 C",
          "240 C"
        ],
        "correctAnswer": 1
      }
    ]
  },
  "english": {
    "test1": [
      {
        "id": 1,
        "subject": "English",
        "question": "According to the passage, success is primarily the result of:",
        "options": [
          "Extraordinary talent alone",
          "Consistent effort and self-discipline",
          "Favourable circumstances",
          "Luck and opportunities"
        ],
        "correctAnswer": 1
      },
      {
        "id": 2,
        "subject": "English",
        "question": "How do successful people view setbacks?",
        "options": [
          "As permanent obstacles",
          "As signs of weakness",
          "As opportunities to improve",
          "As reasons to change their goals"
        ],
        "correctAnswer": 2
      },
      {
        "id": 3,
        "subject": "English",
        "question": "The phrase \"overnight\" in the passage suggests:",
        "options": [
          "During the night",
          "Without preparation",
          "Very quickly",
          "After sleeping"
        ],
        "correctAnswer": 2
      },
      {
        "id": 4,
        "subject": "English",
        "question": "Which quality is essential for meaningful achievement?",
        "options": [
          "Impatience",
          "Persistence",
          "Carelessness",
          "Overconfidence"
        ],
        "correctAnswer": 1
      },
      {
        "id": 5,
        "subject": "English",
        "question": "Choose the most suitable title for the passage.",
        "options": [
          "The Power of Luck",
          "The Secret of Instant Success",
          "The Importance of Consistent Effort",
          "The Problem of Failure"
        ],
        "correctAnswer": 2
      },
      {
        "id": 6,
        "subject": "English",
        "question": "Neither the students nor their teacher _____ aware of the sudden change in the examination schedule.",
        "options": [
          "were",
          "are",
          "was",
          "have been"
        ],
        "correctAnswer": 2
      },
      {
        "id": 7,
        "subject": "English",
        "question": "Choose the correct reported speech: He said, \"I have been preparing for the examination for two months.\"",
        "options": [
          "He said that he has been preparing for the examination for two months.",
          "He said that he had been preparing for the examination for two months.",
          "He said that I had prepared for the examination for two months.",
          "He said that he was preparing for the examination for two months."
        ],
        "correctAnswer": 1
      },
      {
        "id": 8,
        "subject": "English",
        "question": "If she _____ harder, she would have secured a higher position.",
        "options": [
          "studies",
          "studied",
          "had studied",
          "has studied"
        ],
        "correctAnswer": 2
      },
      {
        "id": 9,
        "subject": "English",
        "question": "Identify the error: \"Each of the participants have submitted their projects.\"",
        "options": [
          "Each of",
          "The participants",
          "Have submitted",
          "Their projects"
        ],
        "correctAnswer": 2
      },
      {
        "id": 10,
        "subject": "English",
        "question": "Choose the correct passive voice: \"Who wrote this remarkable poem?\"",
        "options": [
          "By whom was this remarkable poem written?",
          "By whom this remarkable poem was written?",
          "Who was this remarkable poem written?",
          "By whom is this remarkable poem written?"
        ],
        "correctAnswer": 0
      },
      {
        "id": 11,
        "subject": "English",
        "question": "The principal asked the students _____ they had completed their assignments.",
        "options": [
          "that",
          "whether",
          "what",
          "unless"
        ],
        "correctAnswer": 1
      },
      {
        "id": 12,
        "subject": "English",
        "question": "You _____ have informed the authorities earlier; the situation could have been handled better.",
        "options": [
          "can",
          "may",
          "should",
          "might"
        ],
        "correctAnswer": 2
      },
      {
        "id": 13,
        "subject": "English",
        "question": "No sooner _____ the bell rung than the students rushed out.",
        "options": [
          "did",
          "had",
          "has",
          "was"
        ],
        "correctAnswer": 1
      },
      {
        "id": 14,
        "subject": "English",
        "question": "Identify the correctly punctuated sentence.",
        "options": [
          "\"Where are you going\"? asked the teacher.",
          "\"Where are you going?\" asked the teacher.",
          "Where are you going? \"asked the teacher.\"",
          "\"Where are you going, asked the teacher?\""
        ],
        "correctAnswer": 1
      },
      {
        "id": 15,
        "subject": "English",
        "question": "The number of students participating in the competition _____ increased significantly.",
        "options": [
          "have",
          "are",
          "has",
          "were"
        ],
        "correctAnswer": 2
      },
      {
        "id": 16,
        "subject": "English",
        "question": "In A Letter to God, Lencho's faith in God is best described as:",
        "options": [
          "Conditional and doubtful",
          "Unwavering and absolute",
          "Temporary and weak",
          "Based on scientific reasoning"
        ],
        "correctAnswer": 1
      },
      {
        "id": 17,
        "subject": "English",
        "question": "What does the postmaster's decision to collect money for Lencho reveal?",
        "options": [
          "His desire for personal recognition",
          "His kindness and respect for faith",
          "His fear of losing his job",
          "His dislike of Lencho"
        ],
        "correctAnswer": 1
      },
      {
        "id": 18,
        "subject": "English",
        "question": "In Nelson Mandela: Long Walk to Freedom, Mandela describes courage as:",
        "options": [
          "Absence of fear",
          "Victory over others",
          "Triumph over fear",
          "Avoidance of danger"
        ],
        "correctAnswer": 2
      },
      {
        "id": 19,
        "subject": "English",
        "question": "What does the young seagull finally realise in His First Flight?",
        "options": [
          "Flying is impossible without help.",
          "His family will always feed him.",
          "He can fly when he overcomes his fear.",
          "He should remain on the ledge."
        ],
        "correctAnswer": 2
      },
      {
        "id": 20,
        "subject": "English",
        "question": "In The Black Aeroplane, the mysterious pilot most likely represents:",
        "options": [
          "A scientific experiment",
          "An unexplained and mysterious force",
          "A military officer",
          "A weather researcher"
        ],
        "correctAnswer": 1
      },
      {
        "id": 21,
        "subject": "English",
        "question": "What does Anne's diary writing primarily provide her?",
        "options": [
          "A way to avoid education",
          "Emotional expression and reflection",
          "A method to become famous",
          "A way to criticise all teachers"
        ],
        "correctAnswer": 1
      },
      {
        "id": 22,
        "subject": "English",
        "question": "In The Hundred Dresses, Wanda's story primarily highlights:",
        "options": [
          "The importance of wealth",
          "The harmful effects of prejudice and bullying",
          "The value of competition",
          "The importance of fashionable clothes"
        ],
        "correctAnswer": 1
      },
      {
        "id": 23,
        "subject": "English",
        "question": "What does Valli's journey in Madam Rides the Bus symbolise?",
        "options": [
          "Her desire to escape education",
          "Her growing independence and curiosity",
          "Her rejection of family values",
          "Her interest in business"
        ],
        "correctAnswer": 1
      },
      {
        "id": 24,
        "subject": "English",
        "question": "In The Sermon at Benares, Buddha teaches that:",
        "options": [
          "Wealth eliminates suffering.",
          "Death is an unavoidable part of human existence.",
          "Grief should always be expressed publicly.",
          "Life is completely free from suffering."
        ],
        "correctAnswer": 1
      },
      {
        "id": 25,
        "subject": "English",
        "question": "What makes the young lawyer in The Proposal unusual?",
        "options": [
          "He refuses to marry.",
          "He is more concerned with arguments than the purpose of his visit.",
          "He dislikes property.",
          "He wants to leave the village permanently."
        ],
        "correctAnswer": 1
      },
      {
        "id": 26,
        "subject": "English",
        "question": "In the poem Fire and Ice, fire symbolises:",
        "options": [
          "Hatred and destruction",
          "Desire and uncontrolled passion",
          "Peace and forgiveness",
          "Wisdom and knowledge"
        ],
        "correctAnswer": 1
      },
      {
        "id": 27,
        "subject": "English",
        "question": "What is the significance of the tiger's movement in the cage in A Tiger in the Zoo?",
        "options": [
          "It shows his happiness.",
          "It reflects his frustration and loss of freedom.",
          "It suggests he is tired.",
          "It shows his affection for visitors."
        ],
        "correctAnswer": 1
      },
      {
        "id": 28,
        "subject": "English",
        "question": "In The Ball Poem, the loss of the ball teaches the boy about:",
        "options": [
          "Material success",
          "Responsibility and accepting loss",
          "The importance of sports",
          "Financial management"
        ],
        "correctAnswer": 1
      },
      {
        "id": 29,
        "subject": "English",
        "question": "In Amanda!, the repeated instructions mainly reveal:",
        "options": [
          "Amanda's excitement",
          "The conflict between parental expectations and a child's desire for freedom",
          "Amanda's interest in studies",
          "Her dislike of imagination"
        ],
        "correctAnswer": 1
      },
      {
        "id": 30,
        "subject": "English",
        "question": "What is the central idea of The Trees by Adrienne Rich?",
        "options": [
          "The importance of urban development",
          "Nature's desire for freedom from confinement",
          "The beauty of artificial gardens",
          "The destruction of forests for agriculture"
        ],
        "correctAnswer": 1
      },
      {
        "id": 31,
        "subject": "English",
        "question": "Why did Tricki become ill in A Triumph of Surgery?",
        "options": [
          "Due to a serious infection",
          "Due to overfeeding and lack of exercise",
          "Due to an accident",
          "Due to a change in weather"
        ],
        "correctAnswer": 1
      },
      {
        "id": 32,
        "subject": "English",
        "question": "In The Thief's Story, what ultimately influences Hari Singh to return to Anil?",
        "options": [
          "Fear of punishment",
          "His desire for more money",
          "Anil's trust and kindness",
          "Pressure from the police"
        ],
        "correctAnswer": 2
      },
      {
        "id": 33,
        "subject": "English",
        "question": "Why did Griffin become a lawless person in Footprints Without Feet?",
        "options": [
          "He wanted to help society.",
          "He misused his scientific discovery for selfish purposes.",
          "He wanted to become a teacher.",
          "He was forced to leave science."
        ],
        "correctAnswer": 1
      },
      {
        "id": 34,
        "subject": "English",
        "question": "What does Ausable's clever handling of Max in The Midnight Visitor demonstrate?",
        "options": [
          "Physical strength is more important than intelligence.",
          "Presence of mind can overcome difficult situations.",
          "Spies should always carry weapons.",
          "Fear is unavoidable in dangerous situations."
        ],
        "correctAnswer": 1
      },
      {
        "id": 35,
        "subject": "English",
        "question": "In The Necklace, Mathilde's tragedy is mainly caused by:",
        "options": [
          "Her generosity",
          "Her ambition to become a teacher",
          "Her dissatisfaction and desire for social status",
          "Her husband's dishonesty"
        ],
        "correctAnswer": 2
      },
      {
        "id": 36,
        "subject": "English",
        "question": "Choose the synonym of \"Reluctant\".",
        "options": [
          "Willing",
          "Unwilling",
          "Enthusiastic",
          "Confident"
        ],
        "correctAnswer": 1
      },
      {
        "id": 37,
        "subject": "English",
        "question": "Identify the figure of speech: \"The wind whispered through the trees.\"",
        "options": [
          "Simile",
          "Metaphor",
          "Personification",
          "Hyperbole"
        ],
        "correctAnswer": 2
      },
      {
        "id": 38,
        "subject": "English",
        "question": "Choose the antonym of \"Optimistic\".",
        "options": [
          "Hopeful",
          "Positive",
          "Pessimistic",
          "Confident"
        ],
        "correctAnswer": 2
      },
      {
        "id": 39,
        "subject": "English",
        "question": "Identify the figure of speech: \"I wandered lonely as a cloud.\"",
        "options": [
          "Metaphor",
          "Simile",
          "Alliteration",
          "Oxymoron"
        ],
        "correctAnswer": 1
      },
      {
        "id": 40,
        "subject": "English",
        "question": "Choose the correct meaning of the idiom \"To burn the midnight oil\".",
        "options": [
          "To waste electricity",
          "To work or study late into the night",
          "To celebrate an occasion",
          "To sleep very late"
        ],
        "correctAnswer": 1
      }
    ],
    "test2": [
      {
        "id": 1,
        "subject": "English",
        "question": "A town introduced rooftop gardens to reduce heat. Within two summers, participating buildings recorded cooler indoor temperatures, while residents also reported more birds and butterflies. The project required initial investment, but maintenance costs fell when residents shared responsibilities. Which conclusion is best supported?",
        "options": [
          "Rooftop gardens eliminate the need for air-conditioning in every building.",
          "Shared responsibility can make an environmental project more sustainable.",
          "The project succeeded only because it attracted tourists.",
          "Biodiversity increases only in rural areas."
        ],
        "correctAnswer": 1
      },
      {
        "id": 2,
        "subject": "English",
        "question": "In the passage, the phrase “initial investment” most nearly means:",
        "options": [
          "Money or effort spent at the beginning",
          "Profit earned every month",
          "A government penalty",
          "A temporary failure"
        ],
        "correctAnswer": 0
      },
      {
        "id": 3,
        "subject": "English",
        "question": "Which additional evidence would most strengthen the claim that rooftop gardens reduce urban heat?",
        "options": [
          "A list of the buildings’ paint colours",
          "A survey of residents’ favourite flowers",
          "Temperature readings from similar buildings with and without gardens",
          "The number of visitors to the town library"
        ],
        "correctAnswer": 2
      },
      {
        "id": 4,
        "subject": "English",
        "question": "The tone of the passage is best described as:",
        "options": [
          "Sarcastic and dismissive",
          "Angry and argumentative",
          "Fearful and uncertain",
          "Informative and cautiously positive"
        ],
        "correctAnswer": 3
      },
      {
        "id": 5,
        "subject": "English",
        "question": "Which title best captures the central idea?",
        "options": [
          "A Shared Green Solution for Cities",
          "Why Buildings Should Be Taller",
          "The End of Urban Wildlife",
          "A History of City Transport"
        ],
        "correctAnswer": 0
      },
      {
        "id": 6,
        "subject": "English",
        "question": "Choose the correct verb: The committee, along with its chairperson, _____ submitted the final report.",
        "options": [
          "have",
          "has",
          "are",
          "were"
        ],
        "correctAnswer": 1
      },
      {
        "id": 7,
        "subject": "English",
        "question": "Choose the correct option: By the time we reached the auditorium, the programme _____.",
        "options": [
          "begins",
          "has begun",
          "had begun",
          "will begin"
        ],
        "correctAnswer": 2
      },
      {
        "id": 8,
        "subject": "English",
        "question": "Select the correct reported speech: Riya said to me, “Please lend me your notes.”",
        "options": [
          "Riya told me please lend her my notes.",
          "Riya asked me that I lend her notes.",
          "Riya said me to lend her notes.",
          "Riya requested me to lend her my notes."
        ],
        "correctAnswer": 3
      },
      {
        "id": 9,
        "subject": "English",
        "question": "Choose the correct question tag: Let us begin the discussion, _____?",
        "options": [
          "shall we",
          "will you",
          "do we",
          "aren’t we"
        ],
        "correctAnswer": 0
      },
      {
        "id": 10,
        "subject": "English",
        "question": "Identify the sentence with correct subject–verb agreement.",
        "options": [
          "The list of items are on the desk.",
          "Neither of the answers is satisfactory.",
          "Each student have a library card.",
          "The news are encouraging."
        ],
        "correctAnswer": 1
      },
      {
        "id": 11,
        "subject": "English",
        "question": "Choose the correct modal: You _____ wear a helmet while riding a bicycle; it is essential for safety.",
        "options": [
          "might",
          "could",
          "must",
          "would"
        ],
        "correctAnswer": 2
      },
      {
        "id": 12,
        "subject": "English",
        "question": "Fill in the blank with the correct determiner: There is _____ evidence to support the claim, so further study is needed.",
        "options": [
          "many",
          "few",
          "several",
          "little"
        ],
        "correctAnswer": 3
      },
      {
        "id": 13,
        "subject": "English",
        "question": "Choose the correct passive form: “The volunteers will distribute the certificates.”",
        "options": [
          "The certificates will be distributed by the volunteers.",
          "The certificates are distributed by the volunteers.",
          "The certificates have distributed by the volunteers.",
          "The certificates will distribute by the volunteers."
        ],
        "correctAnswer": 0
      },
      {
        "id": 14,
        "subject": "English",
        "question": "Choose the correct option: Hardly had the match started _____ it began to rain.",
        "options": [
          "then",
          "when",
          "than",
          "while"
        ],
        "correctAnswer": 1
      },
      {
        "id": 15,
        "subject": "English",
        "question": "Select the correctly edited sentence: “She is senior than me in the organisation.”",
        "options": [
          "She is senior from me in the organisation.",
          "She is more senior to me in the organisation.",
          "She is senior to me in the organisation.",
          "She is senior over me in the organisation."
        ],
        "correctAnswer": 2
      },
      {
        "id": 16,
        "subject": "English",
        "question": "Choose the correct reported question: The teacher asked, “Why are you late?”",
        "options": [
          "The teacher asked why was I late.",
          "The teacher asked why am I late.",
          "The teacher asked that why I was late.",
          "The teacher asked why I was late."
        ],
        "correctAnswer": 3
      },
      {
        "id": 17,
        "subject": "English",
        "question": "Choose the correct preposition: The success of the plan depends _____ everyone’s cooperation.",
        "options": [
          "on",
          "at",
          "for",
          "with"
        ],
        "correctAnswer": 0
      },
      {
        "id": 18,
        "subject": "English",
        "question": "Identify the error: “One of my friend has qualified for the scholarship.”",
        "options": [
          "One of",
          "my friend",
          "has qualified",
          "for the scholarship"
        ],
        "correctAnswer": 1
      },
      {
        "id": 19,
        "subject": "English",
        "question": "Choose the correct verb form: If the instructions had been clearer, we _____ the mistake.",
        "options": [
          "will avoid",
          "would avoid",
          "would have avoided",
          "had avoided"
        ],
        "correctAnswer": 2
      },
      {
        "id": 20,
        "subject": "English",
        "question": "In “A Letter to God”, Lencho’s reaction to the money he receives reveals primarily his:",
        "options": [
          "understanding of the postal system",
          "gratitude towards the postmaster",
          "doubt about the existence of God",
          "unquestioning faith in God and suspicion of people"
        ],
        "correctAnswer": 3
      },
      {
        "id": 21,
        "subject": "English",
        "question": "In “Nelson Mandela: Long Walk to Freedom”, the idea of courage is presented as:",
        "options": [
          "triumph over fear rather than absence of fear",
          "never feeling afraid",
          "winning every argument",
          "avoiding responsibility"
        ],
        "correctAnswer": 0
      },
      {
        "id": 22,
        "subject": "English",
        "question": "In “Two Stories about Flying”, the young seagull finally flies because:",
        "options": [
          "his siblings carry him",
          "hunger and his mother’s encouragement push him to try",
          "he is forced into the sea by a storm",
          "he copies a human pilot"
        ],
        "correctAnswer": 1
      },
      {
        "id": 23,
        "subject": "English",
        "question": "In “From the Diary of Anne Frank”, Anne’s decision to write a diary is linked to:",
        "options": [
          "her wish to become famous",
          "a school assignment only",
          "her need for a true friend and an outlet for thoughts",
          "her dislike of reading"
        ],
        "correctAnswer": 2
      },
      {
        "id": 24,
        "subject": "English",
        "question": "In “Mijbil the Otter”, the narrator’s bond with Mij develops through:",
        "options": [
          "patient observation and shared experiences",
          "strict training and punishment",
          "keeping the animal isolated",
          "teaching it to perform tricks for money"
        ],
        "correctAnswer": 0
      },
      {
        "id": 25,
        "subject": "English",
        "question": "In “Madam Rides the Bus”, Valli’s journey is significant because it reflects her:",
        "options": [
          "desire to escape school permanently",
          "curiosity, independence and growing awareness",
          "wish to become a bus conductor",
          "fear of travelling alone"
        ],
        "correctAnswer": 1
      },
      {
        "id": 26,
        "subject": "English",
        "question": "In “The Sermon at Benares”, Kisa Gotami’s understanding develops when she:",
        "options": [
          "finds a medicine that restores life",
          "is promised wealth",
          "realises that death is universal",
          "decides to leave the town"
        ],
        "correctAnswer": 2
      },
      {
        "id": 27,
        "subject": "English",
        "question": "In “The Proposal”, the repeated arguments between Lomov and Natalya mainly create:",
        "options": [
          "a tragic atmosphere",
          "a serious political debate",
          "a mystery about the estate",
          "comedy through petty disputes and exaggerated reactions"
        ],
        "correctAnswer": 3
      },
      {
        "id": 28,
        "subject": "English",
        "question": "In “Dust of Snow”, the small incident changes the poet’s:",
        "options": [
          "mood from sadness to renewed hope",
          "opinion about winter forever",
          "attitude towards animals",
          "decision to leave the forest"
        ],
        "correctAnswer": 0
      },
      {
        "id": 29,
        "subject": "English",
        "question": "In “Fire and Ice”, the poet uses fire and ice as symbols of:",
        "options": [
          "weather conditions only",
          "destructive human emotions such as desire and hatred",
          "two seasons of the year",
          "scientific elements"
        ],
        "correctAnswer": 1
      },
      {
        "id": 30,
        "subject": "English",
        "question": "In “A Tiger in the Zoo”, the contrast between the cage and the jungle highlights:",
        "options": [
          "the tiger’s love of visitors",
          "the benefits of captivity",
          "the loss of freedom and natural habitat",
          "the danger of forests"
        ],
        "correctAnswer": 2
      },
      {
        "id": 31,
        "subject": "English",
        "question": "In “The Making of a Scientist”, Richard Ebright’s achievements are connected most strongly with:",
        "options": [
          "curiosity, careful observation and persistent research",
          "memorising facts without experiments",
          "avoiding competitions",
          "working without guidance or interest"
        ],
        "correctAnswer": 0
      },
      {
        "id": 32,
        "subject": "English",
        "question": "In “The Necklace”, the irony at the end arises because:",
        "options": [
          "Mathilde becomes wealthy",
          "the necklace she replaced was imitation jewellery",
          "her friend had lost the original necklace",
          "the borrowed necklace was never returned"
        ],
        "correctAnswer": 1
      },
      {
        "id": 33,
        "subject": "English",
        "question": "In “Bholi”, education becomes transformative because it gives Bholi:",
        "options": [
          "wealth and social status",
          "a chance to travel abroad",
          "confidence and the ability to speak for herself",
          "a reason to reject all learning"
        ],
        "correctAnswer": 2
      },
      {
        "id": 34,
        "subject": "English",
        "question": "In “The Book That Saved the Earth”, the Martians misinterpret nursery rhymes because they:",
        "options": [
          "are familiar with Earth’s culture",
          "have studied human history carefully",
          "understand the language perfectly",
          "lack the context to understand ordinary Earth references"
        ],
        "correctAnswer": 3
      },
      {
        "id": 35,
        "subject": "English",
        "question": "Which pair is correctly matched?",
        "options": [
          "Ebright — scientific curiosity; Bholi — self-confidence through education",
          "Horace Danby — honest detective; Matilda — wealthy heiress",
          "Tricki — wild animal; Griffin — schoolteacher",
          "Ausable — nervous spy; Hari Singh — police officer"
        ],
        "correctAnswer": 0
      },
      {
        "id": 36,
        "subject": "English",
        "question": "Which statement best expresses a common theme across “Bholi” and “The Making of a Scientist”?",
        "options": [
          "Success depends only on luck.",
          "Learning and encouragement can help individuals realise their potential.",
          "People should avoid asking questions.",
          "Social approval is more important than personal growth."
        ],
        "correctAnswer": 1
      },
      {
        "id": 37,
        "subject": "English",
        "question": "A narrator who reveals events through personal experience but may not know everything about other characters is using:",
        "options": [
          "an omniscient point of view",
          "an objective documentary style",
          "a first-person limited point of view",
          "a dramatic monologue"
        ],
        "correctAnswer": 2
      },
      {
        "id": 38,
        "subject": "English",
        "question": "Choose the word closest in meaning to “meticulous”.",
        "options": [
          "careless",
          "hasty",
          "uncertain",
          "very careful and precise"
        ],
        "correctAnswer": 3
      },
      {
        "id": 39,
        "subject": "English",
        "question": "Choose the antonym of “scarce”.",
        "options": [
          "abundant",
          "rare",
          "limited",
          "insufficient"
        ],
        "correctAnswer": 0
      },
      {
        "id": 40,
        "subject": "English",
        "question": "Identify the figure of speech in: “The classroom was a zoo during the break.”",
        "options": [
          "simile",
          "metaphor",
          "personification",
          "alliteration"
        ],
        "correctAnswer": 1
      }
    ]
  },
  "sst": {
    "test1": [
      {
        "id": 1,
        "subject": "Social Science",
        "question": "The Congress of Vienna (1815) was primarily convened to:",
        "options": [
          "Establish universal suffrage in Europe",
          "Restore monarchies and create a conservative order",
          "Unify Germany under a republican government",
          "Abolish all European empires"
        ],
        "correctAnswer": 1
      },
      {
        "id": 2,
        "subject": "Social Science",
        "question": "The Zollverein, formed in 1834, was significant because it:",
        "options": [
          "Created a military alliance against France",
          "Abolished customs barriers among many German states",
          "Introduced a common European currency",
          "Established a parliament for all German states"
        ],
        "correctAnswer": 1
      },
      {
        "id": 3,
        "subject": "Social Science",
        "question": "Why did the Frankfurt Parliament fail to achieve German unification in 1848?",
        "options": [
          "It lacked support from the middle classes",
          "The Prussian king rejected the crown offered by the elected representatives",
          "Austria immediately became a republic",
          "The German states had already unified"
        ],
        "correctAnswer": 1
      },
      {
        "id": 4,
        "subject": "Social Science",
        "question": "The main purpose of the Rowlatt Act (1919) was to:",
        "options": [
          "Provide Indians with provincial autonomy",
          "Allow detention without trial and restrict civil liberties",
          "Introduce universal adult franchise",
          "End the system of indentured labour"
        ],
        "correctAnswer": 1
      },
      {
        "id": 5,
        "subject": "Social Science",
        "question": "Why did Mahatma Gandhi choose salt as a symbol of resistance during the Civil Disobedience Movement?",
        "options": [
          "Salt was consumed only by wealthy Indians",
          "The salt tax affected people across social and economic groups",
          "Salt production was controlled by Indian princes",
          "Salt was the main export of British India"
        ],
        "correctAnswer": 1
      },
      {
        "id": 6,
        "subject": "Social Science",
        "question": "The Non-Cooperation Movement was withdrawn in 1922 mainly because:",
        "options": [
          "The Simon Commission arrived in India",
          "The Chauri Chaura incident turned violent",
          "The Gandhi-Irwin Pact was signed",
          "The demand for Purna Swaraj was accepted"
        ],
        "correctAnswer": 1
      },
      {
        "id": 7,
        "subject": "Social Science",
        "question": "For plantation workers in Assam, the idea of swaraj often meant:",
        "options": [
          "The right to move freely and return to their villages",
          "The end of all agricultural activity",
          "The right to vote in British elections",
          "The abolition of the Indian National Congress"
        ],
        "correctAnswer": 0
      },
      {
        "id": 8,
        "subject": "Social Science",
        "question": "The Simon Commission was opposed in India because:",
        "options": [
          "It proposed immediate independence",
          "It had no Indian member",
          "It recommended the partition of India",
          "It abolished provincial legislatures"
        ],
        "correctAnswer": 1
      },
      {
        "id": 9,
        "subject": "Social Science",
        "question": "Which development helped spread the ideas of the Protestant Reformation in Europe?",
        "options": [
          "The decline of all printed books",
          "The use of the printing press to circulate reformist writings",
          "The closure of universities",
          "The end of vernacular languages"
        ],
        "correctAnswer": 1
      },
      {
        "id": 10,
        "subject": "Social Science",
        "question": "The image of Bharat Mata became important to Indian nationalism because it:",
        "options": [
          "Presented India as a mother figure and helped create a shared national identity",
          "Represented British rule as benevolent",
          "Promoted separate national identities for each province",
          "Rejected the use of symbols in political movements"
        ],
        "correctAnswer": 0
      },
      {
        "id": 11,
        "subject": "Social Science",
        "question": "Sustainable development requires that:",
        "options": [
          "Only present economic growth should be considered",
          "Resources be used without concern for future generations",
          "Present needs be met without compromising future generations' ability to meet their needs",
          "All use of natural resources should stop"
        ],
        "correctAnswer": 2
      },
      {
        "id": 12,
        "subject": "Social Science",
        "question": "Laterite soil generally develops in areas with:",
        "options": [
          "Low temperature and little rainfall",
          "High temperature and heavy rainfall causing intense leaching",
          "Permanent snow cover",
          "Very low evaporation and no rainfall"
        ],
        "correctAnswer": 1
      },
      {
        "id": 13,
        "subject": "Social Science",
        "question": "Black soil is especially suitable for cotton cultivation mainly because it:",
        "options": [
          "Is sandy and drains water immediately",
          "Has high moisture-retention capacity",
          "Contains no clay",
          "Is found only in coastal deltas"
        ],
        "correctAnswer": 1
      },
      {
        "id": 14,
        "subject": "Social Science",
        "question": "Which method is most directly used to reduce soil erosion on hill slopes?",
        "options": [
          "Strip cropping on flat plains",
          "Contour ploughing",
          "Over-irrigation",
          "Shifting cultivation"
        ],
        "correctAnswer": 1
      },
      {
        "id": 15,
        "subject": "Social Science",
        "question": "Which state made rooftop rainwater harvesting compulsory for houses as a major water-conservation measure?",
        "options": [
          "Punjab",
          "Tamil Nadu",
          "Haryana",
          "Goa"
        ],
        "correctAnswer": 1
      },
      {
        "id": 16,
        "subject": "Social Science",
        "question": "Which of the following is a rabi crop?",
        "options": [
          "Rice",
          "Maize",
          "Wheat",
          "Jute"
        ],
        "correctAnswer": 2
      },
      {
        "id": 17,
        "subject": "Social Science",
        "question": "The leading producer of bauxite in India is important to the aluminium industry because bauxite is:",
        "options": [
          "The main ore of aluminium",
          "A fossil fuel",
          "A source of iron",
          "A type of limestone"
        ],
        "correctAnswer": 0
      },
      {
        "id": 18,
        "subject": "Social Science",
        "question": "Which energy source is classified as a conventional, non-renewable source?",
        "options": [
          "Solar energy",
          "Wind energy",
          "Coal",
          "Tidal energy"
        ],
        "correctAnswer": 2
      },
      {
        "id": 19,
        "subject": "Social Science",
        "question": "The main objective of the Golden Quadrilateral Super Highways project is to:",
        "options": [
          "Connect major metropolitan cities through a highway network",
          "Connect only rural villages to ports",
          "Replace all railway routes",
          "Link only state capitals in the north-east"
        ],
        "correctAnswer": 0
      },
      {
        "id": 20,
        "subject": "Social Science",
        "question": "Which factor best explains why many iron and steel plants are located near raw-material sources?",
        "options": [
          "The industry requires bulky raw materials and transport costs are significant",
          "Steel production uses no minerals",
          "Finished steel cannot be transported",
          "Iron ore is available only in cities"
        ],
        "correctAnswer": 0
      },
      {
        "id": 21,
        "subject": "Social Science",
        "question": "The Belgian model of power sharing is often considered successful because it:",
        "options": [
          "Gave all political power to one language group",
          "Accommodated different communities through constitutional arrangements",
          "Divided the country into independent states",
          "Removed regional governments"
        ],
        "correctAnswer": 1
      },
      {
        "id": 22,
        "subject": "Social Science",
        "question": "The majoritarian policies adopted in Sri Lanka after independence mainly led to:",
        "options": [
          "Greater trust among all communities",
          "Alienation of the Sri Lankan Tamil community",
          "The end of linguistic differences",
          "A complete absence of political conflict"
        ],
        "correctAnswer": 1
      },
      {
        "id": 23,
        "subject": "Social Science",
        "question": "Which feature is essential to a federal system?",
        "options": [
          "All powers belong exclusively to the central government",
          "Two or more levels of government have constitutionally assigned powers",
          "State governments can be dismissed at any time without constitutional limits",
          "There is no written constitution"
        ],
        "correctAnswer": 1
      },
      {
        "id": 24,
        "subject": "Social Science",
        "question": "The 1992 constitutional amendments in India strengthened democracy mainly by:",
        "options": [
          "Abolishing state governments",
          "Giving constitutional status to local self-government institutions",
          "Ending elections at the local level",
          "Transferring all local powers to Parliament"
        ],
        "correctAnswer": 1
      },
      {
        "id": 25,
        "subject": "Social Science",
        "question": "The sexual division of labour refers to:",
        "options": [
          "A division of work based entirely on individual skills",
          "A social arrangement in which household and care work is often assigned to women",
          "The equal sharing of all paid and unpaid work",
          "A division of political parties by gender"
        ],
        "correctAnswer": 1
      },
      {
        "id": 26,
        "subject": "Social Science",
        "question": "Communal politics becomes a threat to democracy when:",
        "options": [
          "Religion is treated as a personal matter",
          "One religious community is presented as superior and political interests are organised against others",
          "Citizens of different religions cooperate",
          "The state treats all religions equally"
        ],
        "correctAnswer": 1
      },
      {
        "id": 27,
        "subject": "Social Science",
        "question": "Which statement best describes the relationship between caste and politics in India?",
        "options": [
          "Caste has no influence on political life",
          "Politics can influence caste identities, and caste can shape political choices",
          "Caste determines every election result",
          "Political participation has eliminated caste inequalities"
        ],
        "correctAnswer": 1
      },
      {
        "id": 28,
        "subject": "Social Science",
        "question": "Which of the following is a major function of political parties?",
        "options": [
          "Conducting court trials",
          "Formulating policies and contesting elections",
          "Interpreting the Constitution in every case",
          "Appointing all civil servants directly"
        ],
        "correctAnswer": 1
      },
      {
        "id": 29,
        "subject": "Social Science",
        "question": "The anti-defection law was introduced mainly to:",
        "options": [
          "Encourage frequent party switching",
          "Prevent elected representatives from changing parties for political advantage",
          "End the multi-party system",
          "Remove the role of legislatures"
        ],
        "correctAnswer": 1
      },
      {
        "id": 30,
        "subject": "Social Science",
        "question": "A democratic government is considered accountable when it:",
        "options": [
          "Makes decisions without public explanation",
          "Is answerable to citizens and follows established procedures",
          "Avoids elections",
          "Restricts access to information"
        ],
        "correctAnswer": 1
      },
      {
        "id": 31,
        "subject": "Social Science",
        "question": "The Human Development Index (HDI) considers which broad dimensions?",
        "options": [
          "Income, health and education",
          "Only national income",
          "Only industrial output and exports",
          "Population size and land area"
        ],
        "correctAnswer": 0
      },
      {
        "id": 32,
        "subject": "Social Science",
        "question": "Per capita income is calculated by:",
        "options": [
          "Dividing total population by national income",
          "Dividing national income by total population",
          "Subtracting exports from imports",
          "Adding government revenue to private savings"
        ],
        "correctAnswer": 1
      },
      {
        "id": 33,
        "subject": "Social Science",
        "question": "Which activity belongs to the tertiary sector?",
        "options": [
          "Growing wheat",
          "Manufacturing cars",
          "Providing banking services",
          "Mining coal"
        ],
        "correctAnswer": 2
      },
      {
        "id": 34,
        "subject": "Social Science",
        "question": "Disguised unemployment occurs when:",
        "options": [
          "Workers are paid very high wages",
          "More people are engaged in a task than are actually required",
          "No one is willing to work",
          "Workers change jobs frequently"
        ],
        "correctAnswer": 1
      },
      {
        "id": 35,
        "subject": "Social Science",
        "question": "In India, formal sources of credit are supervised mainly by the:",
        "options": [
          "Election Commission",
          "Reserve Bank of India",
          "Supreme Court",
          "Finance Commission"
        ],
        "correctAnswer": 1
      },
      {
        "id": 36,
        "subject": "Social Science",
        "question": "In a credit arrangement, collateral refers to:",
        "options": [
          "The interest paid on a loan",
          "An asset used as a guarantee against a loan",
          "The borrower's monthly income",
          "A government subsidy"
        ],
        "correctAnswer": 1
      },
      {
        "id": 37,
        "subject": "Social Science",
        "question": "Self-Help Groups (SHGs) help rural borrowers mainly by:",
        "options": [
          "Providing a platform for savings and small loans",
          "Replacing all commercial banks",
          "Offering loans without any group responsibility",
          "Regulating international trade"
        ],
        "correctAnswer": 0
      },
      {
        "id": 38,
        "subject": "Social Science",
        "question": "A multinational corporation (MNC) is a company that:",
        "options": [
          "Operates only within one village",
          "Owns or controls production in more than one country",
          "Is owned only by a national government",
          "Trades only in agricultural goods"
        ],
        "correctAnswer": 1
      },
      {
        "id": 39,
        "subject": "Social Science",
        "question": "The World Trade Organization (WTO) primarily aims to:",
        "options": [
          "Regulate international trade and promote trade rules",
          "Provide free housing in developing countries",
          "Control the domestic elections of member countries",
          "Replace national currencies"
        ],
        "correctAnswer": 0
      },
      {
        "id": 40,
        "subject": "Social Science",
        "question": "Which consumer right allows a buyer to approach an appropriate authority for compensation against unfair trade practices?",
        "options": [
          "Right to choose",
          "Right to be informed",
          "Right to seek redressal",
          "Right to safety"
        ],
        "correctAnswer": 2
      }
    ],
    "test2": [
      {
        "id": 1,
        "subject": "Social Science",
        "question": "Which feature best explains why the Non-Cooperation Movement was withdrawn in 1922?",
        "options": [
          "The failure of the Simon Commission",
          "The Chauri Chaura incident turned violent",
          "The signing of the Gandhi-Irwin Pact",
          "The announcement of separate electorates"
        ],
        "correctAnswer": 1
      },
      {
        "id": 2,
        "subject": "Social Science",
        "question": "The idea of Satyagraha, as developed by Mahatma Gandhi, was based on:",
        "options": [
          "Armed resistance and secret action",
          "Economic isolation alone",
          "Truth and non-violent resistance",
          "Obedience to colonial laws"
        ],
        "correctAnswer": 2
      },
      {
        "id": 3,
        "subject": "Social Science",
        "question": "Which event directly led to the launch of the Civil Disobedience Movement in 1930?",
        "options": [
          "The Dandi March against the salt law",
          "The Jallianwala Bagh massacre",
          "The formation of the Swaraj Party",
          "The arrival of the Cabinet Mission"
        ],
        "correctAnswer": 0
      },
      {
        "id": 4,
        "subject": "Social Science",
        "question": "Why did many industrial workers not participate in the Civil Disobedience Movement on a large scale?",
        "options": [
          "They supported British rule unconditionally",
          "They had no interest in political change",
          "They were prohibited from joining any protest",
          "Their specific demands were not always included in the movement’s programme"
        ],
        "correctAnswer": 3
      },
      {
        "id": 5,
        "subject": "Social Science",
        "question": "The printing press contributed to the spread of the Reformation in Europe mainly by:",
        "options": [
          "Making books more expensive",
          "Allowing religious ideas and criticism to circulate widely",
          "Ending all religious debate",
          "Restricting literacy to clergy"
        ],
        "correctAnswer": 1
      },
      {
        "id": 6,
        "subject": "Social Science",
        "question": "Which development helped create a sense of collective identity among Indians during the nineteenth century?",
        "options": [
          "The decline of all regional languages",
          "The end of local traditions",
          "Rediscovery and reinterpretation of India’s past",
          "The removal of public meetings"
        ],
        "correctAnswer": 2
      },
      {
        "id": 7,
        "subject": "Social Science",
        "question": "The Vernacular Press Act of 1878 was intended primarily to:",
        "options": [
          "Control criticism of colonial policies in Indian-language newspapers",
          "Promote free debate in the press",
          "Provide free printing presses to Indians",
          "Encourage newspapers to publish only scientific articles"
        ],
        "correctAnswer": 0
      },
      {
        "id": 8,
        "subject": "Social Science",
        "question": "In the context of industrialisation, the jobber was generally responsible for:",
        "options": [
          "Setting international trade tariffs",
          "Inspecting railway tracks",
          "Designing factory machinery",
          "Recruiting workers and helping them obtain employment"
        ],
        "correctAnswer": 3
      },
      {
        "id": 9,
        "subject": "Social Science",
        "question": "Which statement best describes the impact of the First World War on India’s economy?",
        "options": [
          "It immediately ended colonial taxation",
          "Defence expenditure and wartime demand contributed to inflation",
          "It stopped all industrial production",
          "It eliminated the need for imports"
        ],
        "correctAnswer": 1
      },
      {
        "id": 10,
        "subject": "Social Science",
        "question": "The idea of a nation-state in nineteenth-century Europe was closely associated with:",
        "options": [
          "The restoration of feudal privileges",
          "The rejection of all common symbols",
          "The growth of nationalism and popular sovereignty",
          "The strengthening of dynastic empires alone"
        ],
        "correctAnswer": 2
      },
      {
        "id": 11,
        "subject": "Social Science",
        "question": "Which soil-conservation method is most suitable for steep slopes in hilly regions?",
        "options": [
          "Terrace cultivation",
          "Strip cropping on flat plains",
          "Shelter belts",
          "Large-scale overgrazing"
        ],
        "correctAnswer": 0
      },
      {
        "id": 12,
        "subject": "Social Science",
        "question": "A major reason for the depletion of groundwater in many parts of India is:",
        "options": [
          "A decline in irrigation demand",
          "Excessive extraction for irrigation and other uses",
          "A complete ban on tube wells",
          "The increase of forest cover everywhere"
        ],
        "correctAnswer": 1
      },
      {
        "id": 13,
        "subject": "Social Science",
        "question": "Which of the following is a rabi crop?",
        "options": [
          "Rice",
          "Cotton",
          "Wheat",
          "Jute"
        ],
        "correctAnswer": 2
      },
      {
        "id": 14,
        "subject": "Social Science",
        "question": "The main purpose of rainwater harvesting is to:",
        "options": [
          "Increase surface runoff",
          "Raise salinity in soil",
          "Replace all rivers",
          "Store and recharge water for future use"
        ],
        "correctAnswer": 3
      },
      {
        "id": 15,
        "subject": "Social Science",
        "question": "Which mineral is the basic raw material for the aluminium industry?",
        "options": [
          "Bauxite",
          "Mica",
          "Limestone",
          "Manganese"
        ],
        "correctAnswer": 0
      },
      {
        "id": 16,
        "subject": "Social Science",
        "question": "Why are many iron and steel plants located near sources of raw materials?",
        "options": [
          "To avoid using electricity",
          "To reduce transportation costs of bulky inputs",
          "To remain far from markets",
          "Because iron ore cannot be transported"
        ],
        "correctAnswer": 1
      },
      {
        "id": 17,
        "subject": "Social Science",
        "question": "Which transport network is particularly useful for carrying bulky goods over long distances at relatively low cost?",
        "options": [
          "Airways",
          "Personal vehicles",
          "Railways",
          "Bicycles"
        ],
        "correctAnswer": 2
      },
      {
        "id": 18,
        "subject": "Social Science",
        "question": "The Golden Quadrilateral project primarily connects:",
        "options": [
          "All state capitals in the north-east only",
          "Only major ports on the western coast",
          "All district headquarters",
          "Delhi, Mumbai, Chennai and Kolkata"
        ],
        "correctAnswer": 3
      },
      {
        "id": 19,
        "subject": "Social Science",
        "question": "Which factor most strongly influences the location of the cotton textile industry in India?",
        "options": [
          "Availability of raw cotton, labour, markets and transport",
          "Proximity to coal mines alone",
          "Cold climate throughout the year",
          "Absence of water supply"
        ],
        "correctAnswer": 0
      },
      {
        "id": 20,
        "subject": "Social Science",
        "question": "Which practice is an example of sustainable resource management?",
        "options": [
          "Using resources without planning",
          "Recycling materials and reducing waste",
          "Clearing forests for short-term gain",
          "Over-extracting groundwater"
        ],
        "correctAnswer": 1
      },
      {
        "id": 21,
        "subject": "Social Science",
        "question": "In a federal system, the Constitution generally establishes:",
        "options": [
          "Only one level of government",
          "No division of legislative powers",
          "Different levels of government with defined jurisdictions",
          "Unlimited powers for local bodies"
        ],
        "correctAnswer": 2
      },
      {
        "id": 22,
        "subject": "Social Science",
        "question": "Which institution interprets the Constitution and settles disputes between different levels of government in India?",
        "options": [
          "The Election Commission",
          "The Finance Commission",
          "The Council of Ministers",
          "The judiciary"
        ],
        "correctAnswer": 3
      },
      {
        "id": 23,
        "subject": "Social Science",
        "question": "Power sharing among social groups is considered desirable because it:",
        "options": [
          "Reduces the possibility of social conflict and strengthens stability",
          "Makes elections unnecessary",
          "Gives all power to one community",
          "Removes the need for a Constitution"
        ],
        "correctAnswer": 0
      },
      {
        "id": 24,
        "subject": "Social Science",
        "question": "A political party that is not in power plays an important role by:",
        "options": [
          "Appointing all judges",
          "Questioning and scrutinising government policies",
          "Conducting the census",
          "Replacing the Constitution"
        ],
        "correctAnswer": 1
      },
      {
        "id": 25,
        "subject": "Social Science",
        "question": "Which is a key feature of a democratic government?",
        "options": [
          "Decisions are made by hereditary rulers",
          "Citizens have no role between elections",
          "The government is accountable to the people",
          "Opposition parties are prohibited"
        ],
        "correctAnswer": 2
      },
      {
        "id": 26,
        "subject": "Social Science",
        "question": "The main purpose of reserved constituencies in India is to:",
        "options": [
          "Ensure representation of historically disadvantaged groups",
          "Remove the right to vote",
          "Give extra votes to wealthy citizens",
          "Prevent members of all other groups from contesting"
        ],
        "correctAnswer": 0
      },
      {
        "id": 27,
        "subject": "Social Science",
        "question": "Which statement about gender division is most accurate?",
        "options": [
          "It is entirely based on biological differences",
          "It is shaped by social expectations and unequal roles",
          "It has no connection with public life",
          "It is identical in every society and period"
        ],
        "correctAnswer": 1
      },
      {
        "id": 28,
        "subject": "Social Science",
        "question": "A coalition government is formed when:",
        "options": [
          "One party wins every seat",
          "The judiciary selects ministers",
          "Elections are cancelled",
          "Two or more parties join to form a government"
        ],
        "correctAnswer": 3
      },
      {
        "id": 29,
        "subject": "Social Science",
        "question": "Which outcome is a reasonable expectation from democracy?",
        "options": [
          "No disagreement in society",
          "Immediate elimination of poverty",
          "A government that is responsive and accountable",
          "Identical outcomes for every citizen"
        ],
        "correctAnswer": 2
      },
      {
        "id": 30,
        "subject": "Social Science",
        "question": "Decentralisation means:",
        "options": [
          "Transferring some powers and responsibilities to lower levels of government",
          "Concentrating all powers at the national level",
          "Ending local elections",
          "Replacing state governments with private companies"
        ],
        "correctAnswer": 0
      },
      {
        "id": 31,
        "subject": "Social Science",
        "question": "A worker employed throughout the year but producing very little additional output because too many people share the same work is an example of:",
        "options": [
          "Seasonal migration",
          "Disguised unemployment",
          "Organised employment",
          "Full productivity"
        ],
        "correctAnswer": 1
      },
      {
        "id": 32,
        "subject": "Social Science",
        "question": "Which indicator is more useful than per capita income alone for comparing quality of life?",
        "options": [
          "Total exports only",
          "Number of factories only",
          "A measure including health and education",
          "The size of the national flag"
        ],
        "correctAnswer": 2
      },
      {
        "id": 33,
        "subject": "Social Science",
        "question": "Why is the tertiary sector becoming increasingly important in India?",
        "options": [
          "It supports other sectors and provides services such as transport, communication and banking",
          "It produces only agricultural crops",
          "It includes only government offices",
          "It has replaced every activity in the primary sector"
        ],
        "correctAnswer": 0
      },
      {
        "id": 34,
        "subject": "Social Science",
        "question": "Which situation is an example of double coincidence of wants?",
        "options": [
          "A buyer pays with currency",
          "A bank gives a loan",
          "A shopkeeper accepts digital payment",
          "Two people each have what the other wants and agree to exchange"
        ],
        "correctAnswer": 3
      },
      {
        "id": 35,
        "subject": "Social Science",
        "question": "Which institution issues currency notes in India, except the one-rupee note?",
        "options": [
          "State Bank of India",
          "Reserve Bank of India",
          "NITI Aayog",
          "Ministry of Commerce"
        ],
        "correctAnswer": 1
      },
      {
        "id": 36,
        "subject": "Social Science",
        "question": "A rise in the price of imported crude oil is most likely to affect India by:",
        "options": [
          "Reducing transport costs",
          "Automatically increasing rainfall",
          "Increasing production and transport costs in many sectors",
          "Eliminating the need for foreign exchange"
        ],
        "correctAnswer": 2
      },
      {
        "id": 37,
        "subject": "Social Science",
        "question": "Globalisation has been facilitated most directly by:",
        "options": [
          "Improvements in transport, communication and information technology",
          "A complete ban on international investment",
          "The disappearance of multinational companies",
          "The end of international trade"
        ],
        "correctAnswer": 0
      },
      {
        "id": 38,
        "subject": "Social Science",
        "question": "Which measure can help small producers compete in a global market?",
        "options": [
          "Restricting access to technology",
          "Avoiding quality standards",
          "Stopping all training programmes",
          "Improving infrastructure, skills and access to affordable credit"
        ],
        "correctAnswer": 3
      },
      {
        "id": 39,
        "subject": "Social Science",
        "question": "Consumer exploitation may occur when sellers:",
        "options": [
          "Provide clear product information",
          "Use false weights or misleading advertisements",
          "Issue proper bills",
          "Follow safety standards"
        ],
        "correctAnswer": 1
      },
      {
        "id": 40,
        "subject": "Social Science",
        "question": "Why is the right to information important for consumers?",
        "options": [
          "It allows sellers to hide product details",
          "It removes the need for product labels",
          "It helps buyers make informed choices about price, quality and risks",
          "It guarantees that every product is free"
        ],
        "correctAnswer": 2
      }
    ]
  },
  "hindi": {
    "test1": [
      {
        "id": 1,
        "subject": "Hindi",
        "question": "‘बड़े भाई साहब’ कहानी के लेखक कौन हैं?",
        "options": [
          "प्रेमचंद",
          "जयशंकर प्रसाद",
          "यशपाल",
          "हरिशंकर परसाई"
        ],
        "correctAnswer": 0
      },
      {
        "id": 2,
        "subject": "Hindi",
        "question": "बड़े भाई साहब छोटे भाई को मुख्यतः किस बात के लिए समझाते थे?",
        "options": [
          "खेलने के लिए",
          "नियमित अध्ययन के लिए",
          "यात्रा करने के लिए",
          "चित्र बनाने के लिए"
        ],
        "correctAnswer": 1
      },
      {
        "id": 3,
        "subject": "Hindi",
        "question": "‘डायरी का एक पन्ना’ किस ऐतिहासिक प्रसंग से जुड़ा है?",
        "options": [
          "दांडी यात्रा",
          "26 जनवरी 1931 का स्वतंत्रता दिवस",
          "भारत छोड़ो आंदोलन",
          "जलियाँवाला बाग"
        ],
        "correctAnswer": 1
      },
      {
        "id": 4,
        "subject": "Hindi",
        "question": "‘तताँरा-वामीरो कथा’ किस क्षेत्र की लोककथा है?",
        "options": [
          "राजस्थान",
          "अंडमान-निकोबार",
          "कश्मीर",
          "बुंदेलखंड"
        ],
        "correctAnswer": 1
      },
      {
        "id": 5,
        "subject": "Hindi",
        "question": "‘तीसरी कसम के शिल्पकार शैलेंद्र’ में शैलेंद्र की प्रमुख पहचान क्या है?",
        "options": [
          "चित्रकार",
          "गीतकार",
          "अभिनेता",
          "वैज्ञानिक"
        ],
        "correctAnswer": 1
      },
      {
        "id": 6,
        "subject": "Hindi",
        "question": "‘अब कहाँ दूसरे के दुख से दुखी होने वाले’ पाठ का केंद्रीय भाव क्या है?",
        "options": [
          "तकनीकी विकास",
          "संवेदनशीलता और सह-अस्तित्व",
          "राजनीतिक व्यवस्था",
          "खेल भावना"
        ],
        "correctAnswer": 1
      },
      {
        "id": 7,
        "subject": "Hindi",
        "question": "‘पतझर में टूटी पत्तियाँ’ में ‘गिन्नी का सोना’ किसका प्रतीक है?",
        "options": [
          "बाहरी चमक",
          "आदर्श और व्यवहार का संतुलन",
          "धन-संपत्ति",
          "प्रकृति का सौंदर्य"
        ],
        "correctAnswer": 1
      },
      {
        "id": 8,
        "subject": "Hindi",
        "question": "‘कारतूस’ पाठ में वज़ीर अली का चरित्र कैसा दिखाया गया है?",
        "options": [
          "कायर",
          "साहसी और स्वाभिमानी",
          "लालची",
          "आलसी"
        ],
        "correctAnswer": 1
      },
      {
        "id": 9,
        "subject": "Hindi",
        "question": "‘साखी’ के रचयिता कौन हैं?",
        "options": [
          "तुलसीदास",
          "कबीर",
          "सूरदास",
          "मीरा"
        ],
        "correctAnswer": 1
      },
      {
        "id": 10,
        "subject": "Hindi",
        "question": "कबीर के अनुसार सच्चा ज्ञान किससे प्राप्त होता है?",
        "options": [
          "केवल पुस्तकों से",
          "आत्मचिंतन और अनुभव से",
          "धन से",
          "यात्रा से"
        ],
        "correctAnswer": 1
      },
      {
        "id": 11,
        "subject": "Hindi",
        "question": "‘पद’ में मीरा किसके प्रति समर्पित हैं?",
        "options": [
          "राम",
          "कृष्ण",
          "शिव",
          "बुद्ध"
        ],
        "correctAnswer": 1
      },
      {
        "id": 12,
        "subject": "Hindi",
        "question": "‘मनुष्यता’ कविता में कवि किसे सच्चा मनुष्य मानता है?",
        "options": [
          "धनवान को",
          "दूसरों के लिए जीने वाले को",
          "शक्तिशाली को",
          "प्रसिद्ध व्यक्ति को"
        ],
        "correctAnswer": 1
      },
      {
        "id": 13,
        "subject": "Hindi",
        "question": "‘पर्वत प्रदेश में पावस’ कविता में प्रकृति का कौन-सा रूप उभरता है?",
        "options": [
          "ग्रीष्म",
          "वर्षा ऋतु",
          "शीत ऋतु",
          "वसंत"
        ],
        "correctAnswer": 1
      },
      {
        "id": 14,
        "subject": "Hindi",
        "question": "‘तोप’ कविता में तोप किसका प्रतीक है?",
        "options": [
          "प्रेम",
          "सत्ता और हिंसा की क्षणभंगुरता",
          "शिक्षा",
          "कृषि"
        ],
        "correctAnswer": 1
      },
      {
        "id": 15,
        "subject": "Hindi",
        "question": "‘कर चले हम फ़िदा’ कविता का प्रमुख भाव क्या है?",
        "options": [
          "प्रकृति प्रेम",
          "देशभक्ति और बलिदान",
          "हास्य",
          "विरह"
        ],
        "correctAnswer": 1
      },
      {
        "id": 16,
        "subject": "Hindi",
        "question": "‘आत्मत्राण’ कविता में कवि ईश्वर से क्या चाहता है?",
        "options": [
          "सुख-सुविधाएँ",
          "कठिनाइयों से लड़ने का साहस",
          "धन",
          "यश"
        ],
        "correctAnswer": 1
      },
      {
        "id": 17,
        "subject": "Hindi",
        "question": "‘हरिहर काका’ कहानी में मुख्य समस्या क्या है?",
        "options": [
          "शिक्षा का अभाव",
          "संपत्ति के लिए स्वार्थ और रिश्तों का तनाव",
          "प्राकृतिक आपदा",
          "बेरोज़गारी"
        ],
        "correctAnswer": 1
      },
      {
        "id": 18,
        "subject": "Hindi",
        "question": "‘टोपी शुक्ला’ पाठ में मित्रता किस बात को चुनौती देती है?",
        "options": [
          "भाषा को",
          "सांप्रदायिक भेदभाव को",
          "विज्ञान को",
          "परंपरा को"
        ],
        "correctAnswer": 1
      },
      {
        "id": 19,
        "subject": "Hindi",
        "question": "‘सपनों के-से दिन’ में लेखक किस जीवन-काल को याद करता है?",
        "options": [
          "बचपन",
          "बुढ़ापा",
          "युवावस्था",
          "विवाह"
        ],
        "correctAnswer": 0
      },
      {
        "id": 20,
        "subject": "Hindi",
        "question": "‘तीसरी कसम’ फिल्म किस कहानी पर आधारित थी?",
        "options": [
          "ईदगाह",
          "मारे गए गुलफाम",
          "कफ़न",
          "पूस की रात"
        ],
        "correctAnswer": 1
      },
      {
        "id": 21,
        "subject": "Hindi",
        "question": "‘नेताजी का चश्मा’ में चश्मा किसका प्रतीक बन जाता है?",
        "options": [
          "फैशन",
          "देशभक्ति और सम्मान",
          "धन",
          "शक्ति"
        ],
        "correctAnswer": 1
      },
      {
        "id": 22,
        "subject": "Hindi",
        "question": "‘बालगोबिन भगत’ का जीवन किस मूल्य को दर्शाता है?",
        "options": [
          "दिखावा",
          "सादगी और भक्ति",
          "क्रोध",
          "प्रतिस्पर्धा"
        ],
        "correctAnswer": 1
      },
      {
        "id": 23,
        "subject": "Hindi",
        "question": "‘लखनवी अंदाज़’ में किस प्रवृत्ति पर व्यंग्य है?",
        "options": [
          "वैज्ञानिक सोच",
          "नवाबी दिखावे और बनावटी शिष्टाचार",
          "कृषि व्यवस्था",
          "शिक्षा नीति"
        ],
        "correctAnswer": 1
      },
      {
        "id": 24,
        "subject": "Hindi",
        "question": "‘एक कहानी यह भी’ की लेखिका कौन हैं?",
        "options": [
          "महादेवी वर्मा",
          "मन्नू भंडारी",
          "शिवानी",
          "कृष्णा सोबती"
        ],
        "correctAnswer": 1
      },
      {
        "id": 25,
        "subject": "Hindi",
        "question": "‘स्त्री-शिक्षा के विरोधी कुतर्कों का खंडन’ का उद्देश्य क्या है?",
        "options": [
          "यात्रा वर्णन",
          "स्त्री शिक्षा के पक्ष में तर्क देना",
          "इतिहास बताना",
          "प्रकृति चित्रण"
        ],
        "correctAnswer": 1
      },
      {
        "id": 26,
        "subject": "Hindi",
        "question": "‘नौबतखाने में इबादत’ किस कलाकार से संबंधित है?",
        "options": [
          "पंडित रविशंकर",
          "बिस्मिल्ला खाँ",
          "अमजद अली खाँ",
          "जाकिर हुसैन"
        ],
        "correctAnswer": 1
      },
      {
        "id": 27,
        "subject": "Hindi",
        "question": "‘संस्कृति’ पाठ में सभ्यता और संस्कृति का संबंध कैसा बताया गया है?",
        "options": [
          "दोनों समानार्थी हैं",
          "संस्कृति आंतरिक मूल्यबोध से जुड़ी है",
          "दोनों असंबंधित हैं",
          "सभ्यता केवल कला है"
        ],
        "correctAnswer": 1
      },
      {
        "id": 28,
        "subject": "Hindi",
        "question": "‘माता का आँचल’ में बालमन का प्रमुख चित्रण किस रूप में है?",
        "options": [
          "जिज्ञासु और भावुक",
          "निर्दयी",
          "स्वार्थी",
          "निराश"
        ],
        "correctAnswer": 0
      },
      {
        "id": 29,
        "subject": "Hindi",
        "question": "‘जॉर्ज पंचम की नाक’ में किस पर व्यंग्य किया गया है?",
        "options": [
          "औपनिवेशिक मानसिकता और चाटुकारिता",
          "किसान जीवन",
          "खेल",
          "पर्यावरण"
        ],
        "correctAnswer": 0
      },
      {
        "id": 30,
        "subject": "Hindi",
        "question": "‘साना-साना हाथ जोड़ि’ किस विधा का पाठ है?",
        "options": [
          "नाटक",
          "यात्रा-वृत्तांत",
          "जीवनी",
          "पत्र"
        ],
        "correctAnswer": 1
      },
      {
        "id": 31,
        "subject": "Hindi",
        "question": "‘मैं क्यों लिखता हूँ’ में लेखक लेखन को किससे जोड़ता है?",
        "options": [
          "केवल प्रसिद्धि",
          "आंतरिक विवशता और अनुभव",
          "व्यापार",
          "मनोरंजन मात्र"
        ],
        "correctAnswer": 1
      },
      {
        "id": 32,
        "subject": "Hindi",
        "question": "‘उत्साह’ कविता में बादल किसका आह्वान करते हैं?",
        "options": [
          "आलस्य",
          "नवजीवन और ऊर्जा",
          "पराजय",
          "मौन"
        ],
        "correctAnswer": 1
      },
      {
        "id": 33,
        "subject": "Hindi",
        "question": "‘अट नहीं रही है’ कविता में किस ऋतु का सौंदर्य है?",
        "options": [
          "शरद",
          "फागुन/वसंत",
          "ग्रीष्म",
          "हेमंत"
        ],
        "correctAnswer": 1
      },
      {
        "id": 34,
        "subject": "Hindi",
        "question": "‘यह दंतुरित मुसकान’ में किसकी मुसकान का वर्णन है?",
        "options": [
          "वृद्ध की",
          "शिशु की",
          "सैनिक की",
          "किसान की"
        ],
        "correctAnswer": 1
      },
      {
        "id": 35,
        "subject": "Hindi",
        "question": "‘फसल’ कविता में फसल को किसका परिणाम बताया गया है?",
        "options": [
          "केवल मशीनों का",
          "प्रकृति और मानव श्रम के सहयोग का",
          "केवल वर्षा का",
          "केवल मिट्टी का"
        ],
        "correctAnswer": 1
      },
      {
        "id": 36,
        "subject": "Hindi",
        "question": "‘छाया मत छूना’ कविता किससे सावधान करती है?",
        "options": [
          "भविष्य से",
          "अतीत की स्मृतियों में उलझने से",
          "परिश्रम से",
          "मित्रता से"
        ],
        "correctAnswer": 1
      },
      {
        "id": 37,
        "subject": "Hindi",
        "question": "‘कन्यादान’ कविता में माँ बेटी को क्या समझाती है?",
        "options": [
          "दिखावे का महत्व",
          "जीवन की वास्तविकताओं को समझना",
          "धन कमाना",
          "यात्रा करना"
        ],
        "correctAnswer": 1
      },
      {
        "id": 38,
        "subject": "Hindi",
        "question": "‘संगतकार’ कविता में संगतकार की भूमिका क्या है?",
        "options": [
          "मुख्य गायक को सहयोग देना",
          "मंच सजाना",
          "गीत लिखना",
          "वाद्य बनाना"
        ],
        "correctAnswer": 0
      },
      {
        "id": 39,
        "subject": "Hindi",
        "question": "‘राम-लक्ष्मण-परशुराम संवाद’ में लक्ष्मण का स्वभाव कैसा है?",
        "options": [
          "विनम्र और मौन",
          "व्यंग्यपूर्ण और निर्भीक",
          "भयभीत",
          "उदास"
        ],
        "correctAnswer": 1
      },
      {
        "id": 40,
        "subject": "Hindi",
        "question": "‘नेताजी का चश्मा’ के लेखक कौन हैं?",
        "options": [
          "स्वयं प्रकाश",
          "यशपाल",
          "प्रेमचंद",
          "निदा फ़ाज़ली"
        ],
        "correctAnswer": 0
      }
    ],
    "test2": [
      {
        "id": 1,
        "subject": "Hindi",
        "question": "‘नेताजी का चश्मा’ पाठ में कैप्टन का चरित्र मुख्यतः किस गुण को दर्शाता है?",
        "options": [
          "देशभक्ति और समर्पण",
          "धन-संग्रह की प्रवृत्ति",
          "सत्ता की लालसा",
          "निराशावाद"
        ],
        "correctAnswer": 0
      },
      {
        "id": 2,
        "subject": "Hindi",
        "question": "हालदार साहब के मन में कैप्टन के प्रति सम्मान क्यों उत्पन्न हुआ?",
        "options": [
          "उसकी वेशभूषा के कारण",
          "नेताजी के प्रति उसकी निष्ठा के कारण",
          "उसकी प्रसिद्धि के कारण",
          "उसके व्यापार के कारण"
        ],
        "correctAnswer": 1
      },
      {
        "id": 3,
        "subject": "Hindi",
        "question": "‘बालगोबिन भगत’ के व्यक्तित्व की सबसे प्रमुख विशेषता क्या है?",
        "options": [
          "आडंबरप्रियता",
          "सामाजिक प्रतिष्ठा",
          "आध्यात्मिक सहजता और मानवीयता",
          "धन-संपत्ति"
        ],
        "correctAnswer": 2
      },
      {
        "id": 4,
        "subject": "Hindi",
        "question": "बालगोबिन भगत ने पुत्रवधू के पुनर्विवाह के विषय में क्या दृष्टिकोण अपनाया?",
        "options": [
          "उसका विरोध किया",
          "उसे घर से निकाल दिया",
          "समाज के भय से चुप रहे",
          "उसकी इच्छा और स्वतंत्रता का सम्मान किया"
        ],
        "correctAnswer": 3
      },
      {
        "id": 5,
        "subject": "Hindi",
        "question": "‘लखनवी अंदाज़’ में नवाब साहब का व्यवहार किस प्रवृत्ति पर व्यंग्य करता है?",
        "options": [
          "दिखावे और बनावटी शिष्टाचार",
          "परिश्रमशीलता",
          "वैज्ञानिक सोच",
          "सामूहिकता"
        ],
        "correctAnswer": 0
      },
      {
        "id": 6,
        "subject": "Hindi",
        "question": "‘एक कहानी यह भी’ में लेखिका के व्यक्तित्व-निर्माण पर किसका प्रभाव विशेष रूप से दिखता है?",
        "options": [
          "केवल विद्यालय का",
          "परिवार और सामाजिक परिवेश का",
          "केवल मित्रों का",
          "केवल पुस्तकों का"
        ],
        "correctAnswer": 1
      },
      {
        "id": 7,
        "subject": "Hindi",
        "question": "‘नौबतखाने में इबादत’ पाठ किस कलाकार के जीवन और साधना से जुड़ा है?",
        "options": [
          "पंडित रविशंकर",
          "अमजद अली खान",
          "उस्ताद बिस्मिल्लाह खाँ",
          "हरिप्रसाद चौरसिया"
        ],
        "correctAnswer": 2
      },
      {
        "id": 8,
        "subject": "Hindi",
        "question": "बिस्मिल्लाह खाँ के लिए संगीत का सर्वोच्च अर्थ क्या था?",
        "options": [
          "प्रतिष्ठा प्राप्त करना",
          "आर्थिक सफलता",
          "प्रतिस्पर्धा में जीतना",
          "साधना और आत्मिक आनंद"
        ],
        "correctAnswer": 3
      },
      {
        "id": 9,
        "subject": "Hindi",
        "question": "‘संस्कृति’ पाठ के अनुसार सभ्यता और संस्कृति में मुख्य अंतर किस आधार पर है?",
        "options": [
          "बाहरी जीवन-व्यवस्था और आंतरिक मूल्य-बोध",
          "भाषा और लिपि",
          "नगर और गाँव",
          "धन और व्यापार"
        ],
        "correctAnswer": 0
      },
      {
        "id": 10,
        "subject": "Hindi",
        "question": "‘माता का आँचल’ में बालक के जीवन का प्रमुख भाव-जगत किससे निर्मित होता है?",
        "options": [
          "राजनीतिक घटनाओं से",
          "माँ के स्नेह और ग्रामीण परिवेश से",
          "युद्ध के अनुभवों से",
          "शहरी प्रतिस्पर्धा से"
        ],
        "correctAnswer": 1
      },
      {
        "id": 11,
        "subject": "Hindi",
        "question": "‘साना-साना हाथ जोड़ि’ पाठ में यात्रा-वृत्तांत के माध्यम से किसका अनुभव उभरता है?",
        "options": [
          "औद्योगिक विकास",
          "राजनीतिक संघर्ष",
          "प्रकृति, संस्कृति और मानवीय संवेदना",
          "केवल बाजार व्यवस्था"
        ],
        "correctAnswer": 2
      },
      {
        "id": 12,
        "subject": "Hindi",
        "question": "‘मैं क्यों लिखता हूँ’ में लेखक के लेखन का मूल प्रेरक तत्व क्या बताया गया है?",
        "options": [
          "प्रसिद्धि की इच्छा",
          "पुरस्कार पाने की चाह",
          "दूसरों की नकल",
          "भीतरी विवशता और अनुभूति"
        ],
        "correctAnswer": 3
      },
      {
        "id": 13,
        "subject": "Hindi",
        "question": "‘उत्साह’ कविता में बादल किसका प्रतीक बनकर आते हैं?",
        "options": [
          "नवजीवन और ऊर्जा के",
          "स्थिरता के",
          "भय के",
          "निराशा के"
        ],
        "correctAnswer": 0
      },
      {
        "id": 14,
        "subject": "Hindi",
        "question": "‘अट नहीं रही है’ कविता में फागुन की सुंदरता किस रूप में व्यक्त हुई है?",
        "options": [
          "सूनेपन के रूप में",
          "प्रकृति के सर्वव्यापी उल्लास के रूप में",
          "शीत के प्रभाव के रूप में",
          "रात्रि के अंधकार के रूप में"
        ],
        "correctAnswer": 1
      },
      {
        "id": 15,
        "subject": "Hindi",
        "question": "‘यह दंतुरित मुस्कान’ में शिशु की मुस्कान कवि के लिए क्या बन जाती है?",
        "options": [
          "उपेक्षा का कारण",
          "जीवन से विरक्ति",
          "जीवन में आशा और आनंद का स्रोत",
          "क्रोध का संकेत"
        ],
        "correctAnswer": 2
      },
      {
        "id": 16,
        "subject": "Hindi",
        "question": "‘फसल’ कविता में फसल को किनके सामूहिक योगदान का परिणाम बताया गया है?",
        "options": [
          "केवल किसान",
          "केवल प्रकृति",
          "केवल मशीनें",
          "प्रकृति और मानव श्रम"
        ],
        "correctAnswer": 3
      },
      {
        "id": 17,
        "subject": "Hindi",
        "question": "‘छाया मत छूना’ कविता का केंद्रीय संदेश क्या है?",
        "options": [
          "अतीत की मोहक स्मृतियों में उलझने के बजाय वर्तमान स्वीकारना",
          "अतीत को ही सर्वोच्च मानना",
          "सफलता से दूर रहना",
          "प्रकृति से संबंध तोड़ना"
        ],
        "correctAnswer": 0
      },
      {
        "id": 18,
        "subject": "Hindi",
        "question": "‘कन्यादान’ कविता में माँ बेटी को किस बात के प्रति सचेत करती है?",
        "options": [
          "धन-संपत्ति के महत्व के प्रति",
          "जीवन की जटिलताओं और आत्मसम्मान के प्रति",
          "दिखावे के प्रति",
          "परंपराओं को बिना सोचे मानने के प्रति"
        ],
        "correctAnswer": 1
      },
      {
        "id": 19,
        "subject": "Hindi",
        "question": "‘संगतकार’ कविता में संगतकार का योगदान किस बात का प्रतीक है?",
        "options": [
          "केवल मंच-सज्जा",
          "मुख्य कलाकार से प्रतिस्पर्धा",
          "सहयोगी प्रतिभा और सामूहिकता",
          "दर्शकों का मनोरंजन"
        ],
        "correctAnswer": 2
      },
      {
        "id": 20,
        "subject": "Hindi",
        "question": "‘राम-लक्ष्मण-परशुराम संवाद’ में लक्ष्मण का स्वर किस विशेषता को प्रकट करता है?",
        "options": [
          "भय और संकोच",
          "विनम्र मौन",
          "अज्ञान",
          "व्यंग्य, निर्भीकता और तर्कशीलता"
        ],
        "correctAnswer": 3
      },
      {
        "id": 21,
        "subject": "Hindi",
        "question": "‘आत्मकथ्य’ कविता में कवि अपनी जीवन-कथा कहने से क्यों हिचकता है?",
        "options": [
          "व्यक्तिगत पीड़ा और सीमाओं के कारण",
          "उसे कविता लिखनी नहीं आती",
          "वह प्रसिद्ध होना चाहता है",
          "उसे अतीत याद नहीं"
        ],
        "correctAnswer": 0
      },
      {
        "id": 22,
        "subject": "Hindi",
        "question": "‘उत्साह’ कविता में कवि बादलों से क्या अपेक्षा करता है?",
        "options": [
          "आकाश ढकने की",
          "जन-जीवन में परिवर्तन और नवचेतना लाने की",
          "वर्षा रोकने की",
          "पर्वतों को छिपाने की"
        ],
        "correctAnswer": 1
      },
      {
        "id": 23,
        "subject": "Hindi",
        "question": "‘नेताजी का चश्मा’ में मूर्ति पर चश्मा बदलते रहने का प्रसंग किस भावना को उजागर करता है?",
        "options": [
          "व्यापारिक लाभ",
          "राजनीतिक चालाकी",
          "सामान्य लोगों की देशभक्ति और सम्मान",
          "कलात्मक प्रतिस्पर्धा"
        ],
        "correctAnswer": 2
      },
      {
        "id": 24,
        "subject": "Hindi",
        "question": "‘लखनवी अंदाज़’ में खीरे का प्रसंग किस बात को प्रभावी ढंग से सामने लाता है?",
        "options": [
          "भोजन की उपयोगिता",
          "स्वास्थ्य संबंधी सलाह",
          "यात्रा की कठिनाई",
          "नवाबी दिखावे की हास्यास्पदता"
        ],
        "correctAnswer": 3
      },
      {
        "id": 25,
        "subject": "Hindi",
        "question": "‘बालगोबिन भगत’ के गायन में किसका समन्वय दिखाई देता है?",
        "options": [
          "भक्ति और लोकजीवन",
          "केवल मनोरंजन",
          "राजनीतिक प्रचार",
          "शास्त्रीय प्रदर्शन मात्र"
        ],
        "correctAnswer": 0
      },
      {
        "id": 26,
        "subject": "Hindi",
        "question": "‘संस्कृति’ पाठ में सच्ची संस्कृति का आधार क्या माना जा सकता है?",
        "options": [
          "भौतिक वैभव",
          "मानवीय मूल्यों और विवेक का विकास",
          "तकनीकी उपकरणों की संख्या",
          "विदेशी पहनावा"
        ],
        "correctAnswer": 1
      },
      {
        "id": 27,
        "subject": "Hindi",
        "question": "‘नौबतखाने में इबादत’ में काशी का वातावरण किस प्रकार की सांस्कृतिक चेतना दर्शाता है?",
        "options": [
          "एकांगी धार्मिकता",
          "सामाजिक दूरी",
          "सांस्कृतिक समन्वय और साझा विरासत",
          "आधुनिकता का विरोध"
        ],
        "correctAnswer": 2
      },
      {
        "id": 28,
        "subject": "Hindi",
        "question": "‘माता का आँचल’ में पिता और माँ के स्नेह का अंतर किस रूप में उभरता है?",
        "options": [
          "दोनों का स्नेह अनुपस्थित है",
          "केवल पिता का स्नेह है",
          "दोनों एक जैसे व्यवहार करते हैं",
          "माँ का स्नेह सुरक्षा और अपनत्व का विशेष आश्रय है"
        ],
        "correctAnswer": 3
      },
      {
        "id": 29,
        "subject": "Hindi",
        "question": "‘साना-साना हाथ जोड़ि’ में प्रकृति-वर्णन केवल सौंदर्य-चित्रण नहीं, बल्कि क्या भी है?",
        "options": [
          "पर्यावरण और स्थानीय जीवन के प्रति संवेदनशीलता",
          "यात्रा-विज्ञापन",
          "इतिहास का कालक्रम",
          "वैज्ञानिक प्रयोग"
        ],
        "correctAnswer": 0
      },
      {
        "id": 30,
        "subject": "Hindi",
        "question": "‘मैं क्यों लिखता हूँ’ में लेखक के अनुसार रचना-प्रक्रिया किससे जुड़ी है?",
        "options": [
          "बाहरी आदेश से",
          "अनुभव के भीतर गहरे दबाव से",
          "केवल भाषा-अभ्यास से",
          "प्रतियोगिता से"
        ],
        "correctAnswer": 1
      },
      {
        "id": 31,
        "subject": "Hindi",
        "question": "‘फसल’ कविता में मिट्टी, पानी और धूप का उल्लेख किस दृष्टि को पुष्ट करता है?",
        "options": [
          "फसल केवल मशीन से बनती है",
          "प्रकृति का कोई योगदान नहीं",
          "प्रकृति और श्रम की परस्पर निर्भरता",
          "कृषि में मानव श्रम अनावश्यक है"
        ],
        "correctAnswer": 2
      },
      {
        "id": 32,
        "subject": "Hindi",
        "question": "‘कन्यादान’ में माँ का अनुभव बेटी के लिए किस रूप में सामने आता है?",
        "options": [
          "नियमों की सूची",
          "आर्थिक सलाह",
          "सामाजिक प्रतिष्ठा का पाठ",
          "जीवन-बोध और सावधानी की सीख"
        ],
        "correctAnswer": 3
      },
      {
        "id": 33,
        "subject": "Hindi",
        "question": "‘संगतकार’ कविता में मुख्य स्वर के पीछे रहने वाला कलाकार किस मूल्य को रेखांकित करता है?",
        "options": [
          "निस्वार्थ सहयोग",
          "व्यक्तिगत प्रसिद्धि",
          "अधिकार-प्रदर्शन",
          "प्रतिस्पर्धा"
        ],
        "correctAnswer": 0
      },
      {
        "id": 34,
        "subject": "Hindi",
        "question": "‘छाया मत छूना’ में ‘छाया’ का सांकेतिक अर्थ किससे अधिक जुड़ता है?",
        "options": [
          "भविष्य की योजना",
          "अतीत का मोहक भ्रम",
          "प्रकृति का विज्ञान",
          "सामाजिक सुधार"
        ],
        "correctAnswer": 1
      },
      {
        "id": 35,
        "subject": "Hindi",
        "question": "‘आत्मकथ्य’ में कवि की आत्मसंकोच की भावना किस बात को दर्शाती है?",
        "options": [
          "कवि में संवेदना का अभाव",
          "जीवन में कोई अनुभव नहीं",
          "आत्मानुभूति की जटिलता और निजीपन",
          "केवल हास्य-भाव"
        ],
        "correctAnswer": 2
      },
      {
        "id": 36,
        "subject": "Hindi",
        "question": "‘राम-लक्ष्मण-परशुराम संवाद’ में परशुराम का क्रोध किससे उत्पन्न होता है?",
        "options": [
          "वनवास की सूचना से",
          "राज्याभिषेक से",
          "धनुष की पूजा से",
          "शिवधनुष टूटने की घटना से"
        ],
        "correctAnswer": 3
      },
      {
        "id": 37,
        "subject": "Hindi",
        "question": "‘अट नहीं रही है’ में फागुन का प्रभाव किस पर दिखाई देता है?",
        "options": [
          "समूची प्रकृति और वातावरण पर",
          "केवल मनुष्य के वस्त्रों पर",
          "केवल पशुओं पर",
          "केवल नदियों पर"
        ],
        "correctAnswer": 0
      },
      {
        "id": 38,
        "subject": "Hindi",
        "question": "‘यह दंतुरित मुस्कान’ में कवि शिशु की मुस्कान को देखकर किस भाव से भर उठता है?",
        "options": [
          "ईर्ष्या",
          "वात्सल्य और जीवन-उल्लास",
          "भय",
          "उदासीनता"
        ],
        "correctAnswer": 1
      },
      {
        "id": 39,
        "subject": "Hindi",
        "question": "‘नेताजी का चश्मा’ का अंत पाठक को किस प्रश्न पर विचार करने के लिए प्रेरित करता है?",
        "options": [
          "कौन अधिक धनी है?",
          "किसकी दुकान बड़ी है?",
          "देशभक्ति और आदर्शों को जीवित कौन रखता है?",
          "कौन अधिक प्रसिद्ध है?"
        ],
        "correctAnswer": 2
      },
      {
        "id": 40,
        "subject": "Hindi",
        "question": "‘बालगोबिन भगत’ पाठ में लेखक ने भगत के जीवन के माध्यम से किस आदर्श को रेखांकित किया है?",
        "options": [
          "सादगी, समता और आंतरिक स्वतंत्रता",
          "धन-संचय और वैभव",
          "सामाजिक प्रतिष्ठा की चाह",
          "कठोर रूढ़ियों का समर्थन"
        ],
        "correctAnswer": 3
      }
    ]
  }
};

export const getPracticeSubjectInfo = (subjectId) => {
  return PRACTICE_SUBJECTS.find((s) => s.id === subjectId) || PRACTICE_SUBJECTS[0];
};

export const getPracticeTestInfo = (testId) => {
  return PRACTICE_TEST_OPTIONS.find((t) => t.id === testId) || PRACTICE_TEST_OPTIONS[0];
};

export const getPracticeQuestions = (subjectId, testId) => {
  return PRACTICE_QUESTIONS_MAP[subjectId]?.[testId] || [];
};
