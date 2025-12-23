/**
 * UI Interactions Module
 * Handles skill trees, modals, navigation, and other interactive UI elements
 */

export class UIInteractions {
  constructor() {
    this.modalData = this.initializeModalData();
  }

  /**
   * Initialize all UI interactions
   */
  init() {
    this.setupSmoothScroll();
    this.setupSkillTree();
    this.setupModalHandlers();
  }

  /**
   * Setup smooth scroll for navigation links
   */
  setupSmoothScroll() {
    document.querySelectorAll('nav a').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /**
   * Setup skill tree expand/collapse functionality
   */
  setupSkillTree() {
    document.querySelectorAll('.skill-category-header').forEach(header => {
      header.addEventListener('click', function() {
        const category = this.parentElement;
        const wasActive = category.classList.contains('active');

        // Toggle current
        if (wasActive) {
          category.classList.remove('active');
        } else {
          category.classList.add('active');

          // Visual feedback
          const icon = category.querySelector('.category-icon');
          if (icon) {
            icon.style.transform = 'scale(1.3)';
            setTimeout(() => {
              icon.style.transform = 'scale(1)';
            }, 200);
          }
        }
      });
    });

    // Add hover effect for skill items
    document.querySelectorAll('.skill-item').forEach(item => {
      item.addEventListener('mouseenter', function() {
        const pips = this.querySelectorAll('.pip.filled');
        pips.forEach((pip, index) => {
          setTimeout(() => {
            pip.style.transform = 'scale(1.2)';
            setTimeout(() => {
              pip.style.transform = 'scale(1)';
            }, 100);
          }, index * 50);
        });
      });
    });
  }

  /**
   * Setup modal handlers
   */
  setupModalHandlers() {
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
      }
    });

    // Make closeModal and openModal available globally for onclick handlers
    window.openModal = (id) => this.openModal(id);
    window.closeModal = (event) => this.closeModal(event);
  }

  /**
   * Open modal with content
   */
  openModal(id) {
    const data = this.modalData[id];
    if (!data) return;

    const modalTitle = document.getElementById('modal-title');
    const modalSubtitle = document.getElementById('modal-subtitle');
    const modalDate = document.getElementById('modal-date');
    const modalBody = document.getElementById('modal-body');
    const modalOverlay = document.getElementById('modal-overlay');

    if (modalTitle) modalTitle.innerHTML = data.title;
    if (modalSubtitle) modalSubtitle.textContent = data.subtitle;
    if (modalDate) modalDate.textContent = data.date;

    if (modalBody) {
      let bodyHTML = `
        <div class="modal-section">
          <h4 class="modal-section-title">KEY ACHIEVEMENTS</h4>
          <ul class="achievement-list">
            ${data.achievements.map(a => `<li>${a}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-section">
          <h4 class="modal-section-title">TECHNOLOGIES USED</h4>
          <div class="modal-tech-tags">
            ${data.tech.map(t => `<span class="modal-tech-tag">${t}</span>`).join('')}
          </div>
        </div>
      `;
      modalBody.innerHTML = bodyHTML;
    }

    if (modalOverlay) {
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  /**
   * Close modal
   */
  closeModal(event) {
    if (event && event.target !== event.currentTarget) return;
    const modalOverlay = document.getElementById('modal-overlay');
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  /**
   * Initialize modal data
   */
  initializeModalData() {
    return {
      dit: {
        title: '🏛️ Senior Platform Engineer',
        subtitle: 'Department for Infrastructure and Transport, Government of SA',
        date: 'August 2023 – Present',
        achievements: [
          'Lead cloud infrastructure for TRUMPS (Transport Regulation User Management Processing System), South Australia\'s mission-critical platform powering Service SA and MySA GOV services for 1.5+ million vehicle registrations and 1.3+ million licence holders statewide',
          'Architected and executed migration of TRUMPS from on-premise servers to AWS EC2/S3, implementing comprehensive security controls with VPC, WAF, and CloudFront to ensure 99.9% availability',
          'Serve as primary on-call engineer for production support and manage all production releases for state-critical infrastructure',
          'Manage cyber security and access controls for AWS cloud infrastructure, implementing IAM policies and security best practices',
          'Executed Linux OS upgrades from Amazon Linux 2 to AL23 across production environments, ensuring zero downtime',
          'Led JBoss EAP upgrades (7.3 → 7.4 → 8.0) and JDK migrations (11 → 17) across 4 enterprise systems',
          'Architect and implement microservices transformation, refactoring monolithic applications to AWS Lambda functions',
          'Design and maintain CI/CD pipelines using Bamboo with AWS CDK and CloudFormation',
          'Led database migration of EzyReg Account system from Oracle to PostgreSQL under AWS RDS',
          'Develop new features and performance optimizations for MySA GOV portal',
          'Mentor team members through code reviews and technical guidance'
        ],
        tech: ['AWS EC2', 'AWS S3', 'AWS RDS', 'VPC', 'WAF', 'CloudFront', 'JBoss EAP 8.0', 'JDK 17', 'PostgreSQL', 'Bamboo', 'AWS CDK', 'CloudFormation', 'Lambda', 'Amazon Linux 2023']
      },
      ailurotech: {
        title: '🚀 Tech Lead & Founder',
        subtitle: 'Ailurotech Solutions',
        date: 'Ongoing',
        achievements: [
          'Lead a team of developers delivering cloud solutions for clients across digital marketing and enterprise cloud migrations',
          'Architect and implement end-to-end infrastructure solutions including hosting, security, DNS management, domain services, and networking',
          'Design and deploy AI-powered solutions including chatbots, online customer service systems, and automated lead management platforms',
          'Provide technical consulting and solution architecture for clients seeking cloud transformation and digital innovation'
        ],
        tech: ['AWS', 'Cloud Architecture', 'AI Chatbots', 'Infrastructure Solutions', 'Technical Consulting', 'DevOps']
      },
      repup: {
        title: '🎨 Solution Architect & Co-Founder',
        subtitle: 'REPUP DESIGN',
        date: 'Ongoing',
        achievements: [
          'Co-founded an AI-powered intent-driven marketplace connecting fabric designers with suppliers through intelligent matching',
          'Designed and implemented cloud infrastructure on AWS ECS with RDS PostgreSQL for scalable, production-ready deployment',
          'Built AI-driven fabric matching system using LangChain to power the knowledge base and intent recognition engine',
          'Led full product development lifecycle from concept and architecture through to deployment and iteration'
        ],
        tech: ['AWS ECS', 'RDS PostgreSQL', 'LangChain', 'AI/ML', 'Generative AI', 'Full Stack Development']
      },
      flinders: {
        title: '🏥 Software Engineer (Professional Staff)',
        subtitle: 'Flinders University, School of Public Health and Medicine',
        date: 'July 2023 – February 2025',
        achievements: [
          'Architected and developed CareMappr digital health platform using React.js and TypeScript',
          'Developed AI-powered Flutter mobile applications integrated with AWS Bedrock to assist clinicians with decision support tools',
          'Built an AI-driven stroke rehabilitation app using AWS Bedrock to provide personalized feedback and recovery suggestions for stroke patients',
          'Designed serverless backend APIs using Serverless Framework, deployed via AWS Lambda and API Gateway',
          'Built integrations between internal services and SA Health for data parsing and import workflows',
          'Managed PostgreSQL database and implemented development methodologies and tooling improvements'
        ],
        tech: ['React.js', 'TypeScript', 'Flutter', 'AWS Bedrock', 'AWS Lambda', 'API Gateway', 'Serverless Framework', 'PostgreSQL', 'Dart']
      },
      trellis: {
        title: '💼 Full Stack Software Engineer',
        subtitle: 'Trellis Technology Pty Ltd',
        date: 'November 2022 – Present',
        achievements: [
          'Lead microservices transformation, refactoring monolithic system into scalable distributed architecture',
          'Developed integrations between GraphQL and external RESTful APIs using Python and AWS Cloud services',
          'Manage MariaDB databases and implement development process improvements'
        ],
        tech: ['GraphQL', 'Python', 'AWS', 'MariaDB', 'Microservices', 'RESTful APIs']
      },
      digitalembassy: {
        title: '🌐 Full Stack Software Engineer',
        subtitle: 'The Digital Embassy',
        date: 'April 2022 – October 2022',
        achievements: [
          'Developed full-stack corporate websites and digital projects across diverse industries and technology stacks',
          'Analyzed requirements and provided technical solutions, development estimates, and architectural recommendations',
          'Implemented web security best practices and performed maintenance, patching, and performance optimization'
        ],
        tech: ['Full Stack Development', 'Web Security', 'Performance Optimization', 'Technical Architecture']
      },
      jracademy: {
        title: '📚 Full Stack Developer',
        subtitle: 'JR Academy',
        date: 'October 2021 – March 2022 | Remote',
        achievements: [
          'Integrated Microsoft Azure Services with OAuth 2.0 authentication using MSAL and Microsoft Graph APIs',
          'Developed MERN stack platform with Redux state management, AWS Amplify deployment, and CI/CD pipelines',
          'Implemented TDD practices with Jest and Supertest; collaborated with DevOps on AWS/GCP deployments'
        ],
        tech: ['MERN Stack', 'Azure', 'OAuth 2.0', 'AWS Amplify', 'Redux', 'Jest', 'CI/CD', 'GCP']
      }
    };
  }
}
