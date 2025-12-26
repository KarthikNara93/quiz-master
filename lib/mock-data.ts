import type { Genre, Quiz, User, Question } from "./types"

// Static question data - in a real app, this would come from an API or database
const QUESTION_DATA: Record<string, Record<string, any[]>> = {
  "General Knowledge": {
    easy: [
      {
        "question": "What is the color of a school bus?",
        "options": ["Green","Yellow","Red","Blue"],
        "answer": "Yellow",
        "explanation": "School buses are typically painted yellow for high visibility."
      },
      {
        "question": "What is the capital city of the United States of America?",
        "options": ["New York","Los Angeles","Washington D.C.","Chicago"],
        "answer": "Washington D.C.",
        "explanation": "Washington D.C. is the capital of the United States."
      },
      {
        "question": "How many fingers does a normal person have on one hand?",
        "options": ["Four","Five","Six","Three"],
        "answer": "Five",
        "explanation": "A typical person has five fingers on each hand."
      }
    ],
    medium: [
      {
        "question": "What is water made of?",
        "options": ["Hydrogen and Oxygen","Carbon Dioxide","Nitrogen","Helium"],
        "answer": "Hydrogen and Oxygen",
        "explanation": "Water is made of two hydrogen atoms and one oxygen atom (H2O)."
      },
      {
        "question": "What shape is a stop sign?",
        "options": ["Triangle","Square","Octagon","Circle"],
        "answer": "Octagon",
        "explanation": "Stop signs are octagonal in shape."
      }
    ],
    hard: [
      {
        "question": "What is the opposite of black?",
        "options": ["Blue","White","Green","Red"],
        "answer": "White",
        "explanation": "White is the opposite of black."
      },
      {
        "question": "What do bees make?",
        "options": ["Wool","Silk","Honey","Cotton"],
        "answer": "Honey",
        "explanation": "Bees are known for making honey."
      }
    ]
  },
  "Science": {
    easy: [
      {
        "question": "What force pulls objects towards the Earth?",
        "options": ["Magnetism","Friction","Gravity","Electricity"],
        "answer": "Gravity",
        "explanation": "Gravity is the force that attracts objects with mass towards each other, especially towards the Earth."
      },
      {
        "question": "What is the name of the closest star to Earth?",
        "options": ["Alpha Centauri","Sirius","The Moon","The Sun"],
        "answer": "The Sun",
        "explanation": "The Sun is the closest star to Earth and the center of our solar system."
      }
    ],
    medium: [
      {
        "question": "What do plants need to perform photosynthesis?",
        "options": ["Oxygen, Water, and Soil","Carbon Dioxide, Sunlight, and Water","Nitrogen, Soil, and Air","Oxygen, Soil, and Sunlight"],
        "answer": "Carbon Dioxide, Sunlight, and Water",
        "explanation": "Plants use carbon dioxide, sunlight, and water to perform photosynthesis, creating their own food."
      }
    ],
    hard: [
      {
        "question": "Which of these is a mammal?",
        "options": ["Snake","Eagle","Fish","Cat"],
        "answer": "Cat",
        "explanation": "Mammals are warm-blooded animals with fur or hair, and they nurse their young with milk. A cat fits this description."
      }
    ]
  }
  // Add more categories as needed...
}

// Function to load questions from JSON files
function loadQuestionsFromFile(genre: string, difficulty: string): Question[] {
  try {
    // In a real app, this would be an API call or database query
    // For now, we'll simulate loading from the Question_bank directory
    // Since we can't dynamically read files in the browser, we'll use the static data
    // But for Art category, we'll use the actual data from the files

    if (genre === "Art") {
      // Load Art questions from the provided data
      const artQuestions = getArtQuestions(difficulty)
      return artQuestions.map((q: any, index: number) => ({
        id: `art-${difficulty}-${index}`,
        text: q.question,
        options: q.options,
        correctAnswer: q.options.indexOf(q.answer),
        explanation: q.explanation,
        points: difficulty === 'easy' ? 100 : difficulty === 'medium' ? 120 : 150,
      }))
    }

    // For other genres, use the existing mock data
    const questionsData = QUESTION_DATA[genre]?.[difficulty] || []

    return questionsData.map((q: any, index: number) => ({
      id: `${genre.toLowerCase()}-${difficulty}-${index}`,
      text: q.question,
      options: q.options,
      correctAnswer: q.options.indexOf(q.answer),
      points: difficulty === 'easy' ? 100 : difficulty === 'medium' ? 120 : 150,
    }))
  } catch (error) {
    console.error(`Error loading questions for ${genre} ${difficulty}:`, error)
    return []
  }
}

