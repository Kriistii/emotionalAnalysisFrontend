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
            @click="startRecordingAudio"
            style="max-width: 60%; max-height: 60%"
            rounded
            fluid
            :src="require('../assets/mic.png')"
          />
        </div>
        <b-col cols="6" sm="6" md="8" lg="10" class="p-0 text-center">
          <b-form-textarea
            autofocus
            style="border-radius: 25px; width: 100%; background: #ffc78a"
            class="my-2"
            rows="1"
            no-resize
            v-model="input"
          ></b-form-textarea>
        </b-col>
        <div class="col-3 col-md-2 col-lg-1 text-center">
          <b-img
            @click="startRecordingVideo"
            style="max-width: 60%; max-height: 60%"
            rounded
            fluid
            :src="require('../assets/camera.png')"
          />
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
        <div class="col-8">
          <v-icon class="blink" color="red" large>mdi-microphone</v-icon>
          <span class="ml-3"
            >To delete the recording press the thrash button.</span
          >
        </div>
        <div class="col-1 col-md-2 text-center">
          <v-btn @click="deleteRecordingAudio" icon color="red">
            <v-icon large>mdi-delete</v-icon>
          </v-btn>
        </div>
        <div class="col-2 text-center ml-2 ml-sm-0">
          <v-btn @click="stopRecordingAudio" icon color="#1976d2">
            <v-icon large>mdi-send</v-icon>
          </v-btn>
        </div>
      </div>
      <div class="row align-items-center" v-if="input.length > 0">
        <div class="col-10 text-center">
          <b-form-textarea
            ref="inputArea"
            style="border-radius: 25px; width: 100%; background: #ffc78a"
            class="my-2"
            rows="1"
            no-resize
            v-model="input"
            @change="refreshTimeout"
            @keyup.enter="sendText"
          ></b-form-textarea>
        </div>
        <div class="col-2 text-center">
          <v-btn @click="sendText" icon color="#1976d2">
            <v-icon large>mdi-send</v-icon>
          </v-btn>
        </div>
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
      chat: [
        {
          from: "Chatbot",
          text:
            "Hello " +
            JSON.parse(localStorage.getItem("employee")).name +
            "! I am Cloudia, the first bot that will make you talk during work hours!",
          timestamp: moment(),
        },
      ],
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
      this.appendAnswer(data.answer_chatbot);
      this.$nextTick(() => {
        this.$refs.chat.scrollChatTop();
      });
    };

    if (this.timeOutMessage) {
      clearTimeout(this.timeOutMessage);
    }

    if (this.timeOutChat) {
      clearTimeout(this.timeOutChat);
    }

    this.timeOutMessage = setTimeout(async () => {
      this.chat.push({
        from: "Chatbot",
        text: "Hey, you still there?",
        timestamp: moment(),
      });
      this.chatDuration = this.chatDuration + 60;
      this.timeOutChat = setTimeout(() => {
        this.closeChat();
      }, 60000);
    }, 60000);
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
        this.appendAnswer(response.data.text1);
        this.appendAnswer(response.data.text2);
        this.$nextTick(() => {
          this.$refs.chat.scrollChatTop();
        });
        if (response.data.coin) {
          employee.coins++;
          localStorage.setItem("employee", JSON.stringify(employee));
        }
      } catch (err) {
        console.log(err);
      }
      console.log(response);
    },
    appendAnswer(answer) {
      this.chat.push({ from: "Chatbot", text: answer, timestamp: moment() });
    },
    refreshTimeout() {
      if (this.timeOutMessage) {
        clearTimeout(this.timeOutMessage);
      }
      if (this.timeOutChat) {
        clearInterval(this.timeOutChat);
      }
      this.timeOutMessage = setTimeout(() => {
        this.chat.push({
          from: "Chatbot",
          text: "Hey, you still there?",
          timestamp: moment(),
        });
        this.chatDuration = this.chatDuration + 60;
        this.timeOutChat = setTimeout(() => {
          this.closeChat();
        }, 60000);
      }, 60000);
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
    async deleteRecordingAudio() {
      await this.recorderAudio.stopRecording();
      this.recordingAudio = false;
      data = [];
    },
    async stopRecordingAudio() {
      await this.recorderAudio.stopRecording();
      var blob = await this.recorderAudio.getBlob();
      this.recordingAudio = false;
      this.recorderAudio.onstop = this.sendData(null, blob, null);
      data = [];
    },
    sendText(event) {
      if (event) {
        event.preventDefault();
      }
      this.chat.push({ from: "User", text: this.input, timestamp: moment() });
      this.$nextTick(() => {
        this.$refs.chat.scrollChatTop();
      });
      this.sendData(this.input, null, null);
      this.input = "";
    },
    async sendData(text, audio, video) {
      if (text) {
        this.ws.send(JSON.stringify({ data: text }));
      }
      if (audio) {
        this.ws.send(audio);
        this.chat.push({ from: "User", text: "..." });
      }
      if (video) {
        var updatedVideo = await fixWebmDuration(video);
        this.ws.send(updatedVideo);
        this.chat.push({ from: "User", text: "..." });
      }

      if (this.timeOutMessage) {
        clearTimeout(this.timeOutMessage);
      }

      if (this.timeOutChat) {
        clearTimeout(this.timeOutChat);
      }

      this.timeOutMessage = setTimeout(async () => {
        this.chat.push({ from: "Chatbot", text: "Hey, you still there?" });
        this.chatDuration = this.chatDuration + 60; //Increse the timer again since the user was afk
        this.timeOutChat = setTimeout(() => {
          this.closeChat();
        }, 60000);
      }, 60000);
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
