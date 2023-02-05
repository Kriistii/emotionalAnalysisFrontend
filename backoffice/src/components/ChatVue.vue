<template>
    <div ref="chat" class="card-text scrollable" style="height: 90%">
      <span ref="messages" v-for="(msg, i) in this.chat" :key="i">
        <div
          class="row align-items-center d-flex flex-row-reverse"
          v-if="msg.from == 'User'"
        >
          <div class="col-4 col-sm-3 col-md-2 col-lg-1">
            <b-img
              rounded
              fluid
              size="2rem"
              :src="require('../assets/profile.png')"
            />
          </div>
          <div class="text-right col-8 col-sm-9 col-md-10 col-lg-11">
            <v-chip
              :color="'#FFC78A'"
              dark
              style="height: auto; white-space: normal"
              class="pa-4 mb-2"
            >
              <span class="text-secondary mt-5 mr-5" style="font-size: 0.7rem;">{{formatHours(msg.timestamp )}}</span>
              <span>{{ msg.text }}</span>
              
            </v-chip>
          </div>
        </div>
        <div class="row align-items-center" v-else>
          <div class="col-4 col-sm-3 col-md-2 col-lg-1">
            <b-img
              rounded
              fluid
              size="2rem"
              :src="require('../assets/cloudia_chat.png')"
            />
          </div>
          <div class="col-8 col-sm-9 col-md-10 col-lg-11">
            <v-chip
              :color="'#A1A1E5'"
              dark
              style="height: auto; white-space: normal"
              class="pa-4 mb-2"
            >
              <span>{{ msg.text }}</span>
              <span class="text-secondary mt-5 ml-5" style="font-size: 0.7rem;">{{formatHours(msg.timestamp )}}</span>
            </v-chip>
          </div>
        </div>
      </span>
    </div>
  </template>
  
  <script>
  import moment from 'moment';
  export default {
    name: "ChatVue",
    props: {
      chat: Array,
    },
    methods: {
      scrollChatTop() {
        this.$refs.chat.scrollTop = this.$refs.chat.lastElementChild.offsetTop;
      },
      formatHours: function (date) {
        console.log(moment(date).format("H:mm:ss"))
        return moment(date).format("H:mm:ss");
      },
    },
  };
  </script>
  
  <style scoped>
  .scrollable {
    overflow-y: auto;
    overflow-x: hidden;
    background-image: url("../assets/background.png");
    background-size: cover;
  }
  </style>
  