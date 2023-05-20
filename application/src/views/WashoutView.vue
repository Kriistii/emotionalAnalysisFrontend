<template>
  <div class="background">
    <div class="card">
      <div class="video-container">
        <video autoplay muted :src="videoPath" type="video/mp4" @ended="redirectToHomePage"></video>
      </div>
    </div>
 
<b-modal
    ref="modal"
    hide-footer
    centered
    no-close-on-esc
    no-close-on-backdrop
    hide-header-close
  >
        <div class="d-block">
          <h5 class="text-info">
            Hai completato la prima sessione! Arrivederci!
          </h5>
        </div>
        <b-button class="mt-3" variant="outline-info" block @click="hideModal">Logout</b-button>
      </b-modal> 
      <b-modal
    ref="modal2"
    hide-footer
    centered
    no-close-on-esc
    no-close-on-backdrop
    hide-header-close
  >
        <div class="d-block">
          <h5 class="text-info">
            Hai completato le tue sessioni! Grazie!
          </h5>
        </div>
        <b-button class="mt-3" variant="outline-info" block @click="hideModal2">Logout</b-button>
      </b-modal> 
    </div>
</template>
<script>

import logout from "../common/logout";
export default {
  data() {
    return {
      videos: ["video1.mp4", "video2.mp4", "video3.mp4"],
    };
  },
  computed: {
    videoPath() {
      const randomIndex = Math.floor(Math.random() * this.videos.length);
      return require(`@/assets/videos/${this.videos[randomIndex]}`);
    },
  },
  methods: {
    hideModal() {
      this.$refs["modal"].hide();
      logout()
      this.$router.push('/login')
    },
    hideModal2() {
      this.$refs["modal2"].hide();
      logout()
      this.$router.push('/login')
    },
    redirectToHomePage() {
      let session = parseInt(localStorage.getItem("session"));  
      if(session == 3){
        this.$refs["modal"].show();
      }
      else if(session == 6){
        this.$refs["modal2"].show();
      }
      else{ //Stai zitta
        this.$router.push('/chat');
      }
    },
  },
};
</script>

<style scoped>
.background {
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.card {
  width: 800px;
  height: 500px;
  background-color: #fff;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.video-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}

video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
