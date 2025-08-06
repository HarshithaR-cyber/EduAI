'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { useToast } from '@/hooks/use-toast'
import { Bot, User, Send, Lightbulb, BookOpen, Code, Target, TrendingUp, Zap, Brain, MessageSquare, Clock, Star } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface LearningContext {
  currentPath: string
  completedSteps: number
  totalSteps: number
  currentLevel: string
  strugglingAreas: string[]
  recentTopics: string[]
}

// Mock learning context - in real app, this would come from user's actual progress
const mockLearningContext: LearningContext = {
  currentPath: 'Programming Fundamentals',
  completedSteps: 2,
  totalSteps: 5,
  currentLevel: 'beginner',
  strugglingAreas: ['loops', 'functions'],
  recentTopics: ['variables', 'data types', 'control structures']
}

const suggestedQuestions = [
  {
    category: 'Current Learning',
    icon: BookOpen,
    questions: [
      'Can you explain loops in simple terms?',
      'What are the different data types in programming?',
      'How do I debug my code effectively?',
      'What\'s the difference between parameters and arguments?'
    ]
  },
  {
    category: 'Practice & Projects',
    icon: Code,
    questions: [
      'Give me a beginner coding challenge',
      'What project should I build next?',
      'How can I practice problem-solving skills?',
      'Show me examples of good coding practices'
    ]
  },
  {
    category: 'Career Guidance',
    icon: Target,
    questions: [
      'What skills do I need for a developer job?',
      'How long does it take to become job-ready?',
      'What programming language should I learn first?',
      'How do I build a strong portfolio?'
    ]
  },
  {
    category: 'Learning Strategy',
    icon: Brain,
    questions: [
      'How can I learn programming more effectively?',
      'What should I do when I feel stuck?',
      'How much time should I spend coding daily?',
      'What are the best resources for learning?'
    ]
  }
]

const quickPrompts = [
  { text: 'Explain this concept simply', icon: Lightbulb },
  { text: 'Give me a coding example', icon: Code },
  { text: 'Create a practice exercise', icon: Target },
  { text: 'Help me debug this', icon: Zap },
  { text: 'What should I learn next?', icon: TrendingUp },
  { text: 'Review my progress', icon: Star }
]

const validateInput = (input: string): boolean => {
  const trimmed = input.trim()
  if (trimmed.length === 0) return false
  if (trimmed.length > 1000) return false
  return true
}

export default function AIChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hello! I'm your AI Learning Assistant. I can see you're currently working on **${mockLearningContext.currentPath}** and have completed ${mockLearningContext.completedSteps} out of ${mockLearningContext.totalSteps} steps. 

I'm here to help you with:
- 📚 Explaining programming concepts
- 💡 Providing coding examples and exercises  
- 🎯 Giving personalized learning advice
- 🔧 Helping debug code issues
- 🚀 Career guidance and next steps

What would you like to learn about today?`,
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (content: string) => {
    if (!validateInput(content) || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)
    setInputValue('')

    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content
          })),
          learningContext: mockLearningContext
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const responseText = await response.text()
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Chat error:', error)
      toast({
        title: "Error",
        description: "Failed to get response from AI assistant",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuestionClick = (question: string) => {
    if (isLoading) return
    sendMessage(question)
  }

  const handleQuickPromptClick = (promptText: string) => {
    if (isLoading) return
    
    const currentInput = inputValue.trim()
    const newInput = currentInput ? `${currentInput} - ${promptText}` : promptText
    setInputValue(newInput)
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    sendMessage(inputValue)
  }

  const handleInputValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center space-x-2">
          <SidebarTrigger />
          <div>
            <h2 className="text-3xl font-bold tracking-tight">AI Learning Assistant</h2>
            <p className="text-muted-foreground">Get personalized help with your learning journey</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {/* Learning Context Sidebar */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="h-5 w-5" />
              Your Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span>Current Path</span>
                <Badge variant="outline">{mockLearningContext.currentLevel}</Badge>
              </div>
              <p className="font-medium text-sm">{mockLearningContext.currentPath}</p>
              <div className="mt-2 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: `${(mockLearningContext.completedSteps / mockLearningContext.totalSteps) * 100}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {mockLearningContext.completedSteps}/{mockLearningContext.totalSteps} steps completed
              </p>
            </div>

            <Separator />

            <div>
              <h4 className="font-medium text-sm mb-2">Recent Topics</h4>
              <div className="space-y-1">
                {mockLearningContext.recentTopics.map((topic, index) => (
                  <Badge key={index} variant="secondary" className="text-xs mr-1 mb-1">
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-sm mb-2">Need Help With</h4>
              <div className="space-y-1">
                {mockLearningContext.strugglingAreas.map((area, index) => (
                  <Badge key={index} variant="outline" className="text-xs mr-1 mb-1 border-orange-200 text-orange-700">
                    {area}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <h4 className="font-medium text-sm">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-2">
                {quickPrompts.slice(0, 4).map((prompt, index) => {
                  const Icon = prompt.icon
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="h-auto p-2 text-xs"
                      onClick={() => handleQuickPromptClick(prompt.text)}
                      disabled={isLoading}
                    >
                      <Icon className="h-3 w-3 mr-1" />
                      {prompt.text}
                    </Button>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Chat Interface */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Chat with AI Assistant
            </CardTitle>
            <CardDescription>
              Ask questions about programming, get coding help, or discuss your learning path
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Chat Messages */}
              <ScrollArea className="h-[500px] w-full border rounded-lg p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`flex gap-3 max-w-[80%] ${
                          message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.role === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-200 text-gray-600'
                          }`}
                        >
                          {message.role === 'user' ? (
                            <User className="h-4 w-4" />
                          ) : (
                            <Bot className="h-4 w-4" />
                          )}
                        </div>
                        <div
                          className={`rounded-lg p-3 ${
                            message.role === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <div className="text-sm whitespace-pre-wrap">
                            {message.content}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-3 justify-start">
                      <div className="flex gap-3 max-w-[80%]">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-gray-200 text-gray-600">
                          <Bot className="h-4 w-4" />
                        </div>
                        <div className="rounded-lg p-3 bg-gray-100 text-gray-900">
                          <div className="flex items-center gap-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                            <span className="text-sm">AI is thinking...</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input Form */}
              <form onSubmit={onSubmit} className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={handleInputValueChange}
                  placeholder="Ask me anything about programming, coding, or your learning path..."
                  disabled={isLoading}
                  className="flex-1"
                  maxLength={1000}
                />
                <Button type="submit" disabled={isLoading || !validateInput(inputValue)}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>

              {/* Quick Prompts */}
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((prompt, index) => {
                  const Icon = prompt.icon
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickPromptClick(prompt.text)}
                      disabled={isLoading}
                      className="text-xs"
                    >
                      <Icon className="h-3 w-3 mr-1" />
                      {prompt.text}
                    </Button>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Suggested Questions */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Suggested Questions</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {suggestedQuestions.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <Card key={categoryIndex}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Icon className="h-4 w-4" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {category.questions.map((question, questionIndex) => (
                      <Button
                        key={questionIndex}
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-left h-auto p-2 text-xs"
                        onClick={() => handleQuestionClick(question)}
                        disabled={isLoading}
                      >
                        {question}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
