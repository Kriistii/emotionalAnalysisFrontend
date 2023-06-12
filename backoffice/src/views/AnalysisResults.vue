<template>
  <div>
    <v-toolbar dark style="background-color: #1976d2">
      <v-btn icon dark @click="this.goHome">
        <v-icon>mdi-close</v-icon>
      </v-btn>
      <v-toolbar-title
        >Interaction {{ FormatDate(this.analysisResult.date) }} -
        {{ this.employee_info.username }} - {{ this.analysisResult.request.emotion }}
      </v-toolbar-title>
    </v-toolbar>

    <div>
      <div class="text-center mt-2">
        <h2>Results of the interaction</h2>
      </div>
      
      <div class="text-center p-2">
        <v-btn
            class="mb-3 disabled"
            style="background-color: #1976d2; color: white"
          >
            Analysis Results
            <v-icon right dark> mdi-book </v-icon>
          </v-btn>
        </div>
      <div class="row col-12 center">
      <div class="col-4">
        <h5>TEXT RESULTS</h5>
        <ul>
          <li class="h">Happiness: {{this.text.happiness}}</li>
          <li class="a">Anger: {{this.text.anger}}</li>
          <li class="f">Fear: {{this.text.fear}}</li>
          <li class="s">Sadness: {{this.text.sadness}}</li>
          <li class="su">Surprise: {{this.text.surprise}}</li>
          <li class="nt">Neutrality: 0</li>
        </ul> 
      </div>
      <div class="col-4">
          <h5>AUDIO RESULTS</h5>
          <ul>
              <li class="h">Happiness: {{this.audio.happiness}}</li>
              <li class="a">Anger: {{this.audio.anger}}</li>
              <li class="f">Fear: {{this.audio.fear}}</li>
              <li class="s">Sadness: {{this.audio.sadness}}</li>
              <li class="su">Surprise: {{this.audio.surprise}}</li>
              <li class="nt">Neutrality: {{this.audio.neutrality}}</li>
          </ul> 
      </div>
      <div class="col-4">
          <h5>VIDEO RESULTS</h5>
          <ul>
              <li class="h">Happiness: {{this.video.happiness}}</li>
              <li class="a">Anger: {{this.video.anger}}</li>
              <li class="f">Fear: {{this.video.fear}}</li>
              <li class="s">Sadness: {{this.video.sadness}}</li>
              <li class="su">Surprise: {{this.video.surprise}}</li>
              <li class="nt">Neutrality: {{this.video.neutrality}}</li>
          </ul>
      </div> 
  </div>
      <div class="text-center p-2">
        <v-btn
          class="mb-3 disabled"
          style="background-color: #1976d2; color: white"
        >
          VAS Results
          <v-icon right dark> mdi-book </v-icon>
        </v-btn>
        <template>
        <div class="row col-6 center">
          <canvas ref="chart"></canvas>
        </div>
      </template>
      </div>
    </div>
    <div class="text-center mt-2 mb-2">
        <div>
          <b-button  style="width:250px;" variant="outline-primary" size="lg" block @click="downloadVideo">
                        DOWNLOAD VIDEO<v-icon right> mdi-download </v-icon>
          </b-button>
        </div>
      </div>
    <div id="chart" class="center" v-if="this.analysisResult.hasGraph">
      <apexchart
        type="line"
        height="500"
        :options="chartOptions"
        :series="series"
      ></apexchart>
    </div>
  </div>
  
</template>

<script>
import VueApexCharts from "vue-apexcharts";
import moment from "moment";
import axios from 'axios'
import Chart from 'chart.js/auto';

export default {
  name: "AnalysisResults",
  mounted: function () {
    this.getData();
  },
  data() {
    return {
      analysisResult: null,
      employee_info: null,
      csvResults: null,
      notifications: false,
      request_id:0,
      chat_session_id: this.$route.params.chat_session_id, //this is the id from the browser
      text:null,
      audio:null,
      video:null,
      sound: true,
      widgets: false,
      series: [],
      chartOptions: {
        chart: {
          height: 500,
          type: "line",
          dropShadow: {
            enabled: true,
            color: "#000",
            top: 18,
            left: 7,
            blur: 10,
            opacity: 0.2,
          },
          toolbar: {
            show: false,
          },
        },
        colors: [
          '#FBDE88',
          '#ED9B99',
          '#AAB1DC',
          '#CDE3B4',
          '#B7E7EE',
          'rgba(0, 0, 0, 0.4)',
        ],
        dataLabels: {
          enabled: false,
        },
        stroke: {
          curve: "smooth",
        },
        title: {
          text: "Emotion analysis: Video results",
          align: "left",
        },
        grid: {
          borderColor: "#e7e7e7",
          row: {
            colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
            opacity: 0.5,
          },
        },
        markers: {
          size: 1,
        },
        xaxis: {
          min: 0,
          max: 100,
          tickAmount: 9,
          title: {
            text: "Time",
            offsetY: 90,
          },
        },
        yaxis: {
          title: {
            text: "Intensity",
          },
          min: 0,
          max: 60,
          decimalsInFloat: 1,
        },
        legend: {
          position: "top",
          horizontalAlign: "right",
          floating: true,
          offsetY: -25,
          offsetX: -5,
        },
      },
    };
  },
  methods: {
    getData: function () {
      makeCall(
        "GET",
        process.env.VUE_APP_URL +
          "/api/employees/getAnalysis/" +
          this.chat_session_id,
        null,
        (req) => {
          if (req.readyState === 4) {
            let message = req.responseText;

            if (req.status === 200) {
              let data = JSON.parse(message);
              this.analysisResult = data.analysis;
              this.employee_info = data.empl_info;
              this.csvResults = data.csv_results;
              this.text = data.text;
              this.audio = data.audio;
              this.video = data.video;
              this.request_id = data.request_id;

              console.log(data)
              if (this.analysisResult.hasGraph) {
                this.chartOptions.xaxis.max =
                  this.csvResults.length_conversation;
                this.chartOptions.yaxis.max =
                  this.csvResults.maximum_emotion_score + 5;

                this.series = [
                  {
                    name: "Happiness",
                    data: this.csvResults["Happiness"],
                  },
                  {
                    name: "Anger",
                    data: this.csvResults["Anger"],
                  },
                  {
                    name: "Fear",
                    data: this.csvResults["Fear"],
                  },
                  {
                    name: "Sadness",
                    data: this.csvResults["Sadness"],
                  },
                  {
                    name: "Surprise",
                    data: this.csvResults["Surprise"],
                  },
                  {
                    name: "Neutrality",
                    data: this.csvResults["Neutrality"],
                  },
                ];
              }
              
             this.getHistogramData();
            } else {
              alert("Error, bad request");
            }
          }
        }
      );
    },
    downloadVideo() {
      const url = process.env.VUE_APP_URL + '/api/employees/downloadvideo/'+ this.chat_session_id; 
                axios({
                    url: url,
                    method: 'GET',
                    responseType: 'blob',
                }).then(response => {
                    const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', this.chat_session_id + '.zip');
                    document.body.appendChild(link);
                    link.click();
                }).catch(error => console.log(error));
                },
    goHome: function () {
      this.$router.push("/");
    },
    FormatDate: function (date) {
      return moment(date).format("DD/MM/YYYY, H:mm");
    },
    goToLogs: function () {
      this.$router.push("/chatLogs/" + this.chat_session_id);
    },
    getHistogramData(){
            axios.get( process.env.VUE_APP_URL +
         `/api/employees/retrieveQuestionnaireData/?employee_id=${this.employee_info.id}&request_id=${this.request_id}`)
        .then(response => {
          console.log(response.data)
          const questionnaire = response.data
          const labels = ['Happiness','Anger',  'Fear','Sadness',  'Neutrality', questionnaire.new_emotion]
          const data = [
            questionnaire.happiness,
            questionnaire.anger,
            questionnaire.fear,
            questionnaire.sadness,
            questionnaire.neutrality,
            questionnaire.new_emotion_score
          ]
          this.createChart(labels, data)
        })
        .catch(error => {
          console.error(error)
        })
        },
      createChart (labels, data) {
         new Chart(this.$refs.chart, {
          type: 'bar',
          data: {
            labels,
            datasets: [{
              label: 'Scores',
              data,
              backgroundColor: [
                'rgba(255, 206, 86, 0.2)',
                'rgba(255, 99, 132, 0.2)',
                'rgba(153, 102, 255, 0.2)',
                'rgba(75, 192, 192, 0.2)',
                'rgba(0, 0, 0, 0.2)',
                'rgba(255, 159, 64, 0.2)',
              ],
              borderColor: [
                'rgba(255, 206, 86, 1)',
                'rgba(255, 99, 132, 1)',
                'rgba(153, 102, 255, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(0, 0, 0, 1)',
                'rgba(255, 159, 64, 1)',
              ],
              borderWidth: 1
            }]
          },
          options: {
            scales: {
              yAxes: [{
                ticks: {
                  beginAtZero: true
                }
              }]
            },
            responsive: true,
            maintainAspectRatio: false,
            height: 200,
            width: 200
          }
        })
      }
  },

  components: {
    apexchart: VueApexCharts
  },
};

function makeCall(method, url, formElement, cback, reset = true) {
  var req = new XMLHttpRequest(); // visible by closure
  req.withCredentials = true;
  req.onreadystatechange = function () {
    cback(req);
  }; // closure
  req.open(method, url);
  if (formElement == null) {
    req.send();
  } else {
    req.send(new FormData(formElement));
  }
  if (formElement !== null && reset === true) {
    formElement.reset();
  }
}
</script>

<style>
.center {
  margin: auto;
  width: 80%;
  border: 3px solid black;
  padding: 10px;
}
ul {
  list-style: none; /* Remove default bullets */
}

ul li::before {
  content: "\2022"; 
  font-weight: bold; 
  display: inline-block; 
  width: 1em; 
  margin-left: -1em; 
}

.h::before {
  color: #FBDE88 !important;
}

.s::before {
  color: #CDE3B4 !important;
}

.a::before {
  color: #ED9B99 !important;
}

.f::before {
  color: #AAB1DC !important;
}

.su::before  {
  color: #B7E7EE !important;
}

</style>
