<template>
    <v-data-table
        :headers="headers"
        :items="users"
        class="elevation-1"
    >   
        <template v-slot:[`item.employee__stressed`]= "{ item }">
            <v-chip
                :color= "getColor(item.employee__stressed)"
                dark
            >
                {{ item.employee__stressed ? "Yes":"No"  }}
            </v-chip>
        </template>

        <template v-slot:[`item.details`]= "{ item }">
            <v-chip
                :color= "getColor(item.employee__stressed)"
                dark
            >
              <InteractionDialogueVue :set-employee-id="item.employee__id" :employee_name="item.employee__name" :employee_surname="item.employee__surname"/>
            </v-chip>
        </template>
    
    </v-data-table> 
</template>

<script>
  import InteractionDialogueVue from "./InteractionDialog.vue"

  export default {
    data () {
      return {
        headers: [
          {
            text: 'User',
            align: 'start',
            sortable: false,
            value: 'fullname',
          },
          { text: 'Stressed', value: 'employee__stressed' },
          { text: 'Last interaction', value: 'lastDate' },
          { text: 'Details', value: 'details'}
        ],
        users: [
          {
            name: 'Mario Rossi',
            stressLevel: true,
            lastInteraction: '21/11/2022'
          },
          {
            name: 'Luigi Verdi',
            stressLevel: true,
            lastInteraction: '19/11/2022'
          },
          {
            name: 'Bob Gialli',
            stressLevel: false,
            lastInteraction: '14/10/2022'
          },
          {
            name: 'Quarto Quarti',
            stressLevel: false,
            lastInteraction: '21/11/2022'
          },
          {
            name: 'Quinto Quinti',
            stressLevel: true,
            lastInteraction: '21/11/2022'
          },
        ],
      }
    },

    created () {
      this.getData()
    },

    methods: {
      getColor (stressLevel) {
        if (stressLevel == true) return 'orange'
        else return 'green'
      },

      getData: function() {
        makeCall("GET", process.env.VUE_APP_URL + "/api/employees/getInteractionSummary", null, 
            (req) => {
                if (req.readyState === 4) {
                    let message = req.responseText;

                    if (req.status === 200) {
                        let data = JSON.parse(message);

                        data.forEach(entry => {
                          entry['fullname'] = entry['employee__name'] + ' ' + entry['employee__surname']
                        });

                        data.forEach(element => {
                            var date = new Date(element.lastDate)
                            element.lastDate = date.toLocaleDateString("it-IT")
                        })

                        this.users = data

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
                        alert("Error, couldn't retrieve interaction list");
                    }
                }
            }
        )
      },
    },
    components: {
        InteractionDialogueVue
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