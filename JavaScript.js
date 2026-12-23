// Online Quiz System

var questions = [
    {
        q: "HTML ka full form kya hai?",
        o: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Tool Markup Language"
        ],
        a: 0
    },
    {
        q: "CSS ka use kis liye hota hai?",
        o: [
            "Database banane",
            "Page ko style karne",
            "Server chalane",
            "Virus hatane"
        ],
        a: 1
    },
    {
        q: "Sabse badi heading ka tag kaunsa hai?",
        o: ["h6", "head", "h1", "title"],
        a: 2
    },
    {
        q: "JavaScript me variable kisse banate hai?",
        o: ["int", "var", "string", "define"],
        a: 1
    },
    {
        q: "Link banane ka tag kaunsa hai?",
        o: ["link", "href", "url", "a"],
        a: 3
    },
    {
        q: "CSS me text color badalne ki property?",
        o: ["color", "font-color", "text-style", "bgcolor"],
        a: 0
    },
    {
        q: "Popup message dikhane ka function?",
        o: ["print()", "msg()", "alert()", "show()"],
        a: 2
    },
    {
        q: "Image lagane ka tag kaunsa hai?",
        o: ["picture", "img", "image-file", "src"],
        a: 1
    },
    {
        q: "JavaScript file jodne ka tag?",
        o: ["js", "javascript", "file", "script"],
        a: 3
    },
    {
        q: "CSS me ID select karne ka symbol?",
        o: ["#", ".", "*", "&"],
        a: 0
    }
];

var current = 0;
var answers = [];
var time = 300;
var timer;

var marks = 4;
var passMarks = 16;

function startQuiz() {

    var name = document.getElementById("name").value;
    var roll = document.getElementById("roll").value;

    if (name == "" || roll == "") {
        document.getElementById("error").innerHTML =
            "Please enter name and roll number";
        return;
    }

    document.getElementById("error").innerHTML = "";

    document.getElementById("startScreen").classList.add("hide");
    document.getElementById("quizScreen").classList.remove("hide");

    showQuestion();
    showTime();

    timer = setInterval(function() {
        time--;
        showTime();

        if (time <= 0) {
            submitQuiz();
        }
    }, 1000);
}

function showQuestion() {

    var q = questions[current];

    document.getElementById("number").innerHTML =
        "Question " + (current + 1) + " / " + questions.length;

    document.getElementById("question").innerHTML = q.q;

    var options = document.getElementById("options");
    options.innerHTML = "";

    for (var i = 0; i < q.o.length; i++) {

        var label = document.createElement("label");

        var radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "option";
        radio.value = i;

        if (answers[current] == i) {
            radio.checked = true;
        }

        radio.onclick = function() {
            answers[current] = Number(this.value);
        };

        label.appendChild(radio);
        label.appendChild(document.createTextNode(" " + q.o[i]));

        options.appendChild(label);
    }

    document.getElementById("prevBtn").disabled = current == 0;
    document.getElementById("nextBtn").disabled =
        current == questions.length - 1;
}

function nextQuestion() {

    if (current < questions.length - 1) {
        current++;
        showQuestion();
    }
}

function previousQuestion() {

    if (current > 0) {
        current--;
        showQuestion();
    }
}

function showTime() {

    var min = Math.floor(time / 60);
    var sec = time % 60;

    document.getElementById("timer").innerHTML =
        "Time: " + min + ":" + String(sec).padStart(2, "0");
}

function submitQuiz() {

    clearInterval(timer);

    var correct = 0;
    var wrong = 0;
    var skipped = 0;

    for (var i = 0; i < questions.length; i++) {

        if (answers[i] == undefined) {
            skipped++;
        }
        else if (answers[i] == questions[i].a) {
            correct++;
        }
        else {
            wrong++;
        }
    }

    var score = correct * marks;
    var total = questions.length * marks;
    var percentage = score / total * 100;

    var result = score >= passMarks ? "Pass" : "Fail";

    document.getElementById("quizScreen").classList.add("hide");
    document.getElementById("resultScreen").classList.remove("hide");

    document.getElementById("result").innerHTML =
        "Name: " + document.getElementById("name").value +
        "<br>Roll Number: " + document.getElementById("roll").value +
        "<br>Total Marks: " + score + " / " + total +
        "<br>Percentage: " + percentage + "%" +
        "<br>Result: " + result +
        "<br>Correct: " + correct +
        "<br>Wrong: " + wrong +
        "<br>Skipped: " + skipped;

    showReview();
}

function showReview() {

    var review = document.getElementById("review");
    review.innerHTML = "";

    for (var i = 0; i < questions.length; i++) {

        var answer;

        if (answers[i] == undefined) {
            answer = "Not Attempted";
        }
        else {
            answer = questions[i].o[answers[i]];
        }

        review.innerHTML +=
            "<h4>" + (i + 1) + ". " + questions[i].q + "</h4>" +
            "<p>Your Answer: " + answer + "</p>" +
            "<p>Correct Answer: " +
            questions[i].o[questions[i].a] + "</p>";
    }
}
