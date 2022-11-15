<template>
  <v-card flat class="mx-auto" max-width="80%" height="100%">
    <v-list-item two-line>
      <v-list-item-content>
        <v-list-item-title class="text-h5"> Cloudia </v-list-item-title>
        <v-list-item-subtitle>Chat with cloudia</v-list-item-subtitle>
      </v-list-item-content>
    </v-list-item>
    <v-card-text class="flex-grow-1 overflow-y-auto">
      <span v-for="(msg, i) in chat" :key="i">
        <div v-if="msg.from == 'User'" :class="'d-flex flex-row-reverse'">
          <v-menu offset-y>
            <template v-slot:activator="{ on }">
              <v-avatar>
                <img src="../assets/profile.png" alt="Profile" />
              </v-avatar>
              <v-chip
                :color="'primary'"
                dark
                style="height: auto; white-space: normal"
                class="pa-4 mb-2"
                v-on="on"
              >
                {{ msg.text }}
              </v-chip>
            </template>
          </v-menu>
        </div>
        <div v-else>
          <v-menu offset-y>
            <template v-slot:activator="{ on }">
              <v-avatar>
                <img src="../assets/cloud.png" alt="Profile" />
              </v-avatar>
              <v-chip
                :color="'grey'"
                dark
                style="height: auto; white-space: normal"
                class="pa-4 mb-2"
                v-on="on"
              >
                {{ msg.text }}
              </v-chip>
            </template>
          </v-menu>
        </div>
      </span>
    </v-card-text>
    <v-card-text class="inputField">
      <v-row>
        <v-col class="text-center" cols="8">

        </v-col>

        <v-col class="text-center" align-self="center" cols="2">
          <v-btn icon color="#1976d2">
            <v-icon large>mdi-microphone</v-icon>
          </v-btn></v-col
        >
        <v-col class="text-center pa-0" align-self="center" cols="2"
          ><v-btn icon color="#1976d2">
            <v-icon large>mdi-message-video</v-icon>
          </v-btn>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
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

<style scoped>
.inputField {
  position: absolute;
  bottom: 0%;
  padding: 0;
  background-color: lightgray;
}
</style>
