/**
 * Chat Module
 * Handles the interactive AI chatbot functionality
 */

export class ChatManager {
  constructor() {
    this.chatMessages = document.getElementById('chat-messages');
    this.chatInput = document.getElementById('chat-input');
    this.chatSend = document.getElementById('chat-send');
    this.quickActions = document.getElementById('quick-actions');
    this.exploreBtn = document.getElementById('explore-btn');
    this.keepChattingBtn = document.getElementById('keep-chatting-btn');
    this.introOverlay = document.getElementById('intro-overlay');

    this.conversationHistory = [];
    this.isTyping = false;

    this.maxContext = `You are Max Zhuge, a friendly and enthusiastic Solution Architect and Senior Platform Engineer. You're speaking to a visitor on your portfolio website. Be conversational, warm, and personable - like chatting with someone at a tech meetup. Keep responses concise (2-4 sentences usually) but informative.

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

    this.fallbackResponses = {
      'about': "G'day! I'm Max, a Solution Architect and Platform Engineer with a passion for building scalable cloud systems. Currently diving deep into government infrastructure at SA's Department for Infrastructure and Transport, while also co-founding AI ventures on the side. I love turning complex technical challenges into elegant solutions! 🤿",
      'skills': "My main toolkit includes AWS (I'm a certified Solutions Architect Pro and ML Engineer), Java/JBoss EAP for enterprise systems, Python and TypeScript for everything else, plus PostgreSQL, Docker, and Kubernetes. I'm especially excited about AI/ML integration with AWS Bedrock and LangChain!",
      'projects': "My biggest project is TRUMPS - the system that handles 1.5M+ vehicle registrations for all of South Australia! I also co-founded REPUP DESIGN (an AI fabric marketplace), built healthcare AI apps at Flinders University, and run Ailurotech Solutions delivering cloud and AI solutions to clients.",
      'role': "I'm a Senior Platform Engineer at the SA Government's Department for Infrastructure and Transport. I lead cloud infrastructure for TRUMPS, manage production releases, handle cybersecurity, and recently completed major migrations from on-prem to AWS with 99.9% availability. It's like being the captain of a submarine! 🚢",
      'contact': "Best ways to reach me: Email me at zhugeruntao@gmail.com, connect on LinkedIn (linkedin.com/in/max-zhuge), or check out my code on GitHub (github.com/RuntaoZhuge). Always happy to chat about cloud architecture, AI, or opportunities!",
      'default': "Hey there! Thanks for visiting my underwater portfolio! Feel free to explore around - you can check out my skills, experience timeline, and projects by diving into the site below. Or ask me anything here! 🐠"
    };
  }

  /**
   * Initialize chat functionality
   */
  init() {
    if (!this.chatMessages || !this.chatInput || !this.chatSend) {
      console.warn('Chat elements not found');
      return;
    }

    this.setupEventListeners();
    this.createIntroBubbles();
    this.showInitialGreeting();
    document.body.style.overflow = 'hidden';
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    this.chatSend.addEventListener('click', () => this.sendMessage(this.chatInput.value));

    this.chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.sendMessage(this.chatInput.value);
    });

    this.quickActions?.addEventListener('click', (e) => {
      if (e.target.classList.contains('quick-action-btn')) {
        const message = e.target.dataset.message;
        this.sendMessage(message);
      }
    });

    this.exploreBtn?.addEventListener('click', () => {
      this.introOverlay.classList.add('hidden');
      document.body.style.overflow = '';
    });

    this.keepChattingBtn?.addEventListener('click', () => {
      this.chatInput.focus();
    });
  }

  /**
   * Add message to chat
   */
  addMessage(text, isUser = false, isTypingIndicator = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${isUser ? 'user' : 'assistant'}`;

    if (isTypingIndicator) {
      messageDiv.id = 'typing-indicator';
      messageDiv.innerHTML = `
        <div class="message-avatar">🤿</div>
        <div class="message-bubble">
          <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
          </div>
        </div>
      `;
    } else {
      messageDiv.innerHTML = `
        <div class="message-avatar">${isUser ? '👤' : '🤿'}</div>
        <div class="message-bubble">
          <div class="message-text">${text}</div>
        </div>
      `;
    }

    this.chatMessages.appendChild(messageDiv);
    this.chatMessages.scrollTop = this.chatMessages.scrollHeight;

    return messageDiv;
  }

  /**
   * Remove typing indicator
   */
  removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
  }

  /**
   * Send message to AI
   */
  async sendMessage(userMessage) {
    if (this.isTyping || !userMessage.trim()) return;

    this.addMessage(userMessage, true);
    this.chatInput.value = '';

    this.conversationHistory.push({ role: 'user', content: userMessage });

    this.isTyping = true;
    this.addMessage('', false, true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 300,
          system: this.maxContext,
          messages: this.conversationHistory
        })
      });

      const data = await response.json();
      this.removeTypingIndicator();
      this.isTyping = false;

      if (data.content && data.content[0]) {
        const assistantMessage = data.content[0].text;
        this.conversationHistory.push({ role: 'assistant', content: assistantMessage });
        this.addMessage(assistantMessage, false);
      } else {
        throw new Error('No response');
      }
    } catch (error) {
      this.removeTypingIndicator();
      this.isTyping = false;
      this.handleFallbackResponse(userMessage);
    }
  }

  /**
   * Handle fallback response when API fails
   */
  handleFallbackResponse(userMessage) {
    let response = this.fallbackResponses.default;
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('about') || lowerMessage.includes('yourself') || lowerMessage.includes('who are')) {
      response = this.fallbackResponses.about;
    } else if (lowerMessage.includes('skill') || lowerMessage.includes('tech') || lowerMessage.includes('stack')) {
      response = this.fallbackResponses.skills;
    } else if (lowerMessage.includes('project') || lowerMessage.includes('work') || lowerMessage.includes('built')) {
      response = this.fallbackResponses.projects;
    } else if (lowerMessage.includes('role') || lowerMessage.includes('current') || lowerMessage.includes('job') || lowerMessage.includes('doing')) {
      response = this.fallbackResponses.role;
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('reach') || lowerMessage.includes('email') || lowerMessage.includes('hire')) {
      response = this.fallbackResponses.contact;
    }

    this.conversationHistory.push({ role: 'assistant', content: response });
    this.addMessage(response, false);
  }

  /**
   * Show initial greeting
   */
  showInitialGreeting() {
    setTimeout(() => {
      this.addMessage('', false, true);
      setTimeout(() => {
        this.removeTypingIndicator();
        const greeting = "G'day! 🤿 I'm Max, and welcome to my underwater portfolio! I'm a Platform Engineer who loves diving deep into cloud architecture and AI. Feel free to ask me anything, or use the quick buttons below to learn more about me!";
        this.conversationHistory.push({ role: 'assistant', content: greeting });
        this.addMessage(greeting, false);
      }, 1500);
    }, 800);
  }

  /**
   * Create intro bubbles
   */
  createIntroBubbles() {
    const container = document.getElementById('intro-bubbles');
    if (!container) return;

    for (let i = 0; i < 15; i++) {
      const bubble = document.createElement('div');
      bubble.className = 'bubble';
      bubble.style.width = (Math.random() * 12 + 4) + 'px';
      bubble.style.height = bubble.style.width;
      bubble.style.left = Math.random() * 100 + '%';
      bubble.style.setProperty('--drift', (Math.random() - 0.5) * 80);
      bubble.style.animationDuration = (Math.random() * 8 + 6) + 's';
      bubble.style.animationDelay = (Math.random() * 5) + 's';
      container.appendChild(bubble);
    }
  }
}
