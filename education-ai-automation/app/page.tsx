'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { GraduationCap, Brain, Target, BarChart3, BookOpen, Users, Trophy, Zap, ArrowRight, CheckCircle, Clock, TrendingUp, Star, PlayCircle, Bot, Youtube, Bell } from 'lucide-react'

interface UserProfile {
  id: string
  name: string
  email: string
  avatar: string
  provider: string
  role: 'student' | 'teacher' | 'parent' | 'administrator'
  joinDate: Date
  lastActive: Date
}

interface LearningPathProgress {
  id: string
  title: string
  subject: string
  progress: number
  status: 'completed' | 'in-progress' | 'not-started'
  currentStep: string | null
  totalSteps: number
  completedSteps: number
  strugglingTopics: string[]
  strongTopics: string[]
  lastActivity: string
  nextRecommendation: string
}

const learningPaths: LearningPathProgress[] = [
  {
    id: '1',
    title: 'JavaScript Fundamentals',
    subject: 'JavaScript',
    progress: 100,
    status: 'completed',
    currentStep: null,
    totalSteps: 5,
    completedSteps: 5,
    strugglingTopics: [],
    strongTopics: ['Variables', 'Functions', 'DOM Manipulation', 'Async Programming', 'ES6 Features'],
    lastActivity: 'Completed Final Project',
    nextRecommendation: 'Start Advanced JavaScript or React Development'
  },
  {
    id: '2',
    title: 'React Development',
    subject: 'React',
    progress: 50,
    status: 'in-progress',
    currentStep: 'React Hooks',
    totalSteps: 4,
    completedSteps: 2,
    strugglingTopics: ['useEffect Hook', 'State Management'],
    strongTopics: ['JSX', 'Components', 'Props'],
    lastActivity: 'Watched React Hooks Tutorial',
    nextRecommendation: 'Practice useState and useEffect with examples'
  },
  {
    id: '3',
    title: 'Python Programming',
    subject: 'Python',
    progress: 25,
    status: 'in-progress',
    currentStep: 'Object-Oriented Programming',
    totalSteps: 4,
    completedSteps: 1,
    strugglingTopics: ['Classes', 'Inheritance'],
    strongTopics: ['Variables', 'Functions', 'Data Types'],
    lastActivity: 'Completed Python Basics',
    nextRecommendation: 'Focus on OOP concepts with practical examples'
  }
]

