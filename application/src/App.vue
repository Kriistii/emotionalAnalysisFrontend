<template>
  <v-app>
    <v-app-bar app color="#B7B7EA" dark>
      <v-btn class="p-0" color="#B7B7EA" text @click="goToHome">
        <b-img
          class="mr-2"
          rounded
          :src="require('./assets/cloudia_navbar.png')"
          style="max-height: 65px; max-width: 65px; "
        />
        <div style="color: #281dff">Stress@Work</div>
      </v-btn>
      <v-spacer></v-spacer>
      

        <h5 class="my-0 mr-1" style="font-weight: 5000;">3</h5>
          <b-avatar size="2.2rem"  :src="require('./assets/coin.png')"/>

      <div class="ml-2" style="color: #281dff">
        Username 
      </div>
      
          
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
      this.$router.push("/");
    },
  },
};
</script>
