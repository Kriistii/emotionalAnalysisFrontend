<template>
  <div class="card" style="height: 100%; width: 100%; position: absolute; background-color: #e9e9f9;">
    <div class="card-body p-2" style="height: 90%">
      <div class="row align-items-center">
        <div class="col-6">
          <h5 style="color: #6464ff" class="card-title"></h5>
        </div>
        <div class="col-6 text-right">
          <v-btn text color="#6464FF" @click="closeChat">
            <v-icon>mdi-close-circle-outline</v-icon>
          </v-btn>
        </div>
      </div>
    <div class="card-wrapper">
      
      <ChatVue :text=text />
     
    </div> 
    <h2
        class="text-center"
        style="color:red;"
        v-if="request_id == 1"
      >Questa è una prova!</h2>
    </div>
    <div class="h-10 align-items-center" style="background: #ffedde;">
      <div
        class="row align-items-center"
        v-if="input.length == 0 && !(recordingVideo || recordingAudio)"
      >
        <div class="col-3 col-md-2 col-lg-1 text-center">
          <b-img
            @click="startRecordingVideo"
            style="max-width: 60%; max-height: 60%"
            rounded
            fluid
            :src="require('../assets/camera.png')"
          />
        </div>
        <div class="col-6 col-sm-6 col-md-8 col-lg-10 text-center">
          <h4 style="color:#0106b8">Premi l'icona della fotocamera e inizia a registrare!</h4>
        </div>
      </div>
      <div
        class="row align-items-center"
        v-if="input.length == 0 && recordingVideo"
      >
        <div class="col-8">
          <v-icon class="blink" color="red" large>mdi-message-video</v-icon>
          <span class="ml-3">Per eliminare la registrazione premi il cestino.</span
          >
          <span class="ml-3" v-if="chatDuration <= 0" style="color:red;">Ora puoi inviare il video!</span>
        </div>
        <div class="col-1 col-md-2 text-center">
          <v-btn @click="deleteRecordingVideo" icon color="red">
            <v-icon large>mdi-delete</v-icon>
          </v-btn>
        </div>
        <div class="col-2 text-center ml-sm-0">
          <v-btn @click="stopRecordingVideo" v-bind:disabled="chatDuration > 0"
               
                icon>
            <v-icon  :style="{ color: chatDuration > 0 ? 'red' : 'green' }" class="my-icon" large>mdi-send</v-icon>
          </v-btn>
        </div>
      </div>
      <div
        class="row align-items-center"
        v-if="input.length == 0 && recordingAudio"
      >
    </div>
  </div>
      <b-modal
            ref="no-requests"
            hide-footer
            centered
            no-close-on-esc
            no-close-on-backdrop
            hide-header-close
          >
        <div class="d-block">
          <h5 class="text-info">
            Non hai più richieste!
          </h5>
        </div>
        <b-button class="mt-3" variant="outline-info" block @click="hideModalNo">Back to Home</b-button>
      </b-modal>
      <b-modal
            ref="my-modal"
            hide-footer
            centered
            no-close-on-esc
            no-close-on-backdrop
            hide-header-close
          >
        <div class="d-block">
          <h5 class="text-success">
            Il tuo video dura 3 minuti, se vuoi puoi fermarti qui o continuare a parlare!
          </h5>
        </div>
        <div class="row">
          <b-button class="col cols-6 mt-3 p-auto" variant="outline-success" block @click="hideModal">Continua</b-button>
          <b-button class="col cols-6 mt-3 p-auto" variant="outline-danger" block @click="hideModalStop">Stop recording</b-button>
        </div>
      </b-modal>
      <b-modal
            ref="loading-modal"
            hide-footer
            centered
            no-close-on-esc
            no-close-on-backdrop
            hide-header-close
          >
        <div class="d-block text-center">
          <h5 style="color:#9797e8">
            Elaboro il video...
          </h5>
          <div class="loader"></div> 
        </div>
      </b-modal>
  </div>
</template>

<script>
/* eslint-disable */
var data = [];

import fixWebmDuration from "webm-duration-fix";
import Cookies from "js-cookie";
import RecordRTC from "recordrtc";
import ChatVue from "@/components/ChatVue.vue";
import { axiosPrivate } from "../common/axiosPrivate";
import moment from "moment";
import router from "@/router";

