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
import { axiosPrivate } from "../common/axiosPrivate";
import Cookies from "js-cookie";
import moment from "moment";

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
      let response = await axiosPrivate.post(
        "employees/retrieveChatLogsEmployee",
        {
          chat_id: this.$route.params.idChat,
        },
        {
          headers: {
            "X-CSRFToken": Cookies.get("csrftoken"),
            Authorization: "Bearer " + localStorage.getItem("access_token"),
          },
        }
      );
      this.chat = response.data.chat;
      this.date = response.data.date;
    } catch (error) {
      console.log(error);
    }
  },
};
</script>
