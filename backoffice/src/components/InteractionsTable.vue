<template>
  <v-simple-table>
    <template v-slot:default>
      <thead>
        <tr>
          <th class="text-left">Date</th>
          <th class="text-left">Prevailing</th>
          <th class="text-left">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in interactions" :key="item.id">
          <td>{{ item.date }}</td>
          <td>
            {{ item.first_prevailing_emotion ? item.first_prevailing_emotion : "-" }}
          </td>
          <td>
            <v-btn @click="seeAnalysis(item.id)">
              <v-icon>mdi-magnify</v-icon>
            </v-btn>
          </td>
        </tr>
      </tbody>
    </template>
  </v-simple-table>
</template>

<script>

export default {
  name: "InteractionsTable",
  props: ["interactions", "name", "surname"],
  mounted: function () {
    console.log(this.interactions);
    console.log(this.surname);
  },
  methods: {
    seeAnalysis: function(chat_session_id) {

      this.$router.push('/analysisResult/' + chat_session_id)
    }
  }
};
</script>
