
// ===================================
// ASRAMA SEHAT - JAVASCRIPT
// ===================================

// 1. MENU NAVIGASI
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// 2. KUIS EDUKASI
const questions = [
    {
        question: "Apa penyebab penyakit cacar air?",
        answers: [
            "Bakteri",
            "Virus Varicella-zoster",
            "Kekurangan vitamin",
            "Debu"
        ],
        correct: 1,
        explanation: "Cacar air disebabkan oleh virus Varicella-zoster."
    },
    {
        question: "Bagaimana cacar air dapat menular?",
        answers: [
            "Melalui kontak dekat dan udara dari orang yang terinfeksi",
            "Melalui suara",
            "Melalui cahaya matahari",
            "Melalui membaca buku"
        ],
        correct: 0,
        explanation: "Cacar air dapat menyebar melalui udara dan kontak dengan cairan lepuhan."
    },
    {
        question: "Apa yang sebaiknya dilakukan ketika mengalami gejala?",
        answers: [
            "Diam saja",
            "Berbagi handuk",
            "Melapor kepada pembina dan meminta pemeriksaan",
            "Tetap beraktivitas bersama teman"
        ],
        correct: 2,
        explanation: "Segera beri tahu pembina dan minta pemeriksaan tenaga kesehatan."
    },
    {
        question: "Mengapa tidak boleh berbagi barang pribadi?",
        answers: [
            "Agar terlihat berbeda",
            "Untuk membantu mengurangi risiko penularan",
            "Agar barang lebih awet",
            "Tidak ada alasan"
        ],
        correct: 1,
        explanation: "Barang pribadi sebaiknya tidak digunakan bersama."
    },
    {
        question: "Apa salah satu cara mencegah cacar air?",
        answers: [
            "Tidak mencuci tangan",
            "Mengabaikan kebersihan",
            "Menjaga kebersihan dan vaksinasi sesuai anjuran",
            "Menggunakan handuk bersama"
        ],
        correct: 2,
        explanation: "Menjaga kebersihan dan vaksinasi merupakan langkah pencegahan."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("quizFeedback");
const nextButton = document.getElementById("nextQuestion");
const scoreElement = document.getElementById("quizScore");

function showQuestion() {
    answered = false;
    nextButton.hidden = true;
    feedbackElement.textContent = "";

    const data = questions[currentQuestion];

    questionElement.textContent =
        `${currentQuestion + 1}. ${data.question}`;

    answersElement.innerHTML = "";

    data.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(index, selectedButton) {
    if (answered) return;

    answered = true;

    const data = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === data.correct) {
            button.classList.add("correct");
        }
    });

    if (index === data.correct) {
        score++;
        feedbackElement.textContent =
            "Benar! " + data.explanation;
    } else {
        selectedButton.classList.add("wrong");
        feedbackElement.textContent =
            "Belum tepat. " + data.explanation;
    }

    nextButton.hidden = false;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Lihat Hasil"
            : "Soal Berikutnya →";
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.textContent = "Kuis Selesai! 🎉";
    answersElement.innerHTML = "";

    feedbackElement.textContent =
        "Terima kasih telah belajar bersama Asrama Sehat.";

    scoreElement.textContent =
        `Nilai kamu: ${score} dari ${questions.length} jawaban benar.`;

    nextButton.textContent = "Ulangi Kuis";

    nextButton.onclick = () => {
        currentQuestion = 0;
        score = 0;
        scoreElement.textContent = "";
        nextButton.onclick = null;
        showQuestion();
    };
}

showQuestion();

// 3. CHATBOT SIMULASI
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(message, type) {
    const div = document.createElement("div");

    div.className = type;
    div.textContent = message;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function chatbotResponse(message) {
    const text = message.toLowerCase();

    if (text.includes("gejala")) {
        return "Gejala umum cacar air meliputi demam, lelah, dan ruam kulit berupa bintik atau lepuhan.";
    }

    if (text.includes("cegah") || text.includes("pencegahan")) {
        return "Pencegahan meliputi vaksinasi sesuai anjuran, menjaga kebersihan, tidak berbagi barang pribadi, dan menghindari kontak dengan orang yang terinfeksi.";
    }

    if (text.includes("menular") || text.includes("penularan")) {
        return "Cacar air dapat menular melalui udara dan kontak dengan cairan lepuhan. Mintalah arahan tenaga kesehatan jika ada kasus di asrama.";
    }

    if (text.includes("obat") || text.includes("sembuh")) {
        return "Penanganan cacar air perlu disesuaikan dengan kondisi pasien. Konsultasikan kepada tenaga kesehatan dan jangan menggunakan obat tanpa arahan yang tepat.";
    }

    if (text.includes("vaksin")) {
        return "Vaksin varisela dapat membantu mencegah cacar air. Konsultasikan kebutuhan dan jadwal vaksinasi dengan tenaga kesehatan.";
    }

    if (text.includes("asrama")) {
        return "Jika terdapat siswa yang mengalami gejala, segera hubungi pembina asrama dan petugas kesehatan agar mendapatkan penanganan yang sesuai.";
    }

    return "Maaf, informasi tersebut belum tersedia dalam simulasi ini. Silakan tanyakan tentang gejala, pencegahan, penularan, atau vaksinasi.";
}

chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    addMessage(message, "user-message");

    chatInput.value = "";

    const response = chatbotResponse(message);

    setTimeout(() => {
        addMessage(response, "bot-message");
    }, 400);
});

// 4. FORMULIR DEMO
const reportForm = document.getElementById("reportForm");
const reportResult = document.getElementById("reportResult");

reportForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const category = document.getElementById("category").value;
    const message = document.getElementById("message").value.trim();

    if (!category || !message) return;

    reportResult.textContent =
        "Berhasil! Uji formulir selesai. Data tidak dikirim atau disimpan.";

    reportResult.style.color = "#168b83";

    reportForm.reset();
});

// 5. TOMBOL KEMBALI KE ATAS
const topButton = document.getElementById("topButton");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
