let currentQuestion = 0;
let score = 0;
let user = null;
let questions = []; // Database se ayenge

// 1. Auth State Listener
auth.onAuthStateChanged(async (u) => {
    if (u) {
        user = u;
        console.log("Logged in:", user.email);
        await fetchQuestions(); // Pehlay questions load karem
        checkProgress();        // Phir saved progress check karein
    } else {
        if (!window.location.href.includes("login.html") && !window.location.href.includes("index.html")) {
            window.location.href = "login.html";
        }
    }
});

// 2. Fetch Questions from Realtime Database
async function fetchQuestions() {
    try {
        const snapshot = await db.ref("questions").once("value");
        const data = snapshot.val();
        if (data) {
            // Data array format me ho ya object format me, handle kar lega
            questions = Array.isArray(data) ? data : Object.values(data);
            console.log("Questions successfully loaded from Database.");
        } else {
            console.error("Database me koi questions nahi mile! Pehlay data upload karein.");
            document.getElementById("question-container").innerHTML = `
                <div style="text-align: center; color: #e74c3c;">
                    <h3>Questions not found!</h3>
                    <p>Please upload your data to Firebase first.</p>
                </div>`;
        }
    } catch (error) {
        console.error("Error fetching questions:", error);
    }
}

// 3. Check saved progress in Realtime DB
async function checkProgress() {
    try {
        const snapshot = await db.ref(`users/${user.uid}/progress`).once("value");
        const progress = snapshot.val();
        if (progress) {
            currentQuestion = progress.currentQuestion || 0;
            score = progress.score || 0;
            console.log("Resuming progress from Question:", currentQuestion + 1);
        }
        loadQuestion();
    } catch (err) {
        console.error("Progress error:", err);
        loadQuestion();
    }
}

// 4. Save current progress to Realtime DB
async function saveProgress() {
    if (user && currentQuestion < questions.length) {
        try {
            await db.ref(`users/${user.uid}/progress`).set({
                currentQuestion: currentQuestion,
                score: score
            });
        } catch (err) {
            console.error("Save progress error:", err);
        }
    }
}

// 5. Clear progress
async function clearProgress() {
    if (user) {
        await db.ref(`users/${user.uid}/progress`).remove();
    }
}

// 6. Load Question UI
function loadQuestion() {
    const container = document.getElementById("question-container");
    if (!container || questions.length === 0) return;
    container.innerHTML = "";

    const q = questions[currentQuestion];
    if (!q) {
        showResults();
        return;
    }

    const h2 = document.createElement("h2");
    h2.innerText = q.question;
    container.appendChild(h2);

    const optionsDiv = document.createElement("div");
    optionsDiv.style.display = "flex";
    optionsDiv.style.flexDirection = "column";
    optionsDiv.style.gap = "10px";
    optionsDiv.style.width = "100%";

    q.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => selectAnswer(index);
        optionsDiv.appendChild(btn);
    });
    container.appendChild(optionsDiv);
}

// 7. Handle Answer selection
function selectAnswer(index) {
    const buttons = document.querySelectorAll("#question-container button");
    const correctIndex = questions[currentQuestion].answer;

    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === correctIndex) {
            btn.style.background = "#2ecc71";
            btn.style.color = "white";
        } else if (i === index) {
            btn.style.background = "#e74c3c";
            btn.style.color = "white";
        }
    });

    if (index === correctIndex) score++;
    currentQuestion++;

    saveProgress(); // Sync progress to database

    setTimeout(() => {
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResults();
            saveResult();
            clearProgress();
        }
    }, 1000);
}

// 8. Result Display
function showResults() {
    const container = document.getElementById("question-container");
    if (container) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px 0;">
                <h3 style="font-size: 40px; color: blueviolet; margin-bottom: 20px;">Quiz Completed!</h3>
                <p style="font-size: 24px; margin-bottom: 30px;">Your score: <b>${score} / ${questions.length}</b></p>
                <button onclick="restartQuiz()" style="width: auto; padding: 12px 30px; background: #3498db; color: white; border: none; border-radius: 8px; cursor: pointer;">Restart Quiz</button>
            </div>
        `;
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    clearProgress();
    loadQuestion();
}

async function saveResult() {
    if (!user) return;
    try {
        await db.ref("results").push({
            uid: user.uid,
            email: user.email,
            score: score,
            total: questions.length,
            time: new Date().toISOString()
        });
    } catch (error) {
        console.error("Result save error:", error);
    }
}

function logout() {
    auth.signOut().then(() => window.location.href = "login.html");
}