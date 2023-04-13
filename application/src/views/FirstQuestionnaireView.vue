<template>
  <div class="background">
    <div class="card">
      <form @submit.prevent="submitForm">
        <div class="form-group">
          <label for="name">Username:</label>
          <input id="name" v-model="form.name" type="text" class="form-control" required>
        </div>

        <div class="form-group">
          <label for="surname">Occupation:</label>
          <input id="surname" v-model="form.surname" type="text" class="form-control" required>
        </div>

        <div class="form-group">
          <label for="birthday">Birthday:</label>
          <div class="d-flex justify-content-center">
            <input id="birthday" v-model="form.birthday" type="date" class="form-control" required>
          </div>
        </div>

        <div class="form-group">
          <label>Gender:</label>
          <div class="d-flex justify-content-between">
            <label for="male">
              <input id="male" v-model="form.gender" type="radio" value="Male" required> Male
            </label>
            <label for="female">
              <input id="female" v-model="form.gender" type="radio" value="Female" required> Female
            </label>
            <label for="other">
              <input id="other" v-model="form.gender" type="radio" value="Other" required> Other
            </label>
          </div>
        </div>

        <button type="submit" class="btn btn-primary">Submit</button>
      </form>
    </div>

    <b-modal
      ref="my-modal"
      hide-footer
      centered
      no-close-on-esc
      no-close-on-backdrop
      hide-header-close
    >
      <div class="d-block">
        <h5 class="text-success">
          Thank you for completing this questionnaire!
        </h5>
      </div>
      <b-button class="mt-3" variant="outline-success" block @click="hideModal">Go to homepage</b-button>
    </b-modal>
  </div>
</template>

<script>
import { axiosPrivate } from "../common/axiosPrivate";

export default {
  data() {
    return {
      form: {
        name: '',
        surname: '',
        birthday: '',
        gender: ''
      }
    }
  },
  methods: {
    async mounted() {
    let employee = JSON.parse(localStorage.getItem("employee"));
    if(employee.step != 0) {
      this.router.push('/')
    }
  },
  hideModal() {
      this.$refs["my-modal"].hide();
    },
    submitForm() {
      axiosPrivate.post('/employees/registrationForm',
       {'employee' : JSON.parse(localStorage.getItem("employee")).id})
        .then(response => {
          console.log(response.data);
          // handle successful response from backend
        })
        .catch(error => {
          console.error(error);
          // handle error response from backend
        });
      this.$refs["my-modal"].show();
    }
  }
}
</script>

<style scoped>
.background {
  background-color: blue;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.card {
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);
  max-width: 400px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.form-group {
  margin-bottom: 20px;
}

label {
}

label {
  margin-right: 20px;
  font-weight: bold;
}

input[type="radio"] {
  margin-right: 5px;
}

button[type="submit"] {
  margin-top: 20px;
  background-color: #b7b7ea;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

</style>
