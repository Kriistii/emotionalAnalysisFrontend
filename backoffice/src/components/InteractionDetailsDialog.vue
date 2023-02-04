<template>
  <v-row justify="center">
    <v-dialog
      v-model="dialog"
      fullscreen
      hide-overlay
      transition="dialog-bottom-transition"
    >
      <template v-slot:activator="{ on, attrs }">
        <v-btn v-bind="attrs" v-on="on">
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
      </template>
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="dialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <v-toolbar-title>Interaction DATE - {{this.surname}} {{this.name}} prova</v-toolbar-title>
        </v-toolbar>

        <div class="pa-6">
          <h1>Details</h1>
          <h2>Prevailing emotion: Happiness</h2>
          <h3>Second: Fear</h3>
        </div>
        <div id="chart" class="center">
          <apexchart
            type="line"
            height="500"
            :options="chartOptions"
            :series="series"
          ></apexchart>
        </div>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
import VueApexCharts from "vue-apexcharts";

export default {
  name: "InteractionDetailsDialog",
  props: ["chat_id", "name", "surname"],
  mounted: function() {
    this.getData();
    console.log(this.name)
  },
  data() {
    return {
      dialog: false,
      notifications: false,
      sound: true,
      widgets: false,
      series: [
        {
          name: "Happiness",
          data: [28, 29, 33, 36, 32, 32, 33],
        },
        {
          name: "Sadness",
          data: [12, 14, 18, 11, 15, 16, 13],
        },
        {
          name: "Disappointment",
          data: [23, 29, 26, 19, 22, 24, 21],
        },
        {
          name: "Anger",
          data: [12, 11, 14, 18, 17, 13, 13],
        },
        {
          name: "Fear",
          data: [31, 27, 26, 30, 24, 22, 19],
        },
        {
          name: "Surprise",
          data: [7, 5, 8, 10, 9, 11, 13],
        },
      ],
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
          enabled: true,
        },
        stroke: {
          curve: "straight",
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
          categories: [0, 1, 2, 3, 4, 5, 6, 7],
          title: {
            text: "Time",
          },
        },
        yaxis: {
          title: {
            text: "Intensity",
          },
          min: 5,
          max: 40,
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
          this.chat_id,
        null,
        (req) => {
          if (req.readyState === 4) {
            let message = req.responseText;

            if (req.status === 200) {
              let data = JSON.parse(message);

              console.log(data)

              this.interactions = data;

            } else {
              alert("Error, bad request");
            }
          }
        }
      );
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
