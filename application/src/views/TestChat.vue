<template>
    <div>
      <button @click="startRecording" v-if="!recording">RECORD</button>
    </div>
  </template>
  
  
  <script>
  var data = [];
  import fixWebmDuration from 'webm-duration-fix';
  import axios from 'axios'
  import Cookies from 'js-cookie'
  import RecordRTC from 'recordrtc'
  export default {
    name: "TestingChat",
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
  
        // eslint-disable-next-line 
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
        var formData = new FormData();
        formData.append("video-blob", updatedBlob, "original_video.webm");
        axios.post(process.env.VUE_APP_URL + "/api/employees/newRecording", formData, {
          headers: {
            'X-CSRFToken': Cookies.get('csrftoken'),
            "Content-Type": "multipart/form-data",         
          },
          withCredentials: true
        })
      },
    },
  };
  </script>