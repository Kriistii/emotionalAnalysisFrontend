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
      <ChatVue ref="chat" :chat="this.chat" />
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
    };
  },
  async beforeRouteLeave(to, from, next) {
    this.ws.close();
    try {
      await axiosPrivate.get("employees/closeChat", {
        headers: {
          "X-CSRFToken": Cookies.get("csrftoken"),
        },
        withCredentials: true,
      });
      if (this.timeOutMessage) {
        clearTimeout(this.timeOutMessage);
      }

      if (this.timeOutChat) {
        clearTimeout(this.timeOutChat);
      }
    } catch (err) {
      console.log(err);
    }
    next();
  },
  async mounted() {
    // I get the stream (audio and video)
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
    } catch (error) {
      //TODO display an error if they don't have video/audio
    }
    let idEmployee = JSON.parse(localStorage.getItem("employee")).id;
    this.ws = new WebSocket(`ws://localhost:8000/chatSession/${idEmployee}`);

    this.ws.onmessage = (event) => {
      let data = JSON.parse(event.data);
      if (data.type == "media") {
        this.chat.pop();
        this.chat.push({
          from: "User",
          text: data.question,
          timestamp: moment(),
        });
      }
    };

    if (this.timeOutMessage) {
      clearTimeout(this.timeOutMessage);
    }

    if (this.timeOutChat) {
      clearTimeout(this.timeOutChat);
    }
  },
  watch: {
    input(newValue) {
      //do something if toggleElement changes
      if (newValue.length) {
        this.focusArea();
      }
    },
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
        response = await axiosPrivate.post(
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
        null,
        null,
        new Blob(data, { type: data[0].type })
      );
      data = [];
    },
    async startRecordingAudio() {
      this.recorderAudio = new RecordRTC.RecordRTCPromisesHandler(this.stream, {
        type: "audio",
        mimeType: "audio/wav",
        recorderType: RecordRTC.StereoAudioRecorder,
        numberOfAudioChannels: 1,
        ondataavailable: (e) => console.log(e),
      });
      await this.recorderAudio.startRecording();
      this.recordingAudio = true;
    },
    async sendData(text, audio, video) {
      
      var updatedVideo = await fixWebmDuration(video);
      this.ws.send(updatedVideo);

      if (this.timeOutChat) {
        clearTimeout(this.timeOutChat);
      }
    
    },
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
