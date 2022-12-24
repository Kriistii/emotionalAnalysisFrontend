<template>
  <v-app>
    <v-app-bar app color="#B7B7EA" dark>
      <v-btn class="p-0" color="#B7B7EA" text @click="goToHome">
        <b-img
          class="mr-2"
          rounded
          :src="require('./assets/cloudia_navbar.png')"
          style="max-height: 65px; max-width: 65px"
        />
        <div style="color: #281dff">Stress@Work</div>
      </v-btn>
      <v-spacer />

      <h5 v-if="employee" class="my-0 mr-2" style="font-weight: 5000">
        {{ employee.coins }}
      </h5>
      <b-avatar
        v-if="employee"
        size="2.2rem"
        :src="require('./assets/coin.png')"
      />

      <div v-if="employee" class="ml-md-2 mr-md-5" style="color: #281dff">
        {{ employee.surname }} {{ employee.name }}
      </div>

      <v-btn v-if="employee" class="ml-md-10" style="color: #B7B7EA" text @click="quit">
        <span style="color: #281dff; ">Logout </span>
        <v-icon dense color="#281dff"> mdi-logout </v-icon>
      </v-btn>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script>
import logout from "./common/logout";
export default {
  name: "App",
  data() {
    return {
      employee: JSON.parse(localStorage.getItem("employee")),
    };
  },
  mounted() {
    
  },
  methods: {
    goToHome() {
      console.log(this.employee.coins);
      this.$router.push("/");
    },
    quit() {
      logout()
      this.$router.push('/login')
      this.$router.go(0)
    }
  },
};
</script>
