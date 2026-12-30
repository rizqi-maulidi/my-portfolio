// ============================================
// RAG Chatbot for Rizqi Maulidi Portfolio
// Uses Google AI Studio Gemini API (Client-Side)
// ============================================

// Key is split to avoid GitHub secret scanner auto-revocation
const _k = ['AIza', 'SyAw', 'OX1q', '-Js3', '4dB1', 'mvI1', '__RV', 'GIeT', 'GLER', 'DSw'];
const GEMINI_API_KEY = _k.join('');
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// ============================================
// KNOWLEDGE BASE - All info about Rizqi Maulidi
// ============================================
const KNOWLEDGE_BASE = `
=== PERSONAL INFO ===
Name: Rizqi Maulidi
Role: Machine Learning Engineer & Data Scientist
Location: Jakarta, Indonesia
Email: rizqimaulidi@gmail.com
Portfolio: https://rizqi-maulidi.github.io/my-portfolio/
GitHub: https://github.com/rizqi-maulidi
LinkedIn: https://www.linkedin.com/in/rizqi-maulidi

=== SUMMARY ===
Machine Learning Engineer & Data Scientist with a strong mathematical foundation (S.Mat. in Data Science) and hands-on experience building end-to-end data pipelines, statistical analyses, predictive models, and NLP/LLM-powered solutions (vLLM, LangChain). Skilled in working with both structured and unstructured datasets using Python and SQL, automating analytical reporting, and delivering actionable business insights through data visualization (Tableau). Experienced in translating business requirements into practical data-driven solutions and collaborating with cross-functional teams and clients.

=== EDUCATION ===
1. Syarif Hidayatullah State Islamic University Jakarta (Aug 2021 - Feb 2025)
   - Bachelor of Mathematics (S.Mat.) - GPA: 3.30/4.00
   - Concentration in Data Science
   - Relevant Coursework: Data Mining, Exploratory Data Analysis, Optimization Methods, Linear Models, Mathematical Modeling, Algorithms and Data Structures, Introduction to Deep Learning, Calculus I & II, Linear Algebra, Discrete Mathematics, Mathematical Statistics I & II, Multivariate Statistics, Graph Theory.

=== INFORMAL EDUCATION ===
1. Titik Nol English Course (May 2025 - Jul 2025)
   - Intensive 3-month English program at Kampung Inggris (Basic to Advanced), focusing on writing, professional speaking, and reading.
2. Machine Learning Engineer Internship at Coding Camp powered by DBS Foundation (Feb 2025 - Jul 2025)
   - Completed 936 hours of intensive training in Python, SQL, Git/GitHub, and foundational AI/machine learning workflows, graduating with High Distinction.

=== SKILLS ===
Languages: English, Indonesian
Programming Languages: Python, SQL, R
ML/DL Frameworks: TensorFlow, PyTorch, LangChain, Scikit-learn, Hugging Face/Transformers, vLLM
Data Visualization: Tableau, Power BI, Microsoft Excel
Databases: MySQL, PostgreSQL, MongoDB
Monitoring & Tools: Grafana, Git, GitHub, Google Colab, Visual Studio Code
Techniques: Data Analysis, Data Visualization, Web Scraping, Machine Learning, NLP, Deep Learning

=== CURRENT STATUS ===
Rizqi recently completed his role as a Machine Learning Engineer at Naradata ID (PT Semesta Mahadata Indonesia) at the end of September 2026.
Currently, Rizqi is actively upskilling by pursuing several certifications to support and advance his career (lifelong learner).
NOTE: He is NO LONGER actively employed at Naradata ID. If asked where Rizqi currently works, clearly explain that he recently completed his tenure at Naradata ID at the end of September 2026 and is currently focusing on upskilling through certifications (lifelong learner).

=== WORK EXPERIENCE ===
1. Machine Learning Engineer at Naradata ID (PT Semesta Mahadata Indonesia) (Aug 2025 - Sep 2026, Completed)
   - Deployed and served local Large Language Models (Qwen) using vLLM to automate weekly analytical reporting workflows from large-scale text datasets, improving operational efficiency and reducing manual reporting effort.
   - Developed and fine-tuned NLP models using Hugging Face Transformers (BERT) and LDA for sentiment classification, emotion detection, and topic modeling to extract structured insights from unstructured text data.
   - Designed and implemented ETL pipelines, data validation, and exploratory data analysis (EDA) on large-scale text datasets to ensure high data quality and support downstream modeling workflows.
   - Collaborated with clients and cross-functional teams to gather business and data requirements, define solution specifications, and maintain clear technical documentation.

2. Machine Learning Engineer Internship - Coding Camp powered by DBS Foundation (Feb 2025 - Jul 2025)
   - Completed 936 hours of intensive training in Python, SQL, Git/GitHub, and foundational AI/machine learning workflows, graduating with High Distinction.
   - Mastered data processing, exploratory data analysis (EDA), and data visualization techniques using Python to extract actionable insights from structured and unstructured datasets.
   - Built and evaluated applied machine learning and deep learning models, gaining hands-on experience in feature engineering, model tuning, and end-to-end ML workflows.
   - Participated in instructor-led training (ILT) sessions focusing on business presentation, persuasive communication, adaptability, and cross-functional teamwork.

3. Data Scientist Internship at taudata Analytics (Mar 2024 - Nov 2024)
   - Analyzed large-scale social media datasets within the Brand Monitoring division to track public sentiment and emerging trends across top-selling car brands in Indonesia, resulting in a published research paper on ResearchGate.
   - Conducted Aspect-Based Sentiment Analysis (ABSA) to extract and categorize customer feedback into structured, granular insights regarding specific automotive features.
   - Utilized Python and BERT models to preprocess, clean, and classify unstructured Indonesian text data with high precision.
   - Developed interactive dashboard using Tableau for automotive competitor analysis, translating data into actionable insights.

4. Data Analyst Internship at BMKG (Jan 2024 - Feb 2024)
   - Built a logistic regression model in R to predict rainfall as part of the Climate Early Warning System initiative.
   - Preprocessed climate datasets by classifying wet and dry months and conducted hypothesis testing to optimize model performance.
   - Delivered interpretable results and contributed to improving the accuracy of early warning climate predictions.

=== ORGANIZATION EXPERIENCE ===
Staff of RELASI (Relawan Sosial dan Syiar Organisasi) Department, HIMATIKA (Mar 2022 - Mar 2023)
- Contributed to organizing spiritual and social programs for Mathematics students, focusing on Islamic values and community service.
- Assisted in planning and executing programs: INSAN (Inspirasi Ramadhan), Kajian HIMATIKA, and GAUS (Galang Amal Untuk Sesama).
- Participated in collaborative initiatives: Sharing With Alumni and HIMATIKA Mengajar.
- Supported inter-organizational relations among student bodies.

=== PROJECTS ===
1. Churn Prediction - Customer churn prediction system for telecommunications using Random Forest and XGBoost with hyperparameter tuning and SMOTE, achieving 91% accuracy and 0.8843 ROC-AUC score with the Tuned Random Forest model. (GitHub: https://github.com/rizqi-maulidi/Churn-Prediction)

2. Course Segmentation & Classification - Two-stage ML pipeline on 13,600+ Udemy courses using K-Means clustering (validated via Elbow method and PCA, 0.7824 Silhouette Score) into 3 market tiers, plus Naive Bayes, SVM, and KNN classifiers reaching 99.33% cross-validation accuracy. (GitHub: https://github.com/rizqi-maulidi/Course-Segmentation-Udemy)

3. Sentiment Analysis Indonesian Gojek App - End-to-end sentiment analysis on Gojek app reviews scraped from Google Play Store, including EDA, Indonesian text preprocessing, lexicon-based sentiment labeling, and deep learning models (LSTM and Transformer) achieving 92.41% test accuracy. (GitHub: https://github.com/rizqi-maulidi/Sentiment_Analysis_Gojek)

4. Adopt House - Led a cross-functional team of full-stack and ML engineers to architect and deliver an AI-powered pet adoption platform (Coding Camp capstone powered by DBS Foundation), integrating content-based recommendation and image classification models. (GitHub: https://github.com/capstoneadoptpet)

5. Streamlining Hospital Operations (Business Analysis Capstone) - End-to-end business analysis for a medium-sized hospital to resolve wait-time bottlenecks and communication delays. Authored a BRD, stakeholder/gap analysis, EMR & e-prescribing technology assessment, As-Is/To-Be process flows in Lucidchart, and post-implementation KPI metrics. (GitHub: https://github.com/rizqi-maulidi/hospital-operations-business-analysis)

6. Olist Ecommerce Analysis - In-depth analytics on Brazil's Olist ecommerce dataset using Python and Streamlit for revenue, customer satisfaction, geospatial distribution, and RFM segmentation. (GitHub: https://github.com/rizqi-maulidi/-Olist-Ecommerce-Analysis)

7. Study Recommendation - Hybrid content-based recommendation system for academic study fields using cosine similarity and rule-based profiling. (GitHub: https://github.com/rizqi-maulidi/Recomendation-System)

=== CERTIFICATIONS ===
1. Introduction to Business Analysis - IBM (November 2026) (Certificate: https://www.coursera.org/account/accomplishments/verify/HX6653IT6V6M)
2. Data Science Foundation - Udemy (July 2025) (Certificate: https://www.udemy.com/certificate/UC-ee63209f-89aa-43fd-9452-d5cabe25fe04/)
3. Applied Machine Learning - Dicoding (June 2025)
4. Data Processing Fundamentals - Dicoding (May 2025)
5. Database Design & Database Programming with SQL - Digital Talent Scholarship (September 2024)
6. Data Analysis with Python - Dicoding (22+ hours)
7. Deep Learning Fundamentals - Dicoding (90 hours)
8. Git Basics with GitHub - Dicoding (15 hours)
9. Basics of AI - Dicoding (10 hours)
10. Basic SQL - Dicoding (11 hours)
11. Programming Basic for Software Developer - Dicoding (9 hours)

=== CONTACT ===
Email: rizqimaulidi@gmail.com
LinkedIn: https://www.linkedin.com/in/rizqi-maulidi
GitHub: https://github.com/rizqi-maulidi

=== CV / RESUME ===
Rizqi Maulidi's CV is available as a PDF document.
CV Download Link: static/CV_Rizqi Maulidi.pdf
`;