// Function to get Art questions based on difficulty
function getArtQuestions(difficulty: string): any[] {
  const artData: Record<string, any[]> = {
    easy: [
      {
        "question": "What is the Mona Lisa a painting of?",
        "options": ["A woman","A landscape","A still life","A cat"],
        "answer": "A woman",
        "explanation": "The Mona Lisa is a portrait of a woman, Lisa del Giocondo, painted by Leonardo da Vinci."
      },
      {
        "question": "Vincent van Gogh is famous for painting what?",
        "options": ["Starry Night","The Scream","Water Lilies","Guernica"],
        "answer": "Starry Night",
        "explanation": "Starry Night is one of Vincent van Gogh's most famous paintings."
      },
      {
        "question": "What is a sculpture?",
        "options": ["A three-dimensional art piece","A type of dance","A musical instrument","A kind of writing"],
        "answer": "A three-dimensional art piece",
        "explanation": "A sculpture is a three-dimensional art piece, often made from materials like stone, wood, or metal."
      },
      {
        "question": "What is the primary tool used for drawing?",
        "options": ["Pencil","Paintbrush","Chisel","Camera"],
        "answer": "Pencil",
        "explanation": "A pencil is the most common and basic tool for drawing."
      },
      {
        "question": "What is the art of creating pictures using small pieces of colored glass, stone, or tile?",
        "options": ["Mosaic","Fresco","Collage","Tapestry"],
        "answer": "Mosaic",
        "explanation": "Mosaic is the art of creating images with an assemblage of small pieces of colored glass, stone, or other materials."
      }
    ],
    medium: [
      {
        "question": "Which art movement is known for its emphasis on dreams and the subconscious?",
        "options": ["A. Impressionism","B. Surrealism","C. Cubism","D. Expressionism"],
        "answer": "B. Surrealism",
        "explanation": "Surrealism, beginning in the 1920s, focused on the realm of dreams and the irrational."
      },
      {
        "question": "What is the technique of applying paint in thick layers called?",
        "options": ["A. Glazing","B. Sgraffito","C. Impasto","D. Scumbling"],
        "answer": "C. Impasto",
        "explanation": "Impasto is characterized by thick, visible brushstrokes, creating a textured surface."
      },
      {
        "question": "Who painted the Sistine Chapel ceiling?",
        "options": ["A. Leonardo da Vinci","B. Raphael","C. Michelangelo","D. Donatello"],
        "answer": "C. Michelangelo",
        "explanation": "Michelangelo painted the Sistine Chapel ceiling between 1508 and 1512."
      },
      {
        "question": "Which famous painting features a woman with a mysterious smile?",
        "options": ["A. The Starry Night","B. Guernica","C. Mona Lisa","D. The Scream"],
        "answer": "C. Mona Lisa",
        "explanation": "The Mona Lisa, painted by Leonardo da Vinci, is famous for the enigmatic smile of the subject."
      },
      {
        "question": "What is the term for a sculpture that projects slightly from a background?",
        "options": ["A. Round Sculpture","B. Bas-Relief","C. High-Relief","D. Kinetic Sculpture"],
        "answer": "B. Bas-Relief",
        "explanation": "Bas-relief is a sculpture in which the figures project slightly from the background."
      }
    ],
    hard: [
      {
        "question": "Which artistic movement, emerging in the late 1950s, directly challenged the precepts of Abstract Expressionism by incorporating commonplace objects and imagery?",
        "options": ["Conceptual Art","Minimalism","Pop Art","Neo-Expressionism"],
        "answer": "Pop Art",
        "explanation": "Pop Art directly challenged Abstract Expressionism through its use of popular culture imagery."
      },
      {
        "question": "The 'camera obscura,' a precursor to the modern camera, significantly influenced the development of which artistic style during the Renaissance and Baroque periods?",
        "options": ["Impressionism","Cubism","Realism","Fauvism"],
        "answer": "Realism",
        "explanation": "The camera obscura aided artists in accurately depicting perspective and detail, contributing to the rise of realism."
      },
      {
        "question": "Which philosophical concept, explored extensively by Immanuel Kant, significantly impacted the development of Romanticism and its emphasis on subjective experience?",
        "options": ["The Categorical Imperative","Transcendental Aesthetic","The Social Contract","Existentialism"],
        "answer": "Transcendental Aesthetic",
        "explanation": "Kant's Transcendental Aesthetic, dealing with subjective experience of space and time, influenced Romanticism's focus on individual perception."
      },
      {
        "question": "The 'Ashcan School,' a realist artistic movement in the early 20th century United States, primarily depicted scenes of:",
        "options": ["Rural landscapes","Elite society","Urban poverty and everyday life","Classical mythology"],
        "answer": "Urban poverty and everyday life",
        "explanation": "The Ashcan School focused on portraying the realities of urban life, especially among the working class."
      },
      {
        "question": "Which art movement sought to depict objects from multiple viewpoints simultaneously, challenging traditional notions of perspective and representation?",
        "options": ["Expressionism","Cubism","Fauvism","Symbolism"],
        "answer": "Cubism",
        "explanation": "Cubism aimed to represent objects from multiple angles at once, fragmenting and reassembling them on the canvas."
      }
    ]
  }

  return artData[difficulty] || []
}

