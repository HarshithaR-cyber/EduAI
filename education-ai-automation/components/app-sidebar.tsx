'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Home, BookOpen, Target, BarChart3, Bot, Bell, User, Settings, LogOut, ChevronRight, ChevronDown, GraduationCap, Code, Calculator, Beaker, Globe, Heart, Sparkles, TrendingUp, Clock, Award, Brain, Zap } from 'lucide-react'

interface UserProfile {
  id: string
  name: string
  email: string
  avatar: string
  provider: string
  role: 'student' | 'teacher' | 'parent' | 'administrator'
  joinDate: Date
  lastActive: Date
  learningStreak: number
  totalPoints: number
  level: number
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

interface AIRecommendation {
  type: 'study' | 'break' | 'review' | 'challenge'
  message: string
  action?: string
  priority: 'high' | 'medium' | 'low'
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
  },
  {
    id: '4',
    title: 'C Programming Fundamentals',
    subject: 'C Programming',
    progress: 15,
    status: 'in-progress',
    currentStep: 'Pointers and Memory Management',
    totalSteps: 9,
    completedSteps: 1,
    strugglingTopics: ['Pointer Arithmetic', 'Memory Allocation'],
    strongTopics: ['Basic Syntax', 'Data Types', 'Control Structures'],
    lastActivity: 'Started Pointers Module',
    nextRecommendation: 'Practice pointer exercises and memory management concepts'
  }
]

