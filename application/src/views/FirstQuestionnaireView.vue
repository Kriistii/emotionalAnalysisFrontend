<template>
    <div class="background">
        <div class="card">
          <form @submit.prevent="submitForm">
            <label for="name">Name:</label>
            <input id="name" v-model="form.name" type="text" required>
    
            <label for="surname">Surname:</label>
            <input id="surname" v-model="form.surname" type="text" required>
    
            <label for="birthday">Birthday:</label>
            <input id="birthday" v-model="form.birthday" type="date" required>
    
            <label>Gender:</label>
            <label for="male">
              <input id="male" v-model="form.gender" type="radio" value="Male" required> Male
            </label>
            <label for="female">
              <input id="female" v-model="form.gender" type="radio" value="Female" required> Female
            </label>
            <label for="other">
              <input id="other" v-model="form.gender" type="radio" value="Other" required> Other
            </label>
    
            <button type="submit">Submit</button>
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
        <b-button class="mt-3" variant="outline-success" block @click="hideModal"
          >Go to homepage</b-button
        >
      </b-modal>
    </div>
  </template>
  
  <script>
 import axios from 'axios';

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
    submitForm() {
      axios.post('/api/submit-form', this.form)
        .then(response => {
          console.log(response.data);
          // handle successful response from backend
        })
        .catch(error => {
          console.error(error);
          // handle error response from backend
        });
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
}
 </style>
  