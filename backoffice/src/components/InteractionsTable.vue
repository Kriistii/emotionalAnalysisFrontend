<template>
    <v-simple-table>
      <template v-slot:default>
        <thead>
          <tr>
            <th class="text-left">
              Date
            </th>
            <th class="text-left">
              Prevailing
            </th>
            <th class="text-left">
              Details
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in interactions"
            :key="item.id"
          >
            <td>{{ item.date }}</td>
            <td>{{ item.first_prevailing_emotion ? first_prevailing_emotion : '-' }}</td>
            <td><InteractionDetailsDialogVue/></td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>
</template>

<script>
  import InteractionDetailsDialogVue from "./InteractionDetailsDialog.vue"

  export default {
    name: "InteractionsTable",
    data () {
      return {
      }
    },

    components: {
        InteractionDetailsDialogVue
    },

    props: ['interactions'],

    methods: {
        getData: function() {
            makeCall("GET", process.env.VUE_APP_URL + "/api/employees/getInteractions/" + this.employee_id, null, 
                (req) => {
                    if (req.readyState === 4) {
                        let message = req.responseText;

                        if (req.status === 200) {
                            let data = JSON.parse(message);

                            console.log("TEMP" + data)

                            // TODO

                            /*
                            if(this.employees == 0){
                                document.getElementById("div-chart").style.display = 'none'
                                document.getElementById("errorPar").textContent = "Data will be shown here!"
                            }else{
                                this.chart.data.datasets[0].data = [this.stressedEmployees, this.employees - this.stressedEmployees]
                                this.chart.update();
                            }
                            */
                        } else {
                            alert("Error, bad request");
                        }
                    }
                }
            )
      },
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