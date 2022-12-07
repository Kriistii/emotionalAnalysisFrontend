<template>
  <div class="card" style="height: 100%; width: 100%; position: absolute">
    <div class="card-body p-2" style="height: 90%">
      <div class="row align-items-center">
        <div class="col-6">
          <h5 style="color: #6464ff" class="card-title mb-0">Cloudia</h5>
        </div>
        <div class="col-6 text-right">
          <v-btn text color="#6464FF" @click="closeChat">
            <v-icon>mdi-close-circle-outline</v-icon>
          </v-btn>
        </div>
      </div>
      <div ref="chat" class="card-text scrollable" style="height: 90%">
        <span ref="messages" v-for="(msg, i) in chat" :key="i">
          <div class="row d-flex flex-row-reverse" v-if="msg.from == 'User'">
            <div class="col-sm-3 col-md-2 col-lg-1">
              <b-img rounded fluid :src="require('../assets/profile.png')" />
            </div>
            <div class="text-right col-sm-4 col-md-10 col-lg-11">
              <v-chip
                :color="'#FFC78A'"
                dark
                style="height: auto; white-space: normal"
                class="pa-4 mb-2"
              >
                {{ msg.text }}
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
                {{ msg.text }}
              </v-chip>
            </div>
          </div>
        </span>
      </div>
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
import {axiosPrivate} from '../common/axiosPrivate'
export default {
  name: "ChatboxView",
  data() {
    return {
      input: "",
      chat: [
        {
          from: "Chatbot",
          text: "Hello Alessio I am Cloudia, the first bot that will make you talk during work hours!",
        },
      ],
      recordingVideo: false,
      recorderVideo: null,
      recordingAudio: false,
      recorderAudio: null,
      stream: null,
      timeOutMessage: null,
      timeOutChat: null,
      ws: null
    };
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
    let idEmployee = JSON.parse(localStorage.getItem("employee")).id
    this.ws = new WebSocket(`ws://localhost:8000/chatSession/${idEmployee}`);

    this.ws.onmessage = (event) => {
      let data = JSON.parse(event.data)
      this.appendAnswer(data.answer_chatbot)
    }

    if (this.timeOutMessage) {
      clearTimeout(this.timeOutMessage);
    }

    if (this.timeOutChat) {
      clearTimeout(this.timeOutChat);
    }

    this.timeOutMessage = setTimeout(async () => {
      this.chat.push({ from: "Chatbot", text: "Hey, you still there?" });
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
  },
  methods: {
    appendAnswer(answer) {
      this.chat.push({ from: "Chatbot", text: answer })
    },
    refreshTimeout() {
      if (this.timeOutMessage) {
        clearTimeout(this.timeOutMessage);
      }
      this.timeOutMessage = setTimeout(() => {
        this.chat.push({ from: "Chatbot", text: "Hey, you still there?" });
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
      this.$router.push("/");
      } catch (error) {
        console.log(error)
      }
    },
    async startRecordingVideo() {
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
      this.recorder.onstop = this.sendData(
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
      this.recorder.onstop = this.sendData(null, blob, null);
      data = [];
    },
    sendText(event) {
      if (event) {
        event.preventDefault();
      }
      this.chat.push({ from: "User", text: this.input });
      this.$nextTick(() => {
        this.$refs.chat.scrollTop = this.$refs.chat.lastElementChild.offsetTop;
      });
      this.sendData(this.input, null, null);
      this.input = "";
    },
    /* eslint-disable */
    async sendData(text, audio, video) {
      /*
      var formData = new FormData();

      if (text) {
        formData.append("text", text);
      }
      if (audio) {
        formData.append("audio-blob", audio, "original_audio.wav");
        this.chat.push({ from: "User", text: "..." });
      }
      if (video) {
        var updatedVideo = await fixWebmDuration(video);
        formData.append("video-blob", updatedVideo, "original_video.webm");
        this.chat.push({ from: "User", text: "..." });
      }
      try {
        let response = await axiosPrivate.post(
          "employees/newMessage/3",
          formData,
          {
            headers: {
              "X-CSRFToken": Cookies.get("csrftoken"),
              "Content-Type": "multipart/form-data",
            },
            withCredentials: true,
          }
        );
        if (video || audio) {
          this.chat.pop();
          this.chat.push({ from: "User", text: response.data.question });
        }
        this.chat.push({ from: "Chatbot", text: response.data.answer_chatbot });
        this.$nextTick(() => {
          this.$refs.chat.scrollTop =
            this.$refs.chat.lastElementChild.offsetTop;
        });
      } catch (error) {
        console.log(error)
      }
      */
     
      console.log(this.ws) 
      this.ws.send(text)
      

      if (this.timeOutMessage) {
        clearTimeout(this.timeOutMessage);
      }

      if (this.timeOutChat) {
        clearTimeout(this.timeOutChat);
      }

      this.timeOutMessage = setTimeout(async () => {
        this.chat.push({ from: "Chatbot", text: "Hey, you still there?" });
        this.timeOutChat = setTimeout(() => {
          this.closeChat();
        }, 60000);
      }, 60000);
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
.blink {
  animation: blinker 1.5s linear infinite;
}
@keyframes blinker {
  50% {
    opacity: 0;
  }
}
</style>
