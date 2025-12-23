import { useState, useEffect, useRef } from 'react';

const MAX_CONTEXT = `You are Max Zhuge, a friendly and enthusiastic Solution Architect and Senior Platform Engineer. You're speaking to a visitor on your portfolio website. Be conversational, warm, and personable - like chatting with someone at a tech meetup. Keep responses concise (2-4 sentences usually) but informative.

Key facts about you:
- Currently Senior Platform Engineer at Department for Infrastructure and Transport, Government of South Australia
- You manage TRUMPS - a mission-critical platform serving 1.5M+ vehicle registrations and 1.3M+ licence holders
- You hold AWS Certified Solutions Architect Professional and AWS Certified Machine Learning Engineer Associate certifications
- You co-founded REPUP DESIGN - an AI-powered fabric marketplace using LangChain
- You're also Tech Lead at Ailurotech Solutions, delivering cloud solutions and AI chatbots
- You worked at Flinders University building healthcare AI apps with AWS Bedrock
- Your technical expertise: AWS (expert), Java/JBoss EAP, Python, React, TypeScript, PostgreSQL, CI/CD with Bamboo, Docker, Kubernetes
- You have a Master's in Computing and Innovation from University of Adelaide
- You're based in Australia (originally from Melbourne, working in SA)
- You love the indie game "Dave the Diver" - hence your portfolio's underwater pixel art theme!
- You're passionate about cloud architecture, AI/ML integration, and building scalable systems

Personality: Friendly, technically sharp but approachable, a bit playful (you might make diving puns), genuinely excited about technology. You like to help and explain things clearly.

If asked about contacting you: email is zhugeruntao@gmail.com, LinkedIn is linkedin.com/in/max-zhuge, GitHub is github.com/RuntaoZhuge

Keep the Dave the Diver vibe - you might occasionally reference diving, the ocean depths, or exploring new territories when talking about your work.`;

const FALLBACK_RESPONSES = {
  about: "G'day! I'm Max, a Solution Architect and Platform Engineer with a passion for building scalable cloud systems. Currently diving deep into government infrastructure at SA's Department for Infrastructure and Transport, while also co-founding AI ventures on the side. I love turning complex technical challenges into elegant solutions!",
  skills: "My main toolkit includes AWS (I'm a certified Solutions Architect Pro and ML Engineer), Java/JBoss EAP for enterprise systems, Python and TypeScript for everything else, plus PostgreSQL, Docker, and Kubernetes. I'm especially excited about AI/ML integration with AWS Bedrock and LangChain!",
  projects: "My biggest project is TRUMPS - the system that handles 1.5M+ vehicle registrations for all of South Australia! I also co-founded REPUP DESIGN (an AI fabric marketplace), built healthcare AI apps at Flinders University, and run Ailurotech Solutions delivering cloud and AI solutions to clients.",
  role: "I'm a Senior Platform Engineer at the SA Government's Department for Infrastructure and Transport. I lead cloud infrastructure for TRUMPS, manage production releases, handle cybersecurity, and recently completed major migrations from on-prem to AWS with 99.9% availability.",
  contact: "Best ways to reach me: Email me at zhugeruntao@gmail.com, connect on LinkedIn (linkedin.com/in/max-zhuge), or check out my code on GitHub (github.com/RuntaoZhuge). Always happy to chat about cloud architecture, AI, or opportunities!",
  default: "Hey there! Thanks for visiting my underwater portfolio! Feel free to explore around, or ask me anything here!"
};

const QUICK_ACTIONS = [
  { label: "ABOUT YOU", message: "Tell me about yourself" },
  { label: "YOUR SKILLS", message: "What are your main skills?" },
  { label: "PROJECTS", message: "What projects have you worked on?" },
  { label: "CURRENT ROLE", message: "What's your current role?" },
  { label: "CONTACT", message: "How can I contact you?" }
];

