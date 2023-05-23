<template>
    <div class="background container d-flex align-items-center">
      <div class="card div text-center  mx-auto pl-10 pr-10 pt-10 pb-10">
        <div class="div text-center">
                <p>Mentre ripensavi all’episodio quanto ti sei sentito :</p>
            </div>
        <form class="range-form">
            
            <div class="div text-center flex-grow-1">
                <p class="text-h6 text--primary" ><strong style=" color: #0000ff;">{{ text }}</strong></p>
            </div>
            <div class="form-group ">
                    <label for="formControlRange ">
                        Felice
                    </label><div class="row col-md-12">
                    <span class="col-md-3"><strong><i>Per Niente</i></strong></span>
                    <b-form-input id="range-1" class="h col-md-6" v-model="happiness" type="range" min="0" max="10" step="0.01"></b-form-input>
                    <span class="col-md-3" ><strong><i>Moltissimo</i></strong></span>
                </div>
              </div>
              <div class="form-group">
                
                    <label for="formControlRange">
                        Triste
                    </label><div class="row col-md-12">
                    <span class="col-md-3"><strong><i>Per Niente</i></strong></span>
                    <b-form-input id="range-1" class="s col-md-6" v-model="sadness" type="range" min="0" max="10" step="0.01"></b-form-input>
                    <span class="col-md-3" ><strong><i>Moltissimo</i></strong></span>
                </div>
              </div>
              <div class="form-group ">
                    <label for="formControlRange">
                        Arrabiato/a
                    </label>
                <div class="col-md-12 row">
                    <span class="col-md-3"><strong><i>Per Niente</i></strong></span>
                    <b-form-input id="range-1" class="a col-md-6" v-model="anger" type="range" min="0" max="10" step="0.01"></b-form-input>
                    <span class="col-md-3"><strong><i>Moltissimo</i></strong></span>
                </div>
              </div>
              <div class="form-group ">
                    <label for="formControlRange">
                        Spaventato/a (Ansioso/a)
                    </label>
                <div class="col-md-12 row">
                    <span class="col-md-3"><strong><i>Per Niente</i></strong></span>
                    <b-form-input id="range-1" class="f col-md-6" v-model="fear" type="range" min="0" max="10" step="0.01"></b-form-input>
                    <span class="col-md-3"><strong><i>Moltissimo</i></strong></span>
                </div>
              </div>
              <div class="form-group ">
                    <label for="formControlRange">
                        Calmo/a
                    </label>
                <div class="col-md-12 row">
                    <span class="col-md-3"><strong><i>Per Niente</i></strong></span>
                    <b-form-input id="range-1" class="su col-md-6" v-model="calm" type="range" min="0" max="10" step="0.01"></b-form-input>
                    <span class="col-md-3"><strong><i>Moltissimo</i></strong></span>
                </div>
              </div>
              <b-form-group label="Hai provato qualche altra emozione? Se si, quale e l’intensità" label-for="text-input">
                <b-form-input id="text-input" v-model="new_emotion"></b-form-input>
              </b-form-group>
              <div class="form-group ">
                <div class="col-md-12 row">
                  <span class="col-md-3"><strong><i>Per Niente</i></strong></span>
                    <b-form-input id="range-1" class="f col-md-6" v-model="new_emotion_score" type="range" min="0" max="10" step="0.01"></b-form-input>
                    <span class="col-md-3"><strong><i>Moltissimo</i></strong></span>
                  </div>
                </div>
            <div class="float-right">
                <button type="button" @click="submitForm" class="btn btn-primary" style="background-color: #b7b7ea !important; border-color: #b7b7ea; color: white;">Submit</button>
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
          <h5 class="text-success">Prenditi il tuo tempo per rilassarti prima di passare alla fase successiva. Quando sei pronto, premi avanti.
          </h5>
        </div>
        <b-button class="mt-3" variant="outline-success" block @click="hideModal"
          >Avanti</b-button
        >
      </b-modal>
    </div>
  </template>
  
  <script>
  import { axiosPrivate } from "../common/axiosPrivate";
  import Cookies from "js-cookie";
  export default {
    name: "HomeView",
    components: {
      
    },
    data() {
      return {
        text: "",
        request_id:0,
        happiness:5,
        anger:5,
        sadness:5,
        fear:5,
        calm:5,
        new_emotion:"",
        new_emotion_score:0,
      };
    },
    async mounted() {
    let last_request_step = localStorage.getItem("last_request_step")
      if(last_request_step != 2) {
        this.$router.push('/')
      }
    },
    methods: {
      async submitForm(){
           await axiosPrivate.post(
            "employees/fillInQuestionnaire",
            {
              employee_id: JSON.parse(localStorage.getItem("employee")).id,
              request_id : this.$route.params.id,
              happiness : this.happiness,
              sadness : this.sadness,
              anger : this.anger,
              fear : this.fear,
              neutrality : this.calm,
              new_emotion : this.new_emotion,
              new_emotion_score : this.new_emotion_score,
            },
            {
              headers: {
                "X-CSRFToken": Cookies.get("csrftoken"),
                Authorization: "Bearer " + localStorage.getItem("access_token"),
              },
            }
          ).then(response => {
            console.log(response)
          localStorage.setItem('last_request_step', 3)
          this.$refs["my-modal"].show();
        })
        .catch(error => {
          console.error(error);
          // handle error response from backend
        });
        
    },hideModal() {
      this.$router.push('/washout')
      window.scrollTo(0, 0)
      this.$refs["my-modal"].hide();
    },
    },
  };
  </script>
  
  <style scoped>
  #range-1::-webkit-slider-thumb {
  background: white;
  border: 1px #b1aaaa;
}

#range-1::-moz-range-thumb {
  background: white;
  border: 1px #b1aaaa;
}

#range-1::-ms-thumb {
  background: white;
  border: 1px #b1aaaa;
}
#range-1::-webkit-slider-runnable-track {
  height: 11px;
}

.h::-webkit-slider-runnable-track {
  background: #FBDE88 !important;
}

.h::-webkit-slider-runnable-track {
  background: #FBDE88 !important;
}

.h::-moz-range-track {
  background-color: #FBDE88;
}

.s::-webkit-slider-runnable-track {
  background: #CDE3B4 !important;
}

.s::-webkit-slider-runnable-track {
  background: #CDE3B4 !important;
}

.s::-moz-range-track {
  background-color: #CDE3B4;
}

.a::-webkit-slider-runnable-track {
  background: #ED9B99 !important;
}

.a::-webkit-slider-runnable-track {
  background: #ED9B99 !important;
}

.a::-moz-range-track {
  background-color: #ED9B99;
}
.f::-webkit-slider-runnable-track {
  background: #AAB1DC !important;
}

.f::-webkit-slider-runnable-track {
  background: #AAB1DC !important;
}

.f::-moz-range-track {
  background-color: #AAB1DC;
}

.su::-webkit-slider-runnable-track {
  background: #B7E7EE !important;
}

.su::-moz-range-track {
  background-color: #B7E7EE;
}

.su::-ms-track {
  background-color: #B7E7EE;
}



#range-1::-moz-range-thumb {
  background: white;
  border: 1px solid #b1aaaa;
}

#range-1::-ms-thumb {
  background: white;
  border: 1px solid #b1aaaa;
}
  .background {
    background-image: url("../assets/bg.jpeg");
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center center;
    height: 100%;
    max-width: 100% !important;
    position: absolute;
  }

  .card{
    max-width: 60% !important;
    max-height: 95% !important;
  }
  

  .range-form {
  width: 600px;
  margin: auto;
}

 </style>
  