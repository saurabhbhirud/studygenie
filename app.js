// StudyGenie Application JavaScript

class StudyGenie {
    constructor() {
        this.currentSection = 'dashboard';
        this.currentLanguage = 'english';
        this.currentQuiz = null;
        this.currentQuizQuestion = 0;
        this.quizAnswers = [];
        this.quizStartTime = null;
        this.currentFlashcard = 0;
        this.flashcardFlipped = false;
        this.studySessionCards = [];
        this.dailyChartInstance = null;
        this.subjectChartInstance = null;
        
        // Initialize with fallback data first
        this.initializeFallbackData();
        
        // Initialize the application
        this.init();
        
        // Load external data asynchronously
        this.loadApplicationData();
    }

    initializeFallbackData() {
        this.appData = {
            sample_documents: [
                {id: 1, title: "Physics - Newton's Laws", type: "PDF", pages: 12, uploaded: "2025-08-20", status: "processed", language: "English"},
                {id: 2, title: "गणित - त्रिकोणमिति", type: "PDF", pages: 8, uploaded: "2025-08-19", status: "processed", language: "Hindi"},
                {id: 3, title: "रसायनशास्त्र - अम्ल आणि क्षार", type: "Image", pages: 5, uploaded: "2025-08-18", status: "processing", language: "Marathi"}
            ],
            generated_quizzes: [{
                id: 1,
                title: "Newton's Laws Quiz",
                questions: [
                    {
                        question: "What is Newton's First Law of Motion?",
                        type: "mcq",
                        options: ["An object at rest stays at rest unless acted upon by a force", "Force equals mass times acceleration", "For every action there is an equal and opposite reaction", "Energy cannot be created or destroyed"],
                        correct: 0,
                        explanation: "Newton's First Law states that an object at rest will remain at rest, and an object in motion will remain in motion at constant velocity, unless acted upon by an unbalanced force."
                    },
                    {
                        question: "If a 10 kg object accelerates at 5 m/s², what is the applied force?",
                        type: "mcq",
                        options: ["25 N", "50 N", "75 N", "100 N"],
                        correct: 1,
                        explanation: "Using F = ma, Force = 10 kg × 5 m/s² = 50 N"
                    },
                    {
                        question: "Newton's laws apply to all objects in the universe.",
                        type: "true_false",
                        correct: true,
                        explanation: "Newton's laws are universal principles that apply to all objects with mass."
                    }
                ]
            }],
            flashcards: [
                {id: 1, front: "Newton's First Law", back: "An object at rest stays at rest and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force.", subject: "Physics", difficulty: "Easy", next_review: "2025-08-22", review_count: 3, success_rate: 85},
                {id: 2, front: "F = ma", back: "Force equals mass times acceleration (Newton's Second Law)", subject: "Physics", difficulty: "Medium", next_review: "2025-08-23", review_count: 2, success_rate: 70},
                {id: 3, front: "त्रिकोणमितीय अनुपात", back: "sin θ = विरुद्ध/कर्ण, cos θ = आसन्न/कर्ण, tan θ = विरुद्ध/आसन्न", subject: "Mathematics", difficulty: "Medium", next_review: "2025-08-24", review_count: 1, success_rate: 60}
            ],
            multilingual_content: {
                interface_text: {
                    english: {dashboard: "Dashboard", upload: "Upload Document", quiz: "Take Quiz", flashcards: "Study Flashcards", progress: "My Progress", ai_tutor: "AI Tutor"},
                    hindi: {dashboard: "डैशबोर्ड", upload: "दस्तावेज़ अपलोड करें", quiz: "प्रश्नोत्तरी लें", flashcards: "फ्लैशकार्ड अध्ययन करें", progress: "मेरी प्रगति", ai_tutor: "AI ट्यूटर"},
                    marathi: {dashboard: "डॅशबोर्ड", upload: "दस्तऐवज अपलोड करा", quiz: "प्रश्नमंजुषा घ्या", flashcards: "फ्लॅशकार्ड अभ्यास करा", progress: "माझी प्रगती", ai_tutor: "AI शिक्षक"}
                }
            },
            study_analytics: {
                daily_stats: [
                    {date: "2025-08-15", minutes: 65, questions: 23, accuracy: 82},
                    {date: "2025-08-16", minutes: 45, questions: 18, accuracy: 75},
                    {date: "2025-08-17", minutes: 90, questions: 34, accuracy: 88},
                    {date: "2025-08-18", minutes: 55, questions: 21, accuracy: 79},
                    {date: "2025-08-19", minutes: 70, questions: 28, accuracy: 85},
                    {date: "2025-08-20", minutes: 40, questions: 15, accuracy: 73},
                    {date: "2025-08-21", minutes: 85, questions: 31, accuracy: 91}
                ],
                subject_performance: [
                    {subject: "Physics", mastery: 85, time_spent: 240, questions: 89},
                    {subject: "Mathematics", mastery: 72, time_spent: 180, questions: 65},
                    {subject: "Chemistry", mastery: 58, time_spent: 120, questions: 42}
                ]
            },
            ai_tutor_responses: [
                {question: "Can you explain Newton's Third Law in simple terms?", response: "Newton's Third Law states that for every action, there is an equal and opposite reaction. Think of it like this: when you walk, you push backward on the ground with your foot (action), and the ground pushes forward on you with the same force (reaction), which moves you forward.", source: "Physics - Newton's Laws, Page 8", language: "English"},
                {question: "त्रिकोणमिति में sin, cos, tan क्या हैं?", response: "त्रिकोणमितीय अनुपात (Trigonometric ratios) समकोण त्रिभुज में भुजाओं के अनुपात होते हैं: sin θ = लम्ब/कर्ण, cos θ = आधार/कर्ण, tan θ = लम्ब/आधार", source: "गणित - त्रिकोणमिति, पृष्ठ 3", language: "Hindi"}
            ]
        };
    }