export function AppSidebar() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [aiRecommendation, setAiRecommendation] = useState<AIRecommendation | null>(null)
  const [isAiThinking, setIsAiThinking] = useState(false)
  const pathname = usePathname()
  const { state, isMobile } = useSidebar()

  // Check for existing session on component mount
  useEffect(() => {
    const checkExistingSession = () => {
      const savedUser = localStorage.getItem('eduai_user')
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser)
          // Add some mock data for demo
          const enhancedUser = {
            ...userData,
            learningStreak: 12,
            totalPoints: 1850,
            level: 4
          }
          setUser(enhancedUser)
          generateAIRecommendation(enhancedUser)
        } catch (error) {
          localStorage.removeItem('eduai_user')
        }
      }
    }
    
    checkExistingSession()
  }, [])

  // Agentic AI Feature: Generate personalized recommendations
  const generateAIRecommendation = async (userProfile: UserProfile) => {
    setIsAiThinking(true)
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const recommendations: AIRecommendation[] = [
      {
        type: 'study',
        message: `Excellent ${userProfile.learningStreak}-day streak! Ready to master C pointers today?`,
        action: 'Continue C Programming',
        priority: 'high'
      },
      {
        type: 'review',
        message: 'Your C programming assessment shows you need more practice with memory management.',
        action: 'Start Review Session',
        priority: 'high'
      },
      {
        type: 'challenge',
        message: `Level ${userProfile.level} achieved! Try our advanced C programming challenge.`,
        action: 'Take Challenge',
        priority: 'medium'
      },
      {
        type: 'break',
        message: 'You\'ve been coding for 90 minutes. Time for a brain break!',
        priority: 'medium'
      }
    ]
    
    // Select recommendation based on user's current progress
    const currentRecommendation = recommendations[Math.floor(Math.random() * recommendations.length)]
    setAiRecommendation(currentRecommendation)
    setIsAiThinking(false)
  }

  const handleLogout = () => {
    setUser(null)
    setAiRecommendation(null)
    localStorage.removeItem('eduai_user')
  }

  const getRoleColor = (role: string) => {
    const colors = {
      student: 'bg-blue-50 text-blue-700 border-blue-200',
      teacher: 'bg-green-50 text-green-700 border-green-200',
      parent: 'bg-purple-50 text-purple-700 border-purple-200',
      administrator: 'bg-red-50 text-red-700 border-red-200'
    }
    return colors[role as keyof typeof colors] || 'bg-gray-50 text-gray-700 border-gray-200'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600'
      case 'in-progress': return 'text-blue-600'
      case 'not-started': return 'text-gray-600'
      default: return 'text-gray-600'
    }
  }

  const getSubjectIcon = (subject: string) => {
    const icons = {
      JavaScript: Code,
      React: Code,
      Python: Code,
      'C Programming': Code,
      Mathematics: Calculator,
      Science: Beaker,
      History: Globe,
      English: BookOpen
    }
    return icons[subject as keyof typeof icons] || BookOpen
  }

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'study': return BookOpen
      case 'break': return Clock
      case 'review': return TrendingUp
      case 'challenge': return Award
      default: return Sparkles
    }
  }

  const getRecommendationColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-blue-500 bg-blue-50'
      case 'medium': return 'border-l-amber-500 bg-amber-50'
      case 'low': return 'border-l-gray-500 bg-gray-50'
      default: return 'border-l-gray-500 bg-gray-50'
    }
  }

  // Navigation items with enhanced styling
  const items = [
    {
      title: "Dashboard",
      url: "/",
      icon: Home,
      isActive: pathname === "/",
      description: "Overview & Analytics"
    },
    {
      title: "Student Dashboard",
      url: "/student-dashboard",
      icon: GraduationCap,
      isActive: pathname === "/student-dashboard",
      badge: user ? "Active" : undefined,
      description: "Personal Learning Hub"
    }
  ]

  // Learning tools with enhanced descriptions
  const learningTools = [
    {
      title: "Learning Paths",
      url: "/learning-paths",
      icon: BookOpen,
      isActive: pathname === "/learning-paths",
      badge: `${learningPaths.filter(p => p.status === 'in-progress').length} Active`,
      description: "Structured Learning Journeys"
    },
    {
      title: "Assessment Hub",
      url: "/assessment",
      icon: Target,
      isActive: pathname === "/assessment",
      badge: "Enhanced",
      description: "Comprehensive Evaluation System"
    },
    {
      title: "AI Chatbot",
      url: "/ai-chatbot",
      icon: Bot,
      isActive: pathname === "/ai-chatbot",
      badge: "Smart",
      description: "Intelligent Learning Assistant"
    },
    {
      title: "Study Buddy",
      url: "/study-buddy",
      icon: Heart,
      isActive: pathname === "/study-buddy",
      badge: "Emotional AI",
      description: "Supportive Learning Companion"
    },
    {
      title: "Smart Revision",
      url: "/revision-reminder",
      icon: Bell,
      isActive: pathname === "/revision-reminder",
      badge: "AI-Powered",
      description: "Personalized Review System"
    }
  ]

  // Admin tools
  const adminTools = [
    {
      title: "Analytics",
      url: "/analytics",
      icon: BarChart3,
      isActive: pathname === "/analytics",
      description: "Learning Insights & Reports"
    }
  ]

  return (
    <Sidebar collapsible="icon" className="border-r border-gray-200 bg-white">
      <SidebarHeader className="border-b border-gray-100 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center gap-3 px-4 py-4">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">EduAI</h2>
            <p className="text-sm text-gray-600 font-medium">Learning Platform</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4 space-y-6">
        {/* AI Recommendation Card - Agentic AI Feature */}
        {user && (
          <div className="group-data-[collapsible=icon]:hidden">
            <div className={`p-4 rounded-xl border-l-4 ${aiRecommendation ? getRecommendationColor(aiRecommendation.priority) : 'border-l-gray-300 bg-gray-50'} shadow-sm`}>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  {isAiThinking ? (
                    <Brain className="h-4 w-4 text-white animate-pulse" />
                  ) : (
                    <Sparkles className="h-4 w-4 text-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-purple-700 uppercase tracking-wide">
                      AI Assistant
                    </span>
                    <Zap className="h-3 w-3 text-purple-500" />
                  </div>
                  {isAiThinking ? (
                    <p className="text-sm text-gray-600">Analyzing your C programming progress...</p>
                  ) : aiRecommendation ? (
                    <>
                      <p className="text-sm text-gray-800 font-medium mb-2">
                        {aiRecommendation.message}
                      </p>
                      {aiRecommendation.action && (
                        <Button 
                          size="sm" 
                          className="text-xs bg-purple-600 hover:bg-purple-700 text-white"
                          onClick={() => generateAIRecommendation(user)}
                        >
                          {aiRecommendation.action}
                        </Button>
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-gray-600">Ready to help you learn!</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* User Stats - Enhanced for logged in users */}
        {user && (
          <div className="group-data-[collapsible=icon]:hidden">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-blue-50 rounded-lg p-3 text-center border border-blue-100">
                <div className="text-lg font-bold text-blue-700">{user.learningStreak}</div>
                <div className="text-xs text-blue-600 font-medium">Day Streak</div>
              </div>
              <div className="bg-green-50 rounded-lg p-3 text-center border border-green-100">
                <div className="text-lg font-bold text-green-700">{user.totalPoints}</div>
                <div className="text-xs text-green-600 font-medium">Points</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 text-center border border-purple-100">
                <div className="text-lg font-bold text-purple-700">L{user.level}</div>
                <div className="text-xs text-purple-600 font-medium">Level</div>
              </div>
            </div>
          </div>
        )}

        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={item.isActive}
                      tooltip={state === "collapsed" ? item.title : undefined}
                      className="h-12 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      <Link href={item.url} className="flex items-center gap-3 px-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          item.isActive 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900">{item.title}</div>
                          <div className="text-xs text-gray-500 group-data-[collapsible=icon]:hidden">
                            {item.description}
                          </div>
                        </div>
                        {item.badge && (
                          <Badge variant="secondary" className="text-xs font-medium bg-blue-100 text-blue-700">
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Learning Tools */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Learning Tools
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {learningTools.map((item) => {
                const Icon = item.icon
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={item.isActive}
                      tooltip={state === "collapsed" ? item.title : undefined}
                      className="h-12 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      <Link href={item.url} className="flex items-center gap-3 px-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          item.isActive 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900">{item.title}</div>
                          <div className="text-xs text-gray-500 group-data-[collapsible=icon]:hidden">
                            {item.description}
                          </div>
                        </div>
                        {item.badge && (
                          <Badge 
                            variant="outline" 
                            className="text-xs font-medium border-blue-200 text-blue-700 bg-blue-50"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Learning Paths Progress - Enhanced Design */}
        {user && (
          <SidebarGroup className="group-data-[collapsible=icon]:hidden">
            <Collapsible defaultOpen>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger className="flex items-center justify-between w-full text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 hover:text-gray-700 transition-colors">
                  Your Progress
                  <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu className="space-y-2">
                    {learningPaths.filter(path => path.status === 'in-progress' || path.status === 'completed').slice(0, 4).map((path) => {
                      const SubjectIcon = getSubjectIcon(path.subject)
                      return (
                        <SidebarMenuItem key={path.id}>
                          <SidebarMenuButton asChild className="h-auto p-0">
                            <Link href="/learning-paths" className="block p-3 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                                  <SubjectIcon className="h-4 w-4 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-medium text-gray-900 text-sm truncate">{path.title}</div>
                                  <div className="text-xs text-gray-500">{path.subject}</div>
                                </div>
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs font-medium ${getStatusColor(path.status)} border-current`}
                                >
                                  {path.progress}%
                                </Badge>
                              </div>
                              <div className="space-y-2">
                                <Progress value={path.progress} className="w-full h-2" />
                                {path.currentStep && (
                                  <div className="text-xs text-gray-600">
                                    <span className="font-medium">Current:</span> {path.currentStep}
                                  </div>
                                )}
                                <div className="text-xs text-gray-500">
                                  {path.completedSteps} of {path.totalSteps} steps completed
                                </div>
                              </div>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      )
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </Collapsible>
          </SidebarGroup>
        )}

        {/* Admin Tools - Enhanced for administrators */}
        {user && user.role === 'administrator' && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Administration
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {adminTools.map((item) => {
                  const Icon = item.icon
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={item.isActive}
                        tooltip={state === "collapsed" ? item.title : undefined}
                        className="h-12 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                      >
                        <Link href={item.url} className="flex items-center gap-3 px-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            item.isActive 
                              ? 'bg-red-100 text-red-700' 
                              : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                          }`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-gray-900">{item.title}</div>
                            <div className="text-xs text-gray-500 group-data-[collapsible=icon]:hidden">
                              {item.description}
                            </div>
                          </div>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-gray-100 bg-gray-50/50">
        {user ? (
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton className="w-full h-16 px-4 hover:bg-gray-100 transition-colors duration-200">
                    <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start text-left group-data-[collapsible=icon]:hidden flex-1 min-w-0">
                      <span className="text-sm font-semibold text-gray-900 truncate">{user.name}</span>
                      <span className="text-xs text-gray-600 capitalize">{user.role}</span>
                    </div>
                    <ChevronRight className="ml-auto h-4 w-4 text-gray-400 group-data-[collapsible=icon]:hidden" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  side="top" 
                  className="w-[--radix-popper-anchor-width] p-2"
                >
                  <DropdownMenuLabel className="font-normal p-3">
                    <div className="flex flex-col space-y-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12 border-2 border-gray-200">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                          <p className="text-xs text-gray-600 truncate">{user.email}</p>
                        </div>
                      </div>
                      <Badge className={`${getRoleColor(user.role)} border text-center justify-center`} variant="secondary">
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </Badge>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="p-3 cursor-pointer hover:bg-gray-50 rounded-md">
                    <User className="mr-3 h-4 w-4 text-gray-500" />
                    <span className="font-medium">Profile Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="p-3 cursor-pointer hover:bg-gray-50 rounded-md">
                    <Settings className="mr-3 h-4 w-4 text-gray-500" />
                    <span className="font-medium">Preferences</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="p-3 cursor-pointer hover:bg-red-50 rounded-md text-red-700">
                    <LogOut className="mr-3 h-4 w-4" />
                    <span className="font-medium">Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        ) : (
          <div className="p-4 group-data-[collapsible=icon]:hidden">
            <Link href="/">
              <Button variant="outline" className="w-full h-12 border-2 border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-colors duration-200" size="sm">
                <User className="h-4 w-4 mr-2" />
                <span className="font-medium">Sign In</span>
              </Button>
            </Link>
          </div>
        )}
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
