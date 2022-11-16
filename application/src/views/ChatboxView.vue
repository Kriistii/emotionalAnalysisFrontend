<template>
    <b-card  style="max-width: 100%; height: 100%; padding: 0;">
        <b-card-title>Cloudia</b-card-title>
        <b-card-sub-title class="mb-2">Chat with cloudia</b-card-sub-title>
        <b-card-text style="min-height: 80%"  class="flex-grow-1 overflow-y-auto">
          <span v-for="(msg, i) in chat" :key="i">
            <b-row
              v-if="msg.from == 'User'"
              class="d-flex flex-row-reverse"
              align-v="center"
            >
              <b-col cols="4" sm="3" md="2" lg="1">
                <b-img
                  rounded
                  fluid
                  size="4.5rem"
                  :src="require('../assets/profile.jpeg')"
                />
              </b-col>
              <b-col class="text-right" cols="6" sm="8" md="10">
                <v-chip
                  :color="'primary'"
                  dark
                  style="height: auto; white-space: normal"
                  class="pa-4 mb-2"
                >
                  {{ msg.text }}
                </v-chip>
              </b-col>
            </b-row>
            <b-row v-else align-v="center">
              <b-col cols="4" sm="3" md="2" lg="1">
                <b-img
                  rounded
                  fluid
                  size="2rem"
                  :src="require('../assets/cloudia.png')"
                />
              </b-col>
              <b-col cols="6" sm="8" md="10">
                <v-chip
                  :color="'grey'"
                  dark
                  style="height: auto; white-space: normal"
                  class="pa-4 mb-2"
                >
                  {{ msg.text }}
                </v-chip>
              </b-col>
            </b-row>
          </span>
        </b-card-text>
      <b-card-footer  class="mt-auto">
          <b-row align-v="center" v-if="input.length == 0">
            <b-col cols="8" md="8">
              <b-form-textarea
                style="border-radius: 25px; width: 100%"
                class="my-2 ml-2"
                rows="1"
                no-resize
                v-model="input"
              ></b-form-textarea>
            </b-col>
            <b-col
              @click="startRecording"
              cols="1"
              md="2"
              class="text-center p-0"
            >
              <v-btn icon color="#1976d2">
                <v-icon large>mdi-microphone</v-icon>
              </v-btn>
            </b-col>
            <b-col
              @click="startRecording"
              cols="2"
              md="2"
              class="text-center p-0 ml-2 ml-sm-0"
              ><v-btn icon color="#1976d2">
                <v-icon large>mdi-message-video</v-icon>
              </v-btn>
            </b-col>
          </b-row>
          <b-row align-v="center" v-else>
            <div class="col-sm-10">
              <b-form-textarea
                @keyup.enter="sendText($event)"
                style="border-radius: 25px"
                class="my-2 ml-2"
                rows="1"
                no-resize
                v-model="input"
              ></b-form-textarea>
            </div>
            <div class="col-sm-2 text-center">
              <v-btn @click="sendText" icon color="#1976d2">
                <v-icon large>mdi-send</v-icon>
              </v-btn>
            </div>
          </b-row>
          </b-card-footer>
    </b-card>
</template>

<script>
var data = [];
import fixWebmDuration from "webm-duration-fix";
import axios from "axios";
import Cookies from "js-cookie";
import RecordRTC from "recordrtc";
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
      recording: false,
      recorder: null,
    };
  },
  async mounted() {
    // I get the stream (audio and video)
    let stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    this.recorder = new RecordRTC.RecordRTCPromisesHandler(stream, {
      type: "video",
      timeSlice: 1000,
      ondataavailable: (e) => data.push(e),
    });
  },
  methods: {
    async startRecording() {
      await this.recorder.startRecording();
      this.recording = true;
      // eslint-disable-next-line
      const myTimeout = setTimeout(this.stopRecording, 4000);
    },
    async stopRecording() {
      await this.recorder.stopRecording();
      this.recording = false;
      this.recorder.onstop = this.sendData(
        null,
        null,
        new Blob(data, { type: data[0].type })
      );
      data = [];
    },
    sendText(event) {
      if (event) {
        event.preventDefault();
      }
      this.chat.push({ from: "User", text: this.input });
      this.sendData(this.input, null, null);
      this.input = "";
    },
    async sendData(text, audio, video) {
      var formData = new FormData();

      if (text) {
        formData.append("text", text);
        console.log("ciao");
      }
      if (audio) {
        var updatedAudio = await fixWebmDuration(audio);
        formData.append("audio-blob", updatedAudio, "original_video.wav");
      }
      if (video) {
        var updatedVideo = await fixWebmDuration(video);
        formData.append("audio-blob", updatedVideo, "original_video.webm");
      }

      let response = await axios.post(
        process.env.VUE_APP_URL + "/api/employees/newRecording",
        formData,
        {
          headers: {
            "X-CSRFToken": Cookies.get("csrftoken"),
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      this.chat.push({ from: "Chatbot", text: response.data });
    },
  },
};
</script>

<style scoped></style>