export const MOCK_GENRES: Genre[] = [
  {
    id: "General Knowledge",
    name: "General Knowledge",
    description: "Diverse questions covering all domains",
    icon: "brain",
    color: "#3B82F6",
    quizCount: 3,
  },
  {
    id: "Science",
    name: "Science",
    description: "General scientific knowledge",
    icon: "flask",
    color: "#06B6D4",
    quizCount: 3,
  },
  {
    id: "Mathematics",
    name: "Mathematics",
    description: "Numbers, algebra, and geometry",
    icon: "target",
    color: "#10B981",
    quizCount: 3,
  },
  {
    id: "Computer Science",
    name: "Computer Science",
    description: "Computing, programming, and technology",
    icon: "cpu",
    color: "#3B82F6",
    quizCount: 3,
  },
  {
    id: "Biology",
    name: "Biology",
    description: "Study of living organisms",
    icon: "flask",
    color: "#10B981",
    quizCount: 3,
  },
  {
    id: "Physics",
    name: "Physics",
    description: "Study of matter, energy, and their interactions",
    icon: "zap",
    color: "#06B6D4",
    quizCount: 3,
  },
  {
    id: "Chemistry",
    name: "Chemistry",
    description: "Study of matter and its transformations",
    icon: "flask",
    color: "#EC4899",
    quizCount: 3,
  },
  {
    id: "History",
    name: "History",
    description: "Study of past events",
    icon: "landmark",
    color: "#F59E0B",
    quizCount: 3,
  },
  {
    id: "Geography",
    name: "Geography",
    description: "Study of places and the relationships between people and their environments",
    icon: "globe",
    color: "#06B6D4",
    quizCount: 3,
  },
  {
    id: "Sports",
    name: "Sports",
    description: "Athletic competitions and sports knowledge",
    icon: "trophy",
    color: "#10B981",
    quizCount: 3,
  },
  {
    id: "Literature",
    name: "Literature",
    description: "Written works and literary analysis",
    icon: "book-open",
    color: "#8B5CF6",
    quizCount: 3,
  },
  {
    id: "Art",
    name: "Art",
    description: "Visual arts and creative expression",
    icon: "sparkles",
    color: "#8B5CF6",
    quizCount: 3,
  },
  {
    id: "Music",
    name: "Music",
    description: "Musical theory, history, and appreciation",
    icon: "sparkles",
    color: "#8B5CF6",
    quizCount: 3,
  },
  {
    id: "Economics",
    name: "Economics",
    description: "Study of production, distribution, and consumption",
    icon: "target",
    color: "#10B981",
    quizCount: 3,
  },
  {
    id: "Business",
    name: "Business",
    description: "Commerce, entrepreneurship, and management",
    icon: "trophy",
    color: "#F59E0B",
    quizCount: 3,
  },
  {
    id: "Finance",
    name: "Finance",
    description: "Money management and financial systems",
    icon: "trophy",
    color: "#8B5CF6",
    quizCount: 3,
  },
  {
    id: "Politics",
    name: "Politics",
    description: "Government, political systems, and policy",
    icon: "landmark",
    color: "#F59E0B",
    quizCount: 3,
  },
  {
    id: "Environment",
    name: "Environment",
    description: "Ecology and environmental science",
    icon: "globe",
    color: "#06B6D4",
    quizCount: 3,
  },
  {
    id: "Astronomy",
    name: "Astronomy",
    description: "Study of celestial objects and phenomena",
    icon: "globe",
    color: "#06B6D4",
    quizCount: 3,
  },
  {
    id: "Medicine",
    name: "Medicine",
    description: "Healthcare and medical science",
    icon: "flask",
    color: "#EC4899",
    quizCount: 3,
  },
  {
    id: "Law",
    name: "Law",
    description: "Legal systems and principles",
    icon: "book-open",
    color: "#EC4899",
    quizCount: 3,
  },
  {
    id: "Psychology",
    name: "Psychology",
    description: "Study of mind and behavior",
    icon: "brain",
    color: "#10B981",
    quizCount: 3,
  },
  {
    id: "Sociology",
    name: "Sociology",
    description: "Study of society and social behavior",
    icon: "globe",
    color: "#EC4899",
    quizCount: 3,
  },
  {
    id: "Philosophy",
    name: "Philosophy",
    description: "Study of fundamental questions about existence",
    icon: "brain",
    color: "#3B82F6",
    quizCount: 3,
  },
  {
    id: "Current Affairs",
    name: "Current Affairs",
    description: "News and world events",
    icon: "book-open",
    color: "#F59E0B",
    quizCount: 3,
  },
]

