export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string; // e.g. "12:30"
  type: 'video' | 'quiz' | 'coding' | 'text';
  videoUrl?: string; // or mockup video controls
  content?: string;  // markdown or HTML contents
  quizQuestions?: QuizQuestion[];
  codeTemplate?: string;
  codeSol?: string;
  codeLanguage?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: 'development' | 'design' | 'business' | 'marketing' | 'photography';
  instructorId: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string; // e.g. "14 hours"
  rating: number; // e.g. 4.8
  studentsCount: number;
  image: string; // CSS or URL representation
  lessons: Lesson[];
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  studentsCount: number;
  coursesCount: number;
  avatar: string;
  specialties: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnually: number;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface UserStats {
  xp: number;
  streak: number;
  totalHours: number;
  completedLessons: string[]; // lessonIds
  bookmarkedCourses: string[]; // courseIds
  skills: { name: string; level: number }[]; // skill mapping
}
