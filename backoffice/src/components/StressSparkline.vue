<template>
  <v-card
    class="mx-auto"
    color="grey lighten-4"
    max-width="600"
  >
    <v-card-title>
      <v-icon
        color='indigo'
        class="mr-12"
        size="64"
      >
        mdi-cloud-search
      </v-icon>
      <v-row align="start">
        <div class="text-caption grey--text text-uppercase">
          Average
        </div>
        <div>
          <span
            class="text-h3 font-weight-black"
            v-text="avg || '—'"
          ></span>
          <strong v-if="avg"> users</strong>
        </div>
      </v-row>

      <v-spacer></v-spacer>
    </v-card-title>

    <v-sheet color="transparent">
      <v-sparkline
        :key="String(avg)"
        :smooth="16"
        :gradient="['#f72047', '#ffd200', '#1feaea']"
        :line-width="3"
        :value="stats"
        auto-draw
        stroke-linecap="round"
      ></v-sparkline>
    </v-sheet>
  </v-card>
</template>

<script>
const gradients = [
  ['#222'],
  ['#42b3f4'],
  ['red', 'orange', 'yellow'],
  ['purple', 'violet'],
  ['#00c6ff', '#F0F', '#FF0'],
  ['#f72047', '#ffd200', '#1feaea'],
]

export default {
  data: () => ({
    width: 2,
    radius: 10,
    padding: 8,
    lineCap: 'round',
    gradient: gradients[5],
    stats: [],
    gradientDirection: 'top',
    gradients,
    fill: false,
    type: 'trend',
    autoLineWidth: false,
    timespan: 'month',
  }),

  computed: {
    avg () {
      const sum = this.stats.reduce((a, b) => a + b, 0)
      const length = this.stats.length

      if (!sum && !length) return 0

      return Math.ceil(sum / length)
    },
  },

  created () {
    this.getData()
  },

  props: ['changeTimespan'],

  watch: { 
    changeTimespan: function(newVal) {
      this.timespan = newVal;
      this.getData()
    }
  },

  methods: {
    getData: function() {
      makeCall("GET", process.env.VUE_APP_URL + "/api/employees/trend/" + this.timespan, null, 
        (req) => {
          if (req.readyState === 4) {
            let message = req.responseText;

            if (req.status === 200) {
                let data = JSON.parse(message);
                
                // eslint-disable-next-line
                this.stats = data.map(({data, stressedUsers}) => stressedUsers)
            } else {
                alert("Error, couldn't retrieve sparkline data");
            }
          }
        }
      )
    }
  }
}

function makeCall(method, url, formElement, cback, reset = true) {
  var req = new XMLHttpRequest(); // visible by closure
  req.withCredentials = true;
  req.onreadystatechange = function() {
    cback(req)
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