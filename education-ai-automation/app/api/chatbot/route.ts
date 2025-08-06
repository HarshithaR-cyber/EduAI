import { NextResponse } from 'next/server'

// Mock chatbot response with learning path context
export async function POST(req: Request) {
  try {
    const { messages, topic, sessionId, learningContext } = await req.json()
    
    const lastMessage = messages[messages.length - 1]?.content || ''
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Generate context-aware responses based on learning path
    let response = ''
    
    if (learningContext) {
      const { title, progress, currentStep, strugglingTopics, strongTopics, status } = learningContext
      
      // Greeting with context
      if (lastMessage.toLowerCase().includes('hello') || lastMessage.toLowerCase().includes('hi')) {
        response = `Hello! I'm your AI assistant for ${title}. I can see you're ${progress}% through this learning path. ${
          currentStep ? `You're currently working on ${currentStep}. ` : ''
        }${strugglingTopics.length > 0 ? `I notice you might need help with ${strugglingTopics.slice(0, 2).join(' and ')}. ` : ''}How can I help you today?`
      }
      
      // Help with struggling topics
      else if (strugglingTopics.some(topic => lastMessage.toLowerCase().includes(topic.toLowerCase()))) {
        const mentionedTopic = strugglingTopics.find(topic => lastMessage.toLowerCase().includes(topic.toLowerCase()))
        response = `I see you're asking about ${mentionedTopic}, which I noticed you've been finding challenging in your ${title} path. Let me break this down step by step:

1. **Core Concept**: ${mentionedTopic} is fundamental to understanding ${title}
2. **Common Challenges**: Many students struggle with this because it builds on previous concepts
3. **Practical Approach**: Let's start with a simple example and build up complexity
4. **Practice Suggestion**: I recommend spending extra time on hands-on exercises for this topic

Would you like me to explain ${mentionedTopic} with specific examples, or would you prefer practice problems to work through?`
      }
      
      // Current step help
      else if (currentStep && lastMessage.toLowerCase().includes(currentStep.toLowerCase())) {
        response = `Great! You're asking about ${currentStep}, which is exactly what you're working on in your ${title} learning path. This is a crucial step that will help you progress to the next level.

Here's what you need to focus on:
- Understanding the core principles of ${currentStep}
- Seeing how it connects to what you've already learned: ${strongTopics.slice(0, 2).join(' and ')}
- Practicing with real examples to solidify your understanding

Since you're currently at ${progress}% completion, mastering ${currentStep} will significantly boost your progress. What specific aspect of ${currentStep} would you like me to explain?`
      }
      
      // General help with context
      else if (lastMessage.toLowerCase().includes('help') || lastMessage.toLowerCase().includes('explain')) {
        response = `I'm here to help with your ${title} learning journey! Based on your progress:

**Your Strengths**: You've shown good understanding of ${strongTopics.slice(0, 2).join(' and ')}
${currentStep ? `**Current Focus**: ${currentStep}` : ''}
${strugglingTopics.length > 0 ? `**Areas to Improve**: ${strugglingTopics.join(', ')}` : ''}

I can help you with:
- Detailed explanations of concepts
- Step-by-step problem solving
- Practice exercises and examples
- Connecting new concepts to what you already know
- Preparing for assessments

What would you like to work on today?`
      }
      
      // Practice requests
      else if (lastMessage.toLowerCase().includes('practice') || lastMessage.toLowerCase().includes('example')) {
        response = `Perfect! Practice is key to mastering ${title}. Based on your current progress (${progress}%), here are some targeted practice suggestions:

${currentStep ? `**Current Topic Practice**: ${currentStep}
- Work through step-by-step examples
- Try variations of the basic concepts
- Apply what you've learned to real scenarios` : ''}

${strugglingTopics.length > 0 ? `**Focus Areas**: ${strugglingTopics.join(', ')}
- Extra practice problems for these challenging topics
- Review fundamental concepts
- Break down complex problems into smaller steps` : ''}

**Reinforcement**: ${strongTopics.slice(0, 2).join(' and ')}
- Advanced exercises to deepen understanding
- Integration with new concepts

Would you like me to create specific practice problems for any of these areas?`
      }
      
      // Assessment preparation
      else if (lastMessage.toLowerCase().includes('test') || lastMessage.toLowerCase().includes('assessment') || lastMessage.toLowerCase().includes('exam')) {
        response = `Let's prepare you for your ${title} assessment! Based on your ${progress}% progress, here's a targeted study plan:

**Review Priority**:
1. **High Priority**: ${strugglingTopics.length > 0 ? strugglingTopics.join(', ') : 'Focus on recent topics'}
2. **Medium Priority**: ${currentStep || 'Current learning objectives'}
3. **Reinforcement**: ${strongTopics.slice(0, 2).join(' and ')}

**Study Strategy**:
- Spend 60% of time on challenging topics
- 30% on current material
- 10% reviewing strong areas

**Assessment Tips**:
- Practice explaining concepts in your own words
- Work through sample problems step by step
- Connect different concepts together

Would you like me to create practice questions or explain any specific topics for your assessment?`
      }
      
      // Default contextual response
      else {
        response = `I'm here to help with your ${title} learning path. You're doing great with ${progress}% completion! ${
          strugglingTopics.length > 0 ? `I can help you work through ${strugglingTopics[0]} or any other challenging topics. ` : ''
        }${currentStep ? `Since you're currently on ${currentStep}, ` : ''}feel free to ask me about specific concepts, request practice problems, or get help with anything you're finding difficult.`
      }
    } else {
      // General responses for non-learning path topics
      if (lastMessage.toLowerCase().includes('hello') || lastMessage.toLowerCase().includes('hi')) {
        response = `Hello! I'm your AI learning assistant. I can help you with any academic topic, provide explanations, create practice problems, and guide you through complex concepts. What would you like to learn about today?`
      } else if (lastMessage.toLowerCase().includes('help') || lastMessage.toLowerCase().includes('explain')) {
        response = "I'd be happy to help you understand any topic! I can provide detailed explanations, break down complex concepts, offer examples, and create practice exercises. What specific subject or concept would you like me to explain?"
      } else {
        response = "I'm here to help you learn! Whether you need explanations, practice problems, study strategies, or help with specific concepts, I'm ready to assist. What academic topic can I help you with today?"
      }
    }
    
    // Return the response
    return new Response(response, {
      headers: {
        'Content-Type': 'text/plain',
      },
    })
    
  } catch (error) {
    console.error('Chatbot error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500 }
    )
  }
}
