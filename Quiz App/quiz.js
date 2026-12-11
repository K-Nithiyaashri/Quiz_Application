const question = [
{
  question: "1. What is the capital of India?",
  options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
  answer: "Delhi"
},
{
  question: "2. Which language runs in browser?",
  options: ["Java", "C++", "Python", "JavaScript"],
  answer: "JavaScript"
},
{
  question: "3. What does HTML stand for?",
  options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks Text Management Language"],
  answer: "Hyper Text Markup Language"
},
{
  question: "4. Which CSS property changes text color?",
  options: ["background-color", "color", "font-style", "text-align"],
  answer: "color"
},
{
  question: "5. Which company developed Java?",
  options: ["Microsoft", "Sun Microsystems", "Google", "IBM"],
  answer: "Sun Microsystems"
},
{
  question: "6. What is 2 + 2?",
  options: ["3", "4", "5", "6"],
  answer: "4"
},
{
  question: "7. Which tag is used for JavaScript?",
  options: ["js", "javascript", "script", "code"],
  answer: "script"
},
{
  question: "8. Which is not a JavaScript data type?",
  options: ["String", "Boolean", "Float", "Undefined"],
  answer: "Float"
},
{
  question: "9. What does CSS stand for?",
  options: ["Cascading Style Sheets", "Color Style System", "Creative Style Sheet", "Computer Style Sheet"],
  answer: "Cascading Style Sheets"
},
{
  question: "10. Which method prints in console?",
  options: ["console.log()", "print()", "echo()", "write()"],
  answer: "console.log()"
},
{
  question: "11. Which symbol is used for comments in JS?",
  options: ["//", "##", "!-- --", "**"],
  answer: "//"
},
{
  question: "12. Which HTML tag creates a link?",
  options: ["a", "link", "href", "url"],
  answer: "a"
},
{
  question: "13. Which keyword declares variable in JS?",
  options: ["int", "var", "define", "letvar"],
  answer: "var"
},
{
  question: "14. Which array method adds item at end?",
  options: ["push()", "pop()", "shift()", "concat()"],
  answer: "push()"
},
{
  question: "15. Which operator checks equality with type?",
  options: ["==", "=", "===", "!="],
  answer: "==="
}];

let currentQuestion = 0;
let score=0;
 

function start()
{
    document.getElementById("startBtn").style.display = "none";

    document.getElementById("nextBtn").style.display = "block";

    loadQuestion();
}
function loadQuestion()
{
    document.getElementById("question").innerHTML =
    question[currentQuestion].question;

    let options = question[currentQuestion].options;

    let text = "";

    for(let i = 0; i < options.length; i++)
    {
        text +=`<input type="radio" name="answer" value="${options[i]}">${options[i]}<br>`;
    }
    document.getElementById("options").innerHTML = text;
}

function nextQuestion()
{
    let selectedAnswer =
    document.querySelector('input[name="answer"]:checked');
    if(!selectedAnswer)
{
    alert("Please select an answer");
    return;
}
     

    if(selectedAnswer.value ===
    question[currentQuestion].answer)
    {
        score++;
    }
   

    currentQuestion++;

    if(currentQuestion < question.length)
    {
        loadQuestion();
    }
    else
    {
        document.getElementById("question").innerHTML =
        "Quiz Completed! Score: " + score;

        document.getElementById("options").innerHTML = "";
    }
}

loadQuestion();