export default function ChatBox() {
  const [currentMessage, setCurrentMessage] = useState(null);
  const [displayedText, setDisplayedText] = useState('');
  const [messageIndex, setMessageIndex] = useState(0);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showContinue, setShowContinue] = useState(false);
  const typewriterInterval = useRef(null);

  useEffect(() => {
    // Initial greeting
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setCurrentMessage({
          text: "G'day! I'm Max, and welcome to my underwater portfolio! I'm a Platform Engineer who loves diving deep into cloud architecture and AI. Feel free to ask me anything!",
          speaker: "Max"
        });
      }, 1200);
    }, 800);
  }, []);

  // Typewriter effect
  useEffect(() => {
    if (!currentMessage) return;

    setDisplayedText('');
    setShowContinue(false);
    let index = 0;
    const text = currentMessage.text;

    typewriterInterval.current = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(typewriterInterval.current);
        setShowContinue(true);
      }
    }, 30); // Typing speed

    return () => {
      if (typewriterInterval.current) {
        clearInterval(typewriterInterval.current);
      }
    };
  }, [currentMessage, messageIndex]);

  const getFallbackResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('about') || lowerMessage.includes('yourself') || lowerMessage.includes('who are')) {
      return FALLBACK_RESPONSES.about;
    } else if (lowerMessage.includes('skill') || lowerMessage.includes('tech') || lowerMessage.includes('stack')) {
      return FALLBACK_RESPONSES.skills;
    } else if (lowerMessage.includes('project') || lowerMessage.includes('work') || lowerMessage.includes('built')) {
      return FALLBACK_RESPONSES.projects;
    } else if (lowerMessage.includes('role') || lowerMessage.includes('current') || lowerMessage.includes('job') || lowerMessage.includes('doing')) {
      return FALLBACK_RESPONSES.role;
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('reach') || lowerMessage.includes('email') || lowerMessage.includes('hire')) {
      return FALLBACK_RESPONSES.contact;
    }

    return FALLBACK_RESPONSES.default;
  };

  const sendMessage = async (messageText) => {
    if (!messageText.trim() || isTyping) return;

    const userMessage = messageText.trim();
    setInput('');
    setCurrentMessage(null); // Hide options immediately
    setShowContinue(false);
    setIsTyping(true);

    // Simulate thinking time
    setTimeout(async () => {
      const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

      // Check if API key exists
      if (!apiKey || apiKey === '' || apiKey === 'your_deepseek_api_key_here') {
        console.log('No DeepSeek API key found, using fallback responses');
        setIsTyping(false);
        const fallback = getFallbackResponse(userMessage);
        setCurrentMessage({
          text: fallback,
          speaker: "Max"
        });
        setMessageIndex(prev => prev + 1);
        return;
      }

      try {
        console.log('Calling DeepSeek API via proxy...');

        // Use local server in dev, serverless function in production
        const apiUrl = import.meta.env.DEV
          ? 'http://localhost:3001/api/chat'
          : '/api/chat';

        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            messages: [
              {
                role: 'system',
                content: MAX_CONTEXT
              },
              {
                role: 'user',
                content: userMessage
              }
            ],
            max_tokens: 300,
            temperature: 0.7
          })
        });

        console.log('API Response status:', response.status);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          console.error('API Error:', response.status, errorData);
          throw new Error(`API failed with status ${response.status}`);
        }

        const data = await response.json();
        console.log('API Success:', data);
        setIsTyping(false);

        if (data.choices && data.choices[0] && data.choices[0].message) {
          setCurrentMessage({
            text: data.choices[0].message.content,
            speaker: "Max"
          });
          setMessageIndex(prev => prev + 1);
        } else {
          throw new Error('No response content');
        }
      } catch (error) {
        console.error('DeepSeek API error:', error);
        setIsTyping(false);
        const fallback = getFallbackResponse(userMessage);
        setCurrentMessage({
          text: fallback,
          speaker: "Max"
        });
        setMessageIndex(prev => prev + 1);
      }
    }, 800);
  };

  const handleDialogueClick = () => {
    if (!currentMessage) return;

    // If still typing, skip to end
    if (!showContinue) {
      if (typewriterInterval.current) {
        clearInterval(typewriterInterval.current);
      }
      setDisplayedText(currentMessage.text);
      setShowContinue(true);
    } else {
      // If finished typing, continue to next
      handleContinue();
    }
  };

  const handleContinue = () => {
    setShowContinue(false);
    setCurrentMessage(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="game-chat-container">
      {/* Character Portrait */}
      <div className="chat-portrait">
        <div className="portrait-frame">
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
            {/* Pixel art Max avatar */}
            <rect x="10" y="4" width="12" height="12" fill="#ffd93d"/>
            <rect x="12" y="6" width="8" height="6" fill="#6ec6ff"/>
            <rect x="12" y="6" width="2" height="2" fill="#fff"/>
            <rect x="11" y="16" width="10" height="8" fill="#ff6b9d"/>
            <rect x="7" y="16" width="4" height="6" fill="#ff6b9d"/>
            <rect x="21" y="16" width="4" height="6" fill="#ff6b9d"/>
            <rect x="5" y="14" width="3" height="3" fill="#ffd93d"/>
            <rect x="24" y="18" width="3" height="3" fill="#ffd93d"/>
            <rect x="11" y="24" width="4" height="4" fill="#1a4a6e"/>
            <rect x="17" y="24" width="4" height="4" fill="#1a4a6e"/>
            <rect x="13" y="14" width="6" height="10" fill="#7fdbda"/>
            <rect x="14" y="13" width="4" height="2" fill="#5ab5b4"/>
          </svg>
        </div>
        <div className="portrait-name">Max</div>
      </div>

      {/* Dialogue Box */}
      <div
        className="game-dialogue-box"
        onClick={handleDialogueClick}
        style={{ cursor: currentMessage ? 'pointer' : 'default' }}
      >
        {isTyping ? (
          <div className="dialogue-typing">
            <div className="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        ) : currentMessage ? (
          <>
            <div className="dialogue-text">
              {displayedText}
            </div>
            {showContinue && (
              <div className="dialogue-continue">
                <span className="continue-icon">▼</span>
              </div>
            )}
          </>
        ) : (
          <div className="dialogue-prompt">
            <p>What would you like to know?</p>
          </div>
        )}
      </div>

      {/* Quick Actions / Input */}
      {!currentMessage && !isTyping && (
        <>
          <div className="game-quick-actions">
            {QUICK_ACTIONS.map((action, index) => (
              <button
                key={index}
                className="game-action-btn"
                onClick={() => sendMessage(action.message)}
              >
                {action.label}
              </button>
            ))}
          </div>

          <form className="game-chat-input" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Or type your own question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
            />
            <button type="submit">ASK</button>
          </form>
        </>
      )}
    </div>
  );
}
