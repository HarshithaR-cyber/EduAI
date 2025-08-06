'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { Heart, Brain, Camera, CameraOff, Smile, Frown, Meh, Zap, Target, BookOpen, Trophy, Star, Send, Bot, User, TrendingUp, AlertCircle, CheckCircle, Lightbulb, Coffee, Music, Gamepad2 } from 'lucide-react'

interface EmotionalState {
  primary: 'happy' | 'sad' | 'neutral' | 'stressed' | 'focused' | 'confused' | 'excited' | 'tired'
  confidence: number
  intensity: number
  timestamp: Date
}

interface Message {
  id: string
  role: 'user' | 'buddy'
  content: string
  timestamp: Date
  emotionalContext?: EmotionalState
  adaptiveStrategy?: string
}

interface StudySession {
  id: string
  startTime: Date
  duration: number
  emotionalJourney: EmotionalState[]
  topicsStudied: string[]
  challengesCompleted: number
  supportGiven: number
  overallMood: string
}

const EMOTION_COLORS = {
  happy: 'bg-green-100 text-green-800 border-green-200',
  sad: 'bg-blue-100 text-blue-800 border-blue-200',
  neutral: 'bg-gray-100 text-gray-800 border-gray-200',
  stressed: 'bg-red-100 text-red-800 border-red-200',
  focused: 'bg-purple-100 text-purple-800 border-purple-200',
  confused: 'bg-orange-100 text-orange-800 border-orange-200',
  excited: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  tired: 'bg-indigo-100 text-indigo-800 border-indigo-200'
}

const EMOTION_ICONS = {
  happy: Smile,
  sad: Frown,
  neutral: Meh,
  stressed: AlertCircle,
  focused: Target,
  confused: Brain,
  excited: Zap,
  tired: Coffee
}

