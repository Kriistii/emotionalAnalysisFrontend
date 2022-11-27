importScripts('https://www.gstatic.com/firebasejs/9.2.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/9.2.0/firebase-messaging.js');

var config = {
  apiKey: "AIzaSyAGJ4C_QPgnwnxmaxjKvorGL4nTveJC-II",
  authDomain: "stresswork-81987.firebaseapp.com",
  databaseURL: "https://stresswork-81987.firebaseio.com",
  projectId: "stresswork-81987",
  storageBucket: "stresswork-81987.appspot.com",
  messagingSenderId:  "149693838647",
};
firebase.initializeApp(config)

const messaging = firebase.messaging();
