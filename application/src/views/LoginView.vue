<template>
  <div class="background container d-flex">
    <div class="login row flex-grow-1">
      <div class="col-1 col-lg-3"></div>
      <div class="col-10 col-lg-6 text-center">
        <div class="error-container" v-if="errorMessage">
          <span class="error-message">{{ errorMessage }}</span>
        </div>
        <b-form-input
          class="placeholder mb-5 text-center"
          size="lg"
          autocomplete="off"
          style="border-color: #0000ff; border-radius: 1rem; color: #0000ff !important;"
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
        <div class="mt-4">
          <v-btn size="lg" style="border-radius: 1rem;"  color="#6262B7" @click="login">
            <h4 class="my-0" style="color: white; border-radius: 1rem;">LOGIN</h4>
          </v-btn>
        </div>
      </div>
      <div class="col-1 col-lg-3"></div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import Cookies from "js-cookie";
import logout from "../common/logout";
export default {
  name: "LoginView",
  data() {
    return {
      email: "",
      password: "",
      errorMessage: "",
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
      let employee = JSON.parse(localStorage.getItem('employee'))
      let step = employee.step
      let session_no = employee.session_no
      localStorage.setItem('step', JSON.stringify(step))
      localStorage.setItem('last_request', JSON.stringify(employee.last_request))
      localStorage.setItem('last_request_step', JSON.stringify(employee.last_request_step))
      localStorage.setItem('session', JSON.stringify(session_no))
      if(step == 0){
        this.$router.push('/first')
      }
      else if(step == 9){
        this.$router.push('/panas2')
      }
      else if(step >= 12){
        logout()
      }
      else{
        this.$router.push('/')
      }
      
      this.$router.go(0)
      } catch (error) {
        console.log(error)
        this.errorMessage = "Invalid email or password";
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
  background-image: url("../assets/login-bg.png");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
  height: 100%;
  max-width: 100% !important;
}

.login {
  margin-top: 14%;
}
.error-container {
  border: 1px solid red;
  background-color: white;
  padding: 10px;
  margin-bottom: 10px;
}

.error-message {
  color: red;
}

</style>
