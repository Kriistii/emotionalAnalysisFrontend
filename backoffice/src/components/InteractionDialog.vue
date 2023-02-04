<template>
    <v-row justify="center">
        <v-dialog
            v-model="dialog"
            scrollable
            max-width="500px"
        >
            <template v-slot:activator="{ on, attrs }">
                <v-btn
                color="primary"
                dark
                v-bind="attrs"
                v-on="on"
                >
                <v-icon>mdi-format-list-bulleted</v-icon>
                </v-btn>
            </template>
            <v-card>
                <v-card-title>{{ this.employee_name }}'s interactions</v-card-title>
                <v-divider></v-divider>
                <InteractionsTableVue :interactions="this.interactions" :name="this.employee_name" :surname="this.employee_surname" />
                <v-divider></v-divider>
                <v-card-actions>
                <v-btn
                    color="blue darken-1"
                    text
                    @click="dialog = false"
                >
                    Close
                </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-row>
</template>

<script>
  import InteractionsTableVue from './InteractionsTable.vue';
  import moment from 'moment';

  export default {
    data () {
      return {
        dialogm1: '',
        dialog: false,
        employee_id: -1,
        interactions: '',
      }
    },
    
    components: {
        InteractionsTableVue,
    },

    props: ['setEmployeeId', 'employee_name', 'employee_surname'],

    watch: {
        setEmployeeId: function(newVal){
            this.employee_id = newVal;
            this.getData();
        }
    },

    methods: {
        getData: function() {
            makeCall("GET", process.env.VUE_APP_URL + "/api/employees/getInteractions/" + this.employee_id, null, 
                (req) => {
                    if (req.readyState === 4) {
                        let message = req.responseText;

                        if (req.status === 200) {
                            let data = JSON.parse(message);

                            data.forEach(element => {
  
                              element['date'] =  moment(element['date']).format("DD/MM/YYYY, H:mm")
                            })
                            
                            this.interactions = data

                    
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