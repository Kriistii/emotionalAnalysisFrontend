<template>
  <div class="background container d-flex align-items-center">
    <div class="row align-items-center flex-grow-1">
      <div class="col-1 col-lg-4"></div>
      <div class="col-10 col-lg-4 text-center">
        <b-form-input
          class="placeholder mb-5 text-center"
          size="lg"
          style="border-color: #0000ff; border-radius: 1rem; color: #0000ff;"
          v-model="email"
          placeholder="Email"
          @keyup.enter="login"
        />
        <b-form-input
          class="placeholder text-center"
          type = 'password'
          v-model="password"
          size="lg"
          style="border-color: #0000ff; border-radius: 1rem; color: #0000ff;"
          placeholder="Password"
          @keyup.enter="login"
        />
        <v-btn class="p-0 mt-2" color="#B7B7EA" text>
          <div style="color: #0000ff">Forget your password?</div>
        </v-btn>
        <div class="mt-4">
          <v-btn size="lg" style="border-radius: 1rem;"  color="#6262B7" @click="login">
            <h4 class="my-0" style="color: white; border-radius: 1rem;">LOGIN</h4>
          </v-btn>
        </div>
      </div>
      <div class="col-1 col-lg-4"></div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import Cookies from "js-cookie";
export default {
  name: "LoginView",
  data() {
    return {
      email: "",
      password: "",
    };
  },
  methods: {
    async login() {
      try {
        let userData = await axios.post(
        process.env.VUE_APP_URL + "/api/login/",
        {
          email : this.email,
          password : this.password
        },
        {
          headers: {
            "X-CSRFToken": Cookies.get("csrftoken"),
          },
          withCredentials: true,
        }
      );
      localStorage.setItem('access_token', userData.data.access_token)
      localStorage.setItem('refresh_token', userData.data.refresh_token)
      //TODO add jwt token to this request
      let employeeData = await axios.post(
        process.env.VUE_APP_URL + "/api/employees/retrieveEmployeeInformation",
        {
          user_id: userData.data.user.pk
        },
        {
          headers: {
            "X-CSRFToken": Cookies.get("csrftoken"),
          },
          withCredentials: true,
        }
      )
      localStorage.setItem('employee', JSON.stringify(employeeData.data.employee))
      this.$router.push('/')
      } catch (error) {
        console.log(error)
      }
      
      
    }
  }
};
</script>

<style scoped>

.placeholder::placeholder {
  color: #0000ff;
}
.background {
  background-image: url("../assets/homepage_b.png");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
  height: 100%;
  max-width: 100% !important;
}
</style>
