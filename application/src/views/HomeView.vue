<template>
  <div class="background container d-flex align-items-center">
    <div class="row align-items-center flex-grow-1">
      <div v-if="step >= 5"
        class="col-12 col-lg-8"
        style="height: fit-content; width: fit-content"
      >
      <div class="card">
        
        <h6 class="text-center">
          Buongiorno e grazie per aver deciso di partecipare a questo esperimento. In questo studio ti verrà chiesto di rievocare degli episodi della tua vita in cui hai provato una determinata emozione. Ti chiediamo di ripensare all’episodio nel dettaglio e provare a riviverlo in maniera vivida, lasciandoti guidare da queste domande:<br>    
        </h6>
        <ul>
        <li>Prova ad immergerti nel ricordo, pensando a dove ti trovi e con chi sei, se senti rumori o odori particolari e a che cosa sta succedendo in quel momento</li>
        <li>Nel tuo ricordo come ti senti? Quali emozioni provi e che intensità hanno?</li>
        <li>Cosa ti è passato per la mente durante l’evento che hai ricordato?</li>
        <li>Durante il ricordo quale è stata la cosa più importante per te? Cosa avresti voluto in quel momento? Come ti sei comportato?</li>
      </ul> 
      <h6 class="text-center">
        Quando sei pronto premi <strong style="color:blue;">"New Chat"</strong> e racconta l’episodio che hai rievocato.
Se non ti viene in mente un episodio in cui hai provato questa emozione, prova a immaginarne uno in cui pensi che ti sentiresti così.
<br>Per lo studio abbiamo bisogno di qualche minuto di registrazione. Quando la durata sarà sufficiente comparirà un simbolo sullo schermo. Se vuoi sei libero di continuare a raccontare, altrimenti puoi proseguire con lo step successivo. 
<br>Facciamo ora una prova!

      </h6>
        </div>
       
      </div>
      <div v-if="step >= 5"
        class="col-12 col-lg-4 text-center"
        style="height: fit-content; width: fit-content"
      >
        <v-btn 
          class="p-0"
          color="#E9E9FF"
          text
          @click="goToChat"
          style="height: fit-content; width: fit-content"
        >
          <b-img
            :src="require('../assets/newChat.png')"
            style="max-height: 350px; max-width: 350px"
          />
        </v-btn>
      </div>
      <div v-if="step === 10"
        class="col-12 col-lg-4 text-center"
        style="height: fit-content; width: fit-content"
      >
        <v-btn
          v-b-modal.logsModal
          class="p-0"
          color="#FFF2E9"
          text
          style="height: fit-content; width: fit-content"
        >
          <b-img
            :src="require('../assets/chatLogs.png')"
            style="max-height: 350px; max-width: 350px"
          />
        </v-btn>
      </div>
      <div v-if="step < 5"
        class="col-12 col-lg-4 text-center"
        style="height: fit-content; width: fit-content"
      >
        <v-btn
          class="p-0"
          color="#F9EAFF"
          text
          @click="goToQuestionnaire"
          style="height: fit-content; width: fit-content"
        >
          <b-img
            :src="require('../assets/fortuneWheel.png')"
            style="max-height: 350px; max-width: 350px; pointer-events: none"
          />
        </v-btn>
      </div>
      <b-modal id="logsModal" scrollable hide-footer>
        <template #modal-header>
          <div class="row w-100">
            <div class="col-11">
              <h5>Chat logs analyzed</h5>
            </div>
            <div class="col-1">
              <v-btn text class="float-right" color="#FFFFFF">
                <b-img
                  class="mr-2"
                  @click="$bvModal.hide('logsModal')"
                  rounded
                  :src="require('../assets/back_button.png')"
                  style="max-height: 45px; max-width: 45px"
                />
              </v-btn>
            </div>
          </div>
        </template>
        <v-simple-table>
          <thead>
            <tr>
              <th class="text-left">Date</th>
              <th class="text-left">Details</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in interactions" :key="item.id">
              <td>{{ formatDate(item.date) }}</td>
              <td>
                <v-btn class="ma-2" @click="goToLogs(item.id)" small outlined fab color="#281dff">
                  <v-icon>mdi-format-list-bulleted-square</v-icon>
                </v-btn>
              </td>
            </tr>
          </tbody>
        </v-simple-table>
      </b-modal>
    </div>
  </div>
</template>

<script>
import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";
import { axiosPrivate } from "../common/axiosPrivate";
import Cookies from "js-cookie";
import moment from "moment";

export default {
  name: "HomeView",
  data() {
    return {
      employee: JSON.parse(localStorage.getItem("employee")),
      step : JSON.parse(localStorage.getItem("step")),
      interactions: [],
    };
  },
  methods: {
    goToLogs(id) {
      this.$router.push(`/chatlog/${id}`);
    },
    formatDate: function (date) {
      return moment(date).format("DD/MM/YYYY, H:mm");
    },

    goToChat() {
      this.$router.push("/chat");
    },
    goToQuestionnaire() {
      this.$router.push("/tas");
    },
    saveNotificationToken(token) {
      const payload = {
        registration_id: token,
        type: "web",
        user: 3,
      };
      axiosPrivate
        .post("register-notif-token/", payload, {
          headers: {
            "X-CSRFToken": Cookies.get("csrftoken"),
            Authorization: "Bearer " + localStorage.getItem("access_token"),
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
  async mounted() {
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
      
      let employeeData = await axiosPrivate.post(
        process.env.VUE_APP_URL + "/api/employees/retrieveEmployeeInformation",
        {
          user_id: this.employee.id
        },
        {
          headers: {
            "X-CSRFToken": Cookies.get("csrftoken"),
          },
          withCredentials: true,
        }
      )
      localStorage.setItem('employee', JSON.stringify(employeeData.data.employee))
    try {
      let response = await axiosPrivate.get(
        "employees/getSessions/" +
          this.employee.id
      );
      this.interactions = response.data.chats;
    } catch (error) {
      console.log(error);
    }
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
.card {
    background-color: white;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    max-width: 710px; 
    padding: 10px;
    margin-top: 70px;
  }
</style>
