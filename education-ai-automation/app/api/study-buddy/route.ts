import { NextResponse } from 'next/server'

interface EmotionalState {
  primary: 'happy' | 'sad' | 'neutral' | 'stressed' | 'focused' | 'confused' | 'excited' | 'tired'
  confidence: number
  intensity: number
  timestamp: Date
}

interface AdaptiveStrategy {
  strategy: 'supportive' | 'challenging' | 'encouraging' | 'calming' | 'energizing' | 'clarifying'
  content: string
  activities?: string[]
  tone: 'gentle' | 'enthusiastic' | 'professional' | 'playful' | 'motivational'
}

export async function POST(req: Request) {
  try {
    const { message, emotion, adaptiveMode, studySession, previousMessages } = await req.json()
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const adaptiveResponse = generateAdaptiveResponse(message, emotion, adaptiveMode)
    
    return NextResponse.json(adaptiveResponse)
  } catch (error) {
    console.error('Study buddy error:', error)
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    )
  }
}

function generateAdaptiveResponse(message: string, emotion: EmotionalState, adaptiveMode: boolean): AdaptiveStrategy {
  const lowerMessage = message.toLowerCase()
  
  // Determine adaptive strategy based on emotion
  switch (emotion.primary) {
    case 'stressed':
      return {
        strategy: 'supportive',
        tone: 'gentle',
        content: `I can sense you're feeling a bit overwhelmed right now, and that's completely okay! 🤗 Let's take this step by step.

Here's what we can do to make this easier:
• Break down the topic into smaller, manageable chunks
• Take a 5-minute breathing break if you need it
• Start with the basics and build up gradually
• Remember: it's okay to make mistakes - that's how we learn!

${getTopicHelp(lowerMessage, 'gentle')}

You're doing great, and I believe in you! What specific part would you like to tackle first? 💪`,
        activities: [
          'Take 3 deep breaths',
          'Write down one thing you understand well',
          'Break the problem into 3 smaller steps',
          'Review easier examples first'
        ]
      }

    case 'confused':
      return {
        strategy: 'clarifying',
        tone: 'professional',
        content: `I can see you're looking for clarity, and I'm here to help make things crystal clear! 🔍

Let me break this down in a different way:

${getTopicHelp(lowerMessage, 'clarifying')}

Here are some ways to tackle confusion:
• Let's use analogies and real-world examples
• I'll explain it step-by-step with visuals
• We can try different learning approaches
• Ask me "why" and "how" questions - I love those!

What specific part is most confusing to you? Let's solve this puzzle together! 🧩`,
        activities: [
          'Draw a simple diagram',
          'Explain it back to me in your own words',
          'Find a real-world example',
          'Ask "What if..." questions'
        ]
      }

    case 'focused':
      return {
        strategy: 'challenging',
        tone: 'enthusiastic',
        content: `I love your focus and determination! 🎯 You're in the zone, so let's make the most of it!

Since you're ready for more, here's a challenge:

${getTopicHelp(lowerMessage, 'challenging')}

Ready to level up? Here are some advanced activities:
• Solve a complex problem that combines multiple concepts
• Teach the concept to an imaginary student
• Find edge cases and exceptions to the rules
• Create your own examples and test cases

You're on fire! What challenging aspect would you like to dive into? 🚀`,
        activities: [
          'Solve an advanced problem',
          'Create your own quiz questions',
          'Find connections to other topics',
          'Explain the concept in 3 different ways'
        ]
      }

    case 'tired':
      return {
        strategy: 'energizing',
        tone: 'motivational',
        content: `I can tell you're feeling a bit tired, but I admire your dedication to keep learning! ☕ Let's make this energizing and fun!

Here's how we can boost your energy while learning:

${getTopicHelp(lowerMessage, 'energizing')}

Energy-boosting learning activities:
• Quick 2-minute movement break
• Learn through games and interactive exercises
• Use music or rhythm to remember concepts
• Celebrate small wins with virtual high-fives! 🙌

Would you like to try a fun, interactive approach to this topic? Let's make learning feel like play! 🎮`,
        activities: [
          'Do 10 jumping jacks',
          'Learn through a fun game',
          'Create a catchy song or rhyme',
          'Use colorful visual aids'
        ]
      }

    case 'excited':
      return {
        strategy: 'encouraging',
        tone: 'enthusiastic',
        content: `Your excitement is absolutely contagious! 🌟 I LOVE your enthusiasm - let's channel that energy into some amazing learning!

${getTopicHelp(lowerMessage, 'enthusiastic')}

Since you're so excited, let's explore:
• Advanced applications of this concept
• Cool real-world examples and case studies
• Interactive projects you can build
• Connections to other fascinating topics

Your positive energy is going to make this learning session incredible! What aspect excites you the most? ⚡`,
        activities: [
          'Build a mini-project',
          'Explore advanced applications',
          'Share your excitement with examples',
          'Connect to your personal interests'
        ]
      }

    case 'sad':
      return {
        strategy: 'supportive',
        tone: 'gentle',
        content: `I notice you might be feeling a bit down, and I want you to know that's perfectly normal in learning. 💙 Everyone has ups and downs!

Let's turn this around together:

${getTopicHelp(lowerMessage, 'supportive')}

Remember:
• Every expert was once a beginner
• Mistakes are proof you're trying
• Small progress is still progress
• I'm here to support you every step of the way

You're braver than you believe and stronger than you seem. What small step can we take together right now? 🌈`,
        activities: [
          'Celebrate one thing you learned today',
          'Review a topic you already know well',
          'Set a small, achievable goal',
          'Practice self-compassion'
        ]
      }

    case 'happy':
      return {
        strategy: 'encouraging',
        tone: 'playful',
        content: `Your positive vibes are amazing! 😊 I'm so happy to see you in such a great mood - let's make the most of it!

${getTopicHelp(lowerMessage, 'positive')}

Since you're feeling great, let's:
• Explore fun applications of what you're learning
• Try creative problem-solving approaches
• Share your knowledge with others
• Set exciting learning goals for the future

Your happiness is the perfect fuel for learning! What would you like to explore with this positive energy? ✨`,
        activities: [
          'Create something fun with your knowledge',
          'Teach someone else what you learned',
          'Set an exciting learning challenge',
          'Explore creative applications'
        ]
      }

    default: // neutral
      return {
        strategy: 'encouraging',
        tone: 'professional',
        content: `Great to see you ready to learn! 📚 Let's dive into this topic together.

${getTopicHelp(lowerMessage, 'neutral')}

Here's how we can approach this:
• Start with the fundamentals
• Build understanding step by step
• Practice with examples
• Apply knowledge to real situations

I'm here to guide you through every step. What would you like to focus on first? 🎯`,
        activities: [
          'Review the basics',
          'Work through examples',
          'Practice key concepts',
          'Apply to real scenarios'
        ]
      }
  }
}

