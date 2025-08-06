import { NextResponse } from 'next/server'

// Mock tutor chat response since we don't have OpenAI API key
export async function POST(req: Request) {
  try {
    const { messages, subject } = await req.json()
    
    const lastMessage = messages[messages.length - 1]?.content || ''
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Generate subject-specific tutor responses
    const tutorResponses = {
      math: [
        "Let's work through this math problem together! I'll guide you step by step so you understand each part of the solution.",
        "Mathematics is like building blocks - each concept supports the next. What specific area would you like to focus on?",
        "I can help you understand the logic behind mathematical concepts. What's challenging you right now?",
        "Great question! In math, it's important to understand the 'why' behind each step. Let me explain the reasoning."
      ],
      science: [
        "Science is all about observation and understanding patterns in nature. What scientific concept can I help you explore?",
        "Let's think like scientists! What questions do you have about how the world works?",
        "I love helping students discover the amazing connections in science. What topic interests you most?",
        "Science concepts often connect to things you see every day. How can I help you make those connections?"
      ],
      english: [
        "Language and literature are powerful tools for expression and understanding. What aspect of English can I help with?",
        "Reading and writing skills open up so many opportunities. What would you like to work on today?",
        "Every text has layers of meaning to discover. What are you reading or writing about?",
        "Communication skills are essential in every field. How can I help you improve your English abilities?"
      ],
      history: [
        "History is full of fascinating stories about real people and events. What period or topic interests you?",
        "Understanding the past helps us make sense of the present. What historical question can I help answer?",
        "History is about understanding cause and effect, and different perspectives. What would you like to explore?",
        "Every historical event has multiple sides to consider. What aspect of history are you studying?"
      ]
    }
    
    // Get appropriate responses for the subject
    const responses = tutorResponses[subject as keyof typeof tutorResponses] || [
      "I'm here to help you learn and understand any topic. What questions do you have?",
      "Learning is a process, and I'm here to guide you through it. What would you like to work on?",
      "Every question is a step toward understanding. How can I help you today?",
      "I'm ready to help with any subject. What's your learning goal for today?"
    ]
    
    // Simple response logic based on message content
    let response = ''
    
    if (lastMessage.toLowerCase().includes('hello') || lastMessage.toLowerCase().includes('hi')) {
      response = `Hello! I'm your personal tutor${subject ? ` for ${subject}` : ''}. I'm here to help you understand concepts, work through problems, and achieve your learning goals. What would you like to study today?`
    } else if (lastMessage.toLowerCase().includes('help') || lastMessage.toLowerCase().includes('explain')) {
      response = "Of course! I'm here to help you understand. Let me break this down in a way that makes sense. Could you tell me what specific part is confusing you?"
    } else if (lastMessage.toLowerCase().includes('homework') || lastMessage.toLowerCase().includes('assignment')) {
      response = "I'd be happy to help you with your homework! While I can't do it for you, I can guide you through the concepts and help you understand how to approach the problems. What assignment are you working on?"
    } else if (lastMessage.toLowerCase().includes('test') || lastMessage.toLowerCase().includes('exam')) {
      response = "Test preparation is important! I can help you review key concepts, practice problems, and develop study strategies. What subject is your test on, and what topics will it cover?"
    } else {
      // Use a random response from the subject-specific responses
      response = responses[Math.floor(Math.random() * responses.length)]
    }
    
    // Return a streaming-like response
    return new Response(response, {
      headers: {
        'Content-Type': 'text/plain',
      },
    })
    
  } catch (error) {
    console.error('Tutor chat error:', error)
    return NextResponse.json(
      { error: 'Failed to process tutor message' },
      { status: 500 }
    )
  }
}