export default {
  name: "ChatboxView",
  components: {
    ChatVue,
  },
  data() {
    return {
      input: "",
      recordingVideo: false,
      recorderVideo: null,
      recordingAudio: false,
      recorderAudio: null,
      stream: null,
      timeOutMessage: null,
      timeOutChat: null,
      decreseTimer: null,
      ws: null,
      chatDuration: null,
      text: '',
      request_id:0
    };
  },
  async mounted() {
    let last_request_step = localStorage.getItem("last_request_step")
    console.log(last_request_step != null)
      if(!(last_request_step != 3 || last_request_step != null)) {
        this.$router.push('/')
      }
    try {
      axiosPrivate.post(`employees/completeNewRequest`,
          {
            employee_id: JSON.parse(localStorage.getItem("employee")).id,
          },
      ).then( response => {
              if(response.data == 400){
                 this.$refs["no-requests"].show();
              }
              else{
                this.text = response.data.text
                this.request_id = response.data.id 
              }
            })

      this.stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
    } catch (error) {
      console.log(error)
    }
;

    if (this.timeOutMessage) {
      clearTimeout(this.timeOutMessage);
    }

    if (this.timeOutChat) {
      clearTimeout(this.timeOutChat);
    }
  },
  watch: {
    chatDuration: {
      handler(value) {
        if (value > 0 && value != null) {
          if (this.decreseTimer) {
            clearTimeout(this.decreseTimer);
          }
          this.decreseTimer = setTimeout(() => {
            this.chatDuration--;
          }, 1000);
        } else {
          if (value == 0) {
            this.timerChatOver();
          }
        }
      },
      immediate: true, // This ensures the watcher is triggered upon creation
    },
  },
  methods: {
    async timerChatOver() {
      this.$refs["my-modal"].show();
    },
    hideModal() {
      this.$refs["my-modal"].hide();
    },
    hideModalStop() {
      this.stopRecordingVideo();
    },
    hideModalNo() {
      this.$refs["no-requests"].hide();
      this.$router.push("/").then(() => {
        this.$router.go();
      });
    },
    async closeChat() {
      this.$router.push("/").then(() => {
        this.$router.go();
      });
    },
    async startRecordingVideo() {
      this.chatDuration = 180 //todo 180
      this.recorderVideo = new RecordRTC.RecordRTCPromisesHandler(this.stream, {
        type: "video",
        timeSlice: 1000,
        ondataavailable: (e) => data.push(e),
      });
      await this.recorderVideo.startRecording();
      this.recordingVideo = true;
    },
    async deleteRecordingVideo() {
      this.chatDuration = null
      await this.recorderVideo.stopRecording();
      this.recordingVideo = false;
      data = [];
    },
    async stopRecordingVideo() {
      await this.recorderVideo.stopRecording();
      this.recordingVideo = false;
      this.recorderVideo.onstop = this.sendData(
        new Blob(data, { type: data[0].type })
      );
      data = [];
    },
    async sendData(video){
      this.$refs["loading-modal"].show();
      let formData = new FormData();
      var updatedVideo = await fixWebmDuration(video);
      formData.append("video-blob", updatedVideo, "original_video.webm");
      formData.append('request_id', this.request_id);
      formData.append('employee_id', JSON.parse(localStorage.getItem("employee")).id)
      try {
      axiosPrivate.post(`employees/newSession`,
      formData, {
          headers: {
            'Content-Type': `multipart/form-data`,
          },
      }).then( response => {
          let idEmployee = JSON.parse(localStorage.getItem("employee")).id;
          let session = parseInt(localStorage.getItem("session"));    
          let step = parseInt(localStorage.getItem("step"));
          localStorage.setItem('step', parseInt(step) + 1);
          localStorage.setItem('session', parseInt(session) + 1);
          localStorage.setItem('last_request', this.request_id)
          localStorage.setItem('last_request_step', 1)
          if(step == 6){
            this.$router.push({
                  name: 'firstvas',
                  params: {
                    id: this.request_id
                  }
                })

            }
          else{
            this.$router.push({
                  name: 'vas',
                  params: {
                    id: this.request_id
                  }
                })
          }})
    } catch (error) {
      console.log(error)
    }
      
  }
  },
};
</script>

<style scoped>
.blink {
  animation: blinker 1.5s linear infinite;
}
@keyframes blinker {
  50% {
    opacity: 0;
  }
}
.card{
  background-color: "";
}
.card-wrapper {
  display: flex;
  justify-content: center;
}
.my-icon {
    opacity: 1;
  }

  .v-btn[disabled] .my-icon {
    opacity: 0.5;
    color: gray;
  }
  
  .loader {
  border: 16px solid #b7b7ea;
  border-radius: 50%;
  border-top: 16px solid #8a8acf;
  width: 100px;
  height: 100px;
  -webkit-animation: spin 2s linear infinite; /* Safari */
  animation: spin 2s linear infinite;
  margin-left: auto;
  margin-right: auto;
}

/* Safari */
@-webkit-keyframes spin {
  0% { -webkit-transform: rotate(0deg); }
  100% { -webkit-transform: rotate(360deg); }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

</style>
