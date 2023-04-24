<template>
  <div class="background">
    <div class="card">
      <div class="video-container">
        <video autoplay muted :src="videoPath" type="video/mp4" @ended="redirectToHomePage"></video>
      </div>
    </div>
  </div>
</template>

<script>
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
    redirectToHomePage() {
      this.$router.push('/');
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
