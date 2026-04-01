// global variable
 totalScore = 0;

// array + objects
const questions = [
  {
    q: "What is your IELTS score?",
    options: ["Below 5.5", "5.5 - 6.5", "7.0 and above"],
    answer: 2
  },
  {
    q: "What is your SAT score?",
    options: ["Below 1000", "1000 - 1300", "1300+"],
    answer: 2
  },
  {
    q: "What is your GPA / diploma result?",
    options: ["Below average", "Good (B / 4)", "Excellent (A / 5)"],
    answer: 2
  },
  {
    q: "Do you have extracurricular activities?",
    options: ["None", "Some participation", "Leadership / awards"],
    answer: 2
  },
  {
    q: "Do you have certificates (Olympiads, competitions)?",
    options: ["No", "School level", "National / International"],
    answer: 2
  },
  {
    q: "How strong is your motivation letter?",
    options: ["Not prepared", "Average", "Strong and reviewed"],
    answer: 2
  },
  {
    q: "Have you done volunteer work?",
    options: ["No", "Occasionally", "Regularly"],
    answer: 2
  }
];

// function (render quiz)
function loadQuiz(){
    let container = document.getElementById("quizContainer");

    // for loop
    for(let i=0; i<questions.length; i++){
        let q = questions[i];

        // create element
        let div = document.createElement("div");

        div.innerHTML = `<p>${i+1}. ${q.q}</p>`;

        // loop options
        for(let j=0; j<q.options.length; j++){

            div.innerHTML += `
            <input type="radio" name="q${i}" value="${j}"> ${q.options[j]}<br>
            `;
        }

        container.appendChild(div); // add
    }
}

// function submit
function submitQuiz(){

    totalScore = 0; // reset

    let allQuestions = document.querySelectorAll("#quizContainer div");

    // for loop
    for(let i=0; i<questions.length; i++){

        let selected = document.querySelector(`input[name="q${i}"]:checked`);

        // if and else
        if(!selected){
            alert("Answer all questions!");
            break; // break 
        }

        // check answer
        else {
        totalScore += parseInt(selected.value);
    continue;
        }
}
       

let maxScore = questions.length * 2;
let percentage = Math.round((totalScore / maxScore) * 100);

document.getElementById("scoreResult").innerHTML = 
    "Your Score: " + totalScore + " / " + maxScore +
    " (" + percentage + "%)";

    calculateDiscount();
}

// function: discount using switch
function calculateDiscount(){

    let discount = 0;

    if(totalScore >= 12){
        discount = 50;
    } else if(totalScore >= 9){
        discount = 30;
    } else if(totalScore >= 6){
        discount = 20;
    } else if(totalScore >= 3){
        discount = 10;
    } else {
        discount = 5;
    }

    document.getElementById("discountResult").innerHTML =
        "Your admission strength score: " + totalScore + "<br>" +
        "🎓 Your consulting discount: " + discount + "%";
}

// event listener 
document.addEventListener("DOMContentLoaded", function(){

    document.getElementById("themeButton").addEventListener("click", function(){

        let body = document.body;

        if(body.classList.contains("w3-black")){
            body.classList.remove("w3-black");
            body.classList.add("w3-light-grey");
        } else {
            body.classList.remove("w3-light-grey");
            body.classList.add("w3-black");
        }

    });

});

// while loop example
function demoWhile(){
    let i = 0;
    while(i < 1){
        console.log("While loop works");
        i++;
    }
}
demoWhile();

// find by tag 
let allButtons = document.getElementsByTagName("button");

// find by class 
let containers = document.getElementsByClassName("w3-container");

// remove example 
function removeQuiz(){
    let quiz = document.getElementById("advancedQuiz");
    if(quiz){
        quiz.remove();
    }
}

// load quiz on page load
window.onload = loadQuiz;

