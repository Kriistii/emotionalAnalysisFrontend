
<template>
    <div class="card">
    <div class="card-image">
      <img :src="require('../assets/cloudia_chat.png')" alt="Card Image" />
    </div>
    <div class="card-text">
      <p v-html="text"></p>
    </div>
  </div>
</template>

<script>
import moment from 'moment';
export default {
  name: "ChatVue",
  props: {
  text: {
    type: String,
    required: true
  }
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
.card {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin: 20px;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.card-image {
  flex: 1;
  margin-right: 40px; /* Increase the right margin to add more space */
}

.card-image img {
  max-width: 100%;
}

.card-text {
  flex: 2;
}

</style>
