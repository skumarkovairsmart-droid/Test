const quiz = [
{
question:"What does AI stand for?",
A:"Artificial Intelligence",
B:"Automatic Internet",
C:"Advanced Interface",
D:"Applied Information",
answer:"A"
},
{
question:"Which language is used for web pages?",
A:"Python",
B:"Java",
C:"HTML",
D:"C++",
answer:"C"
},
{
question:"Which company developed ChatGPT?",
A:"Google",
B:"OpenAI",
C:"Microsoft",
D:"Apple",
answer:"B"
}
];

let currentQuestion = 0;
let score = 0;

loadQuestion();

function loadQuestion(){

document.getElementById("question").innerHTML =
quiz[currentQuestion].question;

document.getElementById("btnA").innerHTML =
quiz[currentQuestion].A;

document.getElementById("btnB").innerHTML =
quiz[currentQuestion].B;

document.getElementById("btnC").innerHTML =
quiz[currentQuestion].C;

document.getElementById("btnD").innerHTML =
quiz[currentQuestion].D;
}

function checkAnswer(choice){

if(choice === quiz[currentQuestion].answer){
score++;
}

currentQuestion++;

if(currentQuestion < quiz.length){
loadQuestion();
}
else{
document.querySelector(".quiz-container").innerHTML =
"<h1>Quiz Completed</h1>" +
"<h2>Your Score: " + score + "/" + quiz.length + "</h2>";
}
}