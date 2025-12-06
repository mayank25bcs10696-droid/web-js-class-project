/* ====== Background Music Play on Click ====== */
document.addEventListener("click", () => {
    const music = document.getElementById("bgMusic");
    if (music.paused) music.play();
}, { once: true });

/* ====== SPEECH RECOGNITION ====== */
window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = true;
recognition.interimResults = true;

const textbox = document.getElementById("textbox");
const notesList = document.getElementById("notesList");
let finalTranscript = "";

/* ====== LOAD SAVED NOTES ====== */
function loadNotes() {
    const saved = JSON.parse(localStorage.getItem("notes")) || [];
    notesList.innerHTML = "";
    saved.forEach((note, index) => addNoteToDOM(note, index));
}

function saveNotesToStorage() {
    const notes = [...document.querySelectorAll(".note")].map(n => n.dataset.text);
    localStorage.setItem("notes", JSON.stringify(notes));
}

/* ====== DISPLAY NOTE ====== */
function addNoteToDOM(text, index) {
    const div = document.createElement("div");
    div.className = "note";
    div.dataset.text = text;
    div.innerHTML = `
        ${text}
        <button class="deleteBtn" onclick="deleteNote(${index})">Delete</button>
    `;
    notesList.appendChild(div);
}

/* ====== DELETE NOTE ====== */
function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    loadNotes();
}

/* ====== CLEAR ALL NOTES ====== */
document.getElementById("clearBtn").onclick = () => {
    localStorage.removeItem("notes");
    notesList.innerHTML = "";
};

/* ====== SPEECH RESULT ====== */
recognition.onresult = (event) => {
    let interim = "";
    for (let i = 0; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalTranscript += t + " ";
        else interim += t;
    }
    textbox.value = finalTranscript + interim;
};

/* ====== BUTTON ACTIONS ====== */
document.getElementById("startBtn").onclick = () => {
    finalTranscript = "";
    textbox.value = "";
    recognition.start();
};

document.getElementById("stopBtn").onclick = () => recognition.stop();

document.getElementById("saveBtn").onclick = () => {
    const text = textbox.value.trim();
    if (!text) return;

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(text);
    localStorage.setItem("notes", JSON.stringify(notes));

    textbox.value = "";
    finalTranscript = "";
    loadNotes();
};

/* LOAD NOTES ON START */
loadNotes();


