<template>
    <v-data-table
        :headers="headers"
        :items="users"
        class="elevation-1"
    >   
        <template v-slot:[`item.session_no`]= "{ item }">
            
                {{ item.employee__session_no  }}
  
        </template>

        <template v-slot:[`item.download`]= "{ item }">
          <b-button variant="outline-success" block @click="downloadVas(item.employee__id)">
                         <v-icon style="color:green"> mdi-download </v-icon>
                    </b-button>
        </template>
        <template v-slot:[`item.details`]= "{ item }">
            <v-chip
                :color= "getColor(item.employee__stressed)"
                dark
            >
              <InteractionDialogueVue :set-employee-id="item.employee__id" :username="item.username" />
            </v-chip>
        </template>
    
    </v-data-table> 
</template>

<script>
  import InteractionDialogueVue from "./InteractionDialog.vue"
  import axiosPrivate from 'axios';

  export default {
    data () {
      return {
        headers: [
          {
            text: 'User',
            align: 'start',
            sortable: false,
            value: 'username',
          },
          { text: 'Number of Sessions', value: 'session_no' },
          { text: 'VAS', value: 'download'},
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
      downloadVas(employee_id){
        this.downloadExcel("firstvas", employee_id)
        this.downloadExcel("vas", employee_id)
      },
      downloadExcel(name, employee_id) {
        console.log(employee_id)
        const url = process.env.VUE_APP_URL + '/api/employees/'+ name +'Download';
        try {
         axiosPrivate.post(url,
          {
            'employee_id': employee_id,
          },
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("access_token"),
            },
        responseType: 'blob'
          }
        ).then(response => {
          const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', name + '.xlsx');
                    document.body.appendChild(link);
                    link.click();
                });
      } catch (error) {
        this.$refs["my-modal"].show();
      }
    } ,
      getData: function() {
        makeCall("GET", process.env.VUE_APP_URL + "/api/employees/getInteractionSummary", null, 
            (req) => {
                if (req.readyState === 4) {
                    let message = req.responseText;

                    if (req.status === 200) {
                        let data = JSON.parse(message);

                        data.forEach(entry => {
                          entry['username'] = entry['employee__username'] 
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