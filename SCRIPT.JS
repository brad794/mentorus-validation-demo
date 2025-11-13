// --- 1. DATA SETUP ---

// Full list of 16 comparison pairs (Question # is the key)
const COMPARISON_PAIRS = {
    1: { A: "Mathematical Problem Solving", B: "Investigative Research/Inquiry" },
    2: { A: "Detailed Report Writing", B: "Aesthetic Design/Art" },
    3: { A: "Manual Dexterity/Tool Use", B: "Anatomy/Biology Knowledge" },
    4: { A: "Physics/Technical Analysis", B: "Financial/Budget Management" },
    5: { A: "Rule Following/Consistency", B: "Adaptability/Plan Change" },
    6: { A: "Solitary Work/Independence", B: "Teamwork/Collaboration" },
    7: { A: "Selling/Influencing Others", B: "Teaching/Training Others" },
    8: { A: "Quality/Perfection Focus", B: "Speed/Deadline Focus" },
    9: { A: "Idea Generation/Imagination", B: "Fact Checking/Pattern Finding" },
    10: { A: "Customer Stress Management", B: "Data Stress Management" },
    11: { A: "Practical/Experiential Learning", B: "Reading/Close Study Learning", category: "Learning Style" },
    12: { A: "Taking Charge/Directing", B: "Team Player/Following Instructions" },
    13: { A: "Keyword/Source Research", B: "Demonstration/Visual Learning" },
    14: { A: "Detail Correction/Quality Check", B: "Quick Thinking/Rapid Response" },
    15: { A: "Tech/System Literacy", B: "Contract/Agreement Literacy" },
    16: { A: "Small/Immediate Project Focus", B: "Large/Long-Term Project Focus" }
};

// FACTOR 2: Multiple Choice Validation Quizzes (Updated for Student Relevance)
const VALIDATION_QUIZZES = {
    "Mathematical Problem Solving": {
        word: "Mathematical Problem Solving",
        question: "Which option best shows how 'Mathematical Problem Solving' is used in a typical workplace setting?",
        options: [
            { text: "Using formulas or quantitative data to figure out the most efficient way to complete a task.", correct: true },
            { text: "Having a good memory for remembering client names and phone numbers.", correct: false },
            { text: "Writing clear, persuasive emails and reports to managers.", correct: false }
        ]
    },
    "Practical/Experiential Learning": {
        word: "Practical/Experiential Learning",
        question: "Which statement accurately describes someone who relies on 'Practical/Experiential Learning'?",
        options: [
            { text: "They prefer to read all the instructions before starting any new project.", correct: false },
            { text: "They learn best by immediately doing the task, even if they make mistakes at first.", correct: true },
            { text: "They need a college degree to understand a new concept.", correct: false }
        ]
    },
    "Quality/Perfection Focus": {
        word: "Quality/Perfection Focus",
        question: "What is the biggest potential drawback of relying heavily on a 'Quality/Perfection Focus' in a job?",
        options: [
            { text: "They might miss deadlines because they spend too much time on details.", correct: true },
            { text: "They usually struggle when following safety guidelines.", correct: false },
            { text: "They are rarely motivated to finish a project.", correct: false }
        ]
    },
    "Investigative Research/Inquiry": {
        word: "Investigative Research/Inquiry",
        question: "In a professional setting, what does 'Investigative Research' primarily involve?",
        options: [
            { text: "Waiting for information to be delivered by a supervisor.", correct: false },
            { text: "Systematically asking questions and searching databases/sources for missing facts or solutions.", correct: true },
            { text: "Using negotiation skills to influence a group's decision.", correct: false }
        ]
    },
    "Financial/Budget Management": {
        word: "Financial/Budget Management",
        question: "What is the main goal of managing a 'Financial/Budget'?",
        options: [
            { text: "Earning the highest possible salary every year.", correct: false },
            { text: "Understanding how money is allocated and ensuring expenses do not exceed available funds.", correct: true },
            { text: "Tracking inventory and product shipping dates.", correct: false }
        ]
    }
};


// --- 2. STATE VARIABLES ---
let selectedSkills = [];
let top5Skills = [];
let currentValidationIndex = 0;

// --- 3. UI INITIALIZATION (Renders all 16 questions) ---

function renderAssessmentQuestions() {
    let html = '';
    for (const [key, pair] of Object.entries(COMPARISON_PAIRS)) {
        html += `
            <div class="question-block" id="q-${key}">
                <h4>Comparison Set #${key}</h4>
                <div class="option-group">
                    <label class="option-label">
                        <input type="radio" name="q-${key}" value="${pair.A}" required> ${pair.A}
                    </label>
                    <label class="option-label">
                        <input type="radio" name="q-${key}" value="${pair.B}"> ${pair.B}
                    </label>
                </div>
            </div>
        `;
    }
    document.getElementById('questions-list').innerHTML = html;
}

