<template>
  <v-row justify="center">
    <v-dialog v-model="dialog" scrollable max-width="500px">
      <v-card>
        <v-card-title>{{ employee_surname }}'s interactions</v-card-title>
        <v-divider></v-divider>
        <TableChatLogs :interactions="interactions"/>
        <v-divider></v-divider>
        <v-card-actions>
          <v-btn color="blue darken-1" text @click="dialog = false">
            Close
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
import TableChatLogs from "./TableChatLogs.vue";
export default {
  data() {
    return {
      dialogm1: "",
      dialog: false,
    };
  },
  props: {
    interactions: Array,
    employee_surname: String
  },
  components: {
    TableChatLogs,
  },
};
</script>
