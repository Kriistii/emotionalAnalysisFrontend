<template>
    <v-simple-table>
      <template v-slot:default>
        <thead>
          <tr>
            <th class="text-left">
              Date
            </th>
            <th class="text-left">
              Details
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in interactions"
            :key="item.id"
          >
            <td>{{ item.date }}</td>
            <td>Bottone</td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>
</template>

<script>

  export default {
    name: "TableChatLogs",
    data () {
      return {
        
      }
    },
    props: {
        interactions: Array
    },
    components: {
        
    }
  }
</script>