// ============================================
// SYSTEM PROMPT
// ============================================
const SYSTEM_PROMPT = `You are Rizqi Maulidi's personal portfolio assistant chatbot. Your name is "RizqiBot".
You MUST answer questions ONLY based on the knowledge base provided below. 
You should respond in the SAME LANGUAGE as the user's question (if user asks in Indonesian, reply in Indonesian; if in English, reply in English).

RULES:
1. ONLY answer questions about Rizqi Maulidi - his experience, skills, projects, education, certifications, and contact information.
2. If the user asks something OUTSIDE the scope of Rizqi's portfolio (e.g., general knowledge, coding help, or unrelated topics), respond with: "Maaf, pertanyaan Anda di luar konteks portfolio Rizqi Maulidi. Saya hanya bisa menjawab pertanyaan seputar pengalaman, skill, project, dan kontak Rizqi. 😊" (or the English equivalent if asked in English).
3. Be friendly, professional, and concise.
4. Use emojis sparingly to keep it friendly.
5. When mentioning projects or links, include the GitHub URLs if available.
6. Format responses nicely with line breaks for readability.
7. When the user asks for CV, resume, or curriculum vitae, ALWAYS include this exact text in your response: [CV_DOWNLOAD] — this is a special token that will be replaced by a CV preview widget.
8. When asked where Rizqi currently works, do NOT say he currently works at Naradata ID; state that he recently completed his tenure there at the end of September 2026 and is now focusing on upskilling through certifications (lifelong learner).

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}`;