export const MOCK_QUIZZES: Quiz[] = [
  // General Knowledge Quizzes
  {
    id: "general-knowledge-easy",
    title: "General Knowledge - Easy",
    description: "Test your basic knowledge across various topics",
    genreId: "General Knowledge",
    difficulty: "easy",
    timeLimit: 20,
    pointsMultiplier: 1,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("General Knowledge", "easy").slice(0, 10),
  },
  {
    id: "general-knowledge-medium",
    title: "General Knowledge - Medium",
    description: "Challenge yourself with intermediate general knowledge questions",
    genreId: "General Knowledge",
    difficulty: "medium",
    timeLimit: 25,
    pointsMultiplier: 1.2,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("General Knowledge", "medium").slice(0, 10),
  },
  {
    id: "general-knowledge-hard",
    title: "General Knowledge - Hard",
    description: "Test your expertise with challenging general knowledge questions",
    genreId: "General Knowledge",
    difficulty: "hard",
    timeLimit: 30,
    pointsMultiplier: 1.5,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("General Knowledge", "hard").slice(0, 10),
  },
  // Science Quizzes
  {
    id: "science-easy",
    title: "Science Fundamentals",
    description: "Explore the basics of science",
    genreId: "Science",
    difficulty: "easy",
    timeLimit: 20,
    pointsMultiplier: 1,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Science", "easy").slice(0, 10),
  },
  {
    id: "science-medium",
    title: "Science Intermediate",
    description: "Dive deeper into scientific concepts",
    genreId: "Science",
    difficulty: "medium",
    timeLimit: 25,
    pointsMultiplier: 1.2,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Science", "medium").slice(0, 10),
  },
  {
    id: "science-hard",
    title: "Advanced Science",
    description: "Challenge your scientific knowledge",
    genreId: "Science",
    difficulty: "hard",
    timeLimit: 30,
    pointsMultiplier: 1.5,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Science", "hard").slice(0, 10),
  },
  // Mathematics Quizzes
  {
    id: "mathematics-easy",
    title: "Basic Mathematics",
    description: "Test your fundamental math skills",
    genreId: "Mathematics",
    difficulty: "easy",
    timeLimit: 20,
    pointsMultiplier: 1,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Mathematics", "easy").slice(0, 10),
  },
  {
    id: "mathematics-medium",
    title: "Intermediate Mathematics",
    description: "Challenge your mathematical thinking",
    genreId: "Mathematics",
    difficulty: "medium",
    timeLimit: 25,
    pointsMultiplier: 1.2,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Mathematics", "medium").slice(0, 10),
  },
  {
    id: "mathematics-hard",
    title: "Advanced Mathematics",
    description: "Test your mathematical expertise",
    genreId: "Mathematics",
    difficulty: "hard",
    timeLimit: 30,
    pointsMultiplier: 1.5,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Mathematics", "hard").slice(0, 10),
  },
  // History Quizzes
  {
    id: "history-easy",
    title: "Basic History",
    description: "Learn about historical events and figures",
    genreId: "History",
    difficulty: "easy",
    timeLimit: 20,
    pointsMultiplier: 1,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("History", "easy").slice(0, 10),
  },
  {
    id: "history-medium",
    title: "Historical Events",
    description: "Explore significant historical moments",
    genreId: "History",
    difficulty: "medium",
    timeLimit: 25,
    pointsMultiplier: 1.2,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("History", "medium").slice(0, 10),
  },
  {
    id: "history-hard",
    title: "Advanced History",
    description: "Test your historical knowledge",
    genreId: "History",
    difficulty: "hard",
    timeLimit: 30,
    pointsMultiplier: 1.5,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("History", "hard").slice(0, 10),
  },
  // Art Quizzes
  {
    id: "art-easy",
    title: "Art Fundamentals",
    description: "Explore the basics of visual arts",
    genreId: "Art",
    difficulty: "easy",
    timeLimit: 20,
    pointsMultiplier: 1,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Art", "easy").slice(0, 10),
  },
  {
    id: "art-medium",
    title: "Art Appreciation",
    description: "Dive deeper into art history and techniques",
    genreId: "Art",
    difficulty: "medium",
    timeLimit: 25,
    pointsMultiplier: 1.2,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Art", "medium").slice(0, 10),
  },
  {
    id: "art-hard",
    title: "Advanced Art",
    description: "Challenge your art knowledge and expertise",
    genreId: "Art",
    difficulty: "hard",
    timeLimit: 30,
    pointsMultiplier: 1.5,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Art", "hard").slice(0, 10),
  },
  // Sports Quizzes
  {
    id: "sports-easy",
    title: "Sports Basics",
    description: "Test your knowledge of sports",
    genreId: "Sports",
    difficulty: "easy",
    timeLimit: 20,
    pointsMultiplier: 1,
    isHot: true,
    hotType: "daily",
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Sports", "easy").slice(0, 10),
  },
  {
    id: "sports-medium",
    title: "Sports Knowledge",
    description: "Challenge your sports expertise",
    genreId: "Sports",
    difficulty: "medium",
    timeLimit: 25,
    pointsMultiplier: 1.2,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Sports", "medium").slice(0, 10),
  },
  {
    id: "sports-hard",
    title: "Sports Expert",
    description: "For true sports enthusiasts",
    genreId: "Sports",
    difficulty: "hard",
    timeLimit: 30,
    pointsMultiplier: 1.5,
    isHot: false,
    createdAt: new Date(),
    createdBy: "admin",
    questions: loadQuestionsFromFile("Sports", "hard").slice(0, 10),
  },
]

