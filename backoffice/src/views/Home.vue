<template>
    <v-app>
      <MenuDrawerVue :employer="this.employer"/>
      <v-app-bar
        app
        color="primary"
        dark
      >
      <div class="d-flex align-center">
          <v-img
            alt="Vuetify Logo"
            class="shrink mr-2"
            contain
            src="@/assets/cloudia.png"
            transition="scale-transition"
            width="80"
          />
  
          <h2 class="font-weight-bold mb-0">Emotional Analysis</h2>
        </div>
      </v-app-bar>
  
      <v-main>
        <h1 class="font-weight-bold">Dashboard</h1>
  
        <v-container class="mt-8">
          <v-row>
            <v-col md="4">
                <div id="div-chart">
                    <p>Active Users</p>
                    <canvas id="myChart" width="250" height="250"></canvas>
                    <p>Total: {{ employees }}</p>
                </div>
                <p id="errorPar"></p>
            </v-col>
            <v-col md="8" class="ml-auto">
                <v-row>
                    <v-col>
                    <b-button class="text-white" style="width:250px" variant="success" size="lg" block @click="downloadTas">
                        Download TASS<v-icon right dark> mdi-download </v-icon>
                    </b-button>
                    </v-col>
                </v-row>
                <v-row>
                    <v-col>
                    <b-button class="text-white" style="width:250px" variant="success" size="lg" block @click="downloadBdi">
                        Download BDI II<v-icon right dark> mdi-download </v-icon>
                    </b-button>
                    </v-col>
                </v-row>
                <v-row>
                    <v-col>
                    <b-button class="text-white" style="width:250px" variant="success" size="lg" block @click="downloadBai">
                        Download  BAI <v-icon right dark> mdi-download </v-icon>
                    </b-button>
                    </v-col>
                </v-row>
                <v-row>
                    <v-col>
                    <b-button class="text-white" style="width:250px" variant="success" size="lg" block @click="downloadDers">
                        Download DERS<v-icon right dark> mdi-download </v-icon>
                    </b-button>
                    </v-col>
                </v-row>
                <v-row>
                    <v-col>
                    <b-button class="text-white" style="width:250px" variant="success" size="lg" block @click="downloadPanas">
                        Download PANAS<v-icon right dark> mdi-download </v-icon>
                    </b-button>
                    </v-col>
                </v-row>
                </v-col>

          </v-row>
          <v-row class="mt-15">
            <v-col>
              <StatsTableVue/>
            </v-col>
          </v-row>
        </v-container>
      </v-main>
    </v-app>
</template>
  
<script>
    import Chart from 'chart.js/auto';
    import StatsTableVue from '@/components/StatsTable.vue';
    import MenuDrawerVue from '@/components/MenuDrawer.vue';
    import axios from 'axios';
    

    export default {
        name: 'BackOffice',

        data() {
            return {
            employees: -1,
            activeEmployees: -1,
            chart: null,
            timespan: 'month',
            activeButton: 'month',
            employer: '',
            };
        },

        mounted() {
            this.renderPieChart();
            this.getData();
            this.employer = JSON.parse(localStorage.getItem('employer'));
        },

        components: {
            StatsTableVue,
            MenuDrawerVue
        },

        methods: {
            downloadDers(){
                this.downloadExcel('ders')
            },
            downloadBdi(){
                this.downloadExcel('bdi')
            },
            downloadBai(){
                this.downloadExcel('bai')
            },
            downloadTas(){
                this.downloadExcel('tas')
            },
            downloadPanas(){
                this.downloadExcel('panas')
                this.downloadExcel('panas2')
            },
            downloadExcel(name) {
      const url = process.env.VUE_APP_URL + '/api/employees/'+ name +'Download'; // replace with the actual URL of your Django view function
                axios({
                    url: url,
                    method: 'GET',
                    responseType: 'blob',
                }).then(response => {
                    const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', name + '.xlsx');
                    document.body.appendChild(link);
                    link.click();
                }).catch(error => console.log(error));
                }
            ,
            setTime(timespan){
                this.activeButton = timespan;
                this.timespan = timespan;
            },

            getData: function() {
                makeCall("GET", process.env.VUE_APP_URL + "/api/employees/backoffice", null, 
                    (req) => {
                        if (req.readyState === 4) {
                            let message = req.responseText;

                            if (req.status === 200) {
                                let data = JSON.parse(message);

                                this.employees = data.numEmployees;
                                this.activeEmployees = data.activeEmployees;

                                if(this.employees == 0){
                                    document.getElementById("div-chart").style.display = 'none'
                                    document.getElementById("errorPar").textContent = "Data will be shown here!"
                                }else{
                                    this.chart.data.datasets[0].data = [this.activeEmployees, this.employees - this.activeEmployees]
                                    this.chart.update();
                                }
                            }
                            else{
                            alert("Please log in again.");
                            }
                        }
                    }
                )
            },

            renderPieChart: function() {
            const ctx = document.getElementById('myChart');

            const data = {
                labels: [
                    'Active',
                    'Not active'
                ],
                datasets: [{
                    label: 'User status',
                    data: [],
                    backgroundColor: [
                        'rgb(255, 99, 132)',
                        'rgb(54, 162, 235)',
                    ],
                    hoverOffset: 4
                }]
            };

            this.chart = new Chart(ctx, {
                type: 'pie',
                data: data,
                options: {
                    responsive: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                        },
                        title: {
                            display: false,
                            text: 'Active users'
                        }
                    }
                },
            });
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
  
<style scoped>
    #app {
        font-family: Avenir, Helvetica, Arial, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-align: center;
        color: #2c3e50;
        margin-top: 60px;
    }

    #myChart{
        display: block;
        margin: 0 auto;
    }

    .activeButtonClass {
        background-color: cornflowerblue!important;
    }

  .b-button {
    border-radius: 20px;
    box-shadow: 0px 5px 10px rgba(0,0,0,0.3);
    font-weight: bold;
  }
  .b-button:hover {
    transform: translateY(-2px);
    box-shadow: 0px 7px 15px rgba(0,0,0,0.5);
  }

</style>