<template>
  <b-card style="width: 100%; height: 100%">
    <b-row align-v="center" style="height: 10%">
      <b-col cols="6">
        <b-card-title style="color: #6464FF;" class="ml-3">Cloudia</b-card-title>
      </b-col>
      <b-col cols="6" class="text-right"
        ><v-btn class="mr-2 mb-3" text color="#6464FF" @click="closeChat">
          <v-icon>mdi-close-circle-outline</v-icon>
        </v-btn>
      </b-col>
    </b-row>

    <div class="scrollable">
      <b-card-text>
        <span v-for="(msg, i) in chat" :key="i">
          <b-row
            v-if="msg.from == 'User'"
            class="d-flex flex-row-reverse"
            align-v="center"
          >
            <b-col cols="4" sm="3" md="2" lg="1">
              <b-img rounded fluid :src="require('../assets/profile.png')" />
            </b-col>
            <b-col class="text-right" cols="6" sm="8" md="10">
              <v-chip
                :color="'#FFC78A'"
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
                :src="require('../assets/cloudia_chat.png')"
              />
            </b-col>
            <b-col cols="6" sm="8" md="10">
              <v-chip
                :color="'#A1A1E5'"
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
    </div>

    <b-card-footer class="inputField" style="background: #FFEDDE;">
      <b-row
        class="centeredRow"
        v-if="input.length == 0 && !(recordingVideo || recordingAudio)"
      >
        <b-col cols="3" sm="3" md="2" lg="1" class="p-0 text-center">
          <b-img
            @click="startRecordingAudio"
            style="max-width: 50%; max-height: 50%"
            rounded
            fluid
            :src="require('../assets/mic.png')"
          />
        </b-col>
        <b-col cols="6" sm="6" md="8" lg="10" class="p-0 text-center">
          <b-form-textarea
            style="border-radius: 25px; width: 100%; background: #FFC78A ;"
            class=""
            rows="1"
            no-resize
            v-model="input"
          ></b-form-textarea>
        </b-col>
        <b-col cols="3" sm="3" md="2" lg="1" class="p-0 text-center">
          <b-img
            @click="startRecordingVideo"
            style="max-width: 50%; max-height: 50%"
            rounded
            fluid
            :src="require('../assets/camera.png')"
          />
        </b-col>
      </b-row>
      <b-row
        align-v="center"
        class="centeredRow"
        v-if="input.length == 0 && recordingVideo"
      >
        <b-col cols="8" md="8">
          <v-icon class="blink" color="red" large>mdi-message-video</v-icon>
          <span class="ml-3"
            >To delete the recording press the trash button.</span
          >

          >
        </b-col>
        <b-col cols="1" md="2" class="text-center p-0">
          <v-btn @click="deleteRecordingVideo" icon color="red">
            <v-icon large>mdi-delete</v-icon>
          </v-btn>
        </b-col>
        <b-col cols="2" md="2" class="text-center p-0 ml-2 ml-sm-0"
          ><v-btn @click="stopRecordingVideo" icon color="#1976d2">
            <v-icon large>mdi-send</v-icon>
          </v-btn>
        </b-col>
      </b-row>
      <b-row
        align-v="center"
        class="centeredRow"
        v-if="input.length == 0 && recordingAudio"
      >
        <b-col cols="8" md="8">
          <v-icon class="blink" color="red" large>mdi-microphone</v-icon>
          <span class="ml-3"
            >To delete the recording press the thrash button.</span
          >
        </b-col>
        <b-col cols="1" md="2" class="text-center p-0">
          <v-btn @click="deleteRecordingAudio" icon color="red">
            <v-icon large>mdi-delete</v-icon>
          </v-btn>
        </b-col>
        <b-col cols="2" md="2" class="text-center p-0 ml-2 ml-sm-0"
          ><v-btn @click="stopRecordingAudio" icon color="#1976d2">
            <v-icon large>mdi-send</v-icon>
          </v-btn>
        </b-col>
      </b-row>
      <b-row class="centeredRow" v-if="input.length > 0">
        <b-col cols="10" class="p-0 text-center">
          <b-form-textarea
            ref ='inputArea'
            v-if="!recording"
            style="border-radius: 25px; width: 100%; background: #FFC78A ;"
            class=""
            rows="1"
            no-resize
            v-model="input"
            @keyup.enter="sendText"
          ></b-form-textarea>
        </b-col>
        <b-col cols="2" md="2" class="text-center p-0 ml-2 ml-sm-0"
          ><v-btn @click="sendText" icon color="#1976d2">
            <v-icon large>mdi-send</v-icon>
          </v-btn>
        </b-col>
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
      recordingVideo: false,
      recorderVideo: null,
      recordingAudio: false,
      recorderAudio: null,
      stream: null,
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
    focusArea() {
      this.$nextTick(() => {
        this.$refs.inputArea.focus();
      });
    },
    async closeChat() {
      await axios.get(process.env.VUE_APP_URL + "/api/employees/closeChat", {
        headers: {
          "X-CSRFToken": Cookies.get("csrftoken"),
        },
        withCredentials: true,
      });
      this.$router.push("/");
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
      this.sendData(this.input, null, null);
      this.input = "";
    },
    async sendData(text, audio, video) {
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

      let response = await axios.post(
        process.env.VUE_APP_URL + "/api/employees/newMessage/3",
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
    },
  },
};
</script>

<style scoped>
.card-body {
  padding: 0;
  width: 100%;
  height: 100%;
}
.scrollable {
  overflow-y: auto;
  overflow-x: hidden;
  height: 80%;
  background-image: url("../assets/background.png");
  background-size: cover;
}
.inputField{
  height: 10%;
}
.centeredRow {
  height: 100% !important;
  align-items: center;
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
