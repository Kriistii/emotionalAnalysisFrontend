<template>
  <div class="background">
    <div class="card">
      <h4 class="card-title">Informazioni Generali</h4>
      <form @submit.prevent="submitForm">
        <div class="form-group">
          <label for="age">Età:</label>
          <div class="d-flex justify-content-center">
            <input id="age" v-model.number="form.age" type="number" class="form-control" required>
            
          </div>     
          <span class="errors" v-if="errors.age">{{ errors.age }}</span>
      </div>

      <div class="form-group">
          <label>Educazione:</label>
          <select v-model="form.education" class="form-control" required>
            <option value="" disabled selected>Seleziona Educazione</option>
            <option value="licenza media">Licenza Media</option>
            <option value="diploma di istituto superiore">Diploma di Istituto Superiore</option>
            <option value="laurea triennale">Laurea Triennale</option>
            <option value="laurea magistrale">Laurea Magistrale</option>
            <option value="specializzazioni post laurea magistrale">Specializzazioni post laurea magistrale (e.g., Master, Dottorato)</option>
          </select>
          <span class="errors" v-if="errors.education">{{ errors.education }}</span>
      </div>

      <div class="form-group">
          <label>Facoltà:</label>
          <select  v-model="form.faculty" class="form-control" required >
            <option value="" disabled selected>Seleziona Facoltà</option>
            <option value="Economia">Economia</option>
            <option value="Statistica">Statistica</option>
            <option value="Giurisprudenza">Giurisprudenza</option>
            <option value="Medicina">Medicina</option>
            <option value="Psicologia">Psicologia</option>
            <option value="Scienze naturali">Scienze naturali</option>
            <option value="Scienze della formazione">Scienze della formazione</option>
            <option value="Sociologia">Sociologia</option>
            <option value="Storia">Storia</option>
            <option value="Filosofia">Filosofia</option>
            <option value="Lettere">Lettere</option>
            <option value="Ingegneria">Ingegneria</option>
            <option value="Architettura">Architettura</option>
            <option value="Altro">Altro</option>
          </select>
          <span class="errors" v-if="errors.faculty">{{ errors.faculty }}</span>
        </div>


        <div class="form-group">
          <label>Gender:</label>
          <div class="d-flex justify-content-between">
            <label for="male">
              <input id="gender" v-model="form.gender" type="radio" value="M" required> Maschio
            </label>
            <label for="female">
              <input id="gender" v-model="form.gender" type="radio" value="F" required> Femmina
            </label>
            <label for="other">
              <input id="gender" v-model="form.gender" type="radio" value="O" required> Altro
            </label>
          </div>
            <span class="errors" v-if="errors.gender">{{ errors.gender }}</span>
        </div>
        <div class="text-center">
          <button type="submit" class="btn btn-primary center" @click="submitForm">Invia</button>
        </div>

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
          Grazie per aver completato questo questionario!
        </h5>
      </div>
      <b-button class="mt-3" variant="outline-success" block @click="hideModal">Vai alla pagina principale</b-button>
    </b-modal>
  </div>
</template>

<script>
import { axiosPrivate } from "../common/axiosPrivate";

export default {
  name: "FirstQuestionnaireView",
  
  data() {
  return {
    form: {
      gender: '',
      age: '',
      education: '',
      faculty: '',
    },
    errors: {},
  }
},
  methods: {
    mounted() {
      let step = localStorage.getItem("step");
      console.log(1)
      console.log(step)
      if(step != 0) {
        this.$router.push('/')
      }
  },
  validateForm() {
      let isValid = true;
      this.errors = {};

      if (!this.form.age) {
        this.errors.age = 'Inserisci la tua età';
        isValid = false;
      } else if (this.form.age < 18 || this.form.age > 80) {
        this.errors.age = 'L\'età deve essere compresa tra i 18 e gli 80 anni';
        isValid = false;
      }

      if (!this.form.education) {
        this.errors.education = 'Seleziona la tua educazione';
        isValid = false;
      }

      if (!this.form.faculty) {
        this.errors.faculty = 'Seleziona la tua facoltà';
        isValid = false;
      }

      if (!this.form.gender) {
        this.errors.gender = 'Per favore seleziona il tuo genere';
        isValid = false;
      }

      return isValid;
    },
  hideModal() {
      this.$router.push('/')
      this.$refs["my-modal"].hide();
    },
    submitForm() {
      if(this.validateForm()){
        if (this.form.age && this.form.education && this.form.faculty && this.form.gender) {
          axiosPrivate.post('/employees/registrationForm', {
              'employee' : JSON.parse(localStorage.getItem("employee")).id,
              'data' : this.form
            },
            {
              headers: {
                Authorization: "Bearer " + localStorage.getItem("access_token"),
              }
            })
            .then(response => {
              console.log(response.data);
              localStorage.setItem('step', 1)
              this.$refs["my-modal"].show();
            })
            .catch(error => {
              console.error(error);
            });
        } 
      }
}
  }
}
</script>

<style scoped>
.background {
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

select {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  padding: 5px 30px 5px 10px;
  border-radius: 5px;
  border: 1px solid #ddd;
  background-color: #fff;
  background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' width='16' height='16'><path d='M8 12.5l5-7h-10l5 7z'/></svg>");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 12px;
  font-size: 16px;
  font-weight: 400;
  color: #333;
}
.errors {
  color: red;
  background-color: white;
}

</style>
