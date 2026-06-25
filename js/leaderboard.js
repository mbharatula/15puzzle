const STORAGE_KEY = "15-puzzle-leaderboard";

export function loadScores() {
    const scores = localStorage.getItem(STORAGE_KEY);

    if (scores === null) {
        return [];
    }

    return JSON.parse(scores);
}

export function saveScore(score) {

    const scores = loadScores();

    scores.push(score);

    scores.sort((a, b) => {

        if (a.time !== b.time) {
            return a.time - b.time;
        }

        return a.moves - b.moves;
    });

    const top10 = scores.slice(0, 10);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(top10)
    );
}

function formatTime(seconds) {

    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");

    const secs = String(seconds % 60).padStart(2, "0");

    return `${mins}:${secs}`;
}

export function renderLeaderboard() {

    const tbody = document.getElementById("leaderboard-body");

    const scores = loadScores();

    tbody.innerHTML = "";

    scores.forEach((score, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${score.size}×${score.size}</td>
            <td>${score.difficulty}</td>
            <td>${formatTime(score.time)}</td>
            <td>${score.moves}</td>
        `;

        tbody.appendChild(row);
    });

}