<template>
    <div class="background">
      <div class="card text-center">
        <form @submit.prevent="submitForm">
      <div class="px-5 py-5"><h2>- 1 -</h2>
        <p style="text-align: justify;">
          
           La prima scala, valenza, si riferisce a quanto il tuo ricordo ti faccia provare emozioni negative vs. positive. 
          Ad un estremo di questa scala, ti senti infelice, infastidito, insoddisfatto, malinconico, disperato o annoiato. 
          Quando provi <strong><i>esclusivamente emozioni negative</i></strong> posiziona il cursore all’estremo della scala in corrispondenza 
          dell’etichetta emozioni negative.
          L’altro estremo di questa scala è quando ti senti felice, soddisfatto, contento, pieno di speranza. Puoi indicare 
          di provare <strong><i>esclusivamente emozioni positive</i></strong> posizionandoti all’estremo della scala in cui compare l’etichetta emozioni
           positive. Se ti senti completamente neutrale, e <strong><i> non provi emozioni negative né positive </i></strong>puoi posizionare il cursore al
            centro della scala.
            Come puoi vedere, la scala è rappresentata da una linea continua che permette di dare anche dei punteggi intermedi.

        </p>
        <label for="slider1">Mentre ripensavi all’episodio le emozioni che hai provato quanto ti sono sembrate: positive – negative</label>
        <div class="slider-container">
          <span class="px-3"><strong><i>Negative</i></strong></span>
          <input type="range" id="slider1" name="slider1" min="0" max="10" step="0.01" v-model="slider1Value">
          <span class="px-3"><strong><i>Positive</i></strong></span>
        </div>
      </div>
      <hr>
      <div  class="px-5 py-5"><h2>- 2 -</h2>
        <p  style="text-align: justify;">
        La seconda scala rappresenta lo stato di arousal o attivazione e si riferisce a quanto un ricordo ti faccia sentire calmo vs. attivato. 
        Ad un estremo di questa scala, ti senti rilassato, calmo, tranquillo, pacifico, o non eccitato. Quanto ti senti <strong><i>completamente calmo</i></strong> posiziona
         il cursore all’estremo della scala in corrispondenza dell’etichetta “calmo”.
L’altro estremo di questa scala è quando ti senti emotivamente coinvolto, eccitato, frenetico, nervoso, completamente sveglio o attivato.
 Puoi indicare di sentirti <strong><i>completamente attivato</i></strong> posizionando il cursore all’estremo della scala in cui compare l’etichetta attivato.
 Se ti senti <strong><i> mediamente attivato</i></strong> puoi posizionare il cursore al centro della scala. Come puoi vedere, la scala è rappresentata da una linea continua 
 che permette di dare anche dei punteggi di attivazione intermedi.

      </p>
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
        <p  style="text-align: justify;">
         La terza scala, che rappresenta il livello di dominanza, si riferisce a quanto il ricordo ti faccia sentire impotente vs. in controllo. 
        Ad un estremo di questa scala, ti senti sottomesso, in balia degli eventi, non in controllo della situazione, influenzato. Quando ti senti 
        <strong><i>completamente impotente </i></strong>posiziona il cursore all’estremo della scala in corrispondenza dell’etichetta “impotente”. L’altro estremo di questa 
        scala è quando ti senti sicuro, influente, potente, autonomo, totalmente capace di gestire la situazione. Puoi indicare di sentirti 
        <strong><i>completamente in controllo</i></strong> posizionando il cursore all’estremo della scala in cui compare l’etichetta “in controllo”. 
        Se ti senti <strong><i>mediamente 
        in controllo</i></strong>, puoi posizionare il cursore al centro della scala. Come puoi vedere, la scala è rappresentata da una linea continua che permette
         di dare anche dei punteggi di dominanza intermedi.
      </p>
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
      name: "FirstVasQuestionnaireView",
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
  
  
  
  
  
  
  
  
  