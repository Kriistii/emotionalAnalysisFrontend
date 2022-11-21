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
            <td>{{ item.result }}</td>
            <td><InteractionDetailsDialogVue/></td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>
</template>

<script>
  import InteractionDetailsDialogVue from "./InteractionDetailsDialog.vue"

  export default {
    data () {
      return {
        interactions: [
          {
            date: '21/11/2022',
            result: 13,
          },
          {
            date: '20/11/2022',
            result: 35,
          },
          {
            date: '18/11/2022',
            result: 62,
          },
          {
            date: '17/11/2022',
            result: 45,
          },
          {
            date: '13/11/2022',
            result: 22,
          },
          {
            date: '2/11/2022',
            result: 92,
          },
        ],
      }
    },

    components: {
        InteractionDetailsDialogVue
    }
  }
</script>