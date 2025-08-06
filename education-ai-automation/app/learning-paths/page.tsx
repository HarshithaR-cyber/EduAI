'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Search, Filter, Clock, Users, Star, Play, BookOpen, Code, Database, Smartphone, Globe, Palette, BarChart3, Shield, Cpu, Gamepad2, Calculator, Beaker, TrendingUp, Award, ChevronRight, PlayCircle, CheckCircle, Circle, Brain, Zap } from 'lucide-react'

interface LearningPath {
  id: string
  title: string
  description: string
  category: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string
  lessons: number
  students: number
  rating: number
  instructor: {
    name: string
    avatar: string
    title: string
  }
  tags: string[]
  price: number
  isFree: boolean
  progress?: number
  isEnrolled?: boolean
  thumbnail: string
  skills: string[]
  prerequisites: string[]
  learningOutcomes: string[]
  syllabus: {
    title: string
    duration: string
    lessons: {
      title: string
      duration: string
      type: 'video' | 'quiz' | 'project' | 'reading'
      isCompleted?: boolean
    }[]
  }[]
}

const mockLearningPaths: LearningPath[] = [
  {
    id: '1',
    title: 'JavaScript Fundamentals',
    description: 'Master the basics of JavaScript programming from variables to advanced concepts like closures and async programming.',
    category: 'Programming',
    difficulty: 'Beginner',
    duration: '8 weeks',
    lessons: 45,
    students: 12500,
    rating: 4.8,
    instructor: {
      name: 'Sarah Johnson',
      avatar: '/placeholder.svg?height=40&width=40',
      title: 'Senior JavaScript Developer'
    },
    tags: ['JavaScript', 'Web Development', 'Programming Basics'],
    price: 79,
    isFree: false,
    progress: 100,
    isEnrolled: true,
    thumbnail: '/javascript-code-editor.png',
    skills: ['Variables & Data Types', 'Functions', 'DOM Manipulation', 'Async Programming', 'ES6+ Features'],
    prerequisites: ['Basic computer skills', 'Text editor knowledge'],
    learningOutcomes: [
      'Write clean, efficient JavaScript code',
      'Understand modern ES6+ features',
      'Build interactive web applications',
      'Debug JavaScript applications effectively'
    ],
    syllabus: [
      {
        title: 'JavaScript Basics',
        duration: '2 weeks',
        lessons: [
          { title: 'Introduction to JavaScript', duration: '15 min', type: 'video', isCompleted: true },
          { title: 'Variables and Data Types', duration: '20 min', type: 'video', isCompleted: true },
          { title: 'Basic Operators', duration: '18 min', type: 'video', isCompleted: true },
          { title: 'Practice Quiz', duration: '10 min', type: 'quiz', isCompleted: true }
        ]
      },
      {
        title: 'Control Structures',
        duration: '2 weeks',
        lessons: [
          { title: 'Conditional Statements', duration: '22 min', type: 'video', isCompleted: true },
          { title: 'Loops and Iteration', duration: '25 min', type: 'video', isCompleted: true },
          { title: 'Switch Statements', duration: '15 min', type: 'video', isCompleted: true },
          { title: 'Control Flow Project', duration: '45 min', type: 'project', isCompleted: true }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'React Development Mastery',
    description: 'Build modern, scalable web applications with React. Learn hooks, state management, and best practices.',
    category: 'Frontend',
    difficulty: 'Intermediate',
    duration: '10 weeks',
    lessons: 60,
    students: 8900,
    rating: 4.9,
    instructor: {
      name: 'Mike Chen',
      avatar: '/placeholder.svg?height=40&width=40',
      title: 'React Specialist & Tech Lead'
    },
    tags: ['React', 'Frontend', 'JavaScript', 'Hooks'],
    price: 129,
    isFree: false,
    progress: 50,
    isEnrolled: true,
    thumbnail: '/react-components-jsx.png',
    skills: ['React Components', 'Hooks', 'State Management', 'React Router', 'Testing'],
    prerequisites: ['JavaScript fundamentals', 'HTML/CSS knowledge', 'ES6+ features'],
    learningOutcomes: [
      'Build complex React applications',
      'Master React Hooks and Context API',
      'Implement routing and navigation',
      'Write testable React components'
    ],
    syllabus: [
      {
        title: 'React Fundamentals',
        duration: '3 weeks',
        lessons: [
          { title: 'Introduction to React', duration: '20 min', type: 'video', isCompleted: true },
          { title: 'JSX and Components', duration: '25 min', type: 'video', isCompleted: true },
          { title: 'Props and State', duration: '30 min', type: 'video', isCompleted: true },
          { title: 'Component Lifecycle', duration: '28 min', type: 'video', isCompleted: false }
        ]
      },
      {
        title: 'React Hooks',
        duration: '3 weeks',
        lessons: [
          { title: 'useState Hook', duration: '22 min', type: 'video', isCompleted: false },
          { title: 'useEffect Hook', duration: '35 min', type: 'video', isCompleted: false },
          { title: 'Custom Hooks', duration: '40 min', type: 'video', isCompleted: false },
          { title: 'Hooks Practice Project', duration: '60 min', type: 'project', isCompleted: false }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'Python Programming Complete Course',
    description: 'Learn Python from scratch to advanced topics including data structures, OOP, and popular libraries.',
    category: 'Programming',
    difficulty: 'Beginner',
    duration: '12 weeks',
    lessons: 75,
    students: 15600,
    rating: 4.7,
    instructor: {
      name: 'Dr. Emily Rodriguez',
      avatar: '/placeholder.svg?height=40&width=40',
      title: 'Python Expert & Data Scientist'
    },
    tags: ['Python', 'Programming', 'Data Science', 'OOP'],
    price: 99,
    isFree: false,
    progress: 25,
    isEnrolled: true,
    thumbnail: '/python-code.png',
    skills: ['Python Syntax', 'Data Structures', 'Object-Oriented Programming', 'File Handling', 'Libraries'],
    prerequisites: ['Basic computer literacy'],
    learningOutcomes: [
      'Write efficient Python programs',
      'Understand object-oriented programming',
      'Work with popular Python libraries',
      'Build real-world Python applications'
    ],
    syllabus: [
      {
        title: 'Python Basics',
        duration: '3 weeks',
        lessons: [
          { title: 'Python Installation & Setup', duration: '15 min', type: 'video', isCompleted: true },
          { title: 'Variables and Data Types', duration: '25 min', type: 'video', isCompleted: true },
          { title: 'Basic Operations', duration: '20 min', type: 'video', isCompleted: false },
          { title: 'Input and Output', duration: '18 min', type: 'video', isCompleted: false }
        ]
      }
    ]
  },
  {
    id: '4',
    title: 'C Programming Fundamentals',
    description: 'Master the fundamentals of C programming language. Learn memory management, pointers, and system programming concepts from the ground up.',
    category: 'Programming',
    difficulty: 'Beginner',
    duration: '10 weeks',
    lessons: 65,
    students: 8900,
    rating: 4.7,
    instructor: {
      name: 'Prof. David Kumar',
      avatar: '/placeholder.svg?height=40&width=40',
      title: 'Systems Programming Expert & Computer Science Professor'
    },
    tags: ['C Programming', 'Systems Programming', 'Memory Management', 'Pointers', 'Low-level Programming'],
    price: 89,
    isFree: false,
    progress: 0,
    isEnrolled: false,
    thumbnail: '/c-code-terminal.png',
    skills: ['C Syntax & Semantics', 'Pointer Manipulation', 'Memory Management', 'Data Structures in C', 'File I/O Operations', 'Debugging & Optimization'],
    prerequisites: ['Basic computer knowledge', 'Understanding of basic mathematics', 'Familiarity with command line interface'],
    learningOutcomes: [
      'Write efficient and optimized C programs',
      'Master pointer arithmetic and memory management',
      'Implement fundamental data structures in C',
      'Debug and optimize C code for performance',
      'Understand system-level programming concepts',
      'Build command-line applications and utilities'
    ],
    syllabus: [
      {
        title: 'C Basics and Environment Setup',
        duration: '1.5 weeks',
        lessons: [
          { title: 'Introduction to C Programming', duration: '20 min', type: 'video' },
          { title: 'Setting up Development Environment', duration: '15 min', type: 'video' },
          { title: 'Your First C Program', duration: '18 min', type: 'video' },
          { title: 'Compilation Process Deep Dive', duration: '25 min', type: 'video' },
          { title: 'Environment Setup Quiz', duration: '10 min', type: 'quiz' }
        ]
      },
      {
        title: 'Variables, Data Types, and Operators',
        duration: '1.5 weeks',
        lessons: [
          { title: 'Variables and Constants', duration: '22 min', type: 'video' },
          { title: 'Primitive Data Types', duration: '25 min', type: 'video' },
          { title: 'Operators and Expressions', duration: '28 min', type: 'video' },
          { title: 'Type Conversion and Casting', duration: '20 min', type: 'video' },
          { title: 'Basic I/O Operations', duration: '18 min', type: 'video' },
          { title: 'Data Types Practice Quiz', duration: '15 min', type: 'quiz' }
        ]
      },
      {
        title: 'Control Flow and Decision Making',
        duration: '1.5 weeks',
        lessons: [
          { title: 'Conditional Statements (if, else)', duration: '24 min', type: 'video' },
          { title: 'Switch Case Statements', duration: '20 min', type: 'video' },
          { title: 'Loops: for, while, do-while', duration: '30 min', type: 'video' },
          { title: 'Nested Loops and Break/Continue', duration: '25 min', type: 'video' },
          { title: 'Control Flow Project', duration: '45 min', type: 'project' }
        ]
      },
      {
        title: 'Functions and Modular Programming',
        duration: '1.5 weeks',
        lessons: [
          { title: 'Function Basics and Declaration', duration: '26 min', type: 'video' },
          { title: 'Function Parameters and Arguments', duration: '22 min', type: 'video' },
          { title: 'Return Values and Void Functions', duration: '20 min', type: 'video' },
          { title: 'Variable Scope and Storage Classes', duration: '28 min', type: 'video' },
          { title: 'Recursive Functions', duration: '30 min', type: 'video' },
          { title: 'Function Library Project', duration: '50 min', type: 'project' }
        ]
      },
      {
        title: 'Arrays and String Manipulation',
        duration: '1.5 weeks',
        lessons: [
          { title: 'Introduction to Arrays', duration: '25 min', type: 'video' },
          { title: 'Multi-dimensional Arrays', duration: '28 min', type: 'video' },
          { title: 'String Fundamentals in C', duration: '30 min', type: 'video' },
          { title: 'String Library Functions', duration: '25 min', type: 'video' },
          { title: 'Array and String Algorithms', duration: '35 min', type: 'video' },
          { title: 'Text Processing Project', duration: '60 min', type: 'project' }
        ]
      },
      {
        title: 'Pointers and Memory Management',
        duration: '2 weeks',
        lessons: [
          { title: 'Introduction to Pointers', duration: '35 min', type: 'video' },
          { title: 'Pointer Arithmetic and Operations', duration: '30 min', type: 'video' },
          { title: 'Pointers and Arrays Relationship', duration: '32 min', type: 'video' },
          { title: 'Dynamic Memory Allocation', duration: '40 min', type: 'video' },
          { title: 'Memory Leaks and Best Practices', duration: '25 min', type: 'video' },
          { title: 'Function Pointers', duration: '35 min', type: 'video' },
          { title: 'Memory Management Project', duration: '75 min', type: 'project' }
        ]
      },
      {
        title: 'Structures, Unions, and User-Defined Types',
        duration: '1.5 weeks',
        lessons: [
          { title: 'Structures in C', duration: '28 min', type: 'video' },
          { title: 'Nested Structures and Arrays of Structures', duration: '30 min', type: 'video' },
          { title: 'Unions and Enumerations', duration: '25 min', type: 'video' },
          { title: 'Typedef and Type Definitions', duration: '20 min', type: 'video' },
          { title: 'Bit Fields and Memory Optimization', duration: '22 min', type: 'video' },
          { title: 'Data Structure Implementation Project', duration: '65 min', type: 'project' }
        ]
      },
      {
        title: 'File Input/Output and System Programming',
        duration: '1.5 weeks',
        lessons: [
          { title: 'File Handling Basics', duration: '30 min', type: 'video' },
          { title: 'Text vs Binary File Operations', duration: '28 min', type: 'video' },
          { title: 'File Positioning and Random Access', duration: '25 min', type: 'video' },
          { title: 'Command Line Arguments', duration: '22 min', type: 'video' },
          { title: 'Error Handling and Debugging', duration: '26 min', type: 'video' },
          { title: 'File Processing Utility Project', duration: '70 min', type: 'project' }
        ]
      },
      {
        title: 'Advanced C Concepts and Optimization',
        duration: '1 week',
        lessons: [
          { title: 'Preprocessor Directives and Macros', duration: '25 min', type: 'video' },
          { title: 'Advanced Pointer Techniques', duration: '32 min', type: 'video' },
          { title: 'Code Optimization Techniques', duration: '28 min', type: 'video' },
          { title: 'Debugging Tools and Techniques', duration: '24 min', type: 'video' },
          { title: 'Final Capstone Project', duration: '120 min', type: 'project' }
        ]
      }
    ]
  },
  {
    id: '5',
    title: 'Java Programming Complete',
    description: 'Comprehensive Java course covering OOP, collections, multithreading, and enterprise development.',
    category: 'Programming',
    difficulty: 'Intermediate',
    duration: '14 weeks',
    lessons: 85,
    students: 11200,
    rating: 4.8,
    instructor: {
      name: 'James Wilson',
      avatar: '/placeholder.svg?height=40&width=40',
      title: 'Senior Java Developer'
    },
    tags: ['Java', 'OOP', 'Enterprise', 'Spring'],
    price: 149,
    isFree: false,
    thumbnail: '/placeholder-gp8eq.png',
    skills: ['Java Syntax', 'Object-Oriented Programming', 'Collections', 'Multithreading', 'Spring Framework'],
    prerequisites: ['Basic programming knowledge', 'Understanding of OOP concepts'],
    learningOutcomes: [
      'Build enterprise Java applications',
      'Master Java collections and generics',
      'Implement multithreading solutions',
      'Work with Spring framework'
    ],
    syllabus: [
      {
        title: 'Java Fundamentals',
        duration: '3 weeks',
        lessons: [
          { title: 'Java Introduction & Setup', duration: '20 min', type: 'video' },
          { title: 'Basic Syntax and Variables', duration: '25 min', type: 'video' },
          { title: 'Control Structures', duration: '30 min', type: 'video' },
          { title: 'Methods and Classes', duration: '35 min', type: 'video' }
        ]
      }
    ]
  }
]

export default function LearningPathsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [aiRecommendations, setAiRecommendations] = useState<string[]>([])
  const [isGeneratingRecommendations, setIsGeneratingRecommendations] = useState(false)

  // AI-powered recommendations based on user's current learning paths
  const generateAIRecommendations = async (currentPath: LearningPath) => {
    setIsGeneratingRecommendations(true)
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const recommendations = [
      `Based on your interest in ${currentPath.title}, you might enjoy our Advanced ${currentPath.category} courses`,
      `Students who completed ${currentPath.title} often excel in Data Structures and Algorithms`,
      `Your learning style suggests you'd benefit from hands-on projects in Systems Programming`,
      `Consider exploring our ${currentPath.difficulty === 'Beginner' ? 'Intermediate' : 'Advanced'} level courses next`
    ]
    
    setAiRecommendations(recommendations)
    setIsGeneratingRecommendations(false)
  }

  // Filter learning paths based on search and filters
  const filteredPaths = mockLearningPaths.filter(path => {
    const matchesSearch = path.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         path.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         path.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || path.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'all' || path.difficulty === selectedDifficulty
    
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  // Get unique categories and difficulties for filters
  const categories = Array.from(new Set(mockLearningPaths.map(path => path.category)))
  const difficulties = Array.from(new Set(mockLearningPaths.map(path => path.difficulty)))

  const handlePathClick = (path: LearningPath) => {
    setSelectedPath(path)
    setIsDialogOpen(true)
    generateAIRecommendations(path)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 border-green-200'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'Advanced': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getCategoryIcon = (category: string) => {
    const icons = {
      'Programming': Code,
      'Frontend': Globe,
      'Backend': Database,
      'Mobile': Smartphone,
      'Data Science': BarChart3,
      'Database': Database,
      'Web Development': Globe,
      'Engineering': Calculator,
      'Design': Palette,
      'Security': Shield,
      'DevOps': Cpu,
      'Game Development': Gamepad2
    }
    return icons[category as keyof typeof icons] || BookOpen
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return PlayCircle
      case 'quiz': return Target
      case 'project': return Code
      case 'reading': return BookOpen
      default: return Circle
    }
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Learning Paths</h1>
        <p className="text-gray-600">
          Discover structured learning journeys designed to help you master new skills and advance your career.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search learning paths..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(category => (
              <SelectItem key={category} value={category}>{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            {difficulties.map(difficulty => (
              <SelectItem key={difficulty} value={difficulty}>{difficulty}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing {filteredPaths.length} of {mockLearningPaths.length} learning paths
        </p>
      </div>

      {/* Learning Paths Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPaths.map((path) => {
          const CategoryIcon = getCategoryIcon(path.category)
          return (
            <Card 
              key={path.id} 
              className="group cursor-pointer hover:shadow-lg transition-all duration-200 border-gray-200 hover:border-gray-300"
              onClick={() => handlePathClick(path)}
            >
              <div className="relative">
                <img 
                  src={path.thumbnail || "/placeholder.svg"} 
                  alt={path.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-3 left-3">
                  <Badge className={getDifficultyColor(path.difficulty)} variant="secondary">
                    {path.difficulty}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
                    <CategoryIcon className="h-4 w-4 text-gray-700" />
                  </div>
                </div>
                {path.isFree && (
                  <div className="absolute bottom-3 left-3">
                    <Badge className="bg-green-100 text-green-800 border-green-200" variant="secondary">
                      Free
                    </Badge>
                  </div>
                )}
              </div>
              
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-2">
                    {path.title}
                  </CardTitle>
                </div>
                <CardDescription className="text-sm text-gray-600 line-clamp-2">
                  {path.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Progress bar for enrolled paths */}
                {path.isEnrolled && path.progress !== undefined && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-gray-900">{path.progress}%</span>
                    </div>
                    <Progress value={path.progress} className="h-2" />
                  </div>
                )}

                {/* Course Stats */}
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{path.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{path.lessons} lessons</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{path.students.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium text-gray-900">{path.rating}</span>
                  </div>
                </div>

                {/* Instructor */}
                <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={path.instructor.avatar || "/placeholder.svg"} alt={path.instructor.name} />
                    <AvatarFallback>
                      {path.instructor.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {path.instructor.name}
                    </p>
                    <p className="text-xs text-gray-600 truncate">
                      {path.instructor.title}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {path.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {path.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{path.tags.length - 3} more
                    </Badge>
                  )}
                </div>

                {/* Price and Action */}
                <div className="flex items-center justify-between pt-2">
                  <div className="text-lg font-bold text-gray-900">
                    {path.isFree ? 'Free' : `$${path.price}`}
                  </div>
                  <Button 
                    size="sm" 
                    className={path.isEnrolled ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}
                  >
                    {path.isEnrolled ? 'Continue' : 'Enroll Now'}
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Learning Path Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
          {selectedPath && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4">
                  <img 
                    src={selectedPath.thumbnail || "/placeholder.svg"} 
                    alt={selectedPath.title}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">
                      {selectedPath.title}
                    </DialogTitle>
                    <DialogDescription className="text-gray-600 mb-3">
                      {selectedPath.description}
                    </DialogDescription>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <Badge className={getDifficultyColor(selectedPath.difficulty)} variant="secondary">
                        {selectedPath.difficulty}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{selectedPath.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{selectedPath.lessons} lessons</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{selectedPath.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogHeader>

              <ScrollArea className="max-h-[60vh]">
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
                    <TabsTrigger value="instructor">Instructor</TabsTrigger>
                    <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
                    <TabsTrigger value="reviews">Reviews</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-6 mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-3">What you'll learn</h3>
                        <ul className="space-y-2">
                          {selectedPath.learningOutcomes.map((outcome, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold mb-3">Skills you'll gain</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedPath.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-sm">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        
                        <h3 className="text-lg font-semibold mb-3 mt-6">Prerequisites</h3>
                        <ul className="space-y-1">
                          {selectedPath.prerequisites.map((prereq, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <Circle className="h-2 w-2 text-gray-400 mt-2 flex-shrink-0" />
                              <span className="text-gray-700 text-sm">{prereq}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="syllabus" className="space-y-4 mt-6">
                    {selectedPath.syllabus.map((section, sectionIndex) => (
                      <div key={sectionIndex} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-lg font-semibold">{section.title}</h3>
                          <Badge variant="outline">{section.duration}</Badge>
                        </div>
                        <div className="space-y-2">
                          {section.lessons.map((lesson, lessonIndex) => {
                            const TypeIcon = getTypeIcon(lesson.type)
                            return (
                              <div key={lessonIndex} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                                <TypeIcon className={`h-4 w-4 ${lesson.isCompleted ? 'text-green-600' : 'text-gray-400'}`} />
                                <span className={`flex-1 ${lesson.isCompleted ? 'text-gray-900' : 'text-gray-700'}`}>
                                  {lesson.title}
                                </span>
                                <span className="text-sm text-gray-500">{lesson.duration}</span>
                                {lesson.isCompleted && (
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="instructor" className="space-y-4 mt-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={selectedPath.instructor.avatar || "/placeholder.svg"} alt={selectedPath.instructor.name} />
                        <AvatarFallback>
                          {selectedPath.instructor.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-semibold">{selectedPath.instructor.name}</h3>
                        <p className="text-gray-600 mb-2">{selectedPath.instructor.title}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>{selectedPath.students.toLocaleString()} students</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{selectedPath.rating} rating</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="ai-insights" className="space-y-4 mt-6">
                    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                          <Brain className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">AI-Powered Learning Insights</h3>
                          <p className="text-sm text-gray-600">Personalized recommendations based on your learning profile</p>
                        </div>
                      </div>
                      
                      {isGeneratingRecommendations ? (
                        <div className="flex items-center gap-3 py-4">
                          <div className="animate-spin rounded-full h-6 w-6 border-2 border-purple-600 border-t-transparent"></div>
                          <span className="text-gray-600">Analyzing your learning patterns...</span>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {aiRecommendations.map((recommendation, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-purple-100">
                              <Zap className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 text-sm">{recommendation}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <div className="mt-4 pt-4 border-t border-purple-100">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-purple-200 text-purple-700 hover:bg-purple-50"
                          onClick={() => generateAIRecommendations(selectedPath)}
                        >
                          <Brain className="h-4 w-4 mr-2" />
                          Generate New Insights
                        </Button>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="reviews" className="space-y-4 mt-6">
                    <div className="text-center py-8 text-gray-500">
                      <Star className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Reviews and ratings will be displayed here</p>
                    </div>
                  </TabsContent>
                </Tabs>
              </ScrollArea>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-2xl font-bold text-gray-900">
                  {selectedPath.isFree ? 'Free' : `$${selectedPath.price}`}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline">
                    Add to Wishlist
                  </Button>
                  <Button className={selectedPath.isEnrolled ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}>
                    {selectedPath.isEnrolled ? 'Continue Learning' : 'Enroll Now'}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
