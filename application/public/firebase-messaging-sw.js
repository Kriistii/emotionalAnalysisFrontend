importScripts(
  "https://www.gstatic.com/firebasejs/9.14.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.14.0/firebase-messaging-compat.js"
);
// Initialize Firebase
firebase.initializeApp({
  apiKey: "AIzaSyAGJ4C_QPgnwnxmaxjKvorGL4nTveJC-II",
  authDomain: "stresswork-81987.firebaseapp.com",
  projectId: "stresswork-81987",
  storageBucket: "stresswork-81987.appspot.com",
  messagingSenderId: "149693838647",
  appId: "1:149693838647:web:f5a840a29cf6cc30b756b2",
});

const messaging = firebase.messaging();
