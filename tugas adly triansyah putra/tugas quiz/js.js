 const startBtn = document.querySelectorAll("#start-btn");
    const nextBtn = document.getElementById("next-btn");
    const prevBtn = document.getElementById("prev-btn");
    const startScreen = document.getElementById("start-screen");
    const quizScreen = document.getElementById("quiz-screen");
    const resultScreen = document.getElementById("result-screen");

    const questionNumber = document.getElementById("question-number");
    const questionText = document.getElementById("question-text");
    const answerButtons = document.getElementById("answer-buttons");
    const scoreText = document.getElementById("score-text");
    const reviewDiv = document.getElementById("review");

    let currentQuestionIndex = 0;
    let score = 0;
    let userAnswers = [];

    const questions = [
      {
        question: "Kenapa Inaruang tidak di anggap di kota Padang?",
        answers: [
          { text: "Karena Indaruang Hama", correct: false },
          { text: "Karena Indaruang Itu Banyak Asok", correct: true },
          { text: "Karena Indaruang Fans Barca", correct: false }
        ]
      },
      {
        question: "Polisi Indaruang berguna untuk?",
        answers: [
          { text: "Membantu mengurangi asok indaruang", correct: false},
          { text: "Membantu masyarakat yang bermasalah", correct: true },
          { text: "Manangkok Iwan Indaruang", correct: false }
        ]
      },
      {
        question: "Bini Yabai Yang pertama adalah",
        answers: [
          { text: "Kisaki", correct: false },
          { text: "Hina", correct: true },
          { text: "Nami", correct: false }
        ]
      },
      {
        question: "Siapakah Wibu di kelas",
        answers: [
          { text: "Yabai", correct: true },
          { text: "Heru", correct: false },
          { text: "Hasby", correct: false }
        ]
      },
      {
        question: "Top Urang Ele di Kelas",
        answers: [
          { text: "iwan", correct: true },
          { text: "yabai", correct: false },
          { text: "heru", correct: false }
        ]
      }
    ];

    startBtn.forEach(btn => btn.addEventListener("click", startQuiz));
    nextBtn.addEventListener("click", () => {
      if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        setQuestion();
      } else {
        showResult();
      }
    });
    prevBtn.addEventListener("click", () => {
      if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        setQuestion();
      }
    });

    function startQuiz() {
      startScreen.classList.add("hidden");
      resultScreen.classList.add("hidden");
      quizScreen.classList.remove("hidden");
      currentQuestionIndex = 0;
      score = 0;
      userAnswers = [];
      setQuestion();
    }

    function setQuestion() {
      resetState();
      const question = questions[currentQuestionIndex];
      questionNumber.innerText = `Soal ${currentQuestionIndex + 1} dari ${questions.length}`;
      questionText.innerText = question.question;

      question.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("btn-option");

        const savedAnswer = userAnswers[currentQuestionIndex];
        if (savedAnswer && savedAnswer.chosen === answer.text) {
          button.classList.add(savedAnswer.isCorrect ? "correct" : "wrong");
        }

        button.addEventListener("click", () => selectAnswer(answer, button));
        answerButtons.appendChild(button);
      });

      prevBtn.classList.toggle("hidden", currentQuestionIndex === 0);
      nextBtn.classList.toggle("hidden", !userAnswers[currentQuestionIndex]);
    }

    function resetState() {
      nextBtn.classList.add("hidden");
      while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
      }
    }

    function selectAnswer(answer, button) {
      const correct = answer.correct;

      userAnswers[currentQuestionIndex] = {
        question: questions[currentQuestionIndex].question,
        chosen: answer.text,
        correctAnswer: questions[currentQuestionIndex].answers.find(a => a.correct).text,
        isCorrect: correct
      };

      score = userAnswers.filter(ans => ans.isCorrect).length;

      Array.from(answerButtons.children).forEach(btn => {
        btn.disabled = true;
        const isCorrect = questions[currentQuestionIndex].answers.find(a => a.text === btn.innerText).correct;
        if (isCorrect) btn.classList.add("correct");
        if (btn.innerText === answer.text && !isCorrect) btn.classList.add("wrong");
      });

      nextBtn.classList.remove("hidden");
    }

    function showResult() {
      quizScreen.classList.add("hidden");
      resultScreen.classList.remove("hidden");

      const percentage = Math.round((score / questions.length) * 100);
      scoreText.innerText = `Skor kamu: ${score} dari ${questions.length} (${percentage}%)`;

      reviewDiv.innerHTML = "<h4>Review Jawaban:</h4>";
      userAnswers.forEach((ans, index) => {
        let p = document.createElement("p");
        p.innerHTML = `${index + 1}. ${ans.question} <br> 
          Jawaban kamu: ${ans.isCorrect
            ? `<span class="correct-answer">${ans.chosen}</span>`
            : `<span class="wrong-answer">${ans.chosen}</span>`} <br>
          ${ans.isCorrect ? "" : `Jawaban benar: <span class="correct-answer">${ans.correctAnswer}</span>`}`;
        reviewDiv.appendChild(p);
      });
    }