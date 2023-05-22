<template>
  <div class="background container d-flex align-items-center">
    <div class="row align-items-center flex-grow-1">
      <div v-if="step >= 5"
        class="col-12 col-lg-8"
        style="height: fit-content; width: fit-content"
      >
        <div class="card ml-15">
          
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
                  Quando sei pronto premi <strong style="color:blue;">"New Session"</strong> e racconta l’episodio che hai rievocato.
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
          class="p-0 mr-15"
          color="#E9E9FF"
          text
          @click="goToChat"
          style="height: fit-content; width: fit-content"
        >
          <b-img
            :src="require('../assets/newSession.png')"
            style="max-height: 350px; max-width: 350px"
          />
        </v-btn>
      </div>
      <div v-if="step > 100"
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
            :src="require('../assets/Questionnaire.png')"
            style="max-height: 350px; max-width: 350px"
          />
        </v-btn>
      </div>
      <div v-if="step < 5"
        class="row col-12"
        style="height: fit-content; width: fit-content"
      >
        <div class="card mx-auto">
          
          <h6 class="text-center">
            Buongiorno e grazie per aver deciso di partecipare a questo esperimento. <br>    
          </h6>
          <h6 class="text-center">
            Quando sei pronto, premi il pulsante e inizia a completare i questionari.
          </h6>
        </div>
      </div>
      <div v-if="step < 5"
        class="row col-12 text-center"
        style="height: fit-content; width: fit-content"
      >
        <v-btn
          class="pt-3 mx-auto"
          color="#F9EAFF"
          text
          @click="goToQuestionnaire"
          style="height: fit-content; width: fit-content"
        >
          <b-img
            :src="require('../assets/Questionnaire.png')"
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
      if (this.step < 6)
        this.$router.push("/")
      else 
        this.$router.push("/chat");
    },
    goToQuestionnaire() {
      if (this.step == 0)
        this.$router.push("/first")
      else if (this.step == 1)
        this.$router.push("/tas")
      else if (this.step == 2)
        this.$router.push("/bdi")
      else if (this.step == 3)
        this.$router.push("/bai")
      else if (this.step == 4)
        this.$router.push("/ders")
      else if (this.step == 5)
        this.$router.push("/panas")
      else
        this.$router.push("/")
    },
  },
  async mounted() {
      let employeeData = await axiosPrivate.post(
        process.env.VUE_APP_URL + "/api/employees/retrieveEmployeeInformation",
        {
          user_id: this.employee.user
        },
        {
          headers: {
            "X-CSRFToken": Cookies.get("csrftoken"),
          },
          withCredentials: true,
        }
      )
      localStorage.setItem('employee', JSON.stringify(employeeData.data.employee))
      if(this.step > 20){
        try {
        let response = await axiosPrivate.get(
          "employees/getSessions/" +
            this.employee.id
        );
        this.interactions = response.data.chats;
      } catch (error) {
        console.log(error);
      }
      }
      let request = localStorage.getItem("last_request");
      let request_step = localStorage.getItem("last_request_step");
        if(request_step == 1) {
          this.$router.push({
                    name: 'vas',
                    params: {
                      id: request
                    }
                  })
        }
        if(request_step == 2) {
          this.$router.push({
                    name: 'questionnaire',
                    params: {
                      id: request
                    }
                  })
        }
        let step = parseInt(localStorage.getItem("step"));
        switch (step){
          case 2:
            this.$router.push('/bdi')
            break;
          case 3:
          this.$router.push('/bai')
            break;
          case 4:
          this.$router.push('/ders')
            break;
          case 5:
          this.$router.push('/panas')
            break;
          case 9:
            this.$router.push('/panas2')
            break;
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