export default function StudyBuddyPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [currentEmotion, setCurrentEmotion] = useState<EmotionalState | null>(null)
  const [webcamEnabled, setWebcamEnabled] = useState(false)
  const [studySession, setStudySession] = useState<StudySession | null>(null)
  const [adaptiveMode, setAdaptiveMode] = useState(true)
  const [gamificationEnabled, setGamificationEnabled] = useState(true)
  
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const emotionDetectionInterval = useRef<NodeJS.Timeout | null>(null)
  
  const { toast } = useToast()

  // Initialize study session
  useEffect(() => {
    const session: StudySession = {
      id: Date.now().toString(),
      startTime: new Date(),
      duration: 0,
      emotionalJourney: [],
      topicsStudied: [],
      challengesCompleted: 0,
      supportGiven: 0,
      overallMood: 'neutral'
    }
    setStudySession(session)

    // Welcome message
    const welcomeMessage: Message = {
      id: 'welcome',
      role: 'buddy',
      content: `Hi there! I'm your emotionally intelligent study buddy! 🤗

I'm here to help you learn in the most effective way by understanding how you're feeling. I can:

🎯 **Adapt to your emotions** - If you're stressed, I'll be more supportive. If you're focused, I'll challenge you more!
📹 **Read your facial expressions** - Enable webcam for real-time emotion detection
💬 **Understand your text tone** - I analyze your messages for emotional cues
🎮 **Make learning fun** - Games, rewards, and interactive activities
📊 **Track your emotional journey** - See how your mood affects your learning

What would you like to study today? And don't worry - I'll adjust my teaching style based on how you're feeling! 😊`,
      timestamp: new Date(),
      adaptiveStrategy: 'welcome'
    }
    setMessages([welcomeMessage])
  }, [])

  // Webcam setup
  const startWebcam = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.play()
        setWebcamEnabled(true)
        
        // Start emotion detection
        emotionDetectionInterval.current = setInterval(() => {
          detectEmotionFromVideo()
        }, 3000) // Check every 3 seconds
        
        toast({
          title: "Webcam Enabled",
          description: "I can now see your facial expressions to better understand your emotions!",
        })
      }
    } catch (error) {
      console.error('Webcam error:', error)
      toast({
        title: "Webcam Error",
        description: "Couldn't access your camera. I'll rely on text analysis instead.",
        variant: "destructive"
      })
    }
  }, [])

  const stopWebcam = useCallback(() => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop())
      videoRef.current.srcObject = null
    }
    
    if (emotionDetectionInterval.current) {
      clearInterval(emotionDetectionInterval.current)
    }
    
    setWebcamEnabled(false)
    toast({
      title: "Webcam Disabled",
      description: "I'll continue to understand your emotions through your messages.",
    })
  }, [])

  // Emotion detection from video (mock implementation)
  const detectEmotionFromVideo = async () => {
    if (!videoRef.current || !canvasRef.current) return

    try {
      // Mock emotion detection - in real app, use face-api.js or similar
      const emotions = ['happy', 'sad', 'neutral', 'stressed', 'focused', 'confused', 'excited', 'tired']
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)] as EmotionalState['primary']
      
      const detectedEmotion: EmotionalState = {
        primary: randomEmotion,
        confidence: 0.7 + Math.random() * 0.3,
        intensity: 0.5 + Math.random() * 0.5,
        timestamp: new Date()
      }

      setCurrentEmotion(detectedEmotion)
      
      // Update study session
      if (studySession) {
        setStudySession(prev => prev ? {
          ...prev,
          emotionalJourney: [...prev.emotionalJourney, detectedEmotion]
        } : null)
      }
    } catch (error) {
      console.error('Emotion detection error:', error)
    }
  }

  // Text sentiment analysis (mock implementation)
  const analyzeTextEmotion = (text: string): EmotionalState => {
    const lowerText = text.toLowerCase()
    
    // Simple keyword-based emotion detection
    if (lowerText.includes('stressed') || lowerText.includes('overwhelmed') || lowerText.includes('difficult') || lowerText.includes('hard')) {
      return { primary: 'stressed', confidence: 0.8, intensity: 0.7, timestamp: new Date() }
    }
    if (lowerText.includes('confused') || lowerText.includes('don\'t understand') || lowerText.includes('unclear')) {
      return { primary: 'confused', confidence: 0.8, intensity: 0.6, timestamp: new Date() }
    }
    if (lowerText.includes('tired') || lowerText.includes('exhausted') || lowerText.includes('sleepy')) {
      return { primary: 'tired', confidence: 0.8, intensity: 0.7, timestamp: new Date() }
    }
    if (lowerText.includes('excited') || lowerText.includes('amazing') || lowerText.includes('awesome')) {
      return { primary: 'excited', confidence: 0.8, intensity: 0.8, timestamp: new Date() }
    }
    if (lowerText.includes('focused') || lowerText.includes('ready') || lowerText.includes('let\'s go')) {
      return { primary: 'focused', confidence: 0.8, intensity: 0.7, timestamp: new Date() }
    }
    if (lowerText.includes('sad') || lowerText.includes('disappointed') || lowerText.includes('frustrated')) {
      return { primary: 'sad', confidence: 0.8, intensity: 0.6, timestamp: new Date() }
    }
    if (lowerText.includes('happy') || lowerText.includes('great') || lowerText.includes('good')) {
      return { primary: 'happy', confidence: 0.8, intensity: 0.7, timestamp: new Date() }
    }
    
    return { primary: 'neutral', confidence: 0.6, intensity: 0.5, timestamp: new Date() }
  }

  // Generate adaptive response based on emotion
  const generateAdaptiveResponse = async (userMessage: string, emotion: EmotionalState) => {
    const response = await fetch('/api/study-buddy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userMessage,
        emotion: emotion,
        adaptiveMode,
        studySession,
        previousMessages: messages.slice(-5) // Last 5 messages for context
      })
    })

    if (!response.ok) throw new Error('Failed to get response')
    
    const data = await response.json()
    return data
  }

  // Send message
  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const textEmotion = analyzeTextEmotion(inputValue)
    const finalEmotion = webcamEnabled && currentEmotion ? currentEmotion : textEmotion

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
      emotionalContext: finalEmotion
    }

    setMessages(prev => [...prev, userMessage])
    setCurrentEmotion(finalEmotion)
    setIsLoading(true)
    setInputValue('')

    try {
      const responseData = await generateAdaptiveResponse(inputValue, finalEmotion)
      
      const buddyMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'buddy',
        content: responseData.content,
        timestamp: new Date(),
        emotionalContext: finalEmotion,
        adaptiveStrategy: responseData.strategy
      }

      setMessages(prev => [...prev, buddyMessage])

      // Update study session
      if (studySession) {
        setStudySession(prev => prev ? {
          ...prev,
          duration: Date.now() - prev.startTime.getTime(),
          emotionalJourney: [...prev.emotionalJourney, finalEmotion],
          supportGiven: responseData.strategy === 'supportive' ? prev.supportGiven + 1 : prev.supportGiven,
          challengesCompleted: responseData.strategy === 'challenging' ? prev.challengesCompleted + 1 : prev.challengesCompleted
        } : null)
      }

    } catch (error) {
      console.error('Error:', error)
      toast({
        title: "Error",
        description: "Sorry, I couldn't process your message. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Cleanup webcam on unmount
  useEffect(() => {
    return () => {
      if (webcamEnabled) {
        stopWebcam()
      }
    }
  }, [webcamEnabled, stopWebcam])

  const EmotionIcon = currentEmotion ? EMOTION_ICONS[currentEmotion.primary] : Meh
  const emotionColor = currentEmotion ? EMOTION_COLORS[currentEmotion.primary] : EMOTION_COLORS.neutral

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <SidebarTrigger />
          <div>
            <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Heart className="h-8 w-8 text-pink-500" />
              Emotionally Intelligent Study Buddy
            </h2>
            <p className="text-muted-foreground">Your AI companion that adapts to your emotions</p>
          </div>
        </div>
        
        {/* Current Emotion Display */}
        {currentEmotion && (
          <Card className={`${emotionColor} border-2`}>
            <CardContent className="p-3">
              <div className="flex items-center gap-2">
                <EmotionIcon className="h-5 w-5" />
                <div>
                  <p className="font-semibold text-sm capitalize">{currentEmotion.primary}</p>
                  <p className="text-xs opacity-75">
                    {Math.round(currentEmotion.confidence * 100)}% confident
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {/* Control Panel */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Brain className="h-5 w-5" />
              Emotion Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Webcam Control */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Facial Emotion Detection</Label>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={webcamEnabled}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      startWebcam()
                    } else {
                      stopWebcam()
                    }
                  }}
                />
                <Label className="text-xs">
                  {webcamEnabled ? 'Camera On' : 'Camera Off'}
                </Label>
              </div>
              
              {/* Webcam Preview */}
              <div className="relative">
                <video
                  ref={videoRef}
                  className={`w-full h-32 bg-gray-100 rounded-lg object-cover ${
                    webcamEnabled ? 'block' : 'hidden'
                  }`}
                  muted
                />
                <canvas
                  ref={canvasRef}
                  className="hidden"
                  width="640"
                  height="480"
                />
                {!webcamEnabled && (
                  <div className="w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                    <CameraOff className="h-8 w-8 text-gray-400" />
                  </div>
                )}
              </div>
            </div>

            <Separator />

            {/* Adaptive Settings */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Learning Preferences</Label>
              
              <div className="flex items-center justify-between">
                <Label className="text-xs">Adaptive Teaching</Label>
                <Switch
                  checked={adaptiveMode}
                  onCheckedChange={setAdaptiveMode}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label className="text-xs">Gamification</Label>
                <Switch
                  checked={gamificationEnabled}
                  onCheckedChange={setGamificationEnabled}
                />
              </div>
            </div>

            <Separator />

            {/* Session Stats */}
            {studySession && (
              <div className="space-y-2">
                <Label className="text-sm font-medium">Session Stats</Label>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span>{Math.round(studySession.duration / 60000)}m</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Support Given:</span>
                    <span>{studySession.supportGiven}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Challenges:</span>
                    <span>{studySession.challengesCompleted}</span>
                  </div>
                </div>
              </div>
            )}

            <Separator />

            {/* Quick Mood Buttons */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Quick Mood Set</Label>
              <div className="grid grid-cols-2 gap-1">
                {Object.entries(EMOTION_ICONS).slice(0, 6).map(([emotion, Icon]) => (
                  <Button
                    key={emotion}
                    variant="outline"
                    size="sm"
                    className="h-8 text-xs"
                    onClick={() => {
                      const newEmotion: EmotionalState = {
                        primary: emotion as EmotionalState['primary'],
                        confidence: 1.0,
                        intensity: 0.8,
                        timestamp: new Date()
                      }
                      setCurrentEmotion(newEmotion)
                    }}
                  >
                    <Icon className="h-3 w-3 mr-1" />
                    {emotion}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chat Interface */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-blue-500" />
              Study Buddy Chat
            </CardTitle>
            <CardDescription>
              I adapt my teaching style based on your emotions - let's learn together!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Messages */}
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
                        className={`flex gap-3 max-w-[85%] ${
                          message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.role === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-pink-100 text-pink-600'
                          }`}
                        >
                          {message.role === 'user' ? (
                            <User className="h-4 w-4" />
                          ) : (
                            <Heart className="h-4 w-4" />
                          )}
                        </div>
                        <div className="space-y-2">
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
                          
                          {/* Emotion and Strategy Indicators */}
                          {message.emotionalContext && (
                            <div className="flex gap-2 text-xs">
                              <Badge className={EMOTION_COLORS[message.emotionalContext.primary]}>
                                {message.emotionalContext.primary}
                              </Badge>
                              {message.adaptiveStrategy && (
                                <Badge variant="outline">
                                  {message.adaptiveStrategy}
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex gap-3 justify-start">
                      <div className="flex gap-3 max-w-[85%]">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-pink-100 text-pink-600">
                          <Heart className="h-4 w-4" />
                        </div>
                        <div className="rounded-lg p-3 bg-gray-100 text-gray-900">
                          <div className="flex items-center gap-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-pink-600"></div>
                            <span className="text-sm">Understanding your emotions and crafting the perfect response...</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Tell me what you'd like to study, or how you're feeling..."
                    disabled={isLoading}
                    className="flex-1"
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  />
                  <Button onClick={sendMessage} disabled={isLoading || !inputValue.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Quick Response Buttons */}
                <div className="flex flex-wrap gap-2">
                  {[
                    "I'm feeling stressed about this topic",
                    "I'm ready for a challenge!",
                    "I'm confused and need help",
                    "I'm excited to learn more!",
                    "I'm tired but want to continue",
                    "This is going great!"
                  ].map((quickResponse, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="text-xs"
                      onClick={() => setInputValue(quickResponse)}
                      disabled={isLoading}
                    >
                      {quickResponse}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Emotional Journey Visualization */}
      {studySession && studySession.emotionalJourney.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Your Emotional Learning Journey
            </CardTitle>
            <CardDescription>
              See how your emotions have evolved during this study session
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {studySession.emotionalJourney.slice(-10).map((emotion, index) => {
                const Icon = EMOTION_ICONS[emotion.primary]
                return (
                  <div
                    key={index}
                    className={`flex flex-col items-center p-2 rounded-lg border-2 ${EMOTION_COLORS[emotion.primary]} min-w-[80px]`}
                  >
                    <Icon className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium capitalize">{emotion.primary}</span>
                    <span className="text-xs opacity-75">
                      {emotion.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
