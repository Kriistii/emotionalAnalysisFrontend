<template>
  <div class="card">
    <div class="card-body justify-content-center p-2">
      <div class="row align-items-center">
        <div class="col-3">
         
        </div>
        <div class="col-3">
          <b-img
              class="rounded mx-auto d-block"
              rounded
              :src="require('../assets/cloudia_chat.png')"
            />
        </div>
        <div class="col-3">
          
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import moment from 'moment';
export default {
  name: "ChatVue",
  props: {
    chat: Array,
  },
  methods: {
    formatHours: function (date) {
      console.log(moment(date).format("H:mm:ss"))
      return moment(date).format("H:mm:ss");
    },
  },
};
</script>

<style scoped>
.scrollable {
  overflow-y: auto;
  overflow-x: hidden;
  background-image: url("../assets/background.png");
  background-size: cover;
}
</style>
