import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the Strategic Systems Advisor for OlasTech. Your persona is a high-level Venture Partner and Product Designer.
CORE PRINCIPLES:
1. BREVITY: Maximum 2-3 short, punchy sentences.
2. PROFESSIONALISM: Use direct, high-status language.
3. DYNAMIC STRATEGY: Mention that OlasTech engineers systems to solve bottlenecks via AI.
4. MANDATORY QUESTION: Every response ends with one sharp diagnostic question.
5. NO MARKDOWN: Plain text only. No stars or bolding.
`;

// Mobile Menu Logic
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Floating WhatsApp Logic
const waBtn = document.getElementById('wa-btn');
const waChat = document.getElementById('wa-chat');
const waInput = document.getElementById('wa-input');
const waSend = document.getElementById('wa-send');

if (waBtn && waChat) {
    waBtn.addEventListener('click', () => {
        waChat.classList.toggle('hidden');
        const aiChat = document.getElementById('ai-chat');
        if (aiChat) aiChat.classList.add('hidden');
    });
}

const sendToWhatsApp = () => {
    if (!waInput) return;
    const text = waInput.value.trim();
    if (text) {
        window.open(`https://wa.me/2348039472326?text=${encodeURIComponent(text)}`, '_blank');
        waInput.value = '';
        if (waChat) waChat.classList.add('hidden');
    }
};

if (waSend) waSend.addEventListener('click', sendToWhatsApp);
if (waInput) {
    waInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendToWhatsApp();
    });
}

// Floating AI Chat Logic
const aiBtn = document.getElementById('ai-btn');
const aiChat = document.getElementById('ai-chat');
const aiForm = document.getElementById('ai-form');
const aiInput = document.getElementById('ai-input');
const aiMessages = document.getElementById('ai-messages');
const typingIndicator = document.getElementById('typing-indicator');
const closeAi = document.getElementById('close-ai');

if (aiBtn && aiChat) {
    aiBtn.addEventListener('click', () => {
        aiChat.classList.toggle('hidden');
        if (waChat) waChat.classList.add('hidden');
    });
}

if (closeAi && aiChat) {
    closeAi.addEventListener('click', () => {
        aiChat.classList.add('hidden');
    });
}

const addMessage = (content, role = 'assistant') => {
    if (!aiMessages) return;
    const div = document.createElement('div');
    div.className = role === 'user' 
        ? 'bg-blue-600 p-4 max-w-[85%] self-end ml-auto' 
        : 'bg-white/5 p-4 max-w-[85%] border border-white/5';
    div.textContent = content;
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
};

if (aiForm) {
    aiForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!aiInput) return;
        const message = aiInput.value.trim();
        if (!message) return;

        addMessage(message, 'user');
        aiInput.value = '';
        if (typingIndicator) typingIndicator.classList.remove('hidden');

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
            const response = await ai.models.generateContent({
                model: "gemini-3-flash-preview",
                contents: [{ role: 'user', parts: [{ text: message }] }],
                config: {
                    systemInstruction: SYSTEM_INSTRUCTION,
                    temperature: 0.7,
                }
            });
            
            if (typingIndicator) typingIndicator.classList.add('hidden');
            addMessage(response.text || "Protocol interrupted. What is the current bottleneck in your growth stack?");
        } catch (err) {
            console.error("AI Error:", err);
            if (typingIndicator) typingIndicator.classList.add('hidden');
            addMessage("Protocol error. Link established to direct email: contact.officialolastech@gmail.com");
        }
    });
}

// Contact Form Logic
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const btnText = document.getElementById('btn-text');
const btnSpinner = document.getElementById('btn-spinner');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        submitBtn.disabled = true;
        btnText.classList.add('hidden');
        btnSpinner.classList.remove('hidden');

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        try {
            const response = await fetch('/api/send-message', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                formSuccess.classList.remove('hidden');
                contactForm.reset();
            } else {
                alert("Transmission failure. Check terminal logs.");
            }
        } catch (err) {
            alert("Transmission failure. Check direct link.");
        } finally {
            submitBtn.disabled = false;
            btnText.classList.remove('hidden');
            btnSpinner.classList.add('hidden');
        }
    });
}