<template>
  <div class="card" style="height: 100%; width: 100%; position: absolute">
    <div class="card-body p-2" style="height: 90%">
      <div class="text-center">
        <h5 v-if="date" style="color: #6464ff" class="card-title mb-0">
          Chat session {{ formatDate(date) }}
        </h5>
      </div>
      <ChatVue :chat="this.chat" />
    </div>
  </div>
</template>

<script>
import ChatVue from "@/components/ChatVue.vue";
import moment from "moment";
import axios from "axios";

export default {
  name: "ChatLogsView",
  components: { ChatVue },
  data() {
    return {
      chat: [],
      date: null,
    };
  },
  methods: {
    formatDate: function (date) {
      return moment(date).format("DD/MM/YYYY, H:mm");
    },
  },
  async mounted() {
    try {
      let response = await axios.post(
        process.env.VUE_APP_URL + "/api/employees/retrieveChatLogsEmployee",
        {
          chat_id: this.$route.params.chat_session_id,
        },
        {
          withCredentials: true,
        }
      );
      this.date = response.data.date;
      this.chat = response.data.chat;
    } catch (error) {
      console.log(error);
    }
  },
};
</script>
