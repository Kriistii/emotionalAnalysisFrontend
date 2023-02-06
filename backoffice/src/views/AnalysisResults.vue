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
      <div class="text-end p-2">
        <v-btn
          class="mb-3"
          @click="goToLogs"
          style="background-color: #1976d2; color: white"
        >
          Check conversation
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
          "#c7bf4a",
          "#2c6bad",
          "#41bc31",
          "#ba2727",
          "#ec9d22",
          "#f0c09c",
        ],
        dataLabels: {
          enabled: false,
        },
        stroke: {
          curve: "smooth",
        },
        title: {
          text: "Emotion analysis",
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
</style>
