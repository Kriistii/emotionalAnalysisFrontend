<template>
  <div>
    <button @click="startRecording" v-if="!recording">RECORD</button>
  </div>
</template>

<script src="https://www.WebRTC-Experiment.com/RecordRTC.js"></script>

<script>
import recordingAPI from "@/api/recording";
import RecordRTC from '../node_modules/recordrtc/RecordRTC';
export default {
name: "TestingRecording",
  async mounted() {

    // I get the stream (audio and video)
    let stream = await navigator.mediaDevices.getUserMedia({video: true, audio: true});
    this.recorder = new RecordRTC.RecordRTCPromisesHandler(stream, {
      type: 'video',
      mimeType: 'video/mp4',
      timeSlice: 1000,
      ondataavailable: this.send,
    });
  },

  data() {
    return {
      recording: false,
      recorder: null,
      ws: null,
    }
  },
  methods: {
    async startRecording() {
      await this.recorder.startRecording();
      this.recording = true;

      // recordings finishes automatically after 2 secs
      const myTimeout = setTimeout(this.stopRecording, 2000);
    },
    async stopRecording() {
      await this.recorder.stopRecording();
      this.recording = false;
      let blob = await this.recorder.getBlob();
      // when the recording is finished, the video is saved locally
      RecordRTC.invokeSaveAsDialog(blob, 'original_video.mp4');
    },
    async send(blob) {
      console.log(blob);
      await recordingAPI.postRecording(blob);
    }
  }
}
</script>

<style scoped>

</style>
