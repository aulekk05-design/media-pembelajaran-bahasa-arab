
function showSection(id) {
    const section = document.getElementById(id);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

// Fitur audio pelafalan Bahasa Arab
function speak(text) {
    if (!("speechSynthesis" in window)) {
        alert("Browser belum mendukung fitur audio.");
        return;
    }

    window.speechSynthesis.cancel();

    const audio = new SpeechSynthesisUtterance(text);
    audio.lang = "ar-SA";
    audio.rate = 0.8;
    audio.pitch = 1;

    window.speechSynthesis.speak(audio);
}

// Fitur evaluasi otomatis
document.getElementById("quizForm").addEventListener(
    "submit",
    function(event) {
        event.preventDefault();

        const answers = {
            q1: "b",
            q2: "a",
            q3: "c",
            q4: "b",
            q5: "a"
        };

        let score = 0;
        let unanswered = [];

        for (let question in answers) {
            const selected = document.querySelector(
                `input[name="${question}"]:checked`
            );

            if (!selected) {
                unanswered.push(question);
            } else if (selected.value === answers[question]) {
                score++;
            }
        }

        if (unanswered.length > 0) {
            alert("Silakan jawab semua pertanyaan terlebih dahulu!");
            return;
        }

        const finalScore = score * 20;
        const result = document.getElementById("result");

        result.style.background = "#f5f0e6";
        result.innerHTML = `
            <h2>نَتِيْجَةُ الِاخْتِبَارِ</h2>
            <h1>${finalScore}</h1>
            <p>Jawaban benar: ${score} dari 5 soal.</p>
            <p>${
                finalScore >= 80
                ? "مُمْتَازٌ! Sangat baik!"
                : finalScore >= 60
                ? "جَيِّدٌ! Terus berlatih!"
                : "حَاوِلْ مَرَّةً أُخْرَى! Ayo belajar lagi!"
            }</p>
            <button onclick="location.reload()">
                ULANGI PEMBELAJARAN
            </button>
        `;

        result.scrollIntoView({ behavior: "smooth" });
    }
);

function speakArabic(text) {
    // Hentikan suara sebelumnya
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Atur bahasa Arab
    utterance.lang = "ar-SA";
    utterance.rate = 0.8;
    utterance.pitch = 1;

    // Putar suara
    window.speechSynthesis.speak(utterance);
}

// ==========================================
// ARABIC LEARNING CHALLENGE
// ==========================================

// Daftar kosakata tema المدرسة
const recallVocabulary = [
    { arabic: "مَدْرَسَةٌ", meaning: "Sekolah" },
    { arabic: "فَصْلٌ", meaning: "Kelas" },
    { arabic: "كِتَابٌ", meaning: "Buku" },
    { arabic: "قَلَمٌ", meaning: "Pulpen" },
    { arabic: "مُدَرِّسٌ", meaning: "Guru" },
    { arabic: "طَالِبٌ", meaning: "Siswa" },
    { arabic: "سَبُّورَةٌ", meaning: "Papan tulis" },
    { arabic: "مَكْتَبَةٌ", meaning: "Perpustakaan" }
];

let recallIndex = 0;

// Active Recall
function revealAnswer() {
    const answer = document.getElementById("recallAnswer");

    if (answer) {
        answer.textContent = recallVocabulary[recallIndex].meaning;
    }
}

function nextRecall() {
    recallIndex = (recallIndex + 1) % recallVocabulary.length;

    document.getElementById("recallWord").textContent =
        recallVocabulary[recallIndex].arabic;

    document.getElementById("recallAnswer").textContent = "?";
}

// ==========================================
// DATA PROGRESS
// ==========================================

let learningProgress = JSON.parse(
    localStorage.getItem("arabicLearningProgress")
) || {
    points: 0,
    completed: 0,
    correct: 0
};

function saveLearningProgress() {
    localStorage.setItem(
        "arabicLearningProgress",
        JSON.stringify(learningProgress)
    );

    updateLearningProgress();
}

function updateLearningProgress() {
    document.getElementById("totalPoints").textContent =
        learningProgress.points;

    document.getElementById("completedChallenges").textContent =
        learningProgress.completed;

    document.getElementById("correctAnswers").textContent =
        learningProgress.correct;

    const message = document.getElementById("learningMessage");

    if (learningProgress.completed === 0) {
        message.textContent = "Ayo mulai perjalanan belajar Bahasa Arab!";
    } else if (learningProgress.points >= 80) {
        message.textContent = "Luar biasa! Terus pertahankan prestasimu!";
    } else {
        message.textContent = "Bagus! Terus berlatih agar semakin mahir!";
    }
}

// ==========================================
// CHALLENGE QUESTIONS
// ==========================================

const challengeQuestions = [
    {
        question: "Apa arti dari كِتَابٌ?",
        options: ["Buku", "Meja", "Guru", "Kelas"],
        answer: "Buku"
    },
    {
        question: "Bahasa Arab dari 'Sekolah' adalah ...",
        options: ["قَلَمٌ", "مَدْرَسَةٌ", "طَالِبٌ", "فَصْلٌ"],
        answer: "مَدْرَسَةٌ"
    },
    {
        question: "Apa arti dari مُدَرِّسٌ?",
        options: ["Siswa", "Buku", "Guru", "Papan tulis"],
        answer: "Guru"
    },
    {
        question: "Bahasa Arab dari 'Pulpen' adalah ...",
        options: ["كِتَابٌ", "قَلَمٌ", "مَكْتَبَةٌ", "فَصْلٌ"],
        answer: "قَلَمٌ"
    },
    {
        question: "Apa arti dari مَكْتَبَةٌ?",
        options: ["Kelas", "Sekolah", "Perpustakaan", "Guru"],
        answer: "Perpustakaan"
    },
    {
        question: "Bahasa Arab dari 'Siswa' adalah ...",
        options: ["طَالِبٌ", "مُدَرِّسٌ", "قَلَمٌ", "كِتَابٌ"],
        answer: "طَالِبٌ"
    },
    {
        question: "Apa arti dari سَبُّورَةٌ?",
        options: ["Buku", "Papan tulis", "Meja", "Sekolah"],
        answer: "Papan tulis"
    }
];

let activeQuestions = [];
let currentQuestion = 0;
let challengeScore = 0;
let questionAnswered = false;

// Acak urutan soal
function shuffleArray(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

// Mulai Challenge
function startChallenge() {
    activeQuestions = shuffleArray(challengeQuestions).slice(0, 5);
    currentQuestion = 0;
    challengeScore = 0;

    document.getElementById("challengeFeedback").textContent = "";

    showChallengeQuestion();
}

// Tampilkan soal
function showChallengeQuestion() {
    const question = activeQuestions[currentQuestion];

    questionAnswered = false;

    document.getElementById("challengeQuestion").textContent =
        "Soal " + (currentQuestion + 1) + " dari 5: " + question.question;

    document.getElementById("challengeFeedback").textContent = "";

    const optionsContainer = document.getElementById("challengeOptions");
    optionsContainer.innerHTML = "";

    const shuffledOptions = shuffleArray(question.options);

    shuffledOptions.forEach(function(option) {
        const button = document.createElement("button");

        button.textContent = option;

        button.onclick = function() {
            checkChallengeAnswer(option, button);
        };

        optionsContainer.appendChild(button);
    });
}

// Periksa jawaban
function checkChallengeAnswer(selected, button) {
    if (questionAnswered) return;

    questionAnswered = true;

    const correctAnswer = activeQuestions[currentQuestion].answer;
    const feedback = document.getElementById("challengeFeedback");

    const buttons = document.querySelectorAll("#challengeOptions button");

    buttons.forEach(function(item) {
        item.disabled = true;

        if (item.textContent === correctAnswer) {
            item.style.background = "#c5dfb5";
        }
    });

    if (selected === correctAnswer) {
        challengeScore += 20;
        learningProgress.points += 20;
        learningProgress.correct++;

        feedback.textContent = "Benar! ممتاز! +20 poin";
        feedback.style.color = "green";
    } else {
        feedback.textContent =
            "Belum tepat. Jawaban yang benar: " + correctAnswer;

        feedback.style.color = "#a33";
    }

    saveLearningProgress();

    const nextButton = document.createElement("button");

    nextButton.textContent =
        currentQuestion === 4 ? "Lihat Hasil" : "Soal Berikutnya";

    nextButton.onclick = nextChallengeQuestion;

    document.getElementById("challengeOptions").appendChild(nextButton);
}

// Lanjut soal
function nextChallengeQuestion() {
    currentQuestion++;

    if (currentQuestion < 5) {
        showChallengeQuestion();
    } else {
        finishChallenge();
    }
}

// Hasil akhir
function finishChallenge() {
    learningProgress.completed++;

    saveLearningProgress();

    document.getElementById("challengeQuestion").textContent =
        "Challenge Selesai! 🎉";

    document.getElementById("challengeOptions").innerHTML = "";

    document.getElementById("challengeFeedback").textContent =
        "Skor kamu: " + challengeScore + " dari 100 poin. " +
        "Terus semangat belajar Bahasa Arab!";

    const restartButton = document.createElement("button");

    restartButton.textContent = "Main Lagi";

    restartButton.onclick = startChallenge;

    document.getElementById("challengeOptions").appendChild(restartButton);
}

// Tampilkan progress ketika halaman dibuka
updateLearningProgress();
