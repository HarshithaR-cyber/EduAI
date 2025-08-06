import { NextResponse } from 'next/server'

const LearningStepSchema = {
  id: '',
  title: '',
  description: '',
  type: 'lesson' as 'lesson' | 'practice' | 'assessment' | 'project',
  duration: '',
  completed: false,
  difficulty: 'beginner' as 'beginner' | 'intermediate' | 'advanced'
}

// Mock learning path generation since we don't have OpenAI API key
const generateMockLearningPath = (subject: string, studentLevel: string, learningGoal: string) => {
  const subjectTemplates = {
    javascript: {
      title: `${learningGoal} - JavaScript Mastery`,
      description: `A comprehensive JavaScript learning path designed for ${studentLevel} developers focusing on ${learningGoal}`,
      estimatedTime: '8-12 weeks',
      steps: [
        {
          id: '1',
          title: 'JavaScript Fundamentals',
          description: 'Variables, data types, functions, and control structures',
          type: 'lesson' as const,
          duration: '60 min',
          completed: false,
          difficulty: 'beginner' as const
        },
        {
          id: '2',
          title: 'DOM Manipulation',
          description: 'Working with the Document Object Model and events',
          type: 'lesson' as const,
          duration: '75 min',
          completed: false,
          difficulty: 'beginner' as const
        },
        {
          id: '3',
          title: 'Async JavaScript',
          description: 'Promises, async/await, and handling asynchronous operations',
          type: 'lesson' as const,
          duration: '90 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '4',
          title: 'ES6+ Features',
          description: 'Modern JavaScript features and syntax',
          type: 'lesson' as const,
          duration: '80 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '5',
          title: 'JavaScript Project',
          description: 'Build a complete web application using JavaScript',
          type: 'project' as const,
          duration: '180 min',
          completed: false,
          difficulty: 'advanced' as const
        }
      ]
    },
    python: {
      title: `${learningGoal} - Python Development`,
      description: `Master Python programming for ${studentLevel} developers with focus on ${learningGoal}`,
      estimatedTime: '10-14 weeks',
      steps: [
        {
          id: '1',
          title: 'Python Basics',
          description: 'Syntax, variables, data structures, and control flow',
          type: 'lesson' as const,
          duration: '90 min',
          completed: false,
          difficulty: 'beginner' as const
        },
        {
          id: '2',
          title: 'Object-Oriented Programming',
          description: 'Classes, objects, inheritance, and polymorphism',
          type: 'lesson' as const,
          duration: '120 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '3',
          title: 'Python Libraries',
          description: 'Working with popular libraries like NumPy, Pandas, Requests',
          type: 'lesson' as const,
          duration: '100 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '4',
          title: 'Web Development with Flask/Django',
          description: 'Building web applications using Python frameworks',
          type: 'lesson' as const,
          duration: '150 min',
          completed: false,
          difficulty: 'advanced' as const
        },
        {
          id: '5',
          title: 'Python Capstone Project',
          description: 'Build a full-stack application with Python',
          type: 'project' as const,
          duration: '240 min',
          completed: false,
          difficulty: 'advanced' as const
        }
      ]
    },
    react: {
      title: `${learningGoal} - React Development`,
      description: `Complete React.js learning path for ${studentLevel} developers focusing on ${learningGoal}`,
      estimatedTime: '6-10 weeks',
      steps: [
        {
          id: '1',
          title: 'React Fundamentals',
          description: 'Components, JSX, props, and state management',
          type: 'lesson' as const,
          duration: '90 min',
          completed: false,
          difficulty: 'beginner' as const
        },
        {
          id: '2',
          title: 'React Hooks',
          description: 'useState, useEffect, and custom hooks',
          type: 'lesson' as const,
          duration: '80 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '3',
          title: 'State Management',
          description: 'Context API, Redux, and Zustand',
          type: 'lesson' as const,
          duration: '100 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '4',
          title: 'React Router & Navigation',
          description: 'Client-side routing and navigation patterns',
          type: 'lesson' as const,
          duration: '70 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '5',
          title: 'React Application Project',
          description: 'Build a complete React application with modern patterns',
          type: 'project' as const,
          duration: '200 min',
          completed: false,
          difficulty: 'advanced' as const
        }
      ]
    },
    'machine-learning': {
      title: `${learningGoal} - Machine Learning`,
      description: `Comprehensive ML learning path for ${studentLevel} practitioners focusing on ${learningGoal}`,
      estimatedTime: '12-16 weeks',
      steps: [
        {
          id: '1',
          title: 'ML Fundamentals',
          description: 'Introduction to machine learning concepts and algorithms',
          type: 'lesson' as const,
          duration: '120 min',
          completed: false,
          difficulty: 'beginner' as const
        },
        {
          id: '2',
          title: 'Data Preprocessing',
          description: 'Data cleaning, feature engineering, and preparation',
          type: 'lesson' as const,
          duration: '100 min',
          completed: false,
          difficulty: 'beginner' as const
        },
        {
          id: '3',
          title: 'Supervised Learning',
          description: 'Classification and regression algorithms',
          type: 'lesson' as const,
          duration: '150 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '4',
          title: 'Unsupervised Learning',
          description: 'Clustering, dimensionality reduction, and pattern recognition',
          type: 'lesson' as const,
          duration: '130 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '5',
          title: 'Deep Learning Basics',
          description: 'Neural networks and deep learning fundamentals',
          type: 'lesson' as const,
          duration: '180 min',
          completed: false,
          difficulty: 'advanced' as const
        },
        {
          id: '6',
          title: 'ML Project Implementation',
          description: 'End-to-end machine learning project',
          type: 'project' as const,
          duration: '300 min',
          completed: false,
          difficulty: 'advanced' as const
        }
      ]
    },
    'web-development': {
      title: `${learningGoal} - Web Development`,
      description: `Full-stack web development path for ${studentLevel} developers focusing on ${learningGoal}`,
      estimatedTime: '14-18 weeks',
      steps: [
        {
          id: '1',
          title: 'HTML & CSS Fundamentals',
          description: 'Semantic HTML and modern CSS techniques',
          type: 'lesson' as const,
          duration: '90 min',
          completed: false,
          difficulty: 'beginner' as const
        },
        {
          id: '2',
          title: 'JavaScript for Web',
          description: 'DOM manipulation and interactive web features',
          type: 'lesson' as const,
          duration: '120 min',
          completed: false,
          difficulty: 'beginner' as const
        },
        {
          id: '3',
          title: 'Frontend Framework',
          description: 'React, Vue, or Angular development',
          type: 'lesson' as const,
          duration: '150 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '4',
          title: 'Backend Development',
          description: 'Server-side programming with Node.js or Python',
          type: 'lesson' as const,
          duration: '140 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '5',
          title: 'Database Integration',
          description: 'Working with SQL and NoSQL databases',
          type: 'lesson' as const,
          duration: '110 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '6',
          title: 'Full-Stack Project',
          description: 'Build and deploy a complete web application',
          type: 'project' as const,
          duration: '360 min',
          completed: false,
          difficulty: 'advanced' as const
        }
      ]
    },
    'mobile-development': {
      title: `${learningGoal} - Mobile App Development`,
      description: `Mobile development learning path for ${studentLevel} developers focusing on ${learningGoal}`,
      estimatedTime: '10-14 weeks',
      steps: [
        {
          id: '1',
          title: 'Mobile Development Fundamentals',
          description: 'Platform differences and development approaches',
          type: 'lesson' as const,
          duration: '80 min',
          completed: false,
          difficulty: 'beginner' as const
        },
        {
          id: '2',
          title: 'React Native Basics',
          description: 'Components, navigation, and styling in React Native',
          type: 'lesson' as const,
          duration: '120 min',
          completed: false,
          difficulty: 'beginner' as const
        },
        {
          id: '3',
          title: 'Native Features Integration',
          description: 'Camera, GPS, push notifications, and device APIs',
          type: 'lesson' as const,
          duration: '100 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '4',
          title: 'State Management & Data',
          description: 'Redux, AsyncStorage, and API integration',
          type: 'lesson' as const,
          duration: '90 min',
          completed: false,
          difficulty: 'intermediate' as const
        },
        {
          id: '5',
          title: 'App Store Deployment',
          description: 'Publishing to iOS App Store and Google Play Store',
          type: 'lesson' as const,
          duration: '70 min',
          completed: false,
          difficulty: 'advanced' as const
        },
        {
          id: '6',
          title: 'Mobile App Project',
          description: 'Build and publish a complete mobile application',
          type: 'project' as const,
          duration: '280 min',
          completed: false,
          difficulty: 'advanced' as const
        }
      ]
    }
  }

  // Get template or create generic one
  const template = subjectTemplates[subject as keyof typeof subjectTemplates] || {
    title: `${learningGoal} - Learning Journey`,
    description: `A personalized learning path for ${studentLevel} students`,
    estimatedTime: '4-6 weeks',
    steps: [
      {
        id: '1',
        title: 'Introduction and Basics',
        description: `Introduction to ${learningGoal}`,
        type: 'lesson' as const,
        duration: '45 min',
        completed: false,
        difficulty: 'beginner' as const
      },
      {
        id: '2',
        title: 'Core Concepts',
        description: 'Learn the fundamental concepts',
        type: 'lesson' as const,
        duration: '50 min',
        completed: false,
        difficulty: 'intermediate' as const
      },
      {
        id: '3',
        title: 'Practice Session',
        description: 'Apply what you have learned',
        type: 'practice' as const,
        duration: '40 min',
        completed: false,
        difficulty: 'intermediate' as const
      },
      {
        id: '4',
        title: 'Assessment',
        description: 'Test your knowledge',
        type: 'assessment' as const,
        duration: '30 min',
        completed: false,
        difficulty: 'intermediate' as const
      },
      {
        id: '5',
        title: 'Final Project',
        description: 'Complete a comprehensive project',
        type: 'project' as const,
        duration: '90 min',
        completed: false,
        difficulty: 'advanced' as const
      }
    ]
  }

  return template
}

export async function POST(req: Request) {
  try {
    const { subject, studentLevel, learningGoal } = await req.json()

    if (!subject || !studentLevel || !learningGoal) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Simulate API delay for realistic experience
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Generate mock learning path
    const learningPath = generateMockLearningPath(subject, studentLevel, learningGoal)

    return NextResponse.json(learningPath)

  } catch (error) {
    console.error('Error generating learning path:', error)
    return NextResponse.json(
      { error: 'Failed to generate learning path' },
      { status: 500 }
    )
  }
}
