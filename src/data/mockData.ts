import { MathSolution, PracticeQuestion, FormulaCard, SubjectName } from '../types';

export const POPULAR_QUESTIONS = [
  { id: 'q1', text: 'How do I solve Quadratic Equations using the Discriminant formula?', subject: 'Mathematics' },
  { id: 'q2', text: 'Explain Ohm\'s Law and derive V = IR with circuit diagram', subject: 'Physics' },
  { id: 'q3', text: 'What is the difference between Oxidation and Reduction reaction?', subject: 'Chemistry' },
  { id: 'q4', text: 'Explain Photosynthesis light vs dark reaction in plants', subject: 'Biology' },
  { id: 'q5', text: 'How to write a formal letter to the editor for CBSE Class 10/12?', subject: 'English' },
];

export const CONTINUE_LEARNING_ITEMS = [
  { id: 'cl1', title: 'Quadratic Equations', subject: 'Mathematics' as SubjectName, progress: 0.75, lastTopic: 'Roots of Quadratic Equation' },
  { id: 'cl2', title: 'Electricity & Circuits', subject: 'Physics' as SubjectName, progress: 0.50, lastTopic: 'Resistors in Series & Parallel' },
  { id: 'cl3', title: 'Chemical Reactions & Equations', subject: 'Chemistry' as SubjectName, progress: 0.90, lastTopic: 'Balancing Chemical Equations' },
  { id: 'cl4', title: 'Life Processes', subject: 'Biology' as SubjectName, progress: 0.40, lastTopic: 'Human Digestive System' },
];

export const SAMPLE_MATH_SOLUTIONS: MathSolution[] = [
  {
    id: 'math-sol-1',
    title: 'Roots of Quadratic Equation',
    subject: 'Mathematics',
    classLevel: 'Class 10',
    question: 'Find the roots of the quadratic equation 2x² - 7x + 3 = 0 using the quadratic formula.',
    given: [
      'Quadratic equation: 2x² - 7x + 3 = 0',
      'Standard form: ax² + bx + c = 0',
      'Here, a = 2, b = -7, c = 3'
    ],
    toFind: 'Roots of the equation (x₁ and x₂)',
    formula: 'Discriminant: D = b² - 4ac\nRoots formula: x = (-b ± √D) / (2a)',
    steps: [
      {
        stepNum: 1,
        title: 'Calculate the Discriminant (D)',
        detail: 'Substitute a = 2, b = -7, c = 3 into D = b² - 4ac:',
        mathExpr: 'D = (-7)² - 4(2)(3) = 49 - 24 = 25'
      },
      {
        stepNum: 2,
        title: 'Check the nature of roots',
        detail: 'Since D = 25 > 0, the equation has two distinct real roots.',
        mathExpr: '√D = √25 = 5'
      },
      {
        stepNum: 3,
        title: 'Apply the Quadratic Formula',
        detail: 'Substitute values into x = (-b ± √D) / (2a):',
        mathExpr: 'x = (-(-7) ± 5) / (2 × 2) = (7 ± 5) / 4'
      },
      {
        stepNum: 4,
        title: 'Compute the two values of x',
        detail: 'Case 1 (+): x₁ = (7 + 5)/4 = 12/4 = 3\nCase 2 (-): x₂ = (7 - 5)/4 = 2/4 = 1/2',
        mathExpr: 'x₁ = 3,  x₂ = 1/2'
      }
    ],
    finalAnswer: 'The roots of the equation 2x² - 7x + 3 = 0 are x = 3 and x = 1/2.',
    verification: 'Plug x = 3 back into 2(3)² - 7(3) + 3 = 2(9) - 21 + 3 = 18 - 21 + 3 = 0 ✓\nPlug x = 1/2 back into 2(1/2)² - 7(1/2) + 3 = 2(1/4) - 7/2 + 3 = 1/2 - 7/2 + 3 = -3 + 3 = 0 ✓',
    commonMistake: 'Students often calculate -(-7) as -7 instead of +7. Remember double negative equals positive!'
  },
  {
    id: 'math-sol-2',
    title: 'Pythagoras Theorem Application',
    subject: 'Mathematics',
    classLevel: 'Class 10',
    question: 'A ladder 10 m long reaches a window 8 m above the ground. Find the distance of the foot of the ladder from the base of the wall.',
    given: [
      'Hypotenuse (Ladder length AB) = 10 m',
      'Perpendicular (Height of window AC) = 8 m'
    ],
    toFind: 'Base (Distance BC from base of wall)',
    formula: 'Pythagoras Theorem in right ΔABC: AB² = AC² + BC²',
    steps: [
      {
        stepNum: 1,
        title: 'State Pythagoras Formula',
        detail: 'In right-angled triangle ABC, with right angle at C:',
        mathExpr: '(Hypotenuse)² = (Perpendicular)² + (Base)²'
      },
      {
        stepNum: 2,
        title: 'Substitute given values',
        detail: '10² = 8² + BC²',
        mathExpr: '100 = 64 + BC²'
      },
      {
        stepNum: 3,
        title: 'Solve for BC²',
        detail: 'BC² = 100 - 64 = 36',
        mathExpr: 'BC = √36 = 6 m'
      }
    ],
    finalAnswer: 'The distance of the foot of the ladder from the wall is 6 meters.',
    verification: '6² + 8² = 36 + 64 = 100 = 10² ✓',
    commonMistake: 'Adding 10² + 8² instead of subtracting to find the base. Remember hypotenuse is the longest side!'
  }
];

