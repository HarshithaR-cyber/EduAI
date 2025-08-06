'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CheckCircle, Clock, FileText, BarChart3, BookOpen, Target, Star, ArrowLeft, Trophy, Brain, Zap, Code, Play, Award, TrendingUp, Users, Lightbulb } from 'lucide-react'

interface Question {
  id: string
  type: 'multiple-choice' | 'short-answer' | 'essay' | 'true-false' | 'coding' | 'drag-drop' | 'fill-blank'
  question: string
  options?: string[]
  correctAnswer?: string | string[]
  points: number
  difficulty: 'easy' | 'medium' | 'hard'
  topic: string
  explanation?: string
  codeTemplate?: string
  hints?: string[]
}

interface Assessment {
  id: string
  title: string
  subject: string
  learningPath: string
  questions: Question[]
  timeLimit: number
  totalPoints: number
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  description: string
  type: 'quiz' | 'coding-challenge' | 'project-based' | 'comprehensive'
  prerequisites?: string[]
  estimatedTime?: string
}

interface LearningPathProgress {
  pathId: string
  pathTitle: string
  subject: string
  completedSteps: number
  totalSteps: number
  currentLevel: string
}

interface AIFeedback {
  overallScore: number
  strengths: string[]
  weaknesses: string[]
  recommendations: string[]
  nextSteps: string[]
  studyPlan: {
    topic: string
    priority: 'high' | 'medium' | 'low'
    estimatedTime: string
    resources: string[]
  }[]
}

