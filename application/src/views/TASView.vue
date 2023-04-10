<template>
    <div class="container pt-4 mt-6 d-flex align-items-center">
      <div class="div flex-grow-1">
        <div class="div  flex-grow-1">
                <p><strong>
                  Seguendo le istruzioni sottoelencate indichi quanto è d’accordo o no con ciascuna delle seguenti affermazioni.
                  </strong>
                </p>
            </div>
        <form class="range-form">
            <div class="div  flex-grow-1">
                <p class="text-h6 text--primary" >
                    <strong style=" color: #0000ff;">

                                  1 = NON SONO PER NIENTE D’ACCORDO<br>
                                  2 = NON SONO MOLTO D’ACCORDO<br>
                                  3 = NON SONO NE’ D’ACCORDO NE’ IN DISACCORDO<br>
                                  4 = SONO D’ACCORDO IN PARTE<br>
                                  5 = SONO COMPLETAMENTE D’ACCORDO
                    </strong>
                </p>
            </div>
            <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        1- Sono spesso confuso circa le emozioni che provo.
                    </label>
                </div>
                <div  class="col-md-4">
                    <b-form-input id="range-1" class="h" v-model="a" type="range" min="0" max="5"></b-form-input>
                </div> 
                  <div  class="col-md-1">{{ a }}</div>
            </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        2- Mi è difficile trovare le parole giuste per esprimere i miei sentimenti
                    </label>
                </div>
                <div  class="col-md-4">
                    <b-form-input id="range-1" class="s" v-model="b" type="range" min="0" max="5"></b-form-input> 
                </div>
                  <div  class="col-md-1">{{ b }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        3- Provo delle sensazioni fisiche che neanche i medici capiscono
                    </label>
                </div>
                <div  class="col-md-4">
                    <b-form-input id="range-1" class="a" v-model="c" type="range" min="0" max="5"></b-form-input>
                </div>
                  <div  class="col-md-1">{{ c }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        4- Riesco facilmente a descrivere i miei sentimenti
                    </label>
                </div>
                <div class="col-md-4">
                    <b-form-input id="range-1" class="f" v-model="d" type="range" min="0" max="5"></b-form-input>
                </div>
                  <div  class="col-md-1">{{ d }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        5- Preferisco approfondire i problemi piuttosto che descriverli semplicemente
                    </label>
                    </div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="su" v-model="e" type="range" min="0" max="5"></b-form-input>
                  </div>
                  <div  class="col-md-1">{{ e }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        6- Quando sono sconvolto/a non so se sono triste, spaventato/a o arrabbiato/a
                    </label>
                </div>
                <div class="col-md-4">
                    <b-form-input id="range-1" class="h" v-model="f" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ f }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        7- Sono spesso disorientato dalle sensazioni che provo nel mio corpo
                    </label></div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="s" v-model="g" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ g }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        8- Preferisco lasciare che le cose seguano il loro corso piuttosto che capire perché sono andate in quel modo
                    </label>
                    </div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="a" v-model="h" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ h }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        9- Provo sentimenti che non riesco proprio ad identificare
                    </label>
                </div>
                <div class="col-md-4" >
                    <b-form-input id="range-1" class="f" v-model="i" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ i }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                       10- E’ essenziale conoscere le proprie emozioni
                    </label>
                </div>
                <div class="col-md-4">
                    <b-form-input id="range-1" class="su" v-model="j" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ j }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                       11- Mi è difficile descrivere ciò che provo per gli altri
                    </label>
                    </div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="h" v-model="k" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ k }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        12- Gli altri mi chiedono di parlare di più dei miei sentimenti
                    </label>
                    </div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="s" v-model="l" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ l }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        13- Non capisco cosa stia accadendo dentro di me
                    </label></div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="a" v-model="m" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ m }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        14- Spesso non so perché mi arrabbio
                    </label></div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="f" v-model="n" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ n }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        15- Con le persone preferisco parlare delle cose di tutti i giorni piuttosto che delle loro emozioni
                    </label></div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="su" v-model="o" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ o }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        16- Preferisco vedere spettacoli leggeri piuttosto che spettacoli a sfondo psicologico
                    </label></div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="h" v-model="p" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ p }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        17- Mi è difficile rilevare i miei sentimenti più profondi anche agli amici più intimi
                    </label></div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="s" v-model="q" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ q }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        18- Riesco a sentirmi vicino a una persona, anche se ci capita di stare in silenzio
                    </label></div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="a" v-model="r" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ r }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                        19- Trovo che l’esame dei miei sentimenti mi serve a risolvere i miei problemi personali
                    </label></div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="f" v-model="s" type="range" min="0" max="5"></b-form-input>
                  
                </div>
                  <div  class="col-md-1">{{ s }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-7">
                    <label for="formControlRange">
                       20- Cercare significati nascosti in films o commedie distoglie dal piacere dello spettacolo
                    </label></div>
                    <div class="col-md-4">
                    <b-form-input id="range-1" class="su" v-model="t" type="range" min="0" max="5"></b-form-input>
                  </div>
                
                  <div  class="col-md-1">{{ t }}</div>
              </div>
            <div class=" text-align-center pb-4 mb-4">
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
  import { axiosPrivate } from "../common/axiosPrivate";
  import Cookies from "js-cookie";
  export default {
    name: "TASView",
    components: {
      
    },
    data() {
      return {
        text: "",
        request_id:0,
        a:0,
        b:0,
        c:0,
        d:0,
        e:0,
        f:0,
        g:0,
        h:0,
        i:0,
        j:0,
        k:0,
        l:0,
        m:0,
        n:0,
        o:0,
        p:0,
        q:0,
        r:0,
        s:0,
        t:0
      };
    },
    methods: {
      async getRequest() {
        try {
          let response = await axiosPrivate.post(
            "employees/questionnaireRequest",
            {
              employee_id: JSON.parse(localStorage.getItem("employee")).id,
            },
            {
              headers: {
                "X-CSRFToken": Cookies.get("csrftoken"),
                Authorization: "Bearer " + localStorage.getItem("access_token"),
              },
            }
          );
          console.log(response)
          let data = response.data
          this.text = data.text;
          this.request_id = data.id;
        } catch (error) {
            console.log(error);
        }
        
      },
    hideModal() {
      this.$router.push("/");
      this.$refs["my-modal"].hide();
    },
      async submitForm(){
      try {
           await axiosPrivate.post(
            "employees/fillInQuestionnaire",
            {
              employee_id: JSON.parse(localStorage.getItem("employee")).id,
              request_id : this.request_id,
              happiness : this.happiness,
              sadness : this.sadness,
              anger : this.anger,
              fear : this.fear,
              surprise : this.surprise
            },
            {
              headers: {
                "X-CSRFToken": Cookies.get("csrftoken"),
                Authorization: "Bearer " + localStorage.getItem("access_token"),
              },
            }
          );
          this.$refs["my-modal"].show();
        } catch (error) {
            console.log(error);
        }
    }
    },
    async mounted() {
      this.getRequest();
    },
  };
  </script>
  
  <style scoped>
  #range-1::-webkit-slider-thumb {
  background: white;
  border: 1px #b1aaaa;
}
#range-1::-moz-range-track {
  height: 11px;
}

.h::-moz-range-track {
  background: #FBDE88 !important;
}

.s::-moz-range-track {
  background: #CDE3B4 !important;
}

.a::-moz-range-track {
  background: #ED9B99 !important;
}

.f::-moz-range-track {
  background: #AAB1DC !important;
}

.su::-moz-range-track {
  background: #B7E7EE !important;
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
    background-repeat: repeat;
    background-size: cover;
    background-position: center center;
    height: 100%;
    max-width: 100% !important;
    position: absolute;
  }
  
  .prova {
    @media only screen and (max-width: 768px) {
      width: 400px !important;
    }
    @media only screen and (min-width: 992px) {
      width: 500px !important;
    }
  }

  .range-form {
  margin: auto;
}

 </style>
  