// --- 4. ASSESSMENT PROCESSING (Processes all 16, then simulates Top 5) ---

function processAssessment() {
    selectedSkills = [];
    let completed = true;

    // Check if all 16 questions were answered (Stage 1 Compliance Check)
    for (let i = 1; i <= 16; i++) {
        const selected = document.querySelector(`input[name="q-${i}"]:checked`);
        if (!selected) {
            completed = false;
            break;
        }
        selectedSkills.push(selected.value);
    }

    if (!completed) {
        alert("Validation Failed! Please answer all 16 comparison sets before submitting.");
        return;
    }
    
    // Stage 2: Simulate the elimination down to Top 5 
    // Uses the first 5 selected skills that have quiz data defined.
    top5Skills = [
        "Practical/Experiential Learning", 
        "Mathematical Problem Solving", 
        "Quality/Perfection Focus", 
        "Investigative Research/Inquiry", 
        "Financial/Budget Management"
    ]; 
    
    // Step 2: Transition to Validation Stage
    document.getElementById('assessment-container').style.display = 'none';
    document.getElementById('validation-container').style.display = 'block';
    currentValidationIndex = 0;
    renderValidationQuiz();
}

// --- 5. VALIDATION QUIZ FLOW ---

function renderValidationQuiz() {
    if (currentValidationIndex >= top5Skills.length) {
        showResults();
        return;
    }

    const skill = top5Skills[currentValidationIndex];
    const quizData = VALIDATION_QUIZZES[skill]; 

    if (!quizData) {
        // If a specific quiz isn't defined, skip it for the demo flow.
        currentValidationIndex++;
        renderValidationQuiz();
        return;
    }
    
    let quizOptionsHtml = '';
    quizData.options.forEach((option, index) => {
        quizOptionsHtml += `
            <div class="quiz-option">
                <label>
                    <input type="radio" name="quiz-answer" value="${option.text}" data-correct="${option.correct}">
                    ${option.text}
                </label>
            </div>
        `;
    });

    const html = `
        <h3>Skill #${currentValidationIndex + 1}: **${skill}**</h3>
        
        <div class="prompt-group">
            <h4>FACTOR 1: BEING TRUE TO YOURSELF (Real-Life Context)</h4>
            <p>Describe an example of how this skill comes up in your life *today* to confirm your selection:</p>
            <textarea id="factor1-response" rows="3" placeholder="This skill is part of my life today because..."></textarea>
        </div>

        <div class="prompt-group">
            <h4>FACTOR 2: DEFINITION & APPLICATION QUIZ (Multiple Choice)</h4>
            <p><strong>Question:</strong> ${quizData.question}</p>
            ${quizOptionsHtml}
        </div>
    `;

    document.getElementById('validation-content').innerHTML = html;
    document.getElementById('validate-button').disabled = false;
    document.getElementById('status-message').innerHTML = `Validating skill **${currentValidationIndex + 1} of 5**.`;
}

function validateSkill() {
    const factor1Response = document.getElementById('factor1-response').value.trim();
    const selectedQuizOption = document.querySelector('input[name="quiz-answer"]:checked');
    
    // Check 1: Ensure Factor 1 (Self-Truth) is answered
    if (factor1Response === "") {
        alert("Validation Failed! Please articulate a real-life example (Factor 1) to proceed.");
        return;
    }

    // Check 2: Ensure Factor 2 (Quiz) is answered
    if (!selectedQuizOption) {
        alert("Validation Failed! Please answer the multiple-choice question (Factor 2) to proceed.");
        return;
    }

    // Check 3: Quiz Accuracy (Factor 2 Validation)
    const isCorrect = selectedQuizOption.dataset.correct === 'true';
    if (!isCorrect) {
        alert("Validation Failed! That answer is incorrect. Please pause and research the definition to ensure you truly understand this skill before proceeding.");
        return;
    }

    // If both factors pass validation:
    currentValidationIndex++;
    renderValidationQuiz();
}

// --- 6. RESULT DISPLAY ---

function showResults() {
    const finalSkillsList = top5Skills.join(', ');
    
    // Find Learning Style from the simulated selection
    const learningStyle = top5Skills.find(skill => skill === "Practical/Experiential Learning" || skill === "Reading/Close Study Learning");

    document.getElementById('validation-container').style.display = 'none';
    document.getElementById('result-container').style.display = 'block';
    
    document.getElementById('final-skills').textContent = finalSkillsList;
    document.getElementById('learning-style').textContent = learningStyle || 'N/A';
    document.getElementById('status-message').style.display = 'none';
}

// --- INITIAL START ---
document.addEventListener('DOMContentLoaded', renderAssessmentQuestions);