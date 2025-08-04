let generateBtn = document.getElementById("generate");
let doneBtn = document.getElementById("done");
let inp = document.getElementById("display");
let table = document.getElementById("Table");

let phrases = [];
let currentPhrase = null;

fetch("phrase.JSON")
  .then(res => res.json())
  .then(data => {
    phrases = data;
    if (phrases.length === 0) {
      inp.innerHTML = "<p>No phrases to display</p>";
    }
  })
  .catch(err => {
    console.error("Failed to load phrases:", err);
    inp.innerHTML = "<p>Error loading phrases</p>";
  });

function loadSaved() {
  let saved = JSON.parse(localStorage.getItem("savedPhrases") || "[]");
  saved.forEach(({ en, ar, level }) => addRow(en, ar, level));
}
loadSaved();

generateBtn.addEventListener("click", () => {
  if (phrases.length === 0) return;

  currentPhrase = phrases[Math.floor(Math.random() * phrases.length)];
  inp.innerHTML = `
    <p>${currentPhrase.en}</p>
    <hr>
    <p>${currentPhrase.ar}</p>
    <small>Level: ${currentPhrase.level}</small>
  `;
});

doneBtn.addEventListener("click", () => {
  if (!currentPhrase) return;
  addRow(currentPhrase.en, currentPhrase.ar, currentPhrase.level);
  savePhrase(currentPhrase);
});

function addRow(en, ar, level) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${en}</td>
    <td>${ar}</td>
    <td>${level}</td>
    <td><button class="delete-btn">Delete</button></td>
  `;

  tr.querySelector(".delete-btn").addEventListener("click", () => {
    tr.remove();
    removePhrase(en);
  });

  table.appendChild(tr);
}

function savePhrase(phrase) {
  let saved = JSON.parse(localStorage.getItem("savedPhrases") || "[]");
  if (!saved.some(p => p.en === phrase.en)) {
    saved.push(phrase);
    localStorage.setItem("savedPhrases", JSON.stringify(saved));
  }
}

function removePhrase(en) {
  let saved = JSON.parse(localStorage.getItem("savedPhrases") || "[]");
  saved = saved.filter(p => p.en !== en);
  localStorage.setItem("savedPhrases", JSON.stringify(saved));
}