export default function AssessmentPage() {
  const [selectedPath, setSelectedPath] = useState<string>('')
  const [currentAssessment, setCurrentAssessment] = useState<Assessment | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [assessmentStarted, setAssessmentStarted] = useState(false)
  const [assessmentCompleted, setAssessmentCompleted] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [aiFeedback, setAiFeedback] = useState<AIFeedback | null>(null)
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(false)
  const [activeTab, setActiveTab] = useState('learning-paths')

  // Mock learning path progress data
  const learningPaths: LearningPathProgress[] = [
    {
      pathId: '1',
      pathTitle: 'JavaScript Fundamentals',
      subject: 'JavaScript',
      completedSteps: 3,
      totalSteps: 5,
      currentLevel: 'intermediate'
    },
    {
      pathId: '2',
      pathTitle: 'React Development',
      subject: 'React',
      completedSteps: 2,
      totalSteps: 4,
      currentLevel: 'beginner'
    },
    {
      pathId: '3',
      pathTitle: 'Python Programming',
      subject: 'Python',
      completedSteps: 1,
      totalSteps: 4,
      currentLevel: 'beginner'
    },
    {
      pathId: '4',
      pathTitle: 'C Programming Fundamentals',
      subject: 'C Programming',
      completedSteps: 0,
      totalSteps: 9,
      currentLevel: 'beginner'
    }
  ]

  // Comprehensive assessment database
  const pathAssessments: Record<string, Assessment[]> = {
    '1': [
      {
        id: 'js-quiz-basic',
        title: 'JavaScript Basics Quiz',
        subject: 'JavaScript',
        learningPath: 'JavaScript Fundamentals',
        type: 'quiz',
        timeLimit: 30,
        totalPoints: 100,
        difficulty: 'beginner',
        description: 'Test your understanding of JavaScript fundamentals including variables, functions, and basic syntax',
        questions: [
          {
            id: '1',
            type: 'multiple-choice',
            question: 'What is the correct way to declare a variable in modern JavaScript?',
            options: ['var x = 5;', 'let x = 5;', 'const x = 5;', 'Both let and const are correct'],
            correctAnswer: 'Both let and const are correct',
            points: 10,
            difficulty: 'easy',
            topic: 'Variables & Data Types',
            explanation: 'Both let and const are modern ways to declare variables in JavaScript. Use const for values that won\'t change, and let for values that will change.'
          },
          {
            id: '2',
            type: 'coding',
            question: 'Write a function that takes two numbers and returns their sum.',
            points: 20,
            difficulty: 'easy',
            topic: 'Functions',
            codeTemplate: 'function addNumbers(a, b) {\n  // Your code here\n}',
            hints: ['Use the + operator to add numbers', 'Don\'t forget to return the result']
          }
        ]
      },
      {
        id: 'js-coding-challenge',
        title: 'JavaScript Coding Challenge',
        subject: 'JavaScript',
        learningPath: 'JavaScript Fundamentals',
        type: 'coding-challenge',
        timeLimit: 60,
        totalPoints: 200,
        difficulty: 'intermediate',
        description: 'Solve complex JavaScript problems involving algorithms and data manipulation',
        questions: [
          {
            id: '1',
            type: 'coding',
            question: 'Implement a function that finds the longest palindromic substring in a given string.',
            points: 50,
            difficulty: 'hard',
            topic: 'String Algorithms',
            codeTemplate: 'function longestPalindrome(s) {\n  // Your implementation here\n  return "";\n}',
            hints: ['Consider using dynamic programming', 'Think about expanding around centers']
          }
        ]
      }
    ],
    '4': [
      {
        id: 'c-fundamentals-quiz',
        title: 'C Programming Fundamentals Quiz',
        subject: 'C Programming',
        learningPath: 'C Programming Fundamentals',
        type: 'quiz',
        timeLimit: 45,
        totalPoints: 150,
        difficulty: 'beginner',
        description: 'Comprehensive assessment of C programming basics including syntax, data types, and control structures',
        prerequisites: ['Basic understanding of programming concepts', 'Familiarity with C syntax'],
        estimatedTime: '45 minutes',
        questions: [
          {
            id: '1',
            type: 'multiple-choice',
            question: 'Which of the following is the correct way to declare an integer variable in C?',
            options: ['integer x;', 'int x;', 'var x;', 'number x;'],
            correctAnswer: 'int x;',
            points: 10,
            difficulty: 'easy',
            topic: 'Data Types',
            explanation: 'In C, integers are declared using the "int" keyword followed by the variable name.'
          },
          {
            id: '2',
            type: 'multiple-choice',
            question: 'What is the output of the following C code?\n\n```c\nint x = 5;\nprintf("%d", ++x);\n```',
            options: ['5', '6', '4', 'Compilation error'],
            correctAnswer: '6',
            points: 15,
            difficulty: 'medium',
            topic: 'Operators',
            explanation: 'The ++x is a pre-increment operator, which increments x by 1 before using its value, so it prints 6.'
          },
          {
            id: '3',
            type: 'coding',
            question: 'Write a C function that calculates the factorial of a given positive integer using recursion.',
            points: 25,
            difficulty: 'medium',
            topic: 'Functions & Recursion',
            codeTemplate: '#include <stdio.h>\n\nint factorial(int n) {\n    // Your code here\n}\n\nint main() {\n    printf("%d", factorial(5));\n    return 0;\n}',
            hints: ['Base case: factorial of 0 or 1 is 1', 'Recursive case: n * factorial(n-1)']
          },
          {
            id: '4',
            type: 'fill-blank',
            question: 'Complete the C code to swap two integers using pointers:\n\n```c\nvoid swap(int *a, int *b) {\n    int temp = ____;\n    *a = ____;\n    *b = ____;\n}\n```',
            correctAnswer: ['*a', '*b', 'temp'],
            points: 20,
            difficulty: 'medium',
            topic: 'Pointers',
            explanation: 'To swap using pointers, store the value pointed by a in temp, then assign value of b to a, and temp to b.'
          },
          {
            id: '5',
            type: 'multiple-choice',
            question: 'Which header file is required to use the malloc() function in C?',
            options: ['<stdio.h>', '<stdlib.h>', '<string.h>', '<math.h>'],
            correctAnswer: '<stdlib.h>',
            points: 10,
            difficulty: 'easy',
            topic: 'Memory Management',
            explanation: 'The malloc() function for dynamic memory allocation is declared in <stdlib.h>.'
          },
          {
            id: '6',
            type: 'coding',
            question: 'Write a C program that reads a string from the user and counts the number of vowels in it.',
            points: 30,
            difficulty: 'medium',
            topic: 'Strings & Arrays',
            codeTemplate: '#include <stdio.h>\n#include <string.h>\n\nint countVowels(char str[]) {\n    // Your code here\n}\n\nint main() {\n    char str[100];\n    printf("Enter a string: ");\n    fgets(str, sizeof(str), stdin);\n    printf("Number of vowels: %d", countVowels(str));\n    return 0;\n}',
            hints: ['Check each character against vowels (a, e, i, o, u)', 'Consider both uppercase and lowercase', 'Use a loop to iterate through the string']
          },
          {
            id: '7',
            type: 'true-false',
            question: 'In C, arrays are passed to functions by reference by default.',
            correctAnswer: 'true',
            points: 10,
            difficulty: 'medium',
            topic: 'Arrays & Functions',
            explanation: 'When an array is passed to a function in C, only the address of the first element is passed, making it effectively pass-by-reference.'
          },
          {
            id: '8',
            type: 'multiple-choice',
            question: 'What is the size of a pointer variable in a 64-bit system?',
            options: ['4 bytes', '8 bytes', '16 bytes', 'Depends on the data type it points to'],
            correctAnswer: '8 bytes',
            points: 15,
            difficulty: 'medium',
            topic: 'Pointers',
            explanation: 'In a 64-bit system, pointer variables are 8 bytes (64 bits) regardless of the data type they point to.'
          },
          {
            id: '9',
            type: 'coding',
            question: 'Implement a C function that finds the largest element in an array of integers.',
            points: 25,
            difficulty: 'easy',
            topic: 'Arrays',
            codeTemplate: '#include <stdio.h>\n\nint findLargest(int arr[], int size) {\n    // Your code here\n}\n\nint main() {\n    int arr[] = {3, 7, 2, 9, 1};\n    int size = sizeof(arr) / sizeof(arr[0]);\n    printf("Largest element: %d", findLargest(arr, size));\n    return 0;\n}',
            hints: ['Initialize a variable with the first element', 'Compare each element with the current maximum', 'Update the maximum when a larger element is found']
          }
        ]
      },
      {
        id: 'c-pointers-challenge',
        title: 'C Pointers & Memory Management Challenge',
        subject: 'C Programming',
        learningPath: 'C Programming Fundamentals',
        type: 'coding-challenge',
        timeLimit: 90,
        totalPoints: 250,
        difficulty: 'intermediate',
        description: 'Advanced assessment focusing on pointer manipulation, dynamic memory allocation, and memory management in C',
        prerequisites: ['Understanding of basic C syntax', 'Knowledge of pointers and arrays', 'Familiarity with dynamic memory allocation'],
        questions: [
          {
            id: '1',
            type: 'coding',
            question: 'Implement a function that dynamically allocates memory for an array of integers, initializes it with values 1 to n, and returns the pointer to the array.',
            points: 50,
            difficulty: 'medium',
            topic: 'Dynamic Memory Allocation',
            codeTemplate: '#include <stdio.h>\n#include <stdlib.h>\n\nint* createArray(int n) {\n    // Your implementation here\n}\n\nvoid printArray(int* arr, int n) {\n    for(int i = 0; i < n; i++) {\n        printf("%d ", arr[i]);\n    }\n    printf("\\n");\n}\n\nint main() {\n    int* arr = createArray(5);\n    printArray(arr, 5);\n    free(arr);\n    return 0;\n}',
            hints: ['Use malloc to allocate memory', 'Initialize array elements in a loop', 'Don\'t forget to check if malloc succeeded']
          }
        ]
      },
      {
        id: 'c-project-assessment',
        title: 'C Programming Project: Student Management System',
        subject: 'C Programming',
        learningPath: 'C Programming Fundamentals',
        type: 'project-based',
        timeLimit: 180,
        totalPoints: 300,
        difficulty: 'advanced',
        description: 'Build a complete student management system demonstrating file I/O, structures, and modular programming',
        prerequisites: ['Completion of C fundamentals', 'Understanding of structures', 'Knowledge of file operations'],
        questions: [
          {
            id: '1',
            type: 'coding',
            question: 'Create a student management system that can add, display, search, and delete student records. Use structures to represent student data and implement file I/O for data persistence.',
            points: 300,
            difficulty: 'hard',
            topic: 'Complete Project',
            codeTemplate: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n// Define student structure\ntypedef struct {\n    int id;\n    char name[50];\n    float grade;\n} Student;\n\n// Function prototypes\nvoid addStudent();\nvoid displayStudents();\nvoid searchStudent();\nvoid deleteStudent();\nvoid saveToFile();\nvoid loadFromFile();\n\nint main() {\n    // Your main program logic here\n    return 0;\n}',
            hints: [
              'Use an array or linked list to store student records',
              'Implement menu-driven interface',
              'Use file operations for data persistence',
              'Handle edge cases and input validation'
            ]
          }
        ]
      }
    ]
  }

  // Custom assessment state
  const [customAssessment, setCustomAssessment] = useState({
    subject: '',
    difficulty: '',
    type: 'quiz' as 'quiz' | 'coding-challenge' | 'project-based',
    questionCount: '10',
    timeLimit: '30'
  })
  const [isGenerating, setIsGenerating] = useState(false)

  const startAssessment = (pathId: string, assessmentId?: string) => {
    const assessments = pathAssessments[pathId] || []
    const assessment = assessmentId 
      ? assessments.find(a => a.id === assessmentId)
      : assessments[0]
    
    if (!assessment) return

    setCurrentAssessment(assessment)
    setSelectedPath(pathId)
    setAssessmentStarted(true)
    setTimeRemaining(assessment.timeLimit * 60)
    setCurrentQuestionIndex(0)
    setAnswers({})
  }

  const handleAnswerChange = (questionId: string, answer: string | string[]) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const nextQuestion = () => {
    if (currentQuestionIndex < (currentAssessment?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const generateAIFeedback = async (assessment: Assessment, userAnswers: Record<string, string | string[]>, finalScore: number) => {
    setIsGeneratingFeedback(true)
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const percentage = (finalScore / assessment.totalPoints) * 100
    
    const feedback: AIFeedback = {
      overallScore: percentage,
      strengths: [
        'Strong understanding of basic syntax and data types',
        'Good grasp of control structures and loops',
        'Excellent problem-solving approach'
      ],
      weaknesses: [
        'Need more practice with pointer arithmetic',
        'Memory management concepts require reinforcement',
        'Function parameter passing needs attention'
      ],
      recommendations: [
        'Practice more coding exercises on pointers and arrays',
        'Review memory allocation and deallocation concepts',
        'Work on debugging techniques and error handling',
        'Study advanced topics like function pointers'
      ],
      nextSteps: [
        'Complete the advanced C programming modules',
        'Start working on data structures implementation',
        'Practice with real-world C programming projects',
        'Consider learning about system programming concepts'
      ],
      studyPlan: [
        {
          topic: 'Pointer Arithmetic',
          priority: 'high',
          estimatedTime: '2-3 hours',
          resources: ['Interactive pointer exercises', 'Memory visualization tools', 'Practice problems']
        },
        {
          topic: 'Dynamic Memory Management',
          priority: 'high',
          estimatedTime: '3-4 hours',
          resources: ['malloc/free tutorials', 'Memory leak detection', 'Best practices guide']
        },
        {
          topic: 'Advanced Functions',
          priority: 'medium',
          estimatedTime: '2 hours',
          resources: ['Function pointer examples', 'Callback implementations', 'Modular programming']
        }
      ]
    }
    
    setAiFeedback(feedback)
    setIsGeneratingFeedback(false)
  }

  const submitAssessment = async () => {
    if (!currentAssessment) return

    // Calculate score
    let totalScore = 0
    currentAssessment.questions.forEach(question => {
      const userAnswer = answers[question.id]
      if (question.type === 'multiple-choice' || question.type === 'true-false') {
        if (userAnswer === question.correctAnswer) {
          totalScore += question.points
        }
      } else if (question.type === 'fill-blank') {
        if (Array.isArray(question.correctAnswer) && Array.isArray(userAnswer)) {
          const correctCount = userAnswer.filter((answer, index) => 
            answer === question.correctAnswer![index]
          ).length
          totalScore += Math.floor((correctCount / question.correctAnswer.length) * question.points)
        }
      } else if (question.type === 'short-answer' || question.type === 'essay' || question.type === 'coding') {
        // For non-multiple choice, give partial credit if answered
        if (userAnswer && (typeof userAnswer === 'string' ? userAnswer.trim().length > 0 : userAnswer.length > 0)) {
          totalScore += Math.floor(question.points * 0.7) // 70% credit for attempt
        }
      }
    })

    setScore(totalScore)
    setAssessmentCompleted(true)
    setShowResults(true)
    
    // Generate AI feedback
    await generateAIFeedback(currentAssessment, answers, totalScore)
  }

  const resetAssessment = () => {
    setCurrentAssessment(null)
    setSelectedPath('')
    setAssessmentStarted(false)
    setAssessmentCompleted(false)
    setShowResults(false)
    setCurrentQuestionIndex(0)
    setAnswers({})
    setScore(0)
    setAiFeedback(null)
  }

  const renderQuestion = (question: Question) => {
    const answer = answers[question.id] || ''

    switch (question.type) {
      case 'multiple-choice':
        return (
          <div className="space-y-4">
            <RadioGroup
              value={answer as string}
              onValueChange={(value) => handleAnswerChange(question.id, value)}
            >
              {question.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`${question.id}-${index}`} />
                  <Label htmlFor={`${question.id}-${index}`} className="flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
            {question.hints && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Hints</span>
                </div>
                <ul className="text-sm text-blue-700 space-y-1">
                  {question.hints.map((hint, index) => (
                    <li key={index}>• {hint}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )

      case 'true-false':
        return (
          <RadioGroup
            value={answer as string}
            onValueChange={(value) => handleAnswerChange(question.id, value)}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="true" id={`${question.id}-true`} />
              <Label htmlFor={`${question.id}-true`}>True</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="false" id={`${question.id}-false`} />
              <Label htmlFor={`${question.id}-false`}>False</Label>
            </div>
          </RadioGroup>
        )

      case 'fill-blank':
        const blanks = Array.isArray(question.correctAnswer) ? question.correctAnswer.length : 1
        return (
          <div className="space-y-3">
            <div className="text-sm text-gray-600 mb-3">
              Fill in the blanks in order:
            </div>
            {Array.from({ length: blanks }, (_, index) => (
              <div key={index} className="flex items-center gap-2">
                <Label className="text-sm font-medium">Blank {index + 1}:</Label>
                <Input
                  value={(answer as string[])?.[index] || ''}
                  onChange={(e) => {
                    const newAnswers = Array.isArray(answer) ? [...answer] : []
                    newAnswers[index] = e.target.value
                    handleAnswerChange(question.id, newAnswers)
                  }}
                  placeholder={`Enter answer for blank ${index + 1}`}
                  className="flex-1"
                />
              </div>
            ))}
          </div>
        )

      case 'short-answer':
        return (
          <Input
            value={answer as string}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
            placeholder="Enter your answer..."
            className="mt-2"
          />
        )

      case 'essay':
      case 'coding':
        return (
          <div className="space-y-4">
            {question.codeTemplate && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <Label className="text-sm font-medium text-gray-700">Code Template:</Label>
                <pre className="text-sm text-gray-800 mt-1 whitespace-pre-wrap">{question.codeTemplate}</pre>
              </div>
            )}
            <Textarea
              value={answer as string}
              onChange={(e) => handleAnswerChange(question.id, e.target.value)}
              placeholder={question.type === 'coding' ? "Write your code here..." : "Write your essay response..."}
              rows={question.type === 'coding' ? 12 : 6}
              className="font-mono text-sm"
            />
            {question.hints && (
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Hints</span>
                </div>
                <ul className="text-sm text-blue-700 space-y-1">
                  {question.hints.map((hint, index) => (
                    <li key={index}>• {hint}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )

      default:
        return null
    }
  }

  const generateCustomAssessment = async () => {
    if (!customAssessment.subject || !customAssessment.difficulty) return
    
    setIsGenerating(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Generate custom assessment based on selections
    const customAssessmentData: Assessment = {
      id: 'custom-assessment',
      title: `${customAssessment.subject.charAt(0).toUpperCase() + customAssessment.subject.slice(1)} Custom Assessment`,
      subject: customAssessment.subject,
      learningPath: 'Custom Assessment',
      type: customAssessment.type,
      timeLimit: parseInt(customAssessment.timeLimit),
      totalPoints: parseInt(customAssessment.questionCount) * 10,
      difficulty: customAssessment.difficulty as 'beginner' | 'intermediate' | 'advanced',
      description: `Custom ${customAssessment.difficulty} level ${customAssessment.type} for ${customAssessment.subject}`,
      questions: generateCustomQuestions(customAssessment.subject, customAssessment.difficulty, parseInt(customAssessment.questionCount), customAssessment.type)
    }
    
    setCurrentAssessment(customAssessmentData)
    setSelectedPath('custom')
    setAssessmentStarted(true)
    setTimeRemaining(customAssessmentData.timeLimit * 60)
    setCurrentQuestionIndex(0)
    setAnswers({})
    setIsGenerating(false)
  }

  const generateCustomQuestions = (subject: string, difficulty: string, count: number, type: string): Question[] => {
    const questionTemplates = {
      'c-programming': {
        beginner: [
          {
            question: 'What is the correct way to declare an integer variable in C?',
            options: ['integer x;', 'int x;', 'var x;', 'number x;'],
            correctAnswer: 'int x;',
            topic: 'Data Types'
          },
          {
            question: 'Which header file is required to use printf() function?',
            options: ['<stdlib.h>', '<stdio.h>', '<string.h>', '<math.h>'],
            correctAnswer: '<stdio.h>',
            topic: 'Header Files'
          }
        ],
        intermediate: [
          {
            question: 'What does the & operator do when used with a variable?',
            options: ['Gets the value', 'Gets the address', 'Performs AND operation', 'Declares a pointer'],
            correctAnswer: 'Gets the address',
            topic: 'Pointers'
          }
        ],
        advanced: [
          {
            question: 'What is the purpose of the volatile keyword in C?',
            options: ['Makes variable constant', 'Prevents optimization', 'Allocates memory', 'Creates pointer'],
            correctAnswer: 'Prevents optimization',
            topic: 'Advanced Concepts'
          }
        ]
      }
    }
    
    const templates = questionTemplates[subject as keyof typeof questionTemplates]?.[difficulty as keyof typeof questionTemplates['c-programming']] || []
    const questions: Question[] = []
    
    for (let i = 0; i < count; i++) {
      const template = templates[i % templates.length] || templates[0]
      if (template) {
        questions.push({
          id: `custom-${i + 1}`,
          type: type === 'coding-challenge' ? 'coding' : 'multiple-choice',
          question: template.question,
          options: template.options,
          correctAnswer: template.correctAnswer,
          points: 10,
          difficulty: difficulty as 'easy' | 'medium' | 'hard',
          topic: template.topic
        })
      }
    }
    
    return questions
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'quiz': return Target
      case 'coding-challenge': return Code
      case 'project-based': return Award
      default: return FileText
    }
  }

  const getScoreColor = (score: number, total: number) => {
    const percentage = (score / total) * 100
    if (percentage >= 80) return 'text-green-600'
    if (percentage >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  // Timer effect
  useEffect(() => {
    if (assessmentStarted && !assessmentCompleted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            submitAssessment()
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [assessmentStarted, assessmentCompleted, timeRemaining])

  // Show path selection screen
  if (!assessmentStarted) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Assessment Hub</h1>
              <p className="text-gray-600">Comprehensive evaluation system with AI-powered feedback and adaptive learning</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="learning-paths">Learning Path Assessments</TabsTrigger>
                <TabsTrigger value="custom">Custom Assessments</TabsTrigger>
                <TabsTrigger value="challenges">Coding Challenges</TabsTrigger>
              </TabsList>

              <TabsContent value="learning-paths" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {learningPaths.map((path) => {
                    const assessments = pathAssessments[path.pathId] || []
                    const progressPercentage = (path.completedSteps / path.totalSteps) * 100
                    
                    return (
                      <Card key={path.pathId} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <CardTitle className="flex items-center gap-2 text-lg">
                                <BookOpen className="h-5 w-5 text-blue-600" />
                                {path.pathTitle}
                              </CardTitle>
                              <CardDescription className="mt-1">
                                {path.subject} • {path.currentLevel}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="space-y-4">
                            {/* Learning Progress */}
                            <div>
                              <div className="flex justify-between text-sm mb-2">
                                <span>Learning Progress</span>
                                <span>{path.completedSteps}/{path.totalSteps} steps</span>
                              </div>
                              <Progress value={progressPercentage} className="h-2" />
                            </div>

                            {/* Available Assessments */}
                            <div className="space-y-2">
                              <h4 className="font-semibold text-sm">Available Assessments</h4>
                              {assessments.length > 0 ? (
                                <div className="space-y-2">
                                  {assessments.map((assessment) => {
                                    const TypeIcon = getTypeIcon(assessment.type)
                                    return (
                                      <div key={assessment.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                        <div className="flex items-center gap-2">
                                          <TypeIcon className="h-4 w-4 text-gray-600" />
                                          <span className="text-sm font-medium">{assessment.title}</span>
                                        </div>
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          onClick={() => startAssessment(path.pathId, assessment.id)}
                                          disabled={path.completedSteps === 0 && assessment.prerequisites}
                                        >
                                          Start
                                        </Button>
                                      </div>
                                    )
                                  })}
                                </div>
                              ) : (
                                <p className="text-sm text-gray-500">No assessments available</p>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>

              <TabsContent value="custom" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-purple-600" />
                      Custom Assessment Generator
                    </CardTitle>
                    <CardDescription>
                      Create personalized assessments tailored to your learning needs with AI-powered question generation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="subject">Subject</Label>
                          <Select value={customAssessment.subject} onValueChange={(value) => setCustomAssessment(prev => ({...prev, subject: value}))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select subject" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="c-programming">C Programming</SelectItem>
                              <SelectItem value="javascript">JavaScript</SelectItem>
                              <SelectItem value="python">Python</SelectItem>
                              <SelectItem value="react">React</SelectItem>
                              <SelectItem value="java">Java</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label htmlFor="difficulty">Difficulty Level</Label>
                          <Select value={customAssessment.difficulty} onValueChange={(value) => setCustomAssessment(prev => ({...prev, difficulty: value}))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select difficulty" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="beginner">Beginner</SelectItem>
                              <SelectItem value="intermediate">Intermediate</SelectItem>
                              <SelectItem value="advanced">Advanced</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="type">Assessment Type</Label>
                          <Select value={customAssessment.type} onValueChange={(value) => setCustomAssessment(prev => ({...prev, type: value as any}))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="quiz">Quiz</SelectItem>
                              <SelectItem value="coding-challenge">Coding Challenge</SelectItem>
                              <SelectItem value="project-based">Project-Based</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label htmlFor="questionCount">Number of Questions</Label>
                          <Select value={customAssessment.questionCount} onValueChange={(value) => setCustomAssessment(prev => ({...prev, questionCount: value}))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select count" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="5">5 Questions</SelectItem>
                              <SelectItem value="10">10 Questions</SelectItem>
                              <SelectItem value="15">15 Questions</SelectItem>
                              <SelectItem value="20">20 Questions</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label htmlFor="timeLimit">Time Limit (minutes)</Label>
                          <Select value={customAssessment.timeLimit} onValueChange={(value) => setCustomAssessment(prev => ({...prev, timeLimit: value}))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select time" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="15">15 minutes</SelectItem>
                              <SelectItem value="30">30 minutes</SelectItem>
                              <SelectItem value="45">45 minutes</SelectItem>
                              <SelectItem value="60">60 minutes</SelectItem>
                              <SelectItem value="90">90 minutes</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <Button 
                        className="w-full bg-purple-600 hover:bg-purple-700" 
                        onClick={generateCustomAssessment}
                        disabled={!customAssessment.subject || !customAssessment.difficulty || isGenerating}
                      >
                        {isGenerating ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                            Generating Assessment...
                          </>
                        ) : (
                          <>
                            <Zap className="h-4 w-4 mr-2" />
                            Generate AI-Powered Assessment
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="challenges" className="space-y-6">
                <div className="text-center py-12">
                  <Code className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Coding Challenges</h3>
                  <p className="text-gray-600 mb-4">Advanced programming challenges coming soon!</p>
                  <Button variant="outline">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Leaderboard
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    )
  }

  // Show results screen with AI feedback
  if (showResults) {
    const percentage = Math.round((score / (currentAssessment?.totalPoints || 100)) * 100)
    
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <div className="mb-4">
                  {percentage >= 80 ? (
                    <Trophy className="h-16 w-16 text-yellow-500 mx-auto" />
                  ) : percentage >= 60 ? (
                    <CheckCircle className="h-16 w-16 text-green-600 mx-auto" />
                  ) : (
                    <Target className="h-16 w-16 text-blue-600 mx-auto" />
                  )}
                </div>
                <CardTitle className="text-2xl">Assessment Complete!</CardTitle>
                <CardDescription>Here are your results for {currentAssessment?.title}</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="results" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="results">Results</TabsTrigger>
                    <TabsTrigger value="ai-feedback">AI Feedback</TabsTrigger>
                    <TabsTrigger value="study-plan">Study Plan</TabsTrigger>
                  </TabsList>

                  <TabsContent value="results" className="space-y-6 mt-6">
                    {/* Score Display */}
                    <div className="text-center p-6 bg-gray-50 rounded-lg">
                      <div className={`text-4xl font-bold mb-2 ${getScoreColor(score, currentAssessment?.totalPoints || 100)}`}>
                        {score}/{currentAssessment?.totalPoints} ({percentage}%)
                      </div>
                      <p className="text-gray-600">
                        {percentage >= 80 ? 'Excellent work!' : 
                         percentage >= 60 ? 'Good job!' : 
                         'Keep practicing!'}
                      </p>
                    </div>

                    {/* Performance Breakdown */}
                    <div>
                      <h3 className="font-semibold mb-3">Performance by Topic</h3>
                      <div className="space-y-2">
                        {currentAssessment?.questions.reduce((topics: any[], question) => {
                          const existingTopic = topics.find(t => t.name === question.topic)
                          const userAnswer = answers[question.id]
                          const isCorrect = question.type === 'multiple-choice' || question.type === 'true-false' ? 
                            userAnswer === question.correctAnswer : 
                            userAnswer && (typeof userAnswer === 'string' ? userAnswer.trim().length > 0 : userAnswer.length > 0)

                          if (existingTopic) {
                            existingTopic.total += question.points
                            existingTopic.earned += isCorrect ? 
                              (question.type === 'multiple-choice' || question.type === 'true-false' ? question.points : Math.floor(question.points * 0.7)) : 0
                          } else {
                            topics.push({
                              name: question.topic,
                              total: question.points,
                              earned: isCorrect ? 
                                (question.type === 'multiple-choice' || question.type === 'true-false' ? question.points : Math.floor(question.points * 0.7)) : 0
                            })
                          }
                          return topics
                        }, []).map((topic, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-white rounded border">
                            <span className="font-medium">{topic.name}</span>
                            <div className="flex items-center gap-2">
                              <Progress value={(topic.earned / topic.total) * 100} className="w-20 h-2" />
                              <span className="text-sm text-gray-600">
                                {topic.earned}/{topic.total}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="ai-feedback" className="space-y-6 mt-6">
                    {isGeneratingFeedback ? (
                      <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent mx-auto mb-4"></div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">AI is analyzing your performance...</h3>
                        <p className="text-gray-600">This may take a few moments</p>
                      </div>
                    ) : aiFeedback ? (
                      <div className="space-y-6">
                        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                              <Brain className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900">AI Performance Analysis</h3>
                              <p className="text-sm text-gray-600">Personalized insights based on your responses</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-semibold text-green-800 mb-2">Strengths</h4>
                              <ul className="space-y-1">
                                {aiFeedback.strengths.map((strength, index) => (
                                  <li key={index} className="text-sm text-green-700 flex items-start gap-2">
                                    <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                    {strength}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h4 className="font-semibold text-amber-800 mb-2">Areas for Improvement</h4>
                              <ul className="space-y-1">
                                {aiFeedback.weaknesses.map((weakness, index) => (
                                  <li key={index} className="text-sm text-amber-700 flex items-start gap-2">
                                    <Target className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                    {weakness}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="bg-blue-50 rounded-lg p-6">
                          <h4 className="font-semibold text-blue-800 mb-3">AI Recommendations</h4>
                          <ul className="space-y-2">
                            {aiFeedback.recommendations.map((recommendation, index) => (
                              <li key={index} className="text-sm text-blue-700 flex items-start gap-2">
                                <Lightbulb className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                {recommendation}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <Brain className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                        <p>AI feedback will be generated after assessment completion</p>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="study-plan" className="space-y-6 mt-6">
                    {aiFeedback ? (
                      <div className="space-y-6">
                        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Personalized Study Plan</h3>
                          <div className="space-y-4">
                            {aiFeedback.studyPlan.map((item, index) => (
                              <div key={index} className="bg-white rounded-lg p-4 border border-gray-200">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-semibold text-gray-900">{item.topic}</h4>
                                  <Badge className={
                                    item.priority === 'high' ? 'bg-red-100 text-red-800' :
                                    item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-green-100 text-green-800'
                                  }>
                                    {item.priority} priority
                                  </Badge>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">Estimated time: {item.estimatedTime}</p>
                                <div className="flex flex-wrap gap-1">
                                  {item.resources.map((resource, resourceIndex) => (
                                    <Badge key={resourceIndex} variant="outline" className="text-xs">
                                      {resource}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-purple-50 rounded-lg p-6">
                          <h4 className="font-semibold text-purple-800 mb-3">Next Steps</h4>
                          <ul className="space-y-2">
                            {aiFeedback.nextSteps.map((step, index) => (
                              <li key={index} className="text-sm text-purple-700 flex items-start gap-2">
                                <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                {step}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                        <p>Study plan will be available after AI analysis</p>
                      </div>
                    )}
                  </TabsContent>
                </Tabs>

                <div className="flex gap-3 pt-6 border-t">
                  <Button onClick={resetAssessment} variant="outline" className="flex-1">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Assessments
                  </Button>
                  <Button onClick={() => window.location.href = '/learning-paths'} className="flex-1">
                    Continue Learning Path
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // Show assessment interface
  const currentQuestion = currentAssessment?.questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / (currentAssessment?.questions.length || 1)) * 100

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{currentAssessment?.title}</h1>
                <p className="text-gray-600">{currentAssessment?.learningPath}</p>
                <div className="flex items-center gap-4 mt-2">
                  <Badge className={getDifficultyColor(currentAssessment?.difficulty || 'medium')}>
                    {currentAssessment?.difficulty}
                  </Badge>
                  <Badge variant="outline">
                    {currentAssessment?.type}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
              </div>
            </div>
            <Progress value={progress} className="mb-2" />
            <p className="text-sm text-gray-600">
              Question {currentQuestionIndex + 1} of {currentAssessment?.questions.length}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Question Navigation */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 lg:grid-cols-1 gap-2">
                    {currentAssessment?.questions.map((_, index) => (
                      <Button
                        key={index}
                        variant={index === currentQuestionIndex ? "default" : answers[currentAssessment.questions[index].id] ? "secondary" : "outline"}
                        size="sm"
                        onClick={() => setCurrentQuestionIndex(index)}
                        className="w-full"
                      >
                        {index + 1}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Current Question */}
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-lg">
                          Question {currentQuestionIndex + 1}
                        </CardTitle>
                        <Badge className={getDifficultyColor(currentQuestion?.difficulty || 'medium')}>
                          {currentQuestion?.difficulty}
                        </Badge>
                        <Badge variant="outline">
                          {currentQuestion?.topic}
                        </Badge>
                      </div>
                      <div className="text-gray-700 mb-4 whitespace-pre-wrap">{currentQuestion?.question}</div>
                    </div>
                    <Badge variant="secondary">
                      {currentQuestion?.points} pts
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {currentQuestion && renderQuestion(currentQuestion)}

                  <div className="flex justify-between mt-8">
                    <Button
                      variant="outline"
                      onClick={previousQuestion}
                      disabled={currentQuestionIndex === 0}
                    >
                      Previous
                    </Button>

                    <div className="flex gap-2">
                      {currentQuestionIndex === (currentAssessment?.questions.length || 0) - 1 ? (
                        <Button onClick={submitAssessment} className="bg-green-600 hover:bg-green-700">
                          Submit Assessment
                        </Button>
                      ) : (
                        <Button onClick={nextQuestion}>
                          Next
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
