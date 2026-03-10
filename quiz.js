let quiz = [

{
question: "Which language is used for web development?",
options: ["Python","HTML","C++","Java"],
answer: "HTML"
},

{
question: "Which company developed JavaScript?",
options: ["Google","Microsoft","Netscape","Apple"],
answer: "Netscape"
},

{
question: "Which tag is used for images in HTML?",
options: ["<img>","<image>","<pic>","<src>"],
answer: "<img>"
}

];

let currentQuestion = 0;
let score = 0;

function loadQuestion(){

let q = quiz[currentQuestion];

document.getElementById("question").innerText = q.question;

let optionsHTML = "";

q.options.forEach(option => {

optionsHTML += `<div class="option" onclick="checkAnswer('${option}')">${option}</div>`;

});

document.getElementById("options").innerHTML = optionsHTML;

}

function checkAnswer(selected){

if(selected === quiz[currentQuestion].answer){
score++;
}

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion < quiz.length){
loadQuestion();
}
else{
document.querySelector(".container").innerHTML =
`<h2>Quiz Finished</h2>
<p>Your Score: ${score}/${quiz.length}</p>`;
}

}

loadQuestion();