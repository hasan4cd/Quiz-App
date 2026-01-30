let currentQuestion = 0;
let score = 0;
const questions = [
    {
        question: "Q1. Which file extension is used for HTML files?",
        options: ["a) .css", "b) .js", "c) .html", "d) .php"],
        answer: 2
    },
    {       
        question: "Q2. Which tag is used for the largest heading?",
        options: ["a) <h1>", "b) <h2>", "c) <h3>", "d) <h4>"],
        answer: 0   
    },      
    {       
        question: "Q3. Which tag is used to create a paragraph?",
        options: ["a) <p>", "b) <div>", "c) <span>", "d) <h1>"],
        answer: 0   
    },       
    {       
        question: "Q4. Which tag is used to display an image?",
        options: ["a) <img>", "b) <image>", "c) <pic>", "d) <src>"],
        answer: 0   
    },       
    {       
        question: "Q5. Which tag is used to create a line break?",
        options: ["a) <br>", "b) <hr>", "c) <line>", "d) <break>"],
        answer: 0   
    },       
    {       
        question: "Q6. Which tag contains meta information about the document?",
        options: ["a) <meta>", "b) <body>", "c) <head>", "d) <title>"],
        answer: 2   
    },       
    {       
        question: "Q7. Which CSS property is used to change text color?",
        options: ["a) color", "b) background-color", "c) font-size", "d) text-decoration"],
        answer: 0   
    },       
    {       
        question: "Q8. How do you select a class named 'item'?",
        options: ["a) .item", "b) #item", "c) item", "d) class=item"],
        answer: 0   
    },       
    {       
        question: "Q9. Which CSS property is used to make text bold?",
        options: ["a) font-weight", "b) font-style", "c) text-decoration", "d) text-transform"],
        answer: 0   
    },       
    {       
        question: "Q10. Which CSS property is used to center text?",
        options: ["a) text-align", "b) font-weight", "c) text-decoration", "d) text-transform"],
        answer: 0   
    },       
    {       
        question: "Q11. Which CSS property is used to make text italic?",
        options: ["a) font-weight", "b) font-style", "c) text-decoration", "d) text-transform"],
        answer: 1   
    },       
    {       
        question: "Q12. Which CSS property is used to underline text?",
        options: ["a) font-weight", "b) font-style", "c) text-decoration", "d) text-transform"],
        answer: 2   
    },       
    {       
        question: "Q13. Which CSS property is used to capitalize text?",
        options: ["a) font-weight", "b) font-style", "c) text-decoration", "d) text-transform"],
        answer: 3   
    },       
    {       
        question: "Q14. Which property is used to add space outside an element?",
        options: ["a) margin", "b) padding", "c) border", "d) width"],
        answer: 0   
    },       
    {       
        question: "Q15. Which property is used to add space inside an element?",
        options: ["a) margin", "b) padding", "c) border", "d) width"],
        answer: 1   
    },       
    {       
        question: "Q16. Which tag is used to create a table row?",
        options: ["a) <tr>", "b) <td>", "c) <th>", "d) <table>"],
        answer: 0   
    },       
    {       
        question: "Q17. Which tag is used to create an ordered list?",
        options: ["a) <ol>", "b) <ul>", "c) <li>", "d) <list>"],
        answer: 0   
    },
    {       
        question: "Q18. Which tag is used to create a hyperlink?",
        options: ["a) <a>", "b) <link>", "c) <href>", "d) <url>"],
        answer: 0   
    },       
    {   
        question: "Q19. Which tag is used to define the document title?",
        options: ["a) <title>", "b) <head>", "c) <meta>", "d) <header>"],
        answer: 0   
    },       
    {       
        question: "Q20. Which tag is used to create a division or section?",    
        options: ["a) <div>", "b) <span>", "c) <section>", "d) <article>"],
        answer: 0   
    }       
];      
function loadQuestion() {
    const questionContainer = document.getElementById('question-container');
    questionContainer.innerHTML = '';
    questionContainer.style.width = "100%";
    const questionData = questions[currentQuestion];
    const questionElement = document.createElement('h2');
    questionElement.textContent = questionData.question;
    questionElement.style.backgroundColor = "#f0f0f0";
    questionElement.style.padding = "10px";
    questionElement.style.borderRadius = "5px";
    questionElement.style.width = "100%";
    questionElement.style.margin = "10px 0";
    
    questionContainer.appendChild(questionElement);
    questionData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.style.height = "40px";
        button.style.width = "100%";
        button.style.margin = "10px 0";
        button.style.padding = "10px 10px";
        button.style.fontSize = "18px";
        button.style.border = "none";
        button.style.borderRadius = "5px";
        button.style.textAlign = "left";
        button.style.cursor = "pointer";
        button.onclick = () => selectAnswer(index);
        questionContainer.appendChild(button);
    });
}       
function selectAnswer(selectedIndex) {
    const questionData = questions[currentQuestion];
    if (selectedIndex === questionData.answer) {
        score++;
    }
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}
function showResults() {
    const questionContainer = document.getElementById('question-container');
    questionContainer.innerHTML = `<h3>Your score: ${score} out of ${questions.length}</h3>`;
    const h3 = questionContainer.querySelector('h3');
    h3.style.textAlign = "center";
    h3.style.marginBottom = "150px";
    h3.style.fontSize = "40px";
    h3.style.color = "blueviolet";
}
window.onload = loadQuestion;