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
                {{ item.stressLevel ? "Yes":"No"  }}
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
          { text: 'Stressed', value: 'stressLevel' },
          { text: 'Last interaction', value: 'lastInteraction' },
          { text: 'Details', value: 'details'}
        ],
        users: [
          {
            name: 'Mario Rossi',
            stressLevel: true,
            lastInteraction: '21/11/2022'
          },
          {
            name: 'Luigi Verdi',
            stressLevel: true,
            lastInteraction: '19/11/2022'
          },
          {
            name: 'Bob Gialli',
            stressLevel: false,
            lastInteraction: '14/10/2022'
          },
          {
            name: 'Quarto Quarti',
            stressLevel: false,
            lastInteraction: '21/11/2022'
          },
          {
            name: 'Quinto Quinti',
            stressLevel: true,
            lastInteraction: '21/11/2022'
          },
        ],
      }
    },
    methods: {
      getColor (stressLevel) {
        if (stressLevel == true) return 'orange'
        else return 'green'
      },
    },
    components: {
        InteractionDialogueVue
    }
  }
</script>