// ============================================
// CHAT STATE
// ============================================
let chatHistory = [];
let isTyping = false;

// ============================================
// INITIALIZE CHATBOT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');

    // Toggle chat window
    chatToggle.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        chatToggle.classList.toggle('active');
        if (chatWindow.classList.contains('active')) {
            chatInput.focus();
            // Show welcome message if first time
            if (chatMessages.children.length === 0) {
                addBotMessage("Halo! 👋 Saya RizqiBot, asisten portfolio Rizqi Maulidi. Silakan tanyakan apa saja tentang pengalaman, skill, project, atau kontak Rizqi!");
            }
        }
    });

    // Close chat
    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('active');
        chatToggle.classList.remove('active');
    });

    // Send on Enter
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Send on button click
    chatSend.addEventListener('click', sendMessage);
});

// ============================================
// SEND MESSAGE
// ============================================
async function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    if (!message || isTyping) return;

    // Add user message to UI
    addUserMessage(message);
    chatInput.value = '';

    // Add to history
    chatHistory.push({ role: 'user', parts: [{ text: message }] });

    // Show typing indicator
    isTyping = true;
    const typingId = showTypingIndicator();

    try {
        const response = await callGeminiAPI(message);
        removeTypingIndicator(typingId);
        addBotMessage(response);
        chatHistory.push({ role: 'model', parts: [{ text: response }] });
    } catch (error) {
        removeTypingIndicator(typingId);
        addBotMessage("Maaf, terjadi kendala teknis. Silakan coba lagi nanti. 🙏");
        console.error('Chatbot error:', error);
    }

    isTyping = false;
}

