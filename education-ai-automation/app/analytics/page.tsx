'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { BarChart3, TrendingUp, Users, BookOpen, Target, Clock, Brain, Heart, Zap, Trophy, AlertCircle, CheckCircle, Calendar, Download, Filter, RefreshCw } from 'lucide-react'

interface AnalyticsData {
  overview: {
    totalStudents: number
    activeStudents: number
    completedPaths: number
    averageProgress: number
    studyHours: number
    emotionalWellbeing: number
  }
  learningPaths: {
    id: string
    title: string
    enrollments: number
    completionRate: number
    averageTime: number
    difficulty: 'beginner' | 'intermediate' | 'advanced'
    satisfaction: number
  }[]
  emotionalAnalytics: {
    date: string
    happy: number
    focused: number
    stressed: number
    confused: number
    excited: number
    tired: number
  }[]
  studentPerformance: {
    id: string
    name: string
    pathsCompleted: number
    currentStreak: number
    averageScore: number
    emotionalState: string
    lastActive: string
    riskLevel: 'low' | 'medium' | 'high'
  }[]
  assessmentData: {
    totalAssessments: number
    averageScore: number
    passRate: number
    topicStrengths: string[]
    topicWeaknesses: string[]
  }
}

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockData: AnalyticsData = {
      overview: {
        totalStudents: 1247,
        activeStudents: 892,
        completedPaths: 3456,
        averageProgress: 67,
        studyHours: 15420,
        emotionalWellbeing: 78
      },
      learningPaths: [
        {
          id: '1',
          title: 'JavaScript Fundamentals',
          enrollments: 456,
          completionRate: 78,
          averageTime: 24,
          difficulty: 'beginner',
          satisfaction: 4.2
        },
        {
          id: '2',
          title: 'React Development',
          enrollments: 324,
          completionRate: 65,
          averageTime: 32,
          difficulty: 'intermediate',
          satisfaction: 4.5
        },
        {
          id: '3',
          title: 'Python Programming',
          enrollments: 289,
          completionRate: 72,
          averageTime: 28,
          difficulty: 'beginner',
          satisfaction: 4.3
        },
        {
          id: '4',
          title: 'Data Science Basics',
          enrollments: 178,
          completionRate: 58,
          averageTime: 45,
          difficulty: 'advanced',
          satisfaction: 4.1
        }
      ],
      emotionalAnalytics: [
        { date: '2024-01-01', happy: 35, focused: 28, stressed: 15, confused: 12, excited: 8, tired: 2 },
        { date: '2024-01-02', happy: 42, focused: 32, stressed: 12, confused: 8, excited: 5, tired: 1 },
        { date: '2024-01-03', happy: 38, focused: 35, stressed: 18, confused: 6, excited: 2, tired: 1 },
        { date: '2024-01-04', happy: 45, focused: 30, stressed: 10, confused: 10, excited: 4, tired: 1 },
        { date: '2024-01-05', happy: 40, focused: 33, stressed: 14, confused: 9, excited: 3, tired: 1 },
        { date: '2024-01-06', happy: 43, focused: 29, stressed: 16, confused: 7, excited: 4, tired: 1 },
        { date: '2024-01-07', happy: 41, focused: 31, stressed: 13, confused: 11, excited: 3, tired: 1 }
      ],
      studentPerformance: [
        {
          id: '1',
          name: 'Alice Johnson',
          pathsCompleted: 3,
          currentStreak: 12,
          averageScore: 87,
          emotionalState: 'focused',
          lastActive: '2 hours ago',
          riskLevel: 'low'
        },
        {
          id: '2',
          name: 'Bob Smith',
          pathsCompleted: 1,
          currentStreak: 3,
          averageScore: 65,
          emotionalState: 'confused',
          lastActive: '1 day ago',
          riskLevel: 'medium'
        },
        {
          id: '3',
          name: 'Carol Davis',
          pathsCompleted: 5,
          currentStreak: 25,
          averageScore: 92,
          emotionalState: 'excited',
          lastActive: '30 minutes ago',
          riskLevel: 'low'
        },
        {
          id: '4',
          name: 'David Wilson',
          pathsCompleted: 0,
          currentStreak: 0,
          averageScore: 45,
          emotionalState: 'stressed',
          lastActive: '5 days ago',
          riskLevel: 'high'
        }
      ],
      assessmentData: {
        totalAssessments: 2341,
        averageScore: 74,
        passRate: 82,
        topicStrengths: ['Variables & Data Types', 'Basic Functions', 'HTML/CSS Basics'],
        topicWeaknesses: ['Async Programming', 'Advanced Algorithms', 'Database Design']
      }
    }

    // Simulate API delay
    setTimeout(() => {
      setAnalyticsData(mockData)
      setIsLoading(false)
    }, 1000)
  }, [selectedTimeRange, selectedMetric])

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'high': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getEmotionColor = (emotion: string) => {
    const colors = {
      happy: 'text-green-600',
      focused: 'text-blue-600',
      stressed: 'text-red-600',
      confused: 'text-orange-600',
      excited: 'text-purple-600',
      tired: 'text-gray-600'
    }
    return colors[emotion as keyof typeof colors] || 'text-gray-600'
  }

  if (isLoading) {
    return (
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <SidebarTrigger />
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h2>
              <p className="text-muted-foreground">Loading analytics data...</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (!analyticsData) return null

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <SidebarTrigger />
          <div>
            <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              Analytics Dashboard
            </h2>
            <p className="text-muted-foreground">Comprehensive insights into learning performance and emotional well-being</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1d">Last Day</SelectItem>
              <SelectItem value="7d">Last Week</SelectItem>
              <SelectItem value="30d">Last Month</SelectItem>
              <SelectItem value="90d">Last Quarter</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.overview.totalStudents.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Students</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.overview.activeStudents.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((analyticsData.overview.activeStudents / analyticsData.overview.totalStudents) * 100)}% engagement rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Paths</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.overview.completedPaths.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8%</span> completion rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Emotional Well-being</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.overview.emotionalWellbeing}%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5%</span> positive sentiment
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="learning-paths">Learning Paths</TabsTrigger>
          <TabsTrigger value="emotional">Emotional Analytics</TabsTrigger>
          <TabsTrigger value="students">Student Performance</TabsTrigger>
          <TabsTrigger value="assessments">Assessments</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Learning Progress Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Average Progress</span>
                    <span className="font-semibold">{analyticsData.overview.averageProgress}%</span>
                  </div>
                  <Progress value={analyticsData.overview.averageProgress} className="h-2" />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Study Hours This Week</span>
                    <span className="font-semibold">{analyticsData.overview.studyHours.toLocaleString()}h</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Engagement Rate</span>
                    <span className="font-semibold">
                      {Math.round((analyticsData.overview.activeStudents / analyticsData.overview.totalStudents) * 100)}%
                    </span>
                  </div>
                  <Progress value={(analyticsData.overview.activeStudents / analyticsData.overview.totalStudents) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Emotional State Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analyticsData.emotionalAnalytics[analyticsData.emotionalAnalytics.length - 1] && 
                    Object.entries(analyticsData.emotionalAnalytics[analyticsData.emotionalAnalytics.length - 1])
                      .filter(([key]) => key !== 'date')
                      .sort(([,a], [,b]) => (b as number) - (a as number))
                      .map(([emotion, percentage]) => (
                        <div key={emotion} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${getEmotionColor(emotion).replace('text-', 'bg-')}`} />
                            <span className="text-sm capitalize">{emotion}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Progress value={percentage as number} className="w-16 h-2" />
                            <span className="text-sm font-medium w-8">{percentage}%</span>
                          </div>
                        </div>
                      ))
                  }
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="learning-paths" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Learning Path Performance
              </CardTitle>
              <CardDescription>
                Detailed analytics for each learning path including enrollment and completion rates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.learningPaths.map((path) => (
                  <div key={path.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold">{path.title}</h3>
                        <Badge className={getDifficultyColor(path.difficulty)}>
                          {path.difficulty}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">★ {path.satisfaction}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Enrollments</p>
                        <p className="font-semibold">{path.enrollments}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Completion Rate</p>
                        <p className="font-semibold">{path.completionRate}%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Avg. Time</p>
                        <p className="font-semibold">{path.averageTime}h</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Satisfaction</p>
                        <p className="font-semibold">{path.satisfaction}/5.0</p>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <Progress value={path.completionRate} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="emotional" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Emotional Analytics Over Time
              </CardTitle>
              <CardDescription>
                Track how student emotions change throughout their learning journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {['happy', 'focused', 'stressed', 'confused', 'excited', 'tired'].map((emotion) => {
                    const latestData = analyticsData.emotionalAnalytics[analyticsData.emotionalAnalytics.length - 1]
                    const percentage = latestData[emotion as keyof typeof latestData] as number
                    return (
                      <Card key={emotion}>
                        <CardContent className="p-4 text-center">
                          <div className={`text-2xl font-bold ${getEmotionColor(emotion)}`}>
                            {percentage}%
                          </div>
                          <p className="text-sm text-muted-foreground capitalize">{emotion}</p>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
                
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Weekly Emotional Trends</h4>
                  <div className="space-y-2">
                    {analyticsData.emotionalAnalytics.map((day, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <span className="text-sm w-20">{new Date(day.date).toLocaleDateString()}</span>
                        <div className="flex-1 flex gap-1">
                          {Object.entries(day).filter(([key]) => key !== 'date').map(([emotion, value]) => (
                            <div
                              key={emotion}
                              className={`h-4 ${getEmotionColor(emotion).replace('text-', 'bg-')} opacity-70`}
                              style={{ width: `${value}%` }}
                              title={`${emotion}: ${value}%`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="students" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Student Performance Overview
              </CardTitle>
              <CardDescription>
                Individual student progress and risk assessment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.studentPerformance.map((student) => (
                  <div key={student.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold">{student.name}</h3>
                        <Badge className={getRiskColor(student.riskLevel)}>
                          {student.riskLevel} risk
                        </Badge>
                        <Badge variant="outline" className={getEmotionColor(student.emotionalState)}>
                          {student.emotionalState}
                        </Badge>
                      </div>
                      <span className="text-sm text-muted-foreground">{student.lastActive}</span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Paths Completed</p>
                        <p className="font-semibold">{student.pathsCompleted}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Current Streak</p>
                        <p className="font-semibold">{student.currentStreak} days</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Average Score</p>
                        <p className="font-semibold">{student.averageScore}%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Emotional State</p>
                        <p className={`font-semibold capitalize ${getEmotionColor(student.emotionalState)}`}>
                          {student.emotionalState}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <Progress value={student.averageScore} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assessments" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Assessment Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Assessments</span>
                    <span className="font-semibold">{analyticsData.assessmentData.totalAssessments.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Average Score</span>
                    <span className="font-semibold">{analyticsData.assessmentData.averageScore}%</span>
                  </div>
                  <Progress value={analyticsData.assessmentData.averageScore} className="h-2" />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Pass Rate</span>
                    <span className="font-semibold">{analyticsData.assessmentData.passRate}%</span>
                  </div>
                  <Progress value={analyticsData.assessmentData.passRate} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Topic Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-green-600">Strongest Topics</h4>
                    <div className="space-y-1">
                      {analyticsData.assessmentData.topicStrengths.map((topic, index) => (
                        <Badge key={index} variant="secondary" className="mr-1 mb-1 bg-green-100 text-green-800">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-red-600">Areas for Improvement</h4>
                    <div className="space-y-1">
                      {analyticsData.assessmentData.topicWeaknesses.map((topic, index) => (
                        <Badge key={index} variant="secondary" className="mr-1 mb-1 bg-red-100 text-red-800">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
