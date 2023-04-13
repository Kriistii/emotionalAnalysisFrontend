<template>
    <div class="background container d-flex align-items-center">
      <div class="div text-center flex-grow-1 ml-10 pl-10">
        <div class="div text-center flex-grow-1">
                <p>Rate on a scale 0-10 the emotions you felt during the following request : </p>
            </div>
        <form class="range-form">
            
            <div class="div text-center flex-grow-1">
                <p class="text-h6 text--primary" ><strong style=" color: #0000ff;">{{ text }}</strong></p>
            </div>
            <div class="form-group row">
                <div class="col-md-9">
                    <label for="formControlRange">
                        Happiness
                    </label>
                    <b-form-input id="range-1" class="h" v-model="happiness" type="range" min="0" max="10"></b-form-input>
                  
                </div>
                  <div  class="col-md-3">{{ happiness }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-9">
                    <label for="formControlRange">
                        Sadness
                    </label>
                    <b-form-input id="range-1" class="s" v-model="sadness" type="range" min="0" max="10"></b-form-input>
                  
                </div>
                  <div  class="col-md-3">{{ sadness }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-9">
                    <label for="formControlRange">
                        Anger
                    </label>
                    <b-form-input id="range-1" class="a" v-model="anger" type="range" min="0" max="10"></b-form-input>
                  
                </div>
                  <div  class="col-md-3">{{ anger }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-9">
                    <label for="formControlRange">
                        Fear
                    </label>
                    <b-form-input id="range-1" class="f" v-model="fear" type="range" min="0" max="10"></b-form-input>
                  
                </div>
                  <div  class="col-md-3">{{ fear }}</div>
              </div>
              <div class="form-group row">
                <div class="col-md-9">
                    <label for="formControlRange">
                        Surprise
                    </label>
                    <b-form-input id="range-1" class="su" v-model="surprise" type="range" min="0" max="10"></b-form-input>
                  
                </div>
                  <div  class="col-md-3">{{ surprise }}</div>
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
        surprise:5
      };
    },
    methods: {
      async getRequest() {
        /*try {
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
        }*/
      
        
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
    background-repeat: no-repeat;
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
  width: 400px;
  margin: auto;
}

 </style>
  