function getTopicHelp(message: string, tone: string): string {
  // Extract potential topics from the message
  if (message.includes('javascript') || message.includes('js')) {
    return getJavaScriptHelp(tone)
  } else if (message.includes('python')) {
    return getPythonHelp(tone)
  } else if (message.includes('math') || message.includes('mathematics')) {
    return getMathHelp(tone)
  } else if (message.includes('science')) {
    return getScienceHelp(tone)
  } else if (message.includes('history')) {
    return getHistoryHelp(tone)
  } else if (message.includes('english') || message.includes('writing')) {
    return getEnglishHelp(tone)
  } else {
    return getGeneralHelp(tone)
  }
}

function getJavaScriptHelp(tone: string): string {
  switch (tone) {
    case 'gentle':
      return `Let's start with JavaScript basics in a relaxed way:
• Variables are like labeled boxes that store information
• Functions are like recipes that do specific tasks
• Think of objects as real-world things with properties`
    
    case 'challenging':
      return `Ready for advanced JavaScript? Let's explore:
• Closures and how they create private variables
• Async/await patterns for handling complex operations
• Design patterns like Module and Observer`
    
    case 'energizing':
      return `Let's make JavaScript fun and interactive:
• Build a simple game with DOM manipulation
• Create animated effects with CSS and JS
• Make a mini-app that solves a real problem`
    
    default:
      return `JavaScript is a powerful language for web development:
• It runs in browsers and servers (Node.js)
• Key concepts: variables, functions, objects, arrays
• Modern features: arrow functions, destructuring, modules`
  }
}

function getPythonHelp(tone: string): string {
  switch (tone) {
    case 'gentle':
      return `Python is known for being beginner-friendly:
• Clean, readable syntax that's close to English
• Great for data analysis, web development, and automation
• Start with print(), variables, and simple loops`
    
    case 'challenging':
      return `Advanced Python concepts to master:
• Decorators and context managers
• Metaclasses and descriptors
• Async programming with asyncio`
    
    case 'energizing':
      return `Fun Python projects to boost your energy:
• Create a chatbot or game
• Analyze your favorite dataset
• Build a web scraper for interesting data`
    
    default:
      return `Python is versatile and powerful:
• Used in data science, AI, web development
• Key concepts: variables, functions, classes, modules
• Rich ecosystem of libraries and frameworks`
  }
}

function getMathHelp(tone: string): string {
  switch (tone) {
    case 'gentle':
      return `Math can be approached step by step:
• Start with what you know and build from there
• Use visual aids and real-world examples
• Practice regularly but don't rush`
    
    case 'challenging':
      return `Ready for advanced mathematical thinking:
• Explore proofs and mathematical reasoning
• Connect different areas of mathematics
• Solve complex, multi-step problems`
    
    case 'energizing':
      return `Make math exciting and interactive:
• Use math in games and puzzles
• Explore mathematical art and patterns
• Apply math to real-world problems you care about`
    
    default:
      return `Mathematics is the language of patterns and logic:
• Foundation for science, technology, and problem-solving
• Key areas: algebra, geometry, calculus, statistics
• Practice and persistence are key to mastery`
  }
}

function getScienceHelp(tone: string): string {
  switch (tone) {
    case 'gentle':
      return `Science is about understanding our world:
• Start with observation and asking questions
• Use experiments to test ideas
• Connect concepts to everyday experiences`
    
    case 'challenging':
      return `Advanced scientific thinking:
• Design your own experiments
• Analyze complex data and draw conclusions
• Explore cutting-edge research and discoveries`
    
    case 'energizing':
      return `Make science come alive:
• Conduct hands-on experiments
• Explore virtual labs and simulations
• Connect science to current events and technology`
    
    default:
      return `Science helps us understand the natural world:
• Key areas: biology, chemistry, physics, earth science
• Scientific method: observe, hypothesize, test, conclude
• Applications in medicine, technology, and environmental protection`
  }
}

function getHistoryHelp(tone: string): string {
  switch (tone) {
    case 'gentle':
      return `History is about understanding human stories:
• Focus on the people and their experiences
• Look for patterns and connections over time
• Use timelines and maps to visualize events`
    
    case 'challenging':
      return `Advanced historical analysis:
• Compare multiple perspectives on events
• Analyze primary sources and their biases
• Explore cause-and-effect relationships across time periods`
    
    case 'energizing':
      return `Make history engaging and relevant:
• Explore historical mysteries and debates
• Connect past events to current issues
• Use multimedia resources and virtual tours`
    
    default:
      return `History helps us understand how we got here:
• Study of human societies and their development
• Key skills: analysis, critical thinking, research
• Connections between past and present events`
  }
}

function getEnglishHelp(tone: string): string {
  switch (tone) {
    case 'gentle':
      return `English and writing can be approached gradually:
• Start with expressing your own thoughts clearly
• Read regularly to see different writing styles
• Practice one skill at a time (grammar, vocabulary, structure)`
    
    case 'challenging':
      return `Advanced English and writing skills:
• Analyze complex literary techniques and themes
• Master advanced grammar and style
• Develop your unique voice and perspective`
    
    case 'energizing':
      return `Make English fun and creative:
• Write stories, poems, or scripts
• Join discussions and debates
• Explore different genres and authors`
    
    default:
      return `English develops communication and critical thinking:
• Reading comprehension and literary analysis
• Writing skills: essays, creative writing, research
• Speaking and listening in various contexts`
  }
}

function getGeneralHelp(tone: string): string {
  switch (tone) {
    case 'gentle':
      return `Learning is a personal journey:
• Take your time and be patient with yourself
• Break complex topics into smaller parts
• Celebrate small victories along the way`
    
    case 'challenging':
      return `Ready to push your boundaries:
• Tackle complex problems that require multiple skills
• Make connections between different subjects
• Create something original with your knowledge`
    
    case 'energizing':
      return `Let's make learning dynamic and fun:
• Use games, competitions, and interactive activities
• Learn with others and share your discoveries
• Apply knowledge to projects you're passionate about`
    
    default:
      return `Effective learning strategies:
• Active engagement with the material
• Regular practice and review
• Connecting new information to what you already know`
  }
}
