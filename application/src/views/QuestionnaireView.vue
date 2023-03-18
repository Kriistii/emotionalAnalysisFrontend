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
                    <input type="range" min="0" max="10" value="5" style="background: #FBDE88;" class="form-control-range range-slider" id="myRange1">
                </div>
                <div class="col-md-3">
                    <span id="demo1">0</span>
                </div>
            </div>
            <div class="form-group row">
                <div class="col-md-9">
                    <label for="formControlRange">
                        Sadness
                    </label>
                    <input type="range" min="0" max="10" value="5" style="background: #CDE3B4;" class="form-control-range range-slider" id="myRange2">
                </div>
                <div class="col-md-3">
                    <span id="demo2">0</span>
                </div>
            </div>
            <div class="form-group row">
                <div class="col-md-9">
                    <label for="formControlRange">
                        Anger
                    </label>
                    <input type="range" min="0" max="10" value="5" style="background: #ED9B99;" class="form-control-range range-slider" id="myRange3">
                </div>
                <div class="col-md-3">
                    <span id="demo3">0</span>
                </div>
            </div>
            <div class="form-group row">
                <div class="col-md-9">
                    <label for="formControlRange">
                        Fear
                    </label>
                    <input type="range" min="0" max="10" value="5" style="background: #AAB1DC;" class="form-control-range range-slider" id="myRange4">
                </div>
                <div class="col-md-3">
                    <span id="demo4">0</span>
                </div>
            </div>
            <div class="form-group row">
                <div class="col-md-9">
                    <label for="formControlRange">
                        Surprise
                    </label>
                    <input type="range" min="0" max="10" value="5" style="background: #B7E7EE;" class="form-control-range range-slider" id="myRange5">
                </div>
                <div class="col-md-3">
                    <span id="demo5">0</span>
                </div>
            </div>
            <div class="float-right">
                <button type="button" class="btn btn-primary" style="background-color: #0000ff !important; color: #ffff;">Submit</button>
            </div> 
    </form>
      </div>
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
        text: "Describe one of your favorite memories from childhood"
      };
    },
    methods: {
      async checkCoins() {
        try {
          await axiosPrivate.post(
            "employees/checkCoins",
            {
              user_id: JSON.parse(localStorage.getItem("employee")).id,
            },
            {
              headers: {
                "X-CSRFToken": Cookies.get("csrftoken"),
                Authorization: "Bearer " + localStorage.getItem("access_token"),
              },
            }
          );
        } catch (error) {
            console.log(error);
        }
      },
    },
    async mounted() {
        var slider1 = document.getElementById("myRange1");
        var output1 = document.getElementById("demo1");
        output1.innerHTML = slider1.value; 
        slider1.oninput = function() {
                output1.innerHTML = this.value;
                slider1.value = this.value;
            }
        var slider2 = document.getElementById("myRange2");
        var output2 = document.getElementById("demo2");
        output2.innerHTML = slider2.value; 
        slider2.oninput = function() {
                output2.innerHTML = this.value;
                slider2.value = this.value;
            }
        var slider3 = document.getElementById("myRange3");
        var output3 = document.getElementById("demo3");
        output3.innerHTML = slider3.value; 
        slider3.oninput = function() {
                output3.innerHTML = this.value;
                slider3.value = this.value;
            }
        var slider4 = document.getElementById("myRange4");
        var output4 = document.getElementById("demo4");
        output4.innerHTML = slider4.value; 
        slider4.oninput = function() {
                output4.innerHTML = this.value;
                slider4.value = this.value;
            }
        var slider5 = document.getElementById("myRange5");
        var output5 = document.getElementById("demo5");
        output5.innerHTML = slider5.value; 
        slider5.oninput = function() {
                output5.innerHTML = this.value;
                slider5.value = this.value;
            }
      this.checkCoins();
    },
  };
  </script>
  
  <style scoped>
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
  padding: 50px;
}

.range-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 10px;
  border-radius: 5px;
  outline: none;
  opacity: 0.7;
  -webkit-transition: .2s;
  transition: opacity .2s;
}

 </style>
  