'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Send, Bot, User, BookOpen, Calculator, Beaker, Globe, Code, Briefcase, Heart, Palette, Gavel, Building, Cpu, Microscope, DollarSign, Users, Camera, Music, Wrench, Plane, TreePine, Zap } from 'lucide-react'
import { useChat } from '@ai-sdk/react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  subject?: string
}

export default function AITutorPage() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/tutor-chat',
    initialMessages: [
      {
        id: '1',
        role: 'assistant',
        content: "Hello! I'm your AI tutor. I'm here to help you with any academic subject or field of study. What would you like to learn about today?",
      }
    ],
    body: {
      subject: selectedSubject
    }
  })

  const subjects = [
    // STEM Fields
    { id: 'computer-science', name: 'Computer Science', icon: Code, color: 'bg-blue-500', category: 'STEM' },
    { id: 'engineering', name: 'Engineering', icon: Wrench, color: 'bg-gray-600', category: 'STEM' },
    { id: 'mathematics', name: 'Mathematics', icon: Calculator, color: 'bg-purple-500', category: 'STEM' },
    { id: 'physics', name: 'Physics', icon: Zap, color: 'bg-yellow-500', category: 'STEM' },
    { id: 'chemistry', name: 'Chemistry', icon: Beaker, color: 'bg-green-500', category: 'STEM' },
    { id: 'biology', name: 'Biology', icon: Microscope, color: 'bg-emerald-500', category: 'STEM' },
    { id: 'data-science', name: 'Data Science', icon: Cpu, color: 'bg-indigo-500', category: 'STEM' },
    
    // Business & Economics
    { id: 'business', name: 'Business Administration', icon: Briefcase, color: 'bg-slate-600', category: 'Business' },
    { id: 'economics', name: 'Economics', icon: DollarSign, color: 'bg-green-600', category: 'Business' },
    { id: 'marketing', name: 'Marketing', icon: Users, color: 'bg-pink-500', category: 'Business' },
    { id: 'finance', name: 'Finance', icon: Building, color: 'bg-blue-600', category: 'Business' },
    
    // Liberal Arts & Humanities
    { id: 'english', name: 'English Literature', icon: BookOpen, color: 'bg-red-500', category: 'Humanities' },
    { id: 'history', name: 'History', icon: Globe, color: 'bg-orange-500', category: 'Humanities' },
    { id: 'philosophy', name: 'Philosophy', icon: BookOpen, color: 'bg-purple-600', category: 'Humanities' },
    { id: 'psychology', name: 'Psychology', icon: Heart, color: 'bg-rose-500', category: 'Humanities' },
    
    // Creative Arts
    { id: 'art', name: 'Fine Arts', icon: Palette, color: 'bg-pink-600', category: 'Arts' },
    { id: 'music', name: 'Music', icon: Music, color: 'bg-violet-500', category: 'Arts' },
    { id: 'media', name: 'Media Studies', icon: Camera, color: 'bg-cyan-500', category: 'Arts' },
    
    // Professional Fields
    { id: 'law', name: 'Law', icon: Gavel, color: 'bg-amber-600', category: 'Professional' },
    { id: 'medicine', name: 'Medicine', icon: Heart, color: 'bg-red-600', category: 'Professional' },
    { id: 'nursing', name: 'Nursing', icon: Heart, color: 'bg-teal-500', category: 'Professional' },
    { id: 'education', name: 'Education', icon: BookOpen, color: 'bg-blue-500', category: 'Professional' },
    
    // Specialized Fields
    { id: 'aviation', name: 'Aviation', icon: Plane, color: 'bg-sky-500', category: 'Specialized' },
    { id: 'environmental', name: 'Environmental Science', icon: TreePine, color: 'bg-green-700', category: 'Specialized' },
    { id: 'architecture', name: 'Architecture', icon: Building, color: 'bg-stone-500', category: 'Specialized' },
  ]

  const quickPrompts = [
    "Explain this concept in simple terms",
    "Help me with exam preparation",
    "What are the career prospects in this field?",
    "Give me practice problems or case studies",
    "What are the key theories I should know?",
    "How does this apply in the real world?",
    "What skills do I need to develop?",
    "Help me with my thesis or research project"
  ]

  const groupedSubjects = subjects.reduce((acc, subject) => {
    if (!acc[subject.category]) {
      acc[subject.category] = []
    }
    acc[subject.category].push(subject)
    return acc
  }, {} as Record<string, typeof subjects>)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Academic Tutor</h1>
          <p className="text-gray-600">Get expert help across all academic disciplines and professional fields</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Academic Subjects</CardTitle>
                <CardDescription>Choose your field of study</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                {Object.entries(groupedSubjects).map(([category, categorySubjects]) => (
                  <div key={category}>
                    <h4 className="font-semibold text-sm text-gray-700 mb-2 uppercase tracking-wide">
                      {category}
                    </h4>
                    <div className="space-y-1 mb-4">
                      {categorySubjects.map((subject) => {
                        const Icon = subject.icon
                        return (
                          <Button
                            key={subject.id}
                            variant={selectedSubject === subject.id ? "default" : "outline"}
                            className="w-full justify-start text-xs h-8"
                            onClick={() => setSelectedSubject(subject.id)}
                          >
                            <Icon className="mr-2 h-3 w-3" />
                            {subject.name}
                          </Button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Prompts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickPrompts.map((prompt, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    size="sm"
                    className="w-full text-left justify-start h-auto p-2 text-xs"
                    onClick={() => {
                      const syntheticEvent = {
                        preventDefault: () => {},
                        target: { value: prompt }
                      } as any
                      handleInputChange(syntheticEvent)
                    }}
                  >
                    {prompt}
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Study Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-1 text-gray-600">
                  <li>• Be specific about your academic level</li>
                  <li>• Ask for real-world applications</li>
                  <li>• Request practice problems</li>
                  <li>• Discuss career implications</li>
                  <li>• Connect concepts across disciplines</li>
                  <li>• Ask about research opportunities</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <Card className="h-[700px] flex flex-col">
              <CardHeader className="flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Bot className="h-5 w-5 text-blue-600" />
                      AI Academic Tutor
                    </CardTitle>
                    <CardDescription>
                      {selectedSubject 
                        ? `Specializing in ${subjects.find(s => s.id === selectedSubject)?.name}` 
                        : 'Select a subject to get specialized academic help'
                      }
                    </CardDescription>
                  </div>
                  {selectedSubject && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {(() => {
                        const subject = subjects.find(s => s.id === selectedSubject)
                        const Icon = subject?.icon || BookOpen
                        return (
                          <>
                            <Icon className="h-3 w-3" />
                            {subject?.name}
                          </>
                        )
                      })()}
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {message.role === 'assistant' && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            <Bot className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-2 ${
                          message.role === 'user'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      </div>

                      {message.role === 'user' && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-gray-100 text-gray-600">
                            <User className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex gap-3 justify-start">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-gray-100 rounded-lg px-4 py-2">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input */}
                <form onSubmit={handleSubmit} className="flex gap-2">
                  <Input
                    value={input || ''}
                    onChange={handleInputChange}
                    placeholder={selectedSubject 
                      ? `Ask me anything about ${subjects.find(s => s.id === selectedSubject)?.name}...`
                      : "Ask me about any academic subject..."
                    }
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button type="submit" disabled={isLoading || !input?.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
