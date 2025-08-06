'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { AlertCircle, Bell, BookOpen, CalendarIcon, Clock, Plus, Trash2, Edit, CheckCircle, Target, Brain, Repeat, Settings, Star, TrendingUp, Award, Timer, Zap, PlayCircle, Youtube, ExternalLink, ArrowRight, AlertTriangle } from 'lucide-react'
import { format, addDays, differenceInDays, isToday, isTomorrow, isPast } from 'date-fns'
import { useToast } from '@/hooks/use-toast'
import Link from 'next/link'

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

interface RevisionTopic {
  id: string
  title: string
  subject: string
  learningPathId: string
  learningPathTitle: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard'
  priority: 'low' | 'medium' | 'high'
  estimatedTime: number // in minutes
  createdAt: Date
  lastReviewed?: Date
  nextReview: Date
  reviewCount: number
  mastery: number // 0-100
  tags: string[]
  notes: string
  isCompleted: boolean
  isFromStrugglingTopic: boolean
  relatedVideos: string[]
  practiceLinks: string[]
}

interface StudySession {
  id: string
  topicId: string
  date: Date
  duration: number
  performance: number // 1-5 rating
  notes: string
}

export default function RevisionReminderPage() {
  const [topics, setTopics] = useState<RevisionTopic[]>([])
  const [studySessions, setStudySessions] = useState<StudySession[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingTopic, setEditingTopic] = useState<RevisionTopic | null>(null)
  const [notifications, setNotifications] = useState(true)
  const [selectedPath, setSelectedPath] = useState<string>('all')
  const { toast } = useToast()

  // Mock learning path progress data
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

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    learningPathId: '',
    description: '',
    difficulty: 'medium' as const,
    priority: 'medium' as const,
    estimatedTime: 30,
    tags: '',
    notes: ''
  })

  // Generate revision topics from learning paths
  const generateTopicsFromLearningPaths = () => {
    const generatedTopics: RevisionTopic[] = []

    learningPaths.forEach(path => {
      // Add struggling topics with high priority
      path.strugglingTopics.forEach((topic, index) => {
        generatedTopics.push({
          id: `struggle-${path.id}-${index}`,
          title: `${topic} - ${path.title}`,
          subject: path.subject,
          learningPathId: path.id,
          learningPathTitle: path.title,
          description: `Review and practice ${topic} concepts from ${path.title}`,
          difficulty: 'hard',
          priority: 'high',
          estimatedTime: 45,
          createdAt: new Date(),
          nextReview: new Date(), // Due now for struggling topics
          reviewCount: 0,
          mastery: 20, // Low mastery for struggling topics
          tags: ['struggling', 'priority', topic.toLowerCase().replace(/\s+/g, '-')],
          notes: `This topic was identified as challenging in your ${path.title} learning path.`,
          isCompleted: false,
          isFromStrugglingTopic: true,
          relatedVideos: [`${topic} tutorial`, `${topic} examples`],
          practiceLinks: [`Practice ${topic}`, `${topic} exercises`]
        })
      })

      // Add strong topics for review with lower priority
      path.strongTopics.forEach((topic, index) => {
        generatedTopics.push({
          id: `strong-${path.id}-${index}`,
          title: `${topic} Review - ${path.title}`,
          subject: path.subject,
          learningPathId: path.id,
          learningPathTitle: path.title,
          description: `Maintain proficiency in ${topic} from ${path.title}`,
          difficulty: 'easy',
          priority: 'low',
          estimatedTime: 20,
          createdAt: new Date(),
          nextReview: addDays(new Date(), 7), // Review in a week
          reviewCount: 2,
          mastery: 85, // High mastery for strong topics
          tags: ['review', 'maintenance', topic.toLowerCase().replace(/\s+/g, '-')],
          notes: `You've shown good understanding of this topic. Regular review will maintain proficiency.`,
          isCompleted: false,
          isFromStrugglingTopic: false,
          relatedVideos: [`${topic} advanced concepts`, `${topic} best practices`],
          practiceLinks: [`Advanced ${topic}`, `${topic} challenges`]
        })
      })

      // Add current step topics for in-progress paths
      if (path.currentStep && path.status === 'in-progress') {
        generatedTopics.push({
          id: `current-${path.id}`,
          title: `${path.currentStep} - Current Focus`,
          subject: path.subject,
          learningPathId: path.id,
          learningPathTitle: path.title,
          description: `Master ${path.currentStep} to progress in ${path.title}`,
          difficulty: 'medium',
          priority: 'high',
          estimatedTime: 60,
          createdAt: new Date(),
          nextReview: addDays(new Date(), 1), // Review tomorrow
          reviewCount: 0,
          mastery: 40, // Medium mastery for current topics
          tags: ['current', 'active', path.currentStep.toLowerCase().replace(/\s+/g, '-')],
          notes: `This is your current focus in the ${path.title} learning path.`,
          isCompleted: false,
          isFromStrugglingTopic: false,
          relatedVideos: [`${path.currentStep} tutorial`, `${path.currentStep} examples`],
          practiceLinks: [`${path.currentStep} practice`, `${path.currentStep} exercises`]
        })
      }
    })

    return generatedTopics
  }

  // Initialize topics from learning paths
  useEffect(() => {
    const generatedTopics = generateTopicsFromLearningPaths()
    setTopics(generatedTopics)
  }, [])

  // Spaced repetition algorithm
  const calculateNextReview = (reviewCount: number, performance: number, lastReview: Date = new Date()) => {
    let interval = 1
    
    if (reviewCount === 0) {
      interval = 1
    } else if (reviewCount === 1) {
      interval = 6
    } else {
      // SM-2 algorithm simplified
      const factor = Math.max(1.3, 2.5 + (0.1 * (performance - 3)))
      interval = Math.round(Math.pow(factor, reviewCount - 1) * 6)
    }
    
    return addDays(lastReview, interval)
  }

  const addTopic = () => {
    if (!formData.title || !formData.subject || !formData.learningPathId) {
      toast({
        title: "Missing Information",
        description: "Please fill in the title, subject, and learning path fields.",
        variant: "destructive"
      })
      return
    }

    const selectedPath = learningPaths.find(p => p.id === formData.learningPathId)
    
    const newTopic: RevisionTopic = {
      id: Date.now().toString(),
      title: formData.title,
      subject: formData.subject,
      learningPathId: formData.learningPathId,
      learningPathTitle: selectedPath?.title || '',
      description: formData.description,
      difficulty: formData.difficulty,
      priority: formData.priority,
      estimatedTime: formData.estimatedTime,
      createdAt: new Date(),
      nextReview: addDays(new Date(), 1),
      reviewCount: 0,
      mastery: 0,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      notes: formData.notes,
      isCompleted: false,
      isFromStrugglingTopic: false,
      relatedVideos: [],
      practiceLinks: []
    }

    setTopics(prev => [...prev, newTopic])
    resetForm()
    setShowAddForm(false)
    
    toast({
      title: "Topic Added",
      description: "Your revision topic has been added successfully."
    })
  }

  const markAsReviewed = (topicId: string, performance: number) => {
    const topic = topics.find(t => t.id === topicId)
    if (!topic) return

    const newReviewCount = topic.reviewCount + 1
    const nextReview = calculateNextReview(newReviewCount, performance, new Date())
    const masteryIncrease = performance >= 4 ? 15 : performance >= 3 ? 10 : 5
    const newMastery = Math.min(100, topic.mastery + masteryIncrease)

    setTopics(prev => prev.map(t => 
      t.id === topicId 
        ? {
            ...t,
            lastReviewed: new Date(),
            nextReview,
            reviewCount: newReviewCount,
            mastery: newMastery,
            isCompleted: newMastery >= 90
          }
        : t
    ))

    // Add study session
    const newSession: StudySession = {
      id: Date.now().toString(),
      topicId,
      date: new Date(),
      duration: topic.estimatedTime,
      performance,
      notes: ''
    }
    setStudySessions(prev => [...prev, newSession])

    toast({
      title: "Review Completed",
      description: `Great job! Your next review is scheduled for ${format(nextReview, 'MMM dd, yyyy')}.`
    })
  }

  const resetForm = () => {
    setFormData({
      title: '',
      subject: '',
      learningPathId: '',
      description: '',
      difficulty: 'medium',
      priority: 'medium',
      estimatedTime: 30,
      tags: '',
      notes: ''
    })
  }

  const deleteTopic = (id: string) => {
    setTopics(prev => prev.filter(topic => topic.id !== id))
    setStudySessions(prev => prev.filter(session => session.topicId !== id))
    
    toast({
      title: "Topic Deleted",
      description: "The revision topic has been removed."
    })
  }

  // Get topics due for review
  const getTopicsDue = () => {
    const today = new Date()
    const filtered = selectedPath === 'all' 
      ? topics 
      : topics.filter(topic => topic.learningPathId === selectedPath)
    
    return filtered.filter(topic => 
      !topic.isCompleted && 
      (topic.nextReview <= today || isToday(topic.nextReview))
    ).sort((a, b) => {
      // Prioritize struggling topics
      if (a.isFromStrugglingTopic && !b.isFromStrugglingTopic) return -1
      if (!a.isFromStrugglingTopic && b.isFromStrugglingTopic) return 1
      
      // Then by priority
      const priorityOrder = { high: 3, medium: 2, low: 1 }
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      }
      return a.nextReview.getTime() - b.nextReview.getTime()
    })
  }

  // Get upcoming topics
  const getUpcomingTopics = () => {
    const today = new Date()
    const filtered = selectedPath === 'all' 
      ? topics 
      : topics.filter(topic => topic.learningPathId === selectedPath)
    
    return filtered.filter(topic => 
      !topic.isCompleted && topic.nextReview > today
    ).sort((a, b) => a.nextReview.getTime() - b.nextReview.getTime())
  }

  // Get completed topics
  const getCompletedTopics = () => {
    const filtered = selectedPath === 'all' 
      ? topics 
      : topics.filter(topic => topic.learningPathId === selectedPath)
    
    return filtered.filter(topic => topic.isCompleted)
  }

  // Statistics
  const getStats = () => {
    const filteredTopics = selectedPath === 'all' 
      ? topics 
      : topics.filter(topic => topic.learningPathId === selectedPath)
    
    const totalTopics = filteredTopics.length
    const completedTopics = getCompletedTopics().length
    const dueTopics = getTopicsDue().length
    const strugglingTopics = filteredTopics.filter(t => t.isFromStrugglingTopic && !t.isCompleted).length
    const averageMastery = filteredTopics.length > 0 
      ? Math.round(filteredTopics.reduce((sum, topic) => sum + topic.mastery, 0) / filteredTopics.length)
      : 0
    const totalStudyTime = studySessions.reduce((sum, session) => sum + session.duration, 0)

    return {
      totalTopics,
      completedTopics,
      dueTopics,
      strugglingTopics,
      averageMastery,
      totalStudyTime
    }
  }

  const TopicCard = ({ topic }: { topic: RevisionTopic }) => {
    const daysUntilReview = differenceInDays(topic.nextReview, new Date())
    const isOverdue = isPast(topic.nextReview) && !isToday(topic.nextReview)
    const isDueToday = isToday(topic.nextReview)
    const isDueTomorrow = isTomorrow(topic.nextReview)

    return (
      <Card className={`transition-all hover:shadow-md ${
        isOverdue ? 'border-red-300 bg-red-50' : 
        isDueToday ? 'border-orange-300 bg-orange-50' : 
        topic.isFromStrugglingTopic ? 'border-yellow-300 bg-yellow-50' :
        'hover:shadow-lg'
      }`}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg flex items-center gap-2">
                {topic.isCompleted && <CheckCircle className="h-5 w-5 text-green-600" />}
                {topic.isFromStrugglingTopic && <AlertTriangle className="h-5 w-5 text-orange-600" />}
                {topic.title}
              </CardTitle>
              <CardDescription className="mt-1">
                {topic.learningPathTitle} • {topic.estimatedTime} min
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => deleteTopic(topic.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-3">
          {topic.description && (
            <p className="text-sm text-gray-600">{topic.description}</p>
          )}
          
          <div className="flex flex-wrap gap-2">
            <Badge className={
              topic.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
              topic.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }>
              {topic.difficulty}
            </Badge>
            <Badge className={
              topic.priority === 'low' ? 'bg-gray-100 text-gray-800' :
              topic.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
              'bg-red-100 text-red-800'
            }>
              {topic.priority} priority
            </Badge>
            {topic.isFromStrugglingTopic && (
              <Badge className="bg-orange-100 text-orange-800">
                Needs Focus
              </Badge>
            )}
            {topic.tags.slice(0, 2).map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Mastery Level</span>
              <span className="font-semibold">{topic.mastery}%</span>
            </div>
            <Progress value={topic.mastery} className="h-2" />
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <Repeat className="h-4 w-4" />
              Reviewed {topic.reviewCount} times
            </span>
            <span className="flex items-center gap-1">
              <CalendarIcon className="h-4 w-4" />
              {isOverdue ? (
                <span className="text-red-600 font-semibold">
                  Overdue by {Math.abs(daysUntilReview)} days
                </span>
              ) : isDueToday ? (
                <span className="text-orange-600 font-semibold">Due today</span>
              ) : isDueTomorrow ? (
                <span className="text-blue-600">Due tomorrow</span>
              ) : (
                `Due in ${daysUntilReview} days`
              )}
            </span>
          </div>

          {/* Learning Path Integration */}
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-blue-800">From Learning Path</span>
              <Link href="/learning-paths">
                <Button variant="ghost" size="sm" className="h-6 text-blue-600">
                  <ArrowRight className="h-3 w-3 mr-1" />
                  View Path
                </Button>
              </Link>
            </div>
            <p className="text-sm text-blue-600">{topic.learningPathTitle}</p>
          </div>

          {!topic.isCompleted && (isDueToday || isOverdue) && (
            <div className="pt-2 border-t">
              <p className="text-sm text-gray-600 mb-2">How well did you understand this topic?</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <Button
                    key={rating}
                    size="sm"
                    variant="outline"
                    onClick={() => markAsReviewed(topic.id, rating)}
                    className="flex-1"
                  >
                    {rating}
                  </Button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                1 = Very difficult, 5 = Very easy
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  const stats = getStats()
  const topicsDue = getTopicsDue()
  const upcomingTopics = getUpcomingTopics()
  const completedTopics = getCompletedTopics()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Smart Revision System</h1>
          <p className="text-gray-600">AI-powered spaced repetition based on your learning path progress and challenges</p>
        </div>

        {/* Learning Path Filter */}
        <div className="mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Filter by Learning Path</CardTitle>
              <CardDescription>Focus your revision on specific learning paths</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedPath === 'all' ? 'default' : 'outline'}
                  onClick={() => setSelectedPath('all')}
                  className="flex items-center gap-2"
                >
                  <BookOpen className="h-4 w-4" />
                  All Paths ({topics.length})
                </Button>
                {learningPaths.map((path) => (
                  <Button
                    key={path.id}
                    variant={selectedPath === path.id ? 'default' : 'outline'}
                    onClick={() => setSelectedPath(path.id)}
                    className="flex items-center gap-2"
                  >
                    <div className={`w-3 h-3 rounded-full ${
                      path.status === 'completed' ? 'bg-green-500' :
                      path.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-500'
                    }`} />
                    {path.title} ({topics.filter(t => t.learningPathId === path.id).length})
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Statistics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{stats.totalTopics}</div>
              <div className="text-sm text-gray-600">Total Topics</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <AlertCircle className="h-8 w-8 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{stats.dueTopics}</div>
              <div className="text-sm text-gray-600">Due Now</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <AlertTriangle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{stats.strugglingTopics}</div>
              <div className="text-sm text-gray-600">Need Focus</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{stats.completedTopics}</div>
              <div className="text-sm text-gray-600">Mastered</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{stats.averageMastery}%</div>
              <div className="text-sm text-gray-600">Avg Mastery</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Timer className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{Math.round(stats.totalStudyTime / 60)}h</div>
              <div className="text-sm text-gray-600">Study Time</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="due" className="w-full">
              <div className="flex items-center justify-between mb-4">
                <TabsList>
                  <TabsTrigger value="due" className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Due Now ({topicsDue.length})
                  </TabsTrigger>
                  <TabsTrigger value="upcoming" className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Upcoming ({upcomingTopics.length})
                  </TabsTrigger>
                  <TabsTrigger value="completed" className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Mastered ({completedTopics.length})
                  </TabsTrigger>
                </TabsList>

                <Button onClick={() => setShowAddForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Topic
                </Button>
              </div>

              <TabsContent value="due" className="space-y-4">
                {topicsDue.length === 0 ? (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
                      <p className="text-gray-600 mb-4">No topics are due for review right now.</p>
                      <Link href="/learning-paths">
                        <Button>
                          <PlayCircle className="h-4 w-4 mr-2" />
                          Continue Learning Path
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ) : (
                  topicsDue.map(topic => (
                    <TopicCard key={topic.id} topic={topic} />
                  ))
                )}
              </TabsContent>

              <TabsContent value="upcoming" className="space-y-4">
                {upcomingTopics.map(topic => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </TabsContent>

              <TabsContent value="completed" className="space-y-4">
                {completedTopics.map(topic => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Learning Path Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Learning Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {learningPaths.map((path) => {
                  const pathTopics = topics.filter(t => t.learningPathId === path.id)
                  const strugglingCount = pathTopics.filter(t => t.isFromStrugglingTopic && !t.isCompleted).length
                  const avgMastery = pathTopics.length > 0 
                    ? Math.round(pathTopics.reduce((sum, t) => sum + t.mastery, 0) / pathTopics.length)
                    : 0

                  return (
                    <div key={path.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-sm">{path.title}</h4>
                        <Badge variant="outline">{avgMastery}%</Badge>
                      </div>
                      <Progress value={avgMastery} className="h-2 mb-2" />
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>{pathTopics.length} topics</span>
                        {strugglingCount > 0 && (
                          <span className="text-orange-600">{strugglingCount} need focus</span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Quick Actions */}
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
                <Link href="/ai-chatbot">
                  <Button variant="outline" className="w-full" size="sm">
                    <Brain className="h-4 w-4 mr-2" />
                    Get AI Help
                  </Button>
                </Link>
                <Link href="/assessment">
                  <Button variant="outline" className="w-full" size="sm">
                    <Target className="h-4 w-4 mr-2" />
                    <Target className="h-4 w-4 mr-2" />
                    Take Assessment
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  className="w-full" 
                  size="sm"
                  onClick={() => {
                    const generatedTopics = generateTopicsFromLearningPaths()
                    setTopics(generatedTopics)
                    toast({
                      title: "Topics Refreshed",
                      description: "Revision topics updated based on your latest learning progress."
                    })
                  }}
                >
                  <Repeat className="h-4 w-4 mr-2" />
                  Refresh Topics
                </Button>
              </CardContent>
            </Card>

            {/* Add/Edit Form */}
            {showAddForm && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    {editingTopic ? 'Edit Topic' : 'Add Custom Topic'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Topic title"
                    />
                  </div>

                  <div>
                    <Label htmlFor="learningPath">Learning Path</Label>
                    <Select value={formData.learningPathId} onValueChange={(value) => setFormData(prev => ({ ...prev, learningPathId: value, subject: learningPaths.find(p => p.id === value)?.subject || '' }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select learning path" />
                      </SelectTrigger>
                      <SelectContent>
                        {learningPaths.map(path => (
                          <SelectItem key={path.id} value={path.id}>
                            {path.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Brief description"
                      rows={2}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="difficulty">Difficulty</Label>
                      <Select value={formData.difficulty} onValueChange={(value: any) => setFormData(prev => ({ ...prev, difficulty: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="easy">Easy</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="hard">Hard</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="priority">Priority</Label>
                      <Select value={formData.priority} onValueChange={(value: any) => setFormData(prev => ({ ...prev, priority: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="time">Estimated Time (minutes)</Label>
                    <Input
                      id="time"
                      type="number"
                      value={formData.estimatedTime}
                      onChange={(e) => setFormData(prev => ({ ...prev, estimatedTime: parseInt(e.target.value) || 30 }))}
                      min="5"
                      max="300"
                    />
                  </div>

                  <div>
                    <Label htmlFor="tags">Tags (comma-separated)</Label>
                    <Input
                      id="tags"
                      value={formData.tags}
                      onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                      placeholder="custom, important, review"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      onClick={addTopic}
                      className="flex-1"
                    >
                      Add Topic
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setShowAddForm(false)
                        setEditingTopic(null)
                        resetForm()
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="notifications">Smart Notifications</Label>
                  <Switch
                    id="notifications"
                    checked={notifications}
                    onCheckedChange={setNotifications}
                  />
                </div>
                <div className="text-sm text-gray-600">
                  <p>• Topics auto-generated from learning paths</p>
                  <p>• Struggling topics get higher priority</p>
                  <p>• Spaced repetition optimizes retention</p>
                  <p>• AI adjusts difficulty based on performance</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
