<template>
  <div>
    <button @click="startRecording" v-if="!recording">RECORD</button>
  </div>
</template>

<script src="https://www.WebRTC-Experiment.com/RecordRTC.js"></script>

<script>
const mimeType = 'video/webm\;codecs=vp9';
var data = [];
import fixWebmDuration from 'webm-duration-fix';
import RecordRTC from "../node_modules/recordrtc/RecordRTC";
export default {
  name: "TestingRecording",
  props: ["bho"],
  data() {
    return {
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

      // recordings finishes automatically after 2 secs
      const myTimeout = setTimeout(this.stopRecording, 4000);
    },
    async stopRecording() {
      await this.recorder.stopRecording();
      this.recording = false;
      this.recorder.onstop = this.send(new Blob(data, { type: data[0].type }));
      data = [];
    },
    async send(blob) {
      var updatedBlob = await fixWebmDuration(blob)
      console.log(updatedBlob);
      var formData = new FormData();
      formData.append("video-blob", updatedBlob, "original_video.webm");
      const req = new XMLHttpRequest();
      req.open("POST", process.env.VUE_APP_URL + "/api/employees/newRecording");
      req.send(formData);
    },
  },
};
</script>

<style scoped></style>