export const SAMPLE_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'pq-1',
    subject: 'Mathematics',
    topic: 'Quadratic Equations',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the discriminant of the quadratic equation 3x² - 5x + 2 = 0?',
    options: ['1', '49', '-1', '25'],
    correctAnswer: '1',
    explanation: 'Discriminant D = b² - 4ac. Here a=3, b=-5, c=2. D = (-5)² - 4(3)(2) = 25 - 24 = 1.'
  },
  {
    id: 'pq-2',
    subject: 'Physics',
    topic: 'Electricity',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Which device is used to measure electric current in a circuit?',
    options: ['Voltmeter', 'Ammeter', 'Galvanometer', 'Rheostat'],
    correctAnswer: 'Ammeter',
    explanation: 'An Ammeter is always connected in series to measure electric current flowing in amperes.'
  },
  {
    id: 'pq-3',
    subject: 'Chemistry',
    topic: 'Acids, Bases & Salts',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the pH value of pure distilled water at 25°C?',
    options: ['0', '7', '14', '5.6'],
    correctAnswer: '7',
    explanation: 'Pure water is neutral with equal concentration of H+ and OH- ions, giving a pH of 7.'
  },
  {
    id: 'pq-4',
    subject: 'Biology',
    topic: 'Life Processes',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'Where does the complete digestion of carbohydrates, proteins, and fats take place?',
    options: ['Stomach', 'Large Intestine', 'Small Intestine', 'Oesophagus'],
    correctAnswer: 'Small Intestine',
    explanation: 'The small intestine receives secretions from the liver and pancreas to complete digestion.'
  },
  {
    id: 'pq-5',
    subject: 'Computer Science',
    topic: 'Python Basics',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Which data type in Python is immutable?',
    options: ['List', 'Dictionary', 'Tuple', 'Set'],
    correctAnswer: 'Tuple',
    explanation: 'Tuples are immutable sequence data types in Python; once created, their items cannot be modified.'
  }
];

export const SAMPLE_FORMULAS: FormulaCard[] = [
  {
    id: 'f1',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations',
    formulaName: 'Quadratic Formula',
    formulaExpr: 'x = (-b ± √(b² - 4ac)) / (2a)',
    variables: 'a = coef of x², b = coef of x, c = constant term',
    keyNote: 'If b² - 4ac < 0, roots are complex. If = 0, roots are real and equal.'
  },
  {
    id: 'f2',
    subject: 'Physics',
    chapter: 'Electricity',
    formulaName: 'Ohm\'s Law',
    formulaExpr: 'V = I × R',
    variables: 'V = Voltage (Volts), I = Current (Amperes), R = Resistance (Ohms)',
    keyNote: 'Current is directly proportional to voltage at constant temperature.'
  },
  {
    id: 'f3',
    subject: 'Physics',
    chapter: 'Light Reflection & Refraction',
    formulaName: 'Mirror Formula & Magnification',
    formulaExpr: '1/f = 1/v + 1/u | m = -v/u = h\'/h',
    variables: 'f = focal length, v = image dist, u = object dist, h = height',
    keyNote: 'Follow Cartesian sign convention: u is always negative.'
  },
  {
    id: 'f4',
    subject: 'Chemistry',
    chapter: 'Chemical Kinetics & Solutions',
    formulaName: 'Molarity Formula',
    formulaExpr: 'M = (Moles of Solute) / (Volume of Solution in Liters)',
    variables: 'M = Molarity (mol/L)',
    keyNote: 'Molarity changes with temperature because volume expands/contracts.'
  }
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: 'm1',
    sender: 'ai' as const,
    text: 'Namaste! 🙏 I am your **StudySolve AI Tutor**. How can I help you excel in your studies today?',
    timestamp: '10:00 AM',
    keyTakeaway: 'Ask any question from NCERT Class 6-12 or Board exam preparation.'
  },
  {
    id: 'm2',
    sender: 'student' as const,
    text: 'Can you explain Ohm\'s Law in simple Hinglish with formula and example?',
    timestamp: '10:01 AM',
    subject: 'Physics' as SubjectName
  },
  {
    id: 'm3',
    sender: 'ai' as const,
    text: 'Bilkul! Let\'s understand **Ohm\'s Law** simply:\n\n**Concept:**\nAccording to Ohm\'s Law, constant temperature par kisi conductor me flow karne wala **Electric Current (I)** sidhe **Potential Difference (V)** ke proportional hota hai.\n\n**Key Points:**\n• Higher voltage = Higher current flow\n• Higher resistance = Lower current flow',
    timestamp: '10:01 AM',
    subject: 'Physics' as SubjectName,
    formula: 'V = I × R\nI = V / R\nR = V / I',
    steps: [
      'Step 1: Identify Voltage (V in Volts)',
      'Step 2: Identify Resistance (R in Ohms Ω)',
      'Step 3: Divide V by R to find Current (I in Amperes A)'
    ],
    keyTakeaway: 'Formula: V = I × R. SI unit of Resistance is Ohm (Ω).',
    practiceQuestion: {
      question: 'A 12V battery is connected across a resistor of 4Ω. What is the current flowing in the circuit?',
      options: ['2 Amperes', '3 Amperes', '48 Amperes', '0.3 Amperes'],
      correctIndex: 1,
      explanation: 'Using I = V / R = 12V / 4Ω = 3 Amperes.'
    }
  }
];
