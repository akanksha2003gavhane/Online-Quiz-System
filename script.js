let quiz = [
  {q:"HTML stands for?", a:["Hyper Text Markup Language","Home Tool Markup","Hyperlinks Text","Hyper Tool"], c:0},
  {q:"CSS is used for?", a:["Structure","Styling","Logic","Database"], c:1},
  {q:"JS is?", a:["Backend","Styling","Programming","Markup"], c:2}
];

let i = 0;
let score = 0;
let time = 10;
let timer = null;


function load() {
  clearInterval(timer); 

  document.getElementById("question").innerText = quiz[i].q;

  let buttons = document.querySelectorAll(".opt");
  buttons.forEach((btn, index) => {
    btn.innerText = quiz[i].a[index];
    btn.disabled = false;
  });

  startTimer(); // start new timer
}

function startTimer() {
  time = 10;

  let timerEl = document.getElementById("timer");
  timerEl.innerText = `Time: ${time}s`;
  timerEl.classList.remove("danger");

  timer = setInterval(() => {
    time--;
    timerEl.innerText = `Time: ${time}s`;

    if (time <= 3) {
      timerEl.classList.add("danger");
    }

    if (time <= 0) {
      clearInterval(timer);
      next(); // auto next
    }
  }, 1000);
}

function check(ans) {
  clearInterval(timer); // stop timer

  if (ans === quiz[i].c) {
    score++;
  }

  next();
}

function next() {
  clearInterval(timer); // extra safety

  i++;

  if (i < quiz.length) {
    load();
  } else {
    document.querySelector(".quiz-box").innerHTML =
      `<h1>Final Score: ${score}/${quiz.length}</h1>
       <button onclick="restart()">Restart</button>`;
  }
}

function restart() {
  clearInterval(timer);

  i = 0;
  score = 0;

  document.querySelector(".quiz-box").innerHTML = `
    <h1>Online Quiz</h1>
    <h2 id="question"></h2>
    <p id="timer">Time: 15s</p>

    <div class="options">
      <button class="opt" onclick="check(0)"></button>
      <button class="opt" onclick="check(1)"></button>
      <button class="opt" onclick="check(2)"></button>
      <button class="opt" onclick="check(3)"></button>
    </div>

    <p id="score"></p>
    <button onclick="next()">Next</button>
  `;

  load();
}

load();