<template>
  <div>
    <v-card flat class="mx-auto" max-width="80%">
      <v-list-item two-line>
        <v-list-item-content>
          <v-list-item-title class="text-h5"> Cloudia </v-list-item-title>
          <v-list-item-subtitle>Chat with cloudia</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
      <v-card-text class="flex-grow-1 overflow-y-auto">
        <ul v-for="(message,i) in chat" :key="i">
          <div v-if="message.from == 'Chatbot'">
            <v-alert  shaped outlined color="blue-grey"> {{message.text}} </v-alert>
          </div>
          <div v-if="message.from == 'User'">
            <v-alert shaped outlined color="info"> {{message.text}} </v-alert>
          </div>
        </ul>
      </v-card-text>
      <v-card-text class="flex-shrink-1">
        <v-text-field />
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {
  name: "ChatboxView",
  data() {
    return {
      chat: [
        {
          from: "Chatbot",
          text: "Hello Alessio I am Cloudia, the first bot that will make you talk during work hours!",
        },
        {
          from: "User",
          text: "Hello Cloudia, nice to meet you!",
        },
      ],
    };
  },
};
</script>
