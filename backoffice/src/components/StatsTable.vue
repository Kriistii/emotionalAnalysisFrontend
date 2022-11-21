<template>
    <v-data-table
        :headers="headers"
        :items="users"
        class="elevation-1"
    >   
        <template v-slot:[`item.stressLevel`]= "{ item }">
            <v-chip
                :color= "getColor(item.stressLevel)"
                dark
            >
                {{ item.stressLevel }}
            </v-chip>
        </template>

        <template v-slot:[`item.details`]= "{ item }">
            <v-chip
                :color= "getColor(item.stressLevel)"
                dark
            >
                <InteractionDialogueVue/>
            </v-chip>
        </template>
    
    </v-data-table> 
</template>

<script>
  import InteractionDialogueVue from "./InteractionDialog.vue"

  export default {
    data () {
      return {
        headers: [
          {
            text: 'User',
            align: 'start',
            sortable: false,
            value: 'name',
          },
          { text: 'Stress level', value: 'stressLevel' },
          { text: 'Last interaction', value: 'lastInteraction' },
          { text: 'Details', value: 'details'}
        ],
        users: [
          {
            name: 'Mario Rossi',
            stressLevel: 84,
            lastInteraction: '21/11/2022'
          },
          {
            name: 'Luigi Verdi',
            stressLevel: 62,
            lastInteraction: '19/11/2022'
          },
          {
            name: 'Bob Gialli',
            stressLevel: 17,
            lastInteraction: '14/10/2022'
          },
          {
            name: 'Quarto Quarti',
            stressLevel: 38,
            lastInteraction: '21/11/2022'
          },
          {
            name: 'Quinto Quinti',
            stressLevel: 95,
            lastInteraction: '21/11/2022'
          },
        ],
      }
    },
    methods: {
      getColor (stressLevel) {
        if (stressLevel > 80) return 'red'
        else if (stressLevel > 40) return 'orange'
        else return 'green'
      },
    },
    components: {
        InteractionDialogueVue
    }
  }
</script>