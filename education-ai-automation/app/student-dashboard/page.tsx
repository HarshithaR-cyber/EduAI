'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BookOpen, Trophy, Clock, TrendingUp, Star, Target, Calendar, Award, PlayCircle, CheckCircle, AlertCircle, Brain, Code, Beaker, Globe, Calculator, Users, Zap, ArrowRight, Youtube, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export default function StudentDashboardPage() {
  const studentData = {
    name: "Alex Johnson",
    grade: "Computer Science Student",
    totalCourses: 3,
    completedAssignments: 12,
    upcomingDeadlines: 2,
    averageGrade: 87,
    studyStreak: 8,
    totalStudyHours: 45,
    achievements: [
      { id: 1, title: "JavaScript Master", description: "Completed JavaScript Fundamentals path", icon: "🚀", date: "2 days ago" },
      { id: 2, title: "Code Warrior", description: "Solved 25+ coding challenges", icon: "⚔️", date: "1 week ago" },
      { id: 3, title: "Consistent Learner", description: "8-day study streak", icon: "🔥", date: "Today" }
    ]
  }

  // Learning paths with realistic progress
  const learningPaths = [
    {
      id: '1',
      title: 'JavaScript Fundamentals',
      subject: 'JavaScript',
      progress: 100,
      grade: "A",
      status: 'completed',
      totalSteps: 5,
      completedSteps: 5,
      currentStep: null,
      nextAction: "Take Assessment",
      estimatedTime: "8 weeks",
      icon: Code,
      color: "bg-yellow-500",
      lastActivity: "Completed Final Project",
      activityTime: "2 days ago",
      videos: 8,
      practiceProblems: 15
    },
    {
      id: '2',
      title: 'React Development',
      subject: 'React',
      progress: 50,
      grade: "B+",
      status: 'in-progress',
      totalSteps: 4,
      completedSteps: 2,
      currentStep: "React Hooks",
      nextAction: "Continue Learning",
      estimatedTime: "6 weeks",
      icon: Code,
      color: "bg-blue-500",
      lastActivity: "Watched React Hooks Tutorial",
      activityTime: "1 day ago",
      videos: 6,
      practiceProblems: 8
    },
    {
      id: '3',
      title: 'Python Programming',
      subject: 'Python',
      progress: 25,
      grade: "B",
      status: 'in-progress',
      totalSteps: 4,
      completedSteps: 1,
      currentStep: "Object-Oriented Programming",
      nextAction: "Start Next Lesson",
      estimatedTime: "10 weeks",
      icon: Code,
      color: "bg-green-500",
      lastActivity: "Completed Python Basics",
      activityTime: "3 days ago",
      videos: 4,
      practiceProblems: 6
    }
  ]

  // Recent learning activities based on learning paths
  const recentActivity = [
    { 
      id: 1, 
      type: "video", 
      title: "Watched: React Hooks Tutorial", 
      path: "React Development",
      time: "1 day ago", 
      duration: "45 min",
      icon: Youtube,
      color: "text-red-600"
    },
    { 
      id: 2, 
      type: "project", 
      title: "Completed: JavaScript Calculator Project", 
      path: "JavaScript Fundamentals",
      time: "2 days ago", 
      score: "95%",
      icon: Trophy,
      color: "text-yellow-600"
    },
    { 
      id: 3, 
      type: "assessment", 
      title: "JavaScript Fundamentals Assessment", 
      path: "JavaScript Fundamentals",
      time: "3 days ago", 
      score: "87%",
      icon: CheckCircle,
      color: "text-green-600"
    },
    { 
      id: 4, 
      type: "lesson", 
      title: "Completed: Python Basics", 
      path: "Python Programming",
      time: "3 days ago", 
      duration: "60 min",
      icon: BookOpen,
      color: "text-blue-600"
    }
  ]

  // Upcoming deadlines based on learning paths
  const upcomingTasks = [
    {
      id: 1,
      title: "React Hooks Practice",
      path: "React Development",
      type: "practice",
      dueDate: "Tomorrow",
      priority: "high",
      estimatedTime: "30 min"
    },
    {
      id: 2,
      title: "Python OOP Assignment",
      path: "Python Programming", 
      type: "assignment",
      dueDate: "Friday",
      priority: "medium",
      estimatedTime: "45 min"
    },
    {
      id: 3,
      title: "React Development Assessment",
      path: "React Development",
      type: "assessment",
      dueDate: "Next Week",
      priority: "low",
      estimatedTime: "60 min"
    }
  ]

  // AI-powered recommendations based on learning progress
  const recommendations = [
    {
      id: 1,
      title: "Start Advanced JavaScript Topics",
      description: "Since you mastered JavaScript fundamentals, explore ES6+ features and async programming",
      type: "next-path",
      priority: "high",
      action: "Explore Path"
    },
    {
      id: 2,
      title: "Practice React State Management",
      description: "Focus on useState and useEffect hooks before moving to advanced topics",
      type: "practice",
      priority: "medium",
      action: "Start Practice"
    },
    {
      id: 3,
      title: "Review Python Fundamentals",
      description: "Strengthen your Python basics before diving into OOP concepts",
      type: "review",
      priority: "low",
      action: "Review Content"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'in-progress': return 'text-blue-600 bg-blue-100'
      case 'not-started': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {studentData.name}!</h1>
          <p className="text-gray-600">{studentData.grade} • Continue your learning journey</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Average Progress</p>
                  <p className="text-2xl font-bold text-green-600">{studentData.averageGrade}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Study Streak</p>
                  <p className="text-2xl font-bold text-orange-600">{studentData.studyStreak} days</p>
                </div>
                <Star className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Study Hours</p>
                  <p className="text-2xl font-bold text-blue-600">{studentData.totalStudyHours}h</p>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Paths</p>
                  <p className="text-2xl font-bold text-purple-600">{learningPaths.filter(p => p.status === 'in-progress').length}</p>
                </div>
                <BookOpen className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Learning Paths Progress */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      Learning Paths Progress
                    </CardTitle>
                    <CardDescription>Your active learning journeys</CardDescription>
                  </div>
                  <Link href="/learning-paths">
                    <Button variant="outline" size="sm">
                      <ArrowRight className="h-4 w-4 mr-2" />
                      View All Paths
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {learningPaths.map((path) => {
                  const Icon = path.icon
                  return (
                    <div key={path.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${path.color} text-white`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{path.title}</h4>
                            <p className="text-sm text-gray-600">{path.subject} • {path.estimatedTime}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(path.status)}>
                          {path.status === 'completed' ? 'Completed' : 
                           path.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                        </Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Progress: {path.completedSteps}/{path.totalSteps} steps</span>
                          <span className="font-semibold">{path.progress}%</span>
                        </div>
                        <Progress value={path.progress} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Youtube className="h-4 w-4 text-red-600" />
                            {path.videos} videos
                          </span>
                          <span className="flex items-center gap-1">
                            <Code className="h-4 w-4 text-blue-600" />
                            {path.practiceProblems} exercises
                          </span>
                        </div>
                        <span>{path.lastActivity} • {path.activityTime}</span>
                      </div>

                      {path.currentStep && (
                        <div className="bg-blue-50 p-3 rounded-lg mb-3">
                          <p className="text-sm font-medium text-blue-800">Current: {path.currentStep}</p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Link href="/learning-paths" className="flex-1">
                          <Button className="w-full" size="sm">
                            {path.nextAction}
                          </Button>
                        </Link>
                        {path.status === 'completed' && (
                          <Link href="/assessment">
                            <Button variant="outline" size="sm">
                              <Trophy className="h-4 w-4 mr-1" />
                              Assessment
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Learning Activity</CardTitle>
                <CardDescription>Your latest learning sessions and achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity) => {
                    const Icon = activity.icon
                    return (
                      <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Icon className={`h-5 w-5 ${activity.color}`} />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{activity.title}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span>{activity.path}</span>
                            <span>•</span>
                            <span>{activity.time}</span>
                          </div>
                        </div>
                        {activity.score && (
                          <Badge variant="secondary">{activity.score}</Badge>
                        )}
                        {activity.duration && (
                          <Badge variant="outline">{activity.duration}</Badge>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {studentData.achievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <span className="text-2xl">{achievement.icon}</span>
                    <div>
                      <p className="font-semibold text-sm">{achievement.title}</p>
                      <p className="text-xs text-gray-600">{achievement.description}</p>
                      <p className="text-xs text-gray-500 mt-1">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  AI Recommendations
                </CardTitle>
                <CardDescription>Personalized suggestions based on your progress</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {recommendations.map((rec) => (
                  <div key={rec.id} className="p-3 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-sm">{rec.title}</h4>
                      <Badge 
                        size="sm" 
                        className={getPriorityColor(rec.priority)}
                      >
                        {rec.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">{rec.description}</p>
                    <Button size="sm" variant="outline" className="w-full">
                      {rec.action}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Upcoming Tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingTasks.map((task) => (
                    <div key={task.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-sm">{task.title}</h4>
                        <Badge 
                          size="sm"
                          className={getPriorityColor(task.priority)}
                        >
                          {task.dueDate}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{task.path}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{task.estimatedTime}</span>
                        <Badge variant="outline" className="text-xs">
                          {task.type}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/learning-paths">
                  <Button className="w-full" size="sm">
                    <PlayCircle className="h-4 w-4 mr-2" />
                    Continue Learning
                  </Button>
                </Link>
                <Link href="/assessment">
                  <Button variant="outline" className="w-full" size="sm">
                    <Trophy className="h-4 w-4 mr-2" />
                    Take Assessment
                  </Button>
                </Link>
                <Link href="/ai-tutor">
                  <Button variant="outline" className="w-full" size="sm">
                    <Brain className="h-4 w-4 mr-2" />
                    Ask AI Tutor
                  </Button>
                </Link>
                <Link href="/revision-reminder">
                  <Button variant="outline" className="w-full" size="sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    Review Schedule
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
