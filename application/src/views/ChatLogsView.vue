<template>
  <div class="background container d-flex align-items-center">
      <v-card
        class="mx-auto pt-12 mt-12"
        max-width="700"
      >
    <v-card-text>
      <div><h5 v-if="date" style="color: #6464ff" class="card-title mb-0">
          Session {{ formatDate(date) }}
        </h5>
        <b-img
              class="rounded mx-auto d-block"
              rounded
              :src="require('../assets/cloudia_logs.png')"
              height="300"
              width="300"
            />
      </div>
      <p class="text-h4 text--primary" v-if="request" style="color: #6464ff" >
        {{ request }}
      </p>
      <p>Text :</p>
      <div class="text--primary">
        <h5 v-if="text" style="color: #6464ff" class="card-text mb-0">
             {{ text }}
        </h5>
      </div>
    </v-card-text>
  </v-card>
  </div>
 
</template>

<script>
import { axiosPrivate } from "../common/axiosPrivate";
import Cookies from "js-cookie";
import moment from "moment";

export default {
  name: "ChatLogsView",
  data() {
    return {
      date: null,
      text: '',
      request: ''
    };
  },
  methods: {
    formatDate: function (date) {
      return moment(date).format("DD/MM/YYYY, H:mm");
    },
  },
  async mounted() {
    try {
      let response = await axiosPrivate.post(
        "employees/retrieveChatLogsEmployee",
        {
          chat_id: this.$route.params.idChat,
        },
        {
          headers: {
            "X-CSRFToken": Cookies.get("csrftoken"),
            Authorization: "Bearer " + localStorage.getItem("access_token"),
          },
        }
      );
      let data = response.data.logs
      this.request = data.request.text;
      this.text = data.text;
      this.date = data.date;
    } catch (error) {
      console.log(error);
    }
  },
};
</script>
<style>
 .background {
  background-image: url("../assets/log-bg.jpeg");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
  height: 100%;
  max-width: 100% !important;
}
</style>