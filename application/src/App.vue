<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      
      <v-btn class="p-0" text @click="goToHome">
        <b-img
        class="mr-2"
        rounded
        :src="require('./assets/cloudia_navbar.png')"
        style="max-height: 65px; max-width: 65px"
      />
        Stress@Work
      </v-btn>
      <v-spacer></v-spacer>
      Username
      <v-btn icon> <v-icon> mdi-heart </v-icon> </v-btn>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: "App",
  methods: {
    goToHome() {
      this.$router.push('/')
    }
  }
};
</script>
