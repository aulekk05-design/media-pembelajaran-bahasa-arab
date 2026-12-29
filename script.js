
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