export default function HomePage() {
  const [user, setUser] = useState<UserProfile | null>(null)

  // Check for existing session on component mount
  useEffect(() => {
    const checkExistingSession = () => {
      const savedUser = localStorage.getItem('eduai_user')
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser)
          setUser(userData)
        } catch (error) {
          localStorage.removeItem('eduai_user')
        }
      }
    }
    
    checkExistingSession()
  }, [])

  const handleQuickLogin = (role: 'student' | 'teacher' | 'parent' | 'administrator') => {
    const userData: UserProfile = {
      id: Math.random().toString(36).substr(2, 9),
      name: role === 'student' ? 'Alex Johnson' : 
            role === 'teacher' ? 'Dr. Sarah Wilson' :
            role === 'parent' ? 'Michael Chen' : 'Admin User',
      email: `${role}@eduai.com`,
      avatar: `/placeholder.svg?height=40&width=40&text=${role[0].toUpperCase()}`,
      provider: 'demo',
      role,
      joinDate: new Date(),
      lastActive: new Date()
    }
    
    setUser(userData)
    localStorage.setItem('eduai_user', JSON.stringify(userData))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600'
      case 'in-progress': return 'text-blue-600'
      case 'not-started': return 'text-gray-600'
      default: return 'text-gray-600'
    }
  }

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'Personalized learning paths adapted to your pace and style',
      href: '/learning-paths',
      color: 'text-purple-600'
    },
    {
      icon: Target,
      title: 'Smart Assessments',
      description: 'Adaptive testing that identifies strengths and areas for improvement',
      href: '/assessment',
      color: 'text-blue-600'
    },
    {
      icon: Bot,
      title: 'AI Tutor & Chatbot',
      description: '24/7 intelligent assistance for all your learning questions',
      href: '/ai-tutor',
      color: 'text-green-600'
    },
    {
      icon: Youtube,
      title: 'Video Learning Hub',
      description: 'Curated educational content with smart bookmarking',
      href: '/youtube',
      color: 'text-red-600'
    },
    {
      icon: Bell,
      title: 'Smart Revision System',
      description: 'AI-powered reminders and personalized revision schedules',
      href: '/revision-reminder',
      color: 'text-orange-600'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Detailed insights into learning progress and performance',
      href: '/analytics',
      color: 'text-indigo-600'
    }
  ]

  const stats = [
    { label: 'Active Learners', value: '10,000+', icon: Users },
    { label: 'Learning Paths', value: '500+', icon: BookOpen },
    { label: 'Success Rate', value: '94%', icon: Trophy },
    { label: 'AI Interactions', value: '1M+', icon: Zap }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">EduAI</h1>
                  <p className="text-xs text-gray-600">AI-Powered Learning Platform</p>
                </div>
              </div>
            </div>
            
            {user ? (
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="capitalize">
                  {user.role}
                </Badge>
                <span className="text-sm font-medium">Welcome, {user.name}!</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => handleQuickLogin('student')}>
                  Demo as Student
                </Button>
                <Button size="sm" onClick={() => handleQuickLogin('teacher')}>
                  Demo as Teacher
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Transform Learning with{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI Intelligence
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Experience personalized education powered by artificial intelligence. 
              Adaptive learning paths, intelligent assessments, and 24/7 AI tutoring 
              designed to maximize your learning potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/learning-paths">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Start Learning Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/student-dashboard">
                <Button size="lg" variant="outline">
                  View Dashboard
                  <BarChart3 className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card key={index} className="text-center border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                  <CardContent className="pt-6">
                    <Icon className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                    <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* User Progress Section - Only show if logged in */}
        {user && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Your Learning Progress</h2>
              <Link href="/student-dashboard">
                <Button variant="outline">
                  View Full Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {learningPaths.filter(path => path.status !== 'not-started').map((path) => (
                <Card key={path.id} className="border-0 shadow-lg bg-white/60 backdrop-blur-sm hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{path.title}</CardTitle>
                      <Badge 
                        variant="outline" 
                        className={`${getStatusColor(path.status)}`}
                      >
                        {path.status === 'completed' ? 'Completed' : 'In Progress'}
                      </Badge>
                    </div>
                    <CardDescription>{path.subject}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Progress</span>
                          <span className="font-medium">{path.progress}%</span>
                        </div>
                        <Progress value={path.progress} className="h-2" />
                      </div>
                      
                      {path.currentStep && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span>Current: {path.currentStep}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4" />
                        <span>{path.completedSteps} of {path.totalSteps} steps completed</span>
                      </div>
                      
                      {path.status === 'completed' ? (
                        <div className="flex items-center gap-2 text-sm text-green-600">
                          <Trophy className="h-4 w-4" />
                          <span>Congratulations! Path completed</span>
                        </div>
                      ) : (
                        <Link href="/learning-paths">
                          <Button size="sm" className="w-full">
                            Continue Learning
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Features Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Learning Features</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our comprehensive suite of AI-powered tools designed to enhance 
              your learning experience and accelerate your educational journey.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="border-0 shadow-lg bg-white/60 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <Icon className={`h-12 w-12 ${feature.color} mb-4`} />
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={feature.href}>
                      <Button variant="outline" className="w-full group">
                        Explore Feature
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="border-0 shadow-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="py-16">
              <h2 className="text-4xl font-bold mb-4">Ready to Start Your AI-Powered Learning Journey?</h2>
              <p className="text-xl mb-8 opacity-90">
                Join thousands of learners who are already experiencing the future of education.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {!user ? (
                  <>
                    <Button 
                      size="lg" 
                      variant="secondary"
                      onClick={() => handleQuickLogin('student')}
                      className="bg-white text-blue-600 hover:bg-gray-100"
                    >
                      Try as Student
                      <GraduationCap className="ml-2 h-5 w-5" />
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline"
                      onClick={() => handleQuickLogin('teacher')}
                      className="border-white text-white hover:bg-white hover:text-blue-600"
                    >
                      Try as Teacher
                      <Users className="ml-2 h-5 w-5" />
                    </Button>
                  </>
                ) : (
                  <Link href="/student-dashboard">
                    <Button 
                      size="lg" 
                      variant="secondary"
                      className="bg-white text-blue-600 hover:bg-gray-100"
                    >
                      Go to Dashboard
                      <BarChart3 className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
