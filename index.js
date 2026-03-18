// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

import {
    getDatabase,
    ref,
    push,
    onValue
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";


// FIREBASE CONFIG
const firebaseConfig = {
    apiKey: "AIzaSyD1PucKvkC1wb2AeH3jOtaBhh-Hk-FtUpA",
    authDomain: "serdaar-4eb6b.firebaseapp.com",
    databaseURL: "https://serdaar-4eb6b-default-rtdb.firebaseio.com",
    projectId: "serdaar-4eb6b",
    storageBucket: "serdaar-4eb6b.firebasestorage.app",
    messagingSenderId: "464915868842",
    appId: "1:464915868842:web:3e4289ca56ad7130c9f4d3"
};


// INITIALIZE
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);


// REGISTER
window.register = async function () {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        await createUserWithEmailAndPassword(auth, email, password);

        alert("Bruker registrert!");

    } catch (error) {

        alert(error.message);

    }

}


// LOGIN
window.login = async function () {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        await signInWithEmailAndPassword(auth, email, password);

        alert("Logget inn!");

        loadBooks();

    } catch (error) {

        alert(error.message);

    }

}


// LEGG TIL BOK
window.addBook = async function () {

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const category = document.getElementById("category").value;

    try {

        const booksRef = ref(db, "books");

        await push(booksRef, {

            title: title,
            author: author,
            category: category,
            createdAt: new Date().toISOString()

        });

        alert("Bok lagt til!");

    } catch (error) {

        alert(error.message);

    }

}


// HENT BØKER (REALTIME)
function loadBooks() {

    const booksRef = ref(db, "books");

    const list = document.getElementById("bookList");

    onValue(booksRef, (snapshot) => {

        list.innerHTML = "";

        const data = snapshot.val();

        for (let id in data) {

            const book = data[id];

            const li = document.createElement("li");

            li.innerHTML = `
            <strong>${book.title}</strong>
            - ${book.author}
            (${book.category})
            `;

            list.appendChild(li);

        }

    });

}


loadBooks();