<template>
  <div id="app">
    <h1>Dashboard</h1>
    <p>Total: {{ employees }}</p>
    <p>Stressed: {{ stressedEmployees }}</p>
    <p id="errorPar"></p>
    <button @click="getData">refresh</button>
  </div>
</template>

<script>
export default {
  name: 'BackOffice',

  data() {
    return {
      employees: -1,
      stressedEmployees: -1,
    };
  },

  mounted() {
    this.getData();
  },

  methods: {
    getData: function() {
      makeCall("GET", process.env.VUE_APP_URL + "/api/employees/backoffice", null, 
        (req) => {
          if (req.readyState === 4) {
            let message = req.responseText;

            if (req.status === 200) {
                let data = JSON.parse(message);

                this.employees = data.numEmployees;
                this.stressedEmployees = data.stressedEmployees;
            } else {
                alert("Error, bad request");
            }
          }
        }
      )
    }
  }
}

function makeCall(method, url, formElement, cback, reset = true) {
  var req = new XMLHttpRequest(); // visible by closure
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
