const quizData = [
    {
        question: "Apa langkah pertama yang paling tepat saat menerima pesan berantai berisi hadiah uang tunai?",
        options: [
            "Langsung mengklik tautan yang diberikan",
            "Membagikannya ke semua grup keluarga",
            "Memeriksa kebenaran informasi dan tidak mengklik tautan mencurigakan",
            "Memasukkan data rekening agar hadiah cepat cair"
        ],
        answer: 2
    },
    {
        question: "Manakah contoh penerapan Digital Ethics (Etika Digital) yang benar?",
        options: [
            "Menggunakan kata-kata sopan saat berkomentar di media sosial",
            "Mengunggah foto orang lain tanpa izin untuk dijadikan bahan lelucon",
            "Menyebarkan rumor agar akun menjadi viral",
            "Menggunakan kata sandi yang sama untuk semua akun"
        ],
        answer: 0
    },
    {
        question: "Mengapa kita perlu mengaktifkan Two-Factor Authentication (2FA)?",
        options: [
            "Agar koneksi internet menjadi lebih cepat",
            "Memberikan lapisan keamanan tambahan selain kata sandi",
            "Supaya kuota internet lebih hemat",
            "Agar akun media sosial otomatis terverifikasi centang biru"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

const questionArea = document.getElementById("question-area");
const resultArea = document.getElementById("result-area");
const progressText = document.getElementById("progress-text");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const scoreText = document.getElementById("score-text");
const feedbackText = document.getElementById("feedback-text");

function loadQuestion() {
    const data = quizData[currentQuestion];
    progressText.textContent = `Pertanyaan ${currentQuestion + 1} dari ${quizData.length}`;
    questionText.textContent = data.question;
    optionsContainer.innerHTML = "";

    data.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    if (selectedIndex === quizData[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionArea.classList.add("hidden");
    resultArea.classList.remove("hidden");

    const percentage = Math.round((score / quizData.length) * 100);
    scoreText.textContent = `Skor Kamu: ${score} / ${quizData.length} (${percentage}%)`;

    if (score === quizData.length) {
        feedbackText.textContent = "Luar biasa! Kamu sudah sangat memahami dasar-dasar literasi digital.";
    } else if (score >= 1) {
        feedbackText.textContent = "Bagus! Terus tingkatkan kewaspadaan dan kebiasaan positifmu di dunia digital.";
    } else {
        feedbackText.textContent = "Jangan menyerah! Yuk baca kembali materi di atas dan coba kuisnya lagi.";
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultArea.classList.add("hidden");
    questionArea.classList.remove("hidden");
    loadQuestion();
}

// Jalankan kuis saat halaman selesai dimuat
loadQuestion();
