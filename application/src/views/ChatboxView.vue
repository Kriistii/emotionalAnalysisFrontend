<template>
  <div class="card" style="height: 100%; width: 100%; position: absolute">
    <div class="card-body p-2" style="height: 90%">
      <div class="row align-items-center">
        <div class="col-6">
          <h5 style="color: #6464ff" class="card-title mb-0">Cloudia</h5>
        </div>
        <div class="col-6 text-right">
          <span @click="timerChatOver">{{ chatDuration }}</span>

          <v-btn text color="#6464FF" @click="closeChat">
            <v-icon>mdi-close-circle-outline</v-icon>
          </v-btn>
        </div>
      </div>
      <ChatVue />
      <div class="col-6 col-sm-6 col-md-8 col-lg-10 text-center">
        <h2 style="color:#0106b8">{{ text }}</h2>
       </div>
    </div>
    <div class="h-10 align-items-center" style="background: #ffedde">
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
          <h2 style="color:#0106b8">Press the camera button and start recording!</h2>
        </div>
      </div>
      <div
        class="row align-items-center"
        v-if="input.length == 0 && recordingVideo"
      >
        <div class="col-8">
          <v-icon class="blink" color="red" large>mdi-message-video</v-icon>
          <span class="ml-3"
            >To delete the recording press the trash button.</span
          >
        </div>
        <div class="col-1 col-md-2 text-center">
          <v-btn @click="deleteRecordingVideo" icon color="red">
            <v-icon large>mdi-delete</v-icon>
          </v-btn>
        </div>
        <div class="col-2 text-center ml-sm-0">
          <v-btn @click="stopRecordingVideo" icon color="#1976d2">
            <v-icon large>mdi-send</v-icon>
          </v-btn>
        </div>
      </div>
      <div
        class="row align-items-center"
        v-if="input.length == 0 && recordingAudio"
      >
    </div>
  </div>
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
      chatDuration: 180,
      text: '',
      request_id:0
    };
  },
  async mounted() {
    // I get the stream (audio and video)
    try {
      axiosPrivate.post(`employees/completeNewRequest`,
          {
            employee_id: JSON.parse(localStorage.getItem("employee")).id,
          },
      ).then( response => {
              this.text = response.data.text
              this.request_id = response.data.id 
            })

      this.stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
    } catch (error) {
      //TODO display an error if they don't have video/audio
    }
    let idEmployee = JSON.parse(localStorage.getItem("employee")).id;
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
        if (value > 0) {
          if (this.decreseTimer) {
            clearTimeout(this.decreseTimer);
          }
          this.decreseTimer = setTimeout(() => {
            this.chatDuration--;
          }, 1000);
        } else {
          this.timerChatOver();
        }
      },
      immediate: true, // This ensures the watcher is triggered upon creation
    },
  },
  methods: {
    async timerChatOver() {
      let response;
      let employee = JSON.parse(localStorage.getItem("employee"));
      try {
        /*response = await axiosPrivate.post(
          "employees/timerChatOver",
          {
            user_id: employee.id,
          },
          {
            headers: {
              "X-CSRFToken": Cookies.get("csrftoken"),
            },
            withCredentials: true,
          }
        );
        */
      } catch (err) {
        console.log(err);
      }
      console.log(response);
    },
    focusArea() {
      this.$nextTick(() => {
        this.$refs.inputArea.focus();
      });
    },
    async closeChat() {
      this.$router.push("/").then(() => {
        this.$router.go();
      });
    },
    async startRecordingVideo() {
      console.log(data);
      this.recorderVideo = new RecordRTC.RecordRTCPromisesHandler(this.stream, {
        type: "video",
        timeSlice: 1000,
        ondataavailable: (e) => data.push(e),
      });
      await this.recorderVideo.startRecording();
      this.recordingVideo = true;
    },
    async deleteRecordingVideo() {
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
      let formData = new FormData();
      var updatedVideo = await fixWebmDuration(video);
      formData.append("video-blob", updatedVideo, "original_video.webm");
      formData.append('request_id', this.request_id);
      formData.append('employee_id', JSON.parse(localStorage.getItem("employee")).id)
      return axiosPrivate.post(`employees/newSession`,
      formData, {
          headers: {
            'Content-Type': `multipart/form-data`,
          },
      })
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
</style>