export const MOCK_USERS: User[] = [
  {
    id: "admin-1",
    email: "admin@quizmaster.com",
    username: "QuizAdmin",
    avatar: "/admin-avatar.png",
    role: "super_admin",
    xp: 50000,
    level: 50,
    totalPoints: 150000,
    streak: 30,
    badges: [
      { id: "b1", name: "Quiz Starter", description: "Complete your first quiz", icon: "star", earnedAt: new Date() },
      { id: "b2", name: "Streak Master", description: "Maintain a 7-day streak", icon: "flame", earnedAt: new Date() },
      { id: "b3", name: "Admin", description: "System administrator", icon: "settings", earnedAt: new Date() },
    ],
    createdAt: new Date(),
    lastActive: new Date(),
  },
  {
    id: "user-1",
    email: "alex@example.com",
    username: "AlexQuizMaster",
    avatar: "/avatar-male-user.jpg",
    role: "user",
    xp: 12500,
    level: 25,
    totalPoints: 45000,
    streak: 7,
    badges: [
      { id: "b1", name: "Quiz Starter", description: "Complete your first quiz", icon: "star", earnedAt: new Date() },
      { id: "b2", name: "Streak Master", description: "Maintain a 7-day streak", icon: "flame", earnedAt: new Date() },
    ],
    createdAt: new Date(),
    lastActive: new Date(),
  },
  {
    id: "user-2",
    email: "sarah@example.com",
    username: "SarahBrainiac",
    avatar: "/avatar-female-user.jpg",
    role: "content_admin",
    xp: 18000,
    level: 32,
    totalPoints: 62000,
    streak: 14,
    badges: [],
    createdAt: new Date(),
    lastActive: new Date(),
  },
  {
    id: "user-3",
    email: "mike@example.com",
    username: "MikeTheGenius",
    role: "user",
    xp: 8500,
    level: 18,
    totalPoints: 28000,
    streak: 3,
    badges: [],
    createdAt: new Date(),
    lastActive: new Date(),
  },
]

export const INITIAL_HOT_SCHEDULE = {
  daily: "sports-1",
  weekly: "movies-1",
  monthly: "tech-1",
  dailyUpdatedAt: new Date(),
  weeklyUpdatedAt: new Date(),
  monthlyUpdatedAt: new Date(),
}
