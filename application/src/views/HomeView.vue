<template>
  <div>
    <FortuneWheel
      style="width: 500px"
      borderColor="#6464FF"
      :borderWidth="6"
      :prizes="prizes"
      btnText="Ciao"
      @rotateStart="onCanvasRotateStart"
      @rotateEnd="onRotateEnd"
    />
    <div class="text-center">
      <v-btn
        outlined
        color="blue-grey"
        class="ma-2 white--text"
        @click="goToChat"
      >
        Start Chat
        <v-icon right dark> mdi-wechat </v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script>
import FortuneWheel from "vue-fortune-wheel";
import "vue-fortune-wheel/lib/vue-fortune-wheel.css";
import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";
import axios from "axios";
import Cookies from "js-cookie";
export default {
  name: "HomeView",
  components: {
    FortuneWheel,
  },
  data() {
    return {
      prizes: [
        {
          id: 1, //* The unique id of each prize, an integer greater than 0
          name: "Blue", // Prize name, display value when type is canvas (this parameter is not needed when type is image)
          value: "Blue's value", //* Prize value, return value after spinning
          bgColor: "#45ace9", // Background color (no need for this parameter when type is image)
          color: "#ffffff", // Font color (this parameter is not required when type is image)
          probability: 30, //* Probability, up to 4 decimal places (the sum of the probabilities of all prizes
          weight: 1, // Weight, if useWeight is true, the probability is calculated by weight (weight must be an integer), so probability is invalid
        },
        {
          id: 2,
          name: "Red",
          value: "Red's value",
          bgColor: "#dd3832",
          color: "#ffffff",
          probability: 40,
          weight: 1,
        },
        {
          id: 3,
          name: "Yellow",
          value: "Yellow's value",
          bgColor: "#fef151",
          color: "#ffffff",
          probability: 30,
          weight: 1,
        },
      ],
    };
  },
  methods: {
    goToChat() {
      this.$router.push("/chat");
    },
    onCanvasRotateStart(rotate) {
      if (this.canvasVerify) {
        const verified = true; // true: 测试通过验证, false: 测试未通过验证
        this.DoServiceVerify(verified, 2000).then((verifiedRes) => {
          if (verifiedRes) {
            console.log("验证通过, 开始旋转");
            rotate(); // 调用回调, 开始旋转
            this.canvasVerify = false; // 关闭验证模式
          } else {
            alert("未通过验证");
          }
        });
        return;
      }
      console.log("onCanvasRotateStart");
    },
    onRotateEnd(prize) {
      alert(prize.value);
    },
    saveNotificationToken(token) {
      const payload = {
        registration_id: token,
        type: "web",
        user_id: 3,
      };
      axios
        .post(process.env.VUE_APP_URL + "/register-notif-token/", payload, {
          headers: {
            "X-CSRFToken": Cookies.get("csrftoken"),
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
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
      appId: "1:149693838647:web:f5a840a29cf6cc30b756b2"
    };
    const app = initializeApp(config);

    const messaging = getMessaging(app);

    getToken(messaging, {
      vapidKey:
        "BNnGK-jdjQJP8DsA5vEIW6q13aL_u8QrqGs9ZBUmRZgGVbHIfGhaSTPN8kJw_Asw5Gm-BNPvejhC9ooA4zp0NvA",
    })
      .then((currentToken) => {
        if (currentToken) {
          console.log(currentToken)
          // Send the token to your server and update the UI if necessary
          // ...
        } else {
          // Show permission request UI
          console.log(
            "No registration token available. Request permission to generate one."
          );
          // ...
        }
      })
      .catch((err) => {
        console.log("An error occurred while retrieving token. ", err);
        // ...
      });
 
  },
};
</script>