    async loadApplicationData() {
        try {
            const response = await fetch('https://ppl-ai-code-interpreter-files.s3.amazonaws.com/web/direct-files/bc689ee07ecb7b928b9043e278c452b7/d9f48d7d-5bbc-4dbd-9880-d6c4fbcaeeab/40ba45ce.json');
            const externalData = await response.json();
            // Merge external data with fallback data
            this.appData = { ...this.appData, ...externalData };
            console.log('External data loaded successfully');
        } catch (error) {
            console.error('Failed to load external data, using fallback:', error);
        }
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupApplication();
            });
        } else {
            this.setupApplication();
        }
    }

    setupApplication() {
        this.setupEventListeners();
        this.updateLanguage();
        this.showSection('dashboard');
        this.initializeFlashcards();
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Navigation - using event delegation for better reliability
        document.addEventListener('click', (e) => {
            if (e.target.closest('.nav-btn')) {
                e.preventDefault();
                const section = e.target.closest('.nav-btn').dataset.section;
                console.log('Navigation clicked:', section);
                this.showSection(section);
            }
            
            // Quiz functionality
            if (e.target.classList.contains('start-quiz-btn')) {
                e.preventDefault();
                const quizId = parseInt(e.target.dataset.quiz);
                this.startQuiz(quizId);
            }

            // Sample questions in AI tutor
            if (e.target.classList.contains('sample-question')) {
                e.preventDefault();
                const question = e.target.dataset.question;
                const chatInput = document.getElementById('chatInput');
                if (chatInput) {
                    chatInput.value = question;
                    this.sendTutorMessage();
                }
            }

            // Upload area
            if (e.target.closest('#uploadArea')) {
                e.preventDefault();
                this.simulateFileUpload();
            }
        });

        // Language selector - ensure element exists
        const languageSelector = document.getElementById('languageSelector');
        if (languageSelector) {
            languageSelector.addEventListener('change', (e) => {
                console.log('Language changed to:', e.target.value);
                this.currentLanguage = e.target.value;
                this.updateLanguage();
            });
        }

        // Quiz-specific event listeners
        this.setupQuizListeners();

        // Flashcard-specific event listeners
        this.setupFlashcardListeners();

        // AI Tutor event listeners
        this.setupTutorListeners();

        console.log('Event listeners setup complete');
    }

    setupQuizListeners() {
        const nextBtn = document.getElementById('nextQuestion');
        const prevBtn = document.getElementById('prevQuestion');
        const continueBtn = document.getElementById('continueQuiz');
        const retakeBtn = document.getElementById('retakeQuiz');

        if (nextBtn) nextBtn.addEventListener('click', () => this.handleQuizNext());
        if (prevBtn) prevBtn.addEventListener('click', () => this.handleQuizPrevious());
        if (continueBtn) continueBtn.addEventListener('click', () => this.hideExplanation());
        if (retakeBtn) retakeBtn.addEventListener('click', () => this.resetQuiz());
    }

    setupFlashcardListeners() {
        const flipBtn = document.querySelector('.flip-btn');
        const restartBtn = document.getElementById('restartStudy');

        if (flipBtn) {
            flipBtn.addEventListener('click', () => this.flipFlashcard());
        }

        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restartFlashcardStudy());
        }

        // Difficulty buttons
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const difficulty = e.target.dataset.difficulty;
                this.rateFlashcard(difficulty);
            });
        });
    }

    setupTutorListeners() {
        const sendBtn = document.getElementById('sendMessage');
        const chatInput = document.getElementById('chatInput');

        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.sendTutorMessage());
        }

        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendTutorMessage();
                }
            });
        }
    }

    showSection(sectionName) {
        console.log('Showing section:', sectionName);
        
        // Hide all sections
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
            console.log('Section shown successfully');
        } else {
            console.error('Section not found:', sectionName);
        }

        // Update navigation
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeNavBtn = document.querySelector(`[data-section="${sectionName}"]`);
        if (activeNavBtn) {
            activeNavBtn.classList.add('active');
        }

        this.currentSection = sectionName;

        // Initialize section-specific functionality
        if (sectionName === 'progress') {
            setTimeout(() => this.initializeCharts(), 100);
        }
    }

    updateLanguage() {
        console.log('Updating language to:', this.currentLanguage);
        
        if (!this.appData || !this.appData.multilingual_content) {
            console.error('Multilingual content not available');
            return;
        }

        const texts = this.appData.multilingual_content.interface_text[this.currentLanguage];
        if (!texts) {
            console.error('Language texts not found for:', this.currentLanguage);
            return;
        }
        
        // Update navigation text
        const navTexts = document.querySelectorAll('.nav-btn .nav-text');
        const keys = ['dashboard', 'upload', 'quiz', 'flashcards', 'progress', 'ai_tutor'];
        
        navTexts.forEach((element, index) => {
            if (keys[index] && texts[keys[index]]) {
                element.textContent = texts[keys[index]];
            }
        });

        // Update section headers
        const sectionHeaders = {
            'dashboard': texts.dashboard,
            'upload': texts.upload,
            'quiz': texts.quiz,
            'flashcards': texts.flashcards,
            'progress': texts.progress,
            'tutor': texts.ai_tutor
        };

        Object.keys(sectionHeaders).forEach(sectionId => {
            const headerElement = document.querySelector(`#${sectionId} .section-header h2`);
            if (headerElement && sectionHeaders[sectionId]) {
                headerElement.textContent = sectionHeaders[sectionId];
            }
        });

        console.log('Language update complete');
    }

    // Quiz functionality
    startQuiz(quizId) {
        console.log('Starting quiz:', quizId);
        
        this.currentQuiz = this.appData.generated_quizzes.find(quiz => quiz.id === quizId);
        if (!this.currentQuiz) {
            console.error('Quiz not found:', quizId);
            return;
        }
        
        this.currentQuizQuestion = 0;
        this.quizAnswers = [];
        this.quizStartTime = Date.now();

        const quizSelection = document.getElementById('quizSelection');
        const quizInterface = document.getElementById('quizInterface');
        
        if (quizSelection && quizInterface) {
            quizSelection.classList.add('hidden');
            quizInterface.classList.remove('hidden');
            
            this.showQuizQuestion();
            this.startQuizTimer();
        }
    }

    showQuizQuestion() {
        if (!this.currentQuiz) return;
        
        const question = this.currentQuiz.questions[this.currentQuizQuestion];
        const totalQuestions = this.currentQuiz.questions.length;

        // Update progress
        const questionCounter = document.querySelector('.question-counter');
        const quizProgress = document.getElementById('quizProgress');
        
        if (questionCounter) {
            questionCounter.textContent = `Question ${this.currentQuizQuestion + 1} of ${totalQuestions}`;
        }
        
        if (quizProgress) {
            quizProgress.style.width = `${((this.currentQuizQuestion + 1) / totalQuestions) * 100}%`;
        }

        // Update question
        const questionText = document.getElementById('questionText');
        if (questionText) {
            questionText.textContent = question.question;
        }

        // Clear and populate options
        const optionsContainer = document.getElementById('questionOptions');
        if (optionsContainer) {
            optionsContainer.innerHTML = '';

            if (question.type === 'mcq') {
                question.options.forEach((option, index) => {
                    const button = document.createElement('button');
                    button.className = 'option-button';
                    button.textContent = option;
                    button.dataset.index = index;
                    button.addEventListener('click', (e) => this.selectOption(e));
                    optionsContainer.appendChild(button);
                });
            } else if (question.type === 'true_false') {
                ['True', 'False'].forEach((option, index) => {
                    const button = document.createElement('button');
                    button.className = 'option-button';
                    button.textContent = option;
                    button.dataset.index = index === 0;
                    button.addEventListener('click', (e) => this.selectOption(e));
                    optionsContainer.appendChild(button);
                });
            }
        }

        // Update navigation buttons
        const prevBtn = document.getElementById('prevQuestion');
        const nextBtn = document.getElementById('nextQuestion');
        
        if (prevBtn) {
            prevBtn.style.display = this.currentQuizQuestion === 0 ? 'none' : 'inline-flex';
        }
        
        if (nextBtn) {
            nextBtn.textContent = this.currentQuizQuestion === totalQuestions - 1 ? 'Finish' : 'Next';
        }
    }

    selectOption(e) {
        // Remove previous selection
        document.querySelectorAll('.option-button').forEach(btn => {
            btn.classList.remove('selected');
        });

        // Add selection to clicked option
        e.target.classList.add('selected');

        // Store answer
        const question = this.currentQuiz.questions[this.currentQuizQuestion];
        const selectedValue = question.type === 'true_false' ? 
            e.target.dataset.index === 'true' : 
            parseInt(e.target.dataset.index);

        this.quizAnswers[this.currentQuizQuestion] = selectedValue;
    }

    handleQuizNext() {
        const question = this.currentQuiz.questions[this.currentQuizQuestion];
        const userAnswer = this.quizAnswers[this.currentQuizQuestion];

        if (userAnswer === undefined) {
            alert('Please select an answer before continuing.');
            return;
        }

        // Show correct answer and explanation
        this.showAnswerFeedback(question, userAnswer);
    }

    showAnswerFeedback(question, userAnswer) {
        const isCorrect = userAnswer === question.correct;
        const options = document.querySelectorAll('.option-button');

        // Highlight correct and incorrect answers
        options.forEach((option, index) => {
            const optionValue = question.type === 'true_false' ? 
                option.dataset.index === 'true' : 
                index;

            if (optionValue === question.correct) {
                option.classList.add('correct');
            } else if (optionValue === userAnswer && !isCorrect) {
                option.classList.add('incorrect');
            }
        });

        // Show explanation
        const explanationText = document.getElementById('explanationText');
        const quizExplanation = document.getElementById('quizExplanation');
        
        if (explanationText && quizExplanation) {
            explanationText.textContent = question.explanation;
            quizExplanation.classList.remove('hidden');
        }
    }

    hideExplanation() {
        const quizExplanation = document.getElementById('quizExplanation');
        if (quizExplanation) {
            quizExplanation.classList.add('hidden');
        }
        
        if (this.currentQuizQuestion < this.currentQuiz.questions.length - 1) {
            this.currentQuizQuestion++;
            this.showQuizQuestion();
        } else {
            this.finishQuiz();
        }
    }

    handleQuizPrevious() {
        if (this.currentQuizQuestion > 0) {
            this.currentQuizQuestion--;
            this.showQuizQuestion();
            
            // Restore previous answer if exists
            const previousAnswer = this.quizAnswers[this.currentQuizQuestion];
            if (previousAnswer !== undefined) {
                const options = document.querySelectorAll('.option-button');
                if (options[previousAnswer]) {
                    options[previousAnswer].classList.add('selected');
                }
            }
        }
    }

    finishQuiz() {
        const correctAnswers = this.quizAnswers.filter((answer, index) => 
            answer === this.currentQuiz.questions[index].correct
        ).length;
        
        const totalQuestions = this.currentQuiz.questions.length;
        const score = Math.round((correctAnswers / totalQuestions) * 100);
        const timeSpent = Math.floor((Date.now() - this.quizStartTime) / 1000);
        const minutes = Math.floor(timeSpent / 60);
        const seconds = timeSpent % 60;

        // Hide quiz interface and show results
        const quizInterface = document.getElementById('quizInterface');
        const quizResults = document.getElementById('quizResults');
        
        if (quizInterface && quizResults) {
            quizInterface.classList.add('hidden');
            quizResults.classList.remove('hidden');
        }

        // Update results
        const finalScore = document.getElementById('finalScore');
        const correctAnswersElement = document.getElementById('correctAnswers');
        const timeSpentElement = document.getElementById('timeSpent');
        
        if (finalScore) finalScore.textContent = `${score}%`;
        if (correctAnswersElement) correctAnswersElement.textContent = `${correctAnswers}/${totalQuestions}`;
        if (timeSpentElement) timeSpentElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    resetQuiz() {
        const quizResults = document.getElementById('quizResults');
        const quizSelection = document.getElementById('quizSelection');
        
        if (quizResults && quizSelection) {
            quizResults.classList.add('hidden');
            quizSelection.classList.remove('hidden');
        }
        
        this.currentQuiz = null;
        this.currentQuizQuestion = 0;
        this.quizAnswers = [];
    }

    startQuizTimer() {
        const duration = 10 * 60; // 10 minutes in seconds
        let timeLeft = duration;
        
        const timer = setInterval(() => {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            
            const timerElement = document.getElementById('quizTimer');
            if (timerElement) {
                timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            }
            
            if (timeLeft <= 0) {
                clearInterval(timer);
                this.finishQuiz();
            }
            
            timeLeft--;
        }, 1000);
    }

    // Flashcard functionality
    initializeFlashcards() {
        this.studySessionCards = [...this.appData.flashcards];
        this.currentFlashcard = 0;
        this.updateFlashcard();
    }

    updateFlashcard() {
        if (this.currentFlashcard >= this.studySessionCards.length) {
            this.showStudyComplete();
            return;
        }

        const card = this.studySessionCards[this.currentFlashcard];
        const frontElement = document.getElementById('flashcardFront');
        const backElement = document.getElementById('flashcardBack');
        const counterElement = document.getElementById('cardCounter');
        const progressElement = document.getElementById('flashcardProgress');

        if (frontElement) frontElement.textContent = card.front;
        if (backElement) backElement.textContent = card.back;
        if (counterElement) {
            counterElement.textContent = `${this.currentFlashcard + 1} / ${this.studySessionCards.length}`;
        }
        if (progressElement) {
            progressElement.style.width = `${((this.currentFlashcard + 1) / this.studySessionCards.length) * 100}%`;
        }

        // Reset card state
        this.flashcardFlipped = false;
        const flashcard = document.getElementById('flashcard');
        const flashcardFront = document.querySelector('.flashcard-front');
        const flashcardBack = document.querySelector('.flashcard-back');
        
        if (flashcard) flashcard.classList.remove('flipped');
        if (flashcardFront) flashcardFront.classList.add('active');
        if (flashcardBack) flashcardBack.classList.remove('active');
    }

    flipFlashcard() {
        if (!this.flashcardFlipped) {
            const flashcard = document.getElementById('flashcard');
            const flashcardFront = document.querySelector('.flashcard-front');
            const flashcardBack = document.querySelector('.flashcard-back');
            
            if (flashcard) flashcard.classList.add('flipped');
            if (flashcardFront) flashcardFront.classList.remove('active');
            if (flashcardBack) flashcardBack.classList.add('active');
            
            this.flashcardFlipped = true;
        }
    }

    rateFlashcard(difficulty) {
        // Simulate spaced repetition algorithm
        const card = this.studySessionCards[this.currentFlashcard];
        card.review_count++;
        
        // Update success rate based on difficulty
        if (difficulty === 'easy') {
            card.success_rate = Math.min(100, card.success_rate + 5);
        } else if (difficulty === 'hard') {
            card.success_rate = Math.max(0, card.success_rate - 5);
        }

        this.currentFlashcard++;
        this.updateFlashcard();
    }

    showStudyComplete() {
        const flashcardInterface = document.getElementById('flashcardInterface');
        const studyComplete = document.getElementById('studyComplete');
        const sessionCards = document.getElementById('sessionCards');
        
        if (flashcardInterface) flashcardInterface.classList.add('hidden');
        if (studyComplete) studyComplete.classList.remove('hidden');
        if (sessionCards) sessionCards.textContent = this.studySessionCards.length;
    }

    restartFlashcardStudy() {
        const studyComplete = document.getElementById('studyComplete');
        const flashcardInterface = document.getElementById('flashcardInterface');
        
        if (studyComplete) studyComplete.classList.add('hidden');
        if (flashcardInterface) flashcardInterface.classList.remove('hidden');
        
        this.initializeFlashcards();
    }

    // Progress Charts
    initializeCharts() {
        this.createDailyChart();
        this.createSubjectChart();
    }

    createDailyChart() {
        const ctx = document.getElementById('dailyChart');
        if (!ctx || this.dailyChartInstance) return;

        const dailyData = this.appData.study_analytics.daily_stats;
        
        this.dailyChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dailyData.map(day => {
                    const date = new Date(day.date);
                    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                }),
                datasets: [{
                    label: 'Study Minutes',
                    data: dailyData.map(day => day.minutes),
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'Accuracy %',
                    data: dailyData.map(day => day.accuracy),
                    borderColor: '#FFC185',
                    backgroundColor: 'rgba(255, 193, 133, 0.1)',
                    fill: false,
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        position: 'left'
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        grid: {
                            drawOnChartArea: false
                        },
                        min: 0,
                        max: 100
                    }
                },
                plugins: {
                    legend: {
                        position: 'top'
                    }
                }
            }
        });
    }

    createSubjectChart() {
        const ctx = document.getElementById('subjectChart');
        if (!ctx || this.subjectChartInstance) return;

        const subjectData = this.appData.study_analytics.subject_performance;
        
        this.subjectChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: subjectData.map(subject => subject.subject),
                datasets: [{
                    data: subjectData.map(subject => subject.mastery),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // AI Tutor functionality
    sendTutorMessage() {
        const input = document.getElementById('chatInput');
        if (!input) return;
        
        const message = input.value.trim();
        if (!message) return;

        // Add user message
        this.addChatMessage(message, 'user');
        input.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate AI response
        setTimeout(() => {
            this.hideTypingIndicator();
            this.generateTutorResponse(message);
        }, 1500);
    }

    addChatMessage(message, sender) {
        const messagesContainer = document.getElementById('chatMessages');
        if (!messagesContainer) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'user' ? '👤' : '🤖';

        const content = document.createElement('div');
        content.className = 'message-content';
        const p = document.createElement('p');
        p.textContent = message;
        content.appendChild(p);

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        messagesContainer.appendChild(messageDiv);

        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatMessages');
        if (!messagesContainer) return;
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message tutor-message typing-message';
        typingDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTypingIndicator() {
        const typingMessage = document.querySelector('.typing-message');
        if (typingMessage) {
            typingMessage.remove();
        }
    }

    generateTutorResponse(userMessage) {
        // Simple response matching
        let response = "I understand your question. Let me help you with that concept. Based on your study materials, here's what I can explain...";
        
        // Check for specific topics
        if (userMessage.toLowerCase().includes('newton')) {
            response = "Newton's laws are fundamental principles in physics. The First Law deals with inertia, the Second Law relates force to acceleration (F=ma), and the Third Law states that every action has an equal and opposite reaction. Would you like me to explain any specific law in more detail?";
        } else if (userMessage.toLowerCase().includes('trigonometry') || userMessage.includes('त्रिकोणमिति')) {
            response = "Trigonometry deals with the relationships between angles and sides in triangles. The basic ratios are sine (opposite/hypotenuse), cosine (adjacent/hypotenuse), and tangent (opposite/adjacent). These ratios help us solve problems involving triangles and periodic phenomena.";
        } else if (userMessage.toLowerCase().includes('acid') || userMessage.toLowerCase().includes('base')) {
            response = "Acids and bases are important chemical concepts. Acids are substances that donate protons (H+) and have a pH less than 7, while bases accept protons and have a pH greater than 7. When acids and bases react, they undergo neutralization reactions to form salts and water.";
        }

        this.addChatMessage(response, 'tutor');
    }

    // Upload functionality
    simulateFileUpload() {
        const uploadArea = document.getElementById('uploadArea');
        if (!uploadArea) return;
        
        uploadArea.classList.add('loading');
        const titleElement = uploadArea.querySelector('h3');
        if (titleElement) {
            titleElement.textContent = 'Processing your file...';
        }
        
        setTimeout(() => {
            uploadArea.classList.remove('loading');
            if (titleElement) {
                titleElement.textContent = 'File uploaded successfully!';
            }
            
            setTimeout(() => {
                if (titleElement) {
                    titleElement.textContent = 'Drag & Drop Files Here';
                }
            }, 2000);
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing StudyGenie application...');
    window.studyGenie = new StudyGenie();
});