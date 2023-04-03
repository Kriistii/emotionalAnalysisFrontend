<template>
  <div>
    <v-toolbar dark style="background-color: #1976d2">
      <v-btn icon dark @click="this.goHome">
        <v-icon>mdi-close</v-icon>
      </v-btn>
      <v-toolbar-title
        >Interaction {{ FormatDate(this.analysisResult.date) }} -
        {{ this.employee_info.name }} {{ this.employee_info.surname }}
      </v-toolbar-title>
    </v-toolbar>

    <div>
      <div class="text-center mt-2">
        <h2>Results of the interaction</h2>
      </div>
      <div class="p-2">
        <h4>
          Prevailing emotion:
          {{
            this.analysisResult.first_prevailing_emotion
              ? this.analysisResult.first_prevailing_emotion
              : "-"
          }}
        </h4>
        <h5>
          Second emotion:
          {{
            this.analysisResult.second_prevailing_emotion
              ? this.analysisResult.second_prevailing_emotion
              : "-"
          }}
        </h5>
      </div>
      <div class="row col-12 center">
      <div class="col-3">
        <h5>TEXT RESULTS</h5>
        <ul>
          <li class="h">Happiness: {{this.text.happiness}}</li>
          <li class="a">Anger: {{this.text.anger}}</li>
          <li class="f">Fear: {{this.text.fear}}</li>
          <li class="s">Sadness: {{this.text.sadness}}</li>
          <li class="su">Surprise: {{this.text.surprise}}</li>
        </ul> 
      </div>
      <div class="col-3">
          <h5>AUDIO RESULTS</h5>
          <ul>
              <li class="h">Happiness: {{this.audio.happiness}}</li>
              <li class="a">Anger: {{this.audio.anger}}</li>
              <li class="f">Fear: {{this.audio.fear}}</li>
              <li class="s">Sadness: {{this.audio.sadness}}</li>
              <li class="su">Surprise: {{this.audio.surprise}}</li>
          </ul> 
      </div>
      <div class="col-3">
          <h5>VIDEO RESULTS</h5>
          <ul>
              <li class="h">Happiness: {{this.video.happiness}}</li>
              <li class="a">Anger: {{this.video.anger}}</li>
              <li class="f">Fear: {{this.video.fear}}</li>
              <li class="s">Sadness: {{this.video.sadness}}</li>
              <li class="su">Surprise: {{this.video.surprise}}</li>
          </ul>
      </div> 
  </div>
      <div class="text-center p-2">
        <v-btn
          class="mb-3"
          style="background-color: #1976d2; color: white"
        >
          Check logs
          <v-icon right dark> mdi-book-open </v-icon>
        </v-btn>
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
                ];
              }
            } else {
              alert("Error, bad request");
            }
          }
        }
      );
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
  },

  components: {
    apexchart: VueApexCharts,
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