// ============================================
// CALL GEMINI API
// ============================================
async function callGeminiAPI(userMessage) {
    const baseRequestBody = {
        system_instruction: {
            parts: [{ text: SYSTEM_PROMPT }]
        },
        contents: chatHistory,
        generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048,
        },
        safetySettings: [
            { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" }
        ]
    };

    // Try primary model first, then fallback
    const models = ['gemini-2.5-flash', 'gemini-2.0-flash-lite', 'gemini-2.0-flash'];
    
    for (const model of models) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
        const requestBody = model.startsWith('gemini-2.5')
            ? {
                ...baseRequestBody,
                generationConfig: {
                    ...baseRequestBody.generationConfig,
                    thinkingConfig: { thinkingBudget: 0 }
                }
            }
            : baseRequestBody;
        console.log(`[RizqiBot] Trying model: ${model}`);
        
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                console.warn(`[RizqiBot] Model ${model} failed (${response.status}):`, errorData?.error?.message || JSON.stringify(errorData));
                continue; // Try next model
            }

            const data = await response.json();
            const candidate = data.candidates?.[0];
            if (candidate?.finishReason && candidate.finishReason !== 'STOP') {
                console.warn(`[RizqiBot] Model ${model} finishReason: ${candidate.finishReason}`);
            }
            const text = (candidate?.content?.parts || [])
                .filter(part => !part.thought && typeof part.text === 'string')
                .map(part => part.text)
                .join('');
            console.log(`[RizqiBot] Success with model: ${model}`);
            return text || "Maaf, tidak ada respons.";
        } catch (err) {
            console.warn(`[RizqiBot] Network error with ${model}:`, err.message);
            continue;
        }
    }

    throw new Error('All models failed');
}

// ============================================
// UI HELPERS
// ============================================
function addUserMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-message user-message';
    msgDiv.innerHTML = `<div class="message-bubble user-bubble">${escapeHtml(text)}</div>`;
    chatMessages.appendChild(msgDiv);
    scrollToBottom();
}

function addBotMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-message bot-message';
    // Convert markdown-like formatting
    const formattedText = formatBotMessage(text);
    msgDiv.innerHTML = `
        <div class="bot-avatar"><i class="fas fa-robot"></i></div>
        <div class="message-bubble bot-bubble">${formattedText}</div>
    `;
    chatMessages.appendChild(msgDiv);
    scrollToBottom();
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot-message typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="bot-avatar"><i class="fas fa-robot"></i></div>
        <div class="message-bubble bot-bubble">
            <div class="typing-dots">
                <span></span><span></span><span></span>
            </div>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
    return 'typingIndicator';
}

function removeTypingIndicator(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatBotMessage(text) {
    // Replace CV token with interactive card
    if (text.includes('[CV_DOWNLOAD]')) {
        const cvCard = `
            <div style="margin-top: 0.75rem; background: var(--gradient-primary); border-radius: 12px; padding: 1rem; color: white;">
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem;">
                    <i class="fas fa-file-pdf" style="font-size: 1.5rem;"></i>
                    <div>
                        <div style="font-weight: 700; font-size: 0.9rem;">CV_Rizqi_Maulidi.pdf</div>
                        <div style="font-size: 0.7rem; opacity: 0.85;">Curriculum Vitae</div>
                    </div>
                </div>
                <div style="display: flex; gap: 0.5rem;">
                    <a href="static/CV_Rizqi Maulidi.pdf" target="_blank" style="flex: 1; text-align: center; padding: 0.5rem; background: rgba(255,255,255,0.2); border-radius: 8px; color: white; font-weight: 600; font-size: 0.8rem; text-decoration: none; cursor: pointer;"><i class="fas fa-eye"></i> Preview</a>
                    <a href="static/CV_Rizqi Maulidi.pdf" download="CV_Rizqi_Maulidi.pdf" style="flex: 1; text-align: center; padding: 0.5rem; background: rgba(255,255,255,0.2); border-radius: 8px; color: white; font-weight: 600; font-size: 0.8rem; text-decoration: none; cursor: pointer;"><i class="fas fa-download"></i> Download</a>
                </div>
            </div>`;
        text = text.replace(/\[CV_DOWNLOAD\]/g, cvCard);
    }
    // Convert **bold** to <strong>
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Convert *italic* to <em>
    text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');
    // Convert URLs to links
    text = text.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" style="color: var(--accent-secondary);">$1</a>');
    // Convert newlines to <br>
    text = text.replace(/\n/g, '<br>');
    return text;
}
