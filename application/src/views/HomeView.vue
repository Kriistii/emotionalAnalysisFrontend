<template>
  <div class="text-center">
    <v-btn outlined color="blue-grey" class="ma-2 white--text" @click="goToChat">
      Start Chat
      <v-icon right dark> mdi-wechat </v-icon>
    </v-btn>
  </div>
</template>

<script>
export default {
  name: "HomeView",
  methods: {
    goToChat() {
      this.$router.push('/chat')
    }
  }
};
</script>
