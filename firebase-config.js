const firebaseConfig = {
    apiKey: "AIzaSyCHHm3KlXXyn1DqDjRbOabahWnRTSdJagE",
    authDomain: "quiz-app-ab8ee.firebaseapp.com",
    projectId: "quiz-app-ab8ee",
    storageBucket: "quiz-app-ab8ee.firebasestorage.app",
    messagingSenderId: "101016874109",
    appId: "1:101016874109:web:e5bb10e150d9792c9a9514",
    measurementId: "G-W0KRFKEPX6"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
var db = firebase.database();
var auth = firebase.auth();