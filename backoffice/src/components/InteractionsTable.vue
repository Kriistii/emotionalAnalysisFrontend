<template>
    <v-simple-table>
      <template v-slot:default>
        <thead>
          <tr>
            <th class="text-left">
              Date
            </th>
            <th class="text-left">
              Result
            </th>
            <th class="text-left">
              Details
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in interactions"
            :key="item.date"
          >
            <td>{{ item.date }}</td>
            <td>{{ item.result ? "Stressed":"Not stressed" }}</td>
            <td><InteractionDetailsDialogVue/></td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>
</template>

<script>
  import InteractionDetailsDialogVue from "./InteractionDetailsDialog.vue"

  export default {
    name: "InteractionsTable",
    data () {
      return {
        interactions: [
          {
            date: '21/11/2022',
            result: false,
          },
          {
            date: '20/11/2022',
            result: true,
          },
          {
            date: '18/11/2022',
            result: true,
          },
          {
            date: '17/11/2022',
            result: false,
          },
          {
            date: '13/11/2022',
            result: true,
          },
          {
            date: '2/11/2022',
            result: false,
          },
        ],
      }
    },

    components: {
        InteractionDetailsDialogVue
    }
  }
</script>