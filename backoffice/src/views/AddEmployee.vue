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
  
          <h2 class="font-weight-bold mb-0">Stress@Work</h2>
        </div>
      </v-app-bar>
  
      <v-main>
        <h1 class="font-weight-bold">Add Employee</h1>
        
        <v-container style="max-width: 400px;">
            <v-form
                ref="form"
                v-model="valid"
                lazy-validation
            >
                <v-text-field
                    v-model="name"
                    :counter="20"
                    :rules="nameRules"
                    label="Name"
                    width="200"
                    required
                ></v-text-field>

                <v-text-field
                    v-model="surname"
                    :counter="20"
                    :rules="nameRules"
                    label="Surname"
                    required
                ></v-text-field>

                <v-text-field
                    v-model="email"
                    :rules="emailRules"
                    label="E-mail"
                    required
                ></v-text-field>

                <v-text-field
                    v-model="password"
                    label="Password"
                    type="password"
                    width="200"
                    required
                ></v-text-field>

                <v-menu
                    ref="menu"
                    v-model="menu"
                    :close-on-content-click="false"
                    transition="scale-transition"
                    offset-y
                    min-width="auto"
                >
                    <template v-slot:activator="{ on, attrs }">
                        <v-text-field
                            v-model="date"
                            label="Birthday date"
                            prepend-icon="mdi-calendar"
                            readonly
                            v-bind="attrs"
                            v-on="on"
                        ></v-text-field>
                    </template>
                    <v-date-picker
                        v-model="date"
                        :max="(new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10)"
                        min="1950-01-01"
                    ></v-date-picker>
                </v-menu>

                <br>

                <v-btn
                    :disabled="!valid"
                    color="success"
                    class="mr-4"
                    @click="validate"
                >
                    Submit
                </v-btn>

                <v-btn
                    color="error"
                    class="mr-4"
                    @click="reset"
                >
                    Reset
                </v-btn>

                <br><br>
                <v-alert id="alert-success" type="success" style="display:none"></v-alert>
                <v-alert id="alert-error" type="error" style="display:none"></v-alert>
            </v-form>
        </v-container>
        
      </v-main>
    </v-app>
</template>

<script>
    import MenuDrawerVue from '@/components/MenuDrawer.vue';

    export default {
        name: 'AddEmployee',

        components: {
            MenuDrawerVue
        },

        data: () => ({
            valid: true,
            name: '',
            surname: '',
            email: '',
            password: '',
            date: null,
            nameRules: [
                v => !!v || 'Name is required',
                v => (v && v.length <= 10) || 'Name must be less than 10 characters',
            ],
            emailRules: [
                v => !!v || 'E-mail is required',
                v => /.+@.+\..+/.test(v) || 'E-mail must be valid',
            ],
            dateRules: [
                v => !!v || 'Birthday is required',
            ],
            menu: false,
            employer: '',
        }),

        created() {
            this.employer = JSON.parse(localStorage.getItem('employer'))
        }, 

        methods: {
            validate () {
                if(this.$refs.form.validate()){

                    let data = {
                        name: this.name,
                        surname: this.surname,
                        email: this.email,
                        password: this.password,
                        birthday: this.date
                    }
                    
                    makeCall("POST", process.env.VUE_APP_URL + "/api/employees/newEmployee", data,
                        function(req) {
                            if (req.readyState === XMLHttpRequest.DONE) {
                                let alertSuccess = document.getElementById("alert-success")
                                let alertError = document.getElementById("alert-error")

                                switch (req.status) {
                                    case 200:
                                        window.location.href = "index.html";
                                        break;
                                    case 201:
                                        alertSuccess.textContent = "Employee added successfully!";
                                        alertSuccess.style.display = "block"
                                        break;
                                    case 400: // bad request
                                        alertError.textContent = "Error 400 - Bad request";
                                        alertError.style.display = "block"
                                        break;
                                    case 401: // unauthorized
                                        alertError.textContent = "Error 401 - Unauthorized";
                                        alertError.style.display = "block"
                                        break;
                                    case 409: // conflict
                                        alertError.textContent = "Error 409 - Conflict";
                                        alertError.style.display = "block"
                                        break;
                                    case 500: // server error
                                        alertError.textContent = "Error 500 - Server error";
                                        alertError.style.display = "block"
                                        break;
                                }
                            }
                        }
                    );
                }
            },
            reset () {
                this.$refs.form.reset()
                document.getElementById("alert-success").style.display = "none"
                document.getElementById("alert-error").style.display = "none"
            },
            resetValidation () {
                this.$refs.form.resetValidation()
            },
        },
    }

    function makeCall(method, url, data, cback) {
        var req = new XMLHttpRequest(); // visible by closure
        req.withCredentials = true;
        req.onreadystatechange = function() {
            cback(req)
        }; // closure
        req.open(method, url);
        if (data == null) {
            req.send();
        } else {
            req.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
            req.send(JSON.stringify(data));
        }
    }
</script>
  
<style>
    #app {
        font-family: Avenir, Helvetica, Arial, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-align: center;
        color: #2c3e50;
        margin-top: 60px;
    }
</style>
  