document.addEventListener("DOMContentLoaded", () => {
  const quizData = [
    { q: "What is 2 + 2?", a: "4" },
    { q: "What is the capital of France?", a: "Paris" },
    { q: "What color is the sky?", a: "Blue" }
  ];

  const container = document.getElementById("quizContainer");
  if (container) {
    quizData.forEach((item, i) => {
      const div = document.createElement("div");
      div.innerHTML = `<p>${item.q}</p><input type="text" id="q${i}">`;
      container.appendChild(div);
    });
  }

  const submitBtn = document.getElementById("submitQuiz");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      let score = 0;
      quizData.forEach((item, i) => {
        const answer = document.getElementById("q"+i).value.trim();
        if (answer.toLowerCase() === item.a.toLowerCase()) score++;
      });

      alert("Your score: " + score + "/" + quizData.length);

      const user = JSON.parse(localStorage.getItem("session"));
      if (user) {
        const leaderboard = JSON.parse(localStorage.getItem("leaderboard") || "[]");
        leaderboard.push({ username: user.username, score: score });
        localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
        window.location.href = "leaderboard.html";
      }
    });
  }

  const leaderboardList = document.getElementById("leaderboard");
  if (leaderboardList) {
    const leaderboard = JSON.parse(localStorage.getItem("leaderboard") || "[]");
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item.username + ": " + item.score;
      leaderboardList.appendChild(li);
    });
  }
});