const questions = [
  {
    question: "Which is the largest animal in the world?",
    answers:[
      { text: "Shark", correct:false}, 
      { text: "Blue Whale", correct: true},
      { text: "Elephant", correct: false},
      { text: "Giraffe", correct: false},
    ]
  },
  {
    question: "Which is the smallest country in the world?",
    answers:[
      { text: "Vatican City", correct:true}, 
      { text: "Bhutan", correct: false},
      { text: "Nepal", correct: false},
      { text: "Shri Lanka", correct: false},
    ]
  },
  {
    question: "Which is the largest desert in the world?",
    answers:[
      { text: "Kalahari", correct:false}, 
      { text: "Gobi", correct: false},
      { text: "Sahara", correct: false},
      { text: "Antarctica", correct: true},
    ]
  },
  {
    question: "Which is the smallest continent in the world?",
    answers:[
      { text: "Asia", correct:false}, 
      { text: "Africa", correct: false},
      { text: "Austrialia", correct: true},
      { text: "Europe", correct: false},
    ]
  },
  {
    question: "Which is the largest ocean in the world?",
    answers:[
      { text: "Atlantic Ocean", correct:false},
      { text: "Indian Ocean", correct: false},
      { text: "Arctic Ocean", correct: false},
      { text: "Pacific Ocean", correct: true},
    ]
  },
  {
    question: "Which is the longest river in the world?",
    answers:[
      { text: "Amazon River", correct:false},
      { text: "Nile River", correct: true},
      { text: "Yangtze River", correct: false},
      { text: "Mississippi River", correct: false},
    ]
  },
  {
    question: "Which is the highest mountain in the world?",
    answers:[
      { text: "K2", correct:false},
      { text: "Kangchenjunga", correct: false},
      { text: "Mount Everest", correct: true},
      { text: "Lhotse", correct: false},
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers:[
      { text: "Earth", correct:false},
      { text: "Mars", correct: true},
      { text: "Jupiter", correct: false},
      { text: "Venus", correct: false},
    ]
  },
  {
    question: "Which is the largest land animal?",
    answers:[
      { text: "Lion", correct:false},
      { text: "Elephant", correct: true},
      { text: "Rhinoceros", correct: false},
      { text: "Hippopotamus", correct: false},
    ]
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    answers:[
      { text: "China", correct:false},
      { text: "Japan", correct: true},
      { text: "Thailand", correct: false},
      { text: "South Korea", correct: false},
    ]
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

 function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
 }

 function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex +1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
  const button = document.createElement("button");
  button.innerHTML = answer.text;
  button.classList.add("btn");
  answerButtons.appendChild(button);   
   if (answer.correct) {
    button.dataset.correct = answer.correct;
   }
   button.addEventListener("click", selectAnswer);
  });
 }

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if(isCorrect){
    selectedBtn.classList.add("correct");
    score++;
  } else{
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach(button =>{
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block"
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  }else{
    showScore()
  }
}
nextButton.addEventListener("click", ()=>{
if (currentQuestionIndex < questions.length) {
  handleNextButton();
}else{
   startQuiz();
}
});

 startQuiz();
