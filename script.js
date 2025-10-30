// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbot = document.getElementById('chatbot');
const chatbotClose = document.querySelector('.chatbot-close');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const contactForm = document.getElementById('contactForm');
const applyForm = document.getElementById('applyForm');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// Mobile Navigation
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#ffffff';
        navbar.style.backdropFilter = 'none';
    }
});

// Chatbot functionality
let currentTestimonial = 0;

chatbotToggle.addEventListener('click', () => {
    chatbot.classList.toggle('active');
    chatbotToggle.style.display = chatbot.classList.contains('active') ? 'none' : 'flex';
});

chatbotClose.addEventListener('click', () => {
    chatbot.classList.remove('active');
    chatbotToggle.style.display = 'flex';
});

// Chatbot responses
const chatbotResponses = {
    'hello': 'Hello! I\'m Khalel and I am here to help you with your questions about studying in Malaysia. How can I assist you today?',
    'hi': 'Hi there! Welcome to Bright Education Consultant Agency. I can help you with information about studying in Malaysia, university admissions, visa processes, and more. What would you like to know?',
    'admission': 'Great question! We provide comprehensive university admission support including guidance on choosing the right course and university, application preparation and submission, and follow-up until admission is confirmed. Would you like to know more about our admission process?',
    'visa': 'We offer full support for student visa applications, document verification, and approval process. Our team ensures a smooth visa application process for all our students. Do you have specific questions about visa requirements?',
    'accommodation': 'We assist students in finding suitable on-campus or off-campus housing and provide orientation on living and studying in Malaysia. We can help you find the perfect accommodation for your needs. Would you like to know more about our accommodation services?',
    'scholarship': 'We provide information and assistance in applying for scholarships and financial aid to make your education more affordable. We can guide you through various scholarship opportunities available for international students. Are you interested in scholarship options?',
    'cost': 'The cost of studying in Malaysia varies depending on the university and program. Generally, tuition fees range from $3,000 to $15,000 per year for undergraduate programs. We can provide detailed cost breakdowns for specific universities and programs. Which field of study interests you?',
    'university': 'We work with over 50 partner universities in Malaysia, including top institutions like University of Malaya, Universiti Teknologi Malaysia, and Universiti Putra Malaysia. Each university offers different programs and has unique strengths. What field of study are you interested in?',
    'application': 'Our application process is simple: 1) Submit your application form, 2) We review and provide consultation, 3) You receive your admission letter. We guide you through every step. Would you like to start your application today?',
    'contact': 'You can contact us through our website, WhatsApp (+252634707900), email (brighteducationconsultant2@gmail.com). We\'re here to help with all your questions!',
    'default': 'I understand you\'re interested in studying in Malaysia. I can help you with information about admissions, visas, accommodation, scholarships, and more. Could you please be more specific about what you\'d like to know?'
};

function getChatbotResponse(message) {
    const lowerMessage = message.toLowerCase();

    for (const [key, response] of Object.entries(chatbotResponses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    return chatbotResponses.default;
}

// Enhanced chatbot with follow-up questions
function getEnhancedChatbotResponse(message) {
    const lowerMessage = message.toLowerCase();

    // Check for specific keywords and provide detailed responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return {
            message: 'Hello! I\'m Khalel and I am here to help you with your questions about studying in Malaysia. How can I assist you today?',
            followUp: 'What specific information would you like to know about studying in Malaysia?'
        };
    } else if (lowerMessage.includes('admission') || lowerMessage.includes('apply')) {
        return {
            message: 'Great question! We provide comprehensive university admission support including guidance on choosing the right course and university, application preparation and submission, and follow-up until admission is confirmed.',
            followUp: 'Would you like to know more about our admission process or do you have questions about specific universities?'
        };
    } else if (lowerMessage.includes('visa') || lowerMessage.includes('immigration')) {
        return {
            message: 'We offer full support for student visa applications, document verification, and approval process. Our team ensures a smooth visa application process for all our students.',
            followUp: 'Do you have specific questions about visa requirements or would you like to know about the application timeline?'
        };
    } else if (lowerMessage.includes('accommodation') || lowerMessage.includes('housing') || lowerMessage.includes('living')) {
        return {
            message: 'We assist students in finding suitable on-campus or off-campus housing and provide orientation on living and studying in Malaysia.',
            followUp: 'Would you like to know more about our accommodation services or the cost of living in Malaysia?'
        };
    } else if (lowerMessage.includes('scholarship') || lowerMessage.includes('financial') || lowerMessage.includes('funding')) {
        return {
            message: 'We provide information and assistance in applying for scholarships and financial aid to make your education more affordable.',
            followUp: 'Are you interested in specific scholarship options or would you like to know about eligibility requirements?'
        };
    } else if (lowerMessage.includes('cost') || lowerMessage.includes('fee') || lowerMessage.includes('price')) {
        return {
            message: 'The cost of studying in Malaysia varies depending on the university and program. Generally, tuition fees range from $3,000 to $15,000 per year for undergraduate programs.',
            followUp: 'Would you like a detailed cost breakdown for specific universities or programs?'
        };
    } else if (lowerMessage.includes('university') || lowerMessage.includes('college') || lowerMessage.includes('institution')) {
        return {
            message: 'We work with over 50 partner universities in Malaysia, including top institutions like University of Malaya, Universiti Teknologi Malaysia, and Universiti Putra Malaysia.',
            followUp: 'What field of study are you interested in? I can recommend the best universities for your chosen field.'
        };
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email')) {
        return {
            message: 'You can contact us through our website, WhatsApp (+252634707900), email (brighteducationconsultant2@gmail.com), or phone (+60 3-1234-5678).',
            followUp: 'Is there anything specific you\'d like to discuss with our team?'
        };
    } else {
        return {
            message: 'I understand you\'re interested in studying in Malaysia. I can help you with information about admissions, visas, accommodation, scholarships, and more.',
            followUp: 'Could you please be more specific about what you\'d like to know?'
        };
    }
}

