<template>
  <v-app>
    <v-app-bar app color="#B7B7EA" dark>
      <v-btn class="p-0 mr-12" color="#B7B7EA" text @click="goToHome">
        <b-img
          class="mr-2"
          rounded
          :src="require('./assets/cloudia_navbar.png')"
          style="max-height: 65px; max-width: 65px"
        />
        <div style="color: #281dff">Emotional Analysis</div>
      </v-btn>
      <v-spacer />
      <template v-if="shouldShowProgressBar">
        <progress-bar :step="currentStep" :totalSteps="13" />
      </template>


     

      <v-btn v-if="employee" class="ml-md-10" style="color: #B7B7EA" text @click="quit"> <div v-if="employee" class="ml2 mr-5" style="color: #281dff">
        {{ employee.username }} 
      </div>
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
import ProgressBar from './components/ProgressBar.vue';
export default {
  name: "App",
  components: {
    ProgressBar
  },
  data() {
    return {
      employee: JSON.parse(localStorage.getItem("employee")),
      currentStep: parseInt(localStorage.getItem("step")),
      totalSteps: 12,
    };
  },
  mounted() {
    // Initialize the yourValue data property with the current value from local storage
    this.currentStep = parseInt(localStorage.getItem('step')) || 0;

    this.startLocalStorageWatcher();
  },
  beforeDestroy() {
    // Clean up the event listener when the component is destroyed
    this.stopLocalStorageWatcher();
  },
  computed: {
    shouldShowProgressBar() {
      // Replace '/login' with the route path you want to exclude from showing the progress bar
      return this.$route.path !== '/login';
    },
  },
  methods: {
    startLocalStorageWatcher() {
      // Set up an interval to check for changes every 1 second
      this.localStorageWatcher = setInterval(() => {
        const newValue = parseInt(localStorage.getItem('step') || 0);
        if (newValue !== this.currentStep) {
          // Update the yourValue data property if a change is detected
          this.currentStep = newValue;
        }
      }, 1000);
    },
    stopLocalStorageWatcher() {
      // Clear the interval when no longer needed
      clearInterval(this.localStorageWatcher);
    },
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
