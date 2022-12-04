<template>
  <div class="background container d-flex align-items-center">
    <div class="row align-items-center flex-grow-1">
      <div class="col-12 col-lg-4 text-center" style="height: fit-content; width: fit-content;">
        <v-btn class="p-0" color="#F9EAFF" text @click="goToFortuneWheel" style="height: fit-content; width: fit-content;">
          <b-img
            :src="require('../assets/fortuneWheel.png')"
            style="max-height: 350px ; max-width: 350px; pointer-events: none;"
          />
        </v-btn>
      </div>
      <div class="col-12 col-lg-4 text-center" style="height: fit-content; width: fit-content;">
        <v-btn class="p-0" color="#E9E9FF" text @click="goToChat" style="height: fit-content; width: fit-content;">
          <b-img 
            :src="require('../assets/newChat.png')"
            style="max-height: 350px; max-width: 350px"
          />
        </v-btn>
      </div>
      <div class="col-12 col-lg-4 text-center" style="height: fit-content; width: fit-content;">
        <v-btn class="p-0" color="#FFF2E9" text @click="goToHome" style="height: fit-content; width: fit-content;">
          <b-img
            :src="require('../assets/chatLogs.png')"
            style="max-height: 350px; max-width: 350px"
          />
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script>
import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";
import {axiosPrivate} from '../common/axiosPrivate'
import Cookies from "js-cookie";

export default {
  name: "HomeView",

  data() {
    return {};
  },
  methods: {
    goToChat() {
      this.$router.push("/chat");
    },
    goToFortuneWheel() {
      this.$router.push("/fortunewheel");
    },
    saveNotificationToken(token) {
      const payload = {
        registration_id: token,
        type: "web",
        user: 3,
      };
      axiosPrivate
        .post(process.env.VUE_APP_URL + "/api/employees/register-notif-token/", payload, {
          headers: {
            "X-CSRFToken": Cookies.get("csrftoken"),
            "Authorization": "Bearer " + localStorage.getItem('access_token')
          },
        })
        .then((response) => {
          console.log("Successfully saved notification token!");
          console.log(response.data);
        })
        .catch((error) => {
          console.log("Error: could not save notification token");
          if (error.response) {
            console.log(error.response.status);
            // Most of the time a "this field must be unique" error will be returned,
            // meaning that the token already exists in db, which is good.
            if (error.response.data.registration_id) {
              for (let err of error.response.data.registration_id) {
                console.log(err);
              }
            } else {
              console.log("No reason returned by backend");
            }
            // If the request could not be sent because of a network error for example
          } else if (error.request) {
            console.log("A network error occurred.");
            // For any other kind of error
          } else {
            console.log(error.message);
          }
        });
    },
  },
  mounted() {
    var config = {
      apiKey: "AIzaSyAGJ4C_QPgnwnxmaxjKvorGL4nTveJC-II",
      authDomain: "stresswork-81987.firebaseapp.com",
      projectId: "stresswork-81987",
      storageBucket: "stresswork-81987.appspot.com",
      messagingSenderId: "149693838647",
      appId: "1:149693838647:web:f5a840a29cf6cc30b756b2",
    };
    const app = initializeApp(config);

    const messaging = getMessaging(app);

    getToken(messaging, {
      vapidKey:
        "BNnGK-jdjQJP8DsA5vEIW6q13aL_u8QrqGs9ZBUmRZgGVbHIfGhaSTPN8kJw_Asw5Gm-BNPvejhC9ooA4zp0NvA",
    })
      .then((currentToken) => {
        if (currentToken) {
          this.saveNotificationToken(currentToken);
        } else {
          // Show permission request UI
          console.log(
            "No registration token available. Request permission to generate one."
          );
        }
      })
      .catch((err) => {
        console.log("An error occurred while retrieving token. ", err);
      });
  },
};
</script>

<style scoped>
.background {
  background-image: url("../assets/homepage_b.png");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
  height: 100%;
  max-width: 100% !important;
}
</style>