function addMessage(message, isUser = false, isFollowUp = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;

    const messageP = document.createElement('p');
    messageP.textContent = message;
    messageDiv.appendChild(messageP);

    // Add follow-up indicator for bot messages
    if (isFollowUp) {
        messageDiv.classList.add('follow-up-message');
    }

    chatbotMessages.appendChild(messageDiv);

    // Enhanced scrolling with smooth animation
    setTimeout(() => {
        chatbotMessages.scrollTo({
            top: chatbotMessages.scrollHeight,
            behavior: 'smooth'
        });
    }, 100);
}

chatbotSend.addEventListener('click', () => {
    const message = chatbotInput.value.trim();
    if (message) {
        addMessage(message, true);
        chatbotInput.value = '';

        // Show typing indicator
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.innerHTML = '<p>Khalel is typing...</p>';
        chatbotMessages.appendChild(typingDiv);
        chatbotMessages.scrollTo({ top: chatbotMessages.scrollHeight, behavior: 'smooth' });

        // Simulate typing delay and get enhanced response
        setTimeout(() => {
            // Remove typing indicator
            typingDiv.remove();

            const response = getEnhancedChatbotResponse(message);
            addMessage(response.message);

            // Add follow-up question after a short delay
            setTimeout(() => {
                addMessage(response.followUp, false, true);
            }, 1500);
        }, 1500);
    }
});

chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        chatbotSend.click();
    }
});

// Testimonials slider
function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });
}

prevBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
});

nextBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
});

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Statistics counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat h3');
    const speed = 200;

    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const increment = target / speed;
        let current = 0;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + (counter.textContent.includes('%') ? '%' : '+');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (counter.textContent.includes('%') ? '%' : '+');
            }
        };

        updateCounter();
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');

            // Animate counters when hero section is visible
            if (entry.target.classList.contains('hero')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Form handling
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;

    try {
        const response = await fetch('/api/submit-contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
            showNotification(result.message, 'success');
            contactForm.reset();
        } else {
            showNotification(result.error || 'Failed to send message. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('An error occurred. Please try again later.', 'error');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

applyForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(applyForm);
    const data = Object.fromEntries(formData);

    const submitBtn = applyForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Submitting...';
    submitBtn.disabled = true;

    try {
        const response = await fetch('/api/submit-application', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
            showNotification(result.message, 'success');
            applyForm.reset();
        } else {
            showNotification(result.error || 'Failed to submit application. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('An error occurred. Please try again later.', 'error');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// Copy to clipboard function
function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text);
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);

    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
}

// WhatsApp integration
function openWhatsApp(message = '') {
    const phoneNumber = '252638189494';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Add WhatsApp click handlers
document.querySelectorAll('.whatsapp-btn a').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        openWhatsApp('Hello! I\'m interested in studying in Malaysia. Can you help me?');
    });
});

// Add click handlers for CTA buttons
document.querySelectorAll('a[href="#apply"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
    });
});

document.querySelectorAll('a[href="#contact"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
});

// Initialize chatbot with welcome message
document.addEventListener('DOMContentLoaded', () => {
    // Add initial chatbot message
    setTimeout(() => {
        addMessage('Hello! I\'m Khalel and I\'m here to help you with your questions about studying in Malaysia. How can I assist you today?');
        // Add follow-up question
        setTimeout(() => {
            addMessage('What specific information would you like to know about studying in Malaysia?', false, true);
        }, 2000);
    }, 1000);
});

// Service card hover effects
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// University card hover effects
document.querySelectorAll('.university-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Smooth reveal animation for elements
function revealOnScroll() {
    const reveals = document.querySelectorAll('.service-card, .university-card, .testimonial-card');

    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('fade-in-up');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Show first testimonial
    showTestimonial(0);

    // Initialize animations
    revealOnScroll();

    // Add smooth scrolling to all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Error handling for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.style.display = 'none';
    });
});

// Performance optimization: Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
