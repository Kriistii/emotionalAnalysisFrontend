<template>
    <div class="background">
      <div class="card text-center">
        <form @submit.prevent="submitForm">
      <div class="px-5 py-5"><h2>- 1 -</h2>
        <label for="slider1">Mentre ripensavi all’episodio le emozioni che hai provato quanto ti sono sembrate: positive – negative</label>
        <div class="slider-container">
          <span class="px-3"><strong><i>Negative</i></strong></span>
          <input type="range" id="slider1" name="slider1" min="0" max="10" step="0.01" v-model="slider1Value">
          <span class="px-3"><strong><i>Positive</i></strong></span>
        </div>
      </div>
      <hr>
      <div  class="px-5 py-5"><h2>- 2 -</h2>
      <div >
        <label for="slider2">Mentre ripensavi all’episodio quanto ti sei sentito attivato: per nulla attivato - molto attivato
</label>
        <div class="slider-container">
          <span class="px-3"><strong><i>Calmo</i></strong></span>
          <input type="range" id="slider2" name="slider2" min="0" max="10" step="0.01" v-model="slider2Value">
          <span class="px-3"><strong><i>Attivato</i></strong></span>
        </div>
      </div>
      </div>
      <hr>
      <div  class="px-5 py-5"><h2>- 3 -</h2>
      <div>
        <label for="slider3">Mentre ripensavi all’episodio quanto ti sei sentito in controllo: per nulla in controllo - completamente in controllo</label>
        <div class="slider-container">
          <span class="px-3"><strong><i>Impotente</i></strong></span>
          <input type="range" id="slider3" name="slider3" min="0" max="10" step="0.01" v-model="slider3Value">
          <span class="px-3"><strong><i>In controllo</i></strong></span>
        </div>
      </div>
      </div>
      <div class="px-5 py-5">
                <button type="button" @click="submitForm" class="btn btn-primary" style="background-color: #b7b7ea !important; border-color: #b7b7ea; color: white;">Submit</button>
            </div> 
    </form>
      </div>
    </div>
  </template>
  
  
  <script>
  import axiosPrivate from 'axios';
  export default {
      name: "VasQuestionnaireView",
    data() {
      return {
        slider1Value: 5,
        slider2Value: 5,
        slider3Value: 5,
      }
    },
    async mounted() {
    let last_request_step = localStorage.getItem("last_request_step")
      if(last_request_step != 1) {
        this.$router.push('/')
      }
    },
    methods: {
      submitForm() {
        axiosPrivate.post('/employees/vas', 
        {
              employee_id: JSON.parse(localStorage.getItem("employee")).id,
              first : this.slider1Value,
              second : this.slider2Value,
              third : this.slider3Value,
              request_id : this.$route.params.id
            },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("access_token"),
          }
        }).then(response => {
          localStorage.setItem('last_request_step', 2)
          console.log(response);
          this.$router.push({
                  name: 'questionnaire',
                  params: {
                    id: this.$route.params.id
                  }
                })
          window.scrollTo(0, 0)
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
  .card {
    background-color: #fff;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    padding: 10px;
    margin: 0 auto; 
    max-width: 1200px; 
  }
  
  .background {
    padding-top: 40px;
    padding-bottom: 40px;
  }
  
  .slider-container input[type="range"] {
  width: 40%;
  height: 15px;
  margin: 0;
  background-color: rgb(238, 235, 235); /* make the slider transparent */
  outline: none;
  border-radius: 10px;
  border: 1px solid #ccc; /* add a border to the slider */
  -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
}

.slider-container input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  background-color: #f7c6c5; /* baby pink color */
  border-radius: 50%;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
  cursor: pointer;
}
.slider-container input[type="range"]::-moz-range-thumb {
    width: 20px;
    height: 20px;
    background-color: #f7c6c5; /* baby pink color */
    border-radius: 50%;
    box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
    cursor: pointer;
  }
  
  .slider-container input[type="range"]::-ms-thumb {
    width: 20px;
    height: 20px;
    background-color: #f7c6c5; /* baby pink color */
    border-radius: 50%;
    box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
    cursor: pointer;
  }

 
  </style>
  
  
  
  
  
  
  
  
  