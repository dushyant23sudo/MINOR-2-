const titleInput = document.getElementById("titleInput");
const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");
const errorMsg = document.getElementById("errorMsg");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

renderNotes();

addNoteBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const content = noteInput.value.trim();

    if (title === "" || content === "") {
        errorMsg.textContent = "Title and note cannot be empty.";
        return;
    }

    errorMsg.textContent = "";

    notes.push({ title, content });
    localStorage.setItem("notes", JSON.stringify(notes));

    titleInput.value = "";
    noteInput.value = "";

    renderNotes();
});

function renderNotes() {
    notesContainer.innerHTML = "";

    notes.forEach((note, index) => {
        const div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button class="edit" onclick="editNote(${index})">Edit</button>
            <button class="delete" onclick="deleteNote(${index})">Delete</button>
        `;

        notesContainer.appendChild(div);
    });
}

function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
}

function editNote(index) {
    const newTitle = prompt("Edit title:", notes[index].title);
    const newContent = prompt("Edit note:", notes[index].content);

    if (newTitle && newContent) {
        notes[index] = { title: newTitle, content: newContent };
        localStorage.setItem("notes", JSON.stringify(notes));
        renderNotes();
    }
}
