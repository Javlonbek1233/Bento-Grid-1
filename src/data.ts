import { Course, Teacher, PricingPlan } from './types';

export const TEACHERS: Teacher[] = [
  {
    id: 't1',
    name: 'Sarah Drasner',
    role: 'Former Director of Engineering at Google',
    bio: 'Sarah is an award-winning developer, designer, and author. She helps developers master UI engineering using production-grade React patterns.',
    rating: 4.9,
    reviewsCount: 1420,
    studentsCount: 48900,
    coursesCount: 3,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    specialties: ['React 19', 'Next.js', 'Framer Motion', 'Tailwind CSS']
  },
  {
    id: 't2',
    name: 'Marcus Sterling',
    role: 'Principal UX Architect at Aether Design',
    bio: 'Marcus has spent over 15 years reshaping product architectures for Fortune 500 startups. He teaches pure design systems, micro-interactions, and visual psychology.',
    rating: 4.8,
    reviewsCount: 935,
    studentsCount: 22400,
    coursesCount: 2,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    specialties: ['UX Research', 'Figma Systems', 'Product Strategy', 'Interactions']
  },
  {
    id: 't3',
    name: 'Elena Rostova',
    role: 'AI Research Lead at NeuralLabs',
    bio: 'Elena is a pioneer in LLM tuning and conversational application design. She simplifies complex vector embedding architectures and neural system integrations for standard engineers.',
    rating: 4.95,
    reviewsCount: 1850,
    studentsCount: 61000,
    coursesCount: 4,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    specialties: ['Machine Learning', 'API Design', 'Vector Databases', 'Prompt Eng.']
  },
  {
    id: 't4',
    name: 'Kenji Takahashi',
    role: 'Brand Visionary & Chief Marketing Strategist',
    bio: 'Kenji has engineered virality campaigns that defined modern digital growth. He specializes in hyper-segmented user targeting, brand positioning storytelling, and performance marketing.',
    rating: 4.7,
    reviewsCount: 512,
    studentsCount: 14800,
    coursesCount: 1,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    specialties: ['Copywriting', 'SEO Orchestration', 'Ad Campaigns', 'Growth Hacking']
  }
];

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Mastering React 19, Server Actions & Vite',
    description: 'Build enterprise-ready web apps using React 19’s latest compiler features, useOptimistic, useActionState, dynamic server integrations, and responsive animation loops.',
    category: 'development',
    instructorId: 't1',
    level: 'Advanced',
    duration: '14h 30m',
    rating: 4.9,
    studentsCount: 12400,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600',
    lessons: [
      {
        id: 'c1-l1',
        courseId: 'c1',
        title: 'Introduction to React 19 Compiler & Ecosystem',
        duration: '06:15',
        type: 'video',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        content: `### Welcome to the React 19 Era!

In this module, we will explore the **React Compiler (React Forget)**, a breakthrough that automates memoization. No more writing \`useMemo\` or \`useCallback\` everywhere!

Key takeaways for today:
1. Understanding the compiler's compilation pipelines
2. Viewing structural changes in React Fiber reconciliation
3. Setting up a new project with the Vite compiler plugin`
      },
      {
        id: 'c1-l2',
        courseId: 'c1',
        title: 'Interactive Quiz: Check Your React 19 Core Concepts',
        duration: '04:00',
        type: 'quiz',
        quizQuestions: [
          {
            id: 'c1-l2-q1',
            question: 'What is the primary benefit of the React 19 Compiler?',
            options: [
              'It compiles JavaScript to WebAssembly for faster execution speed.',
              'It automatically handles dependency-array memoization (rendering optimizations) without useMemo or useCallback.',
              'It compiles React to run natively on Apple Watch and TV systems.',
              'It replaces standard CSS modules with styled elements during transpilation.'
            ],
            correctAnswerIndex: 1
          },
          {
            id: 'c1-l2-q2',
            question: 'Which new React 19 hooks are used specifically to handle state updates in action flows?',
            options: [
              'useActionState, useFormStatus, and useOptimistic',
              'useActionHistory, useServerStore, and useLoaderState',
              'useTaskRunner, useRevalidation, and useOptimizedObject',
              'useAsyncTransaction, useNetworkGuard, and useFormAction'
            ],
            correctAnswerIndex: 0
          }
        ]
      },
      {
        id: 'c1-l3',
        courseId: 'c1',
        title: 'Exercise: Write Your First Custom Action Hook',
        duration: '10:00',
        type: 'coding',
        codeTemplate: `// Implement an action feedback hook that supports loading states!
import { useState } from 'react';

export function useFormHandler() {
  const [pending, setPending] = useState(false);
  const [data, setData] = useState(null);

  const performAction = async (submitData) => {
    setPending(true);
    // 1. Simulate an async api response with a 1000ms delay.
    // 2. Resolve with a message: "Form processed successfully: " + submitData.username.
    // WRITE YOUR CODE HERE:
    
  };

  return { performAction, pending, data };
}`,
        codeSol: `// Implement an action feedback hook that supports loading states!
import { useState } from 'react';

export function useFormHandler() {
  const [pending, setPending] = useState(false);
  const [data, setData] = useState(null);

  const performAction = async (submitData) => {
    setPending(true);
    // 1. Simulate an async api response with a 1000ms delay.
    // 2. Resolve with a message: "Form processed successfully: " + submitData.username.
    // WRITE YOUR CODE HERE:
    await new Promise(r => setTimeout(r, 1000));
    setData({ message: "Form processed successfully: " + submitData.username });
    setPending(false);
  };

  return { performAction, pending, data };
}`,
        codeLanguage: 'typescript'
      }
    ]
  },
  {
    id: 'c2',
    title: 'Complete UX Architecture: UI Design & User Psychology',
    description: 'Learn the principles of information design, interactive feedback loops, responsive visual layouts, and the psychology behind high-converting modern user interfaces.',
    category: 'design',
    instructorId: 't2',
    level: 'Intermediate',
    duration: '08h 15m',
    rating: 4.8,
    studentsCount: 8900,
    image: 'https://images.unsplash.com/photo-1541462608141-ad4979e408c9?auto=format&fit=crop&q=80&w=600',
    lessons: [
      {
        id: 'c2-l1',
        courseId: 'c2',
        title: 'Cognitive Load and Aesthetic Usability Effect',
        duration: '12:00',
        type: 'video',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        content: `### High-fidelity UX Strategy

The **Aesthetic-Usability Effect** describes a user tendency to perceive attractive products as much more usable than unattractive products.

#### Core Principles of Visual Tension:
- **Gestalt Principles**: Common region, proximity, enclosure, similarity.
- **Hick's Law**: Time to make a decision increases logarithmically with options.
- **Fitts's Law**: Bigger, closer targets are easier to acquire.`
      },
      {
        id: 'c2-l2',
        courseId: 'c2',
        title: 'Interface Analysis & UX Evaluation',
        duration: '05:00',
        type: 'quiz',
        quizQuestions: [
          {
            id: 'c2-l2-q1',
            question: "What is the core premise of Hick's Law?",
            options: [
              'The aesthetic appearance of buttons directly doubles their click probability.',
              'The complexity of an interface increases geometrically with the density of text labels.',
              'The time it takes to make a decision increases with the number and complexity of choices.',
              'The error rate of form fields is inversely proportional to their surrounding whitespace.'
            ],
            correctAnswerIndex: 2
          }
        ]
      }
    ]
  },
  {
    id: 'c3',
    title: 'AI Applied Systems: Vectors, RAG & LLM APIs',
    description: 'Demystify vector databases, RAG (Retrieval-Augmented Generation), agent orchestration, context window compression techniques, and build direct high-speed client proxies.',
    category: 'development',
    instructorId: 't3',
    level: 'Advanced',
    duration: '18h 45m',
    rating: 4.95,
    studentsCount: 21500,
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=600',
    lessons: [
      {
        id: 'c3-l1',
        courseId: 'c3',
        title: 'What is Retrieval-Augmented Generation (RAG)?',
        duration: '15:20',
        type: 'video',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        content: `### The RAG Blueprint

Retrieval-Augmented Generation bridges static Model training with dynamic external enterprise search systems in three processes:
1. **Embedding Generator**: Turns unstructured data from user documents into multi-dimensional vectors.
2. **Vector Retrieval**: Computes mathematical cosine similarities to select highly relevant text chunks.
3. **Augmented Prompt**: Feeds query + retrieved context directly into the LLMs.`
      },
      {
        id: 'c3-l2',
        courseId: 'c3',
        title: 'Knowledge Check: RAG Architecture',
        duration: '08:00',
        type: 'quiz',
        quizQuestions: [
          {
            id: 'c3-l2-q1',
            question: 'What calculation is most commonly used inside vector stores to perform search retrieval?',
            options: [
              'RSA Cryptographic Signature Verification',
              'Levenshtein string edit distance matching',
              'Mathematical Cosine Similarity or Dot Product computation',
              'Floating-point regression averaging'
            ],
            correctAnswerIndex: 2
          }
        ]
      }
    ]
  },
  {
    id: 'c4',
    title: 'Brand Growth Dynamics: Storytelling and Virality Blueprint',
    description: 'Learn SEO framework engineering, custom demographic messaging, high-converting social channels orchestration, and analytical feedback loops.',
    category: 'business',
    instructorId: 't4',
    level: 'Beginner',
    duration: '06h 50m',
    rating: 4.65,
    studentsCount: 4200,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    lessons: [
      {
        id: 'c4-l1',
        courseId: 'c4',
        title: 'The Viral Engine: Emotion, Triggers & Public Currency',
        duration: '09:40',
        type: 'video',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        content: `### Storytelling as Infrastructure

Why do some brands spread organically while others go unnoticed?
- **Social Currency**: Does it make the sender look smart or empathetic?
- **Triggers**: Environmental stimuli that remind users of a topic.
- **Emotion**: High-arousal emotions (awe, excitement, amusement) catalyze sharing.`
      }
    ]
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'p1',
    name: 'Starter',
    priceMonthly: 0,
    priceAnnually: 0,
    description: 'Perfect for curiosity-seekers getting introduced to professional workflows.',
    features: [
      'Access to 2 beginner-level courses',
      'Interactive quiz evaluations',
      'Static markdown study sheets',
      'Community chat & forum access',
      'Mobile web application optimization'
    ]
  },
  {
    id: 'p2',
    name: 'Premium Member',
    priceMonthly: 29,
    priceAnnually: 24,
    description: 'Our most popular plan. Direct learning velocity for full-time engineers and designers.',
    features: [
      'Unlimited access to ALL courses (40+ hours)',
      'Submittable interactive coding sandboxes',
      'Instructor-graded assignments & support',
      'Direct scheduling consultation calls',
      'Official verified Graduation Certificates',
      'Early access to weekly course releases'
    ],
    isPopular: true
  },
  {
    id: 'p3',
    name: 'Enterprise Apex',
    priceMonthly: 89,
    priceAnnually: 75,
    description: 'Pre-configured team analytics, private workspace boards, and direct group advisory.',
    features: [
      'Everything in Premium for up to 5 members',
      'One-on-one professional architecture audits',
      'Private channel for 15-minute SLA QA support',
      'Continuous telemetry skills tracking reports',
      'Custom workspace branding configuration',
      'Bulk licensing capabilities'
    ]
  }
];
