function checkQuiz() {
  let score = 0;
  const answers = {
    q1: "CSS",
    q2: "h1"
  };

  for (let q in answers) {
    const selected = document.querySelector(`input[name="${q}"]:checked`);
    if (selected && selected.value === answers[q]) {
      score++;
    }
  }

  document.getElementById("quiz-result").innerText =
    "✅ Your Score: " + score + " / 2";
}

// API FETCH FUNCTION
function fetchJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke").innerText =
        data.setup + " - " + data.punchline;
    })
    .catch(err => {
      document.getElementById("joke").innerText =
        "⚠️ Failed to load joke. Try again.";
    });
}