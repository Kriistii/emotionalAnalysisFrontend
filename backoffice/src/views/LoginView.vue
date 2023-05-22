<template>
  <div id="body-div" class="text-center">
    <div class="form-signin wrapper">
      <img class="mb-4" src="@/assets/cloudia.png" alt="" width="240" height="auto">
      <br><br>
      <h1 class="font-weight-bold">Emotional Analysis</h1>
      <h3 class="mb-3 font-weight-bold">Backoffice login</h3>

      <div class="form-signin">
        <v-text-field type="email" 
          v-model="email"
          placeholder="Email"
          @keyup.enter="login" 
          name="email" 
          required
        ></v-text-field>
        <v-text-field type="password" 
          name="password"
          v-model="password"
          placeholder="Password" required
          @keyup.enter="login"
        ></v-text-field><br>
        <v-btn class="btn btn-lg btn-primary btn-block" @click="login">Login</v-btn>
      </div>

      <p th:text="${errorMsg}" th:class="'alert alert-danger'"></p>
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
      let employerData = await axios.post(
        process.env.VUE_APP_URL + "/api/employees/retrieveEmployerInformation",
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
      localStorage.setItem('employer', JSON.stringify(employerData.data.employer))
      this.$router.push('/')
      this.$router.go(0)
      } catch (error) {
        console.log(error)
      }
      
    }
  }
};
</script>

<style scoped>
html,
#body-div {
  padding: 0;
  margin: 0;
  width: 100%;
  min-height: 100vh;
}

#body-div {
    display: -ms-flexbox;
    display: flex;
    -ms-flex-align: center;
    align-items: center;
    padding-top: 40px;
    padding-bottom: 40px;
}

#body-div {
  background-image: url("../assets/background.png");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
  height: 100%;
  max-width: 100% !important;
}

.wrapper {
    margin: auto;
    background-color: #b7b7ea;
    border: 8px solid #0000ff;
    border-radius: 15px;
    width: 400px;
}

.form-signin {
    width: 100%;
    max-width: 450px;
    padding: 15px;
    margin: auto;
}

.form-signin .checkbox {
    font-weight: 400;
}

.form-signin .form-control {
    position: relative;
    box-sizing: border-box;
    height: auto;
    padding: 10px;
    font-size: 16px;
}

.form-signin .form-control:focus {
    z-index: 2;
}

.form-signin input[type="email"] {
    margin-bottom: -1px;
    border-bottom-right-radius: 0;
    border-bottom-left-radius: 0;
}

.form-signin input[type="password"] {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
}
</style>