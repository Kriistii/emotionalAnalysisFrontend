<template>
  <div class="card mx-auto" style="width: 30rem; height: 30rem;">
    <div class="card-body justify-content-center" >
      <div class="row align-items-center">
          <b-img
              class="rounded mx-auto d-block my-auto pt-12"
              rounded
              :src="require('../assets/cloudia_chat.png')"
              height="300"
              width="300"
            />
      </div>
    </div>
    <div class="card-footer" style="background-color: #6464ff;">
      <h5 class="text-white text-center">Cloudia</h5>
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
  background-size: cover;
}
</style>
