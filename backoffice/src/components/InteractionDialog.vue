<template>
    <v-row justify="center">
        <v-dialog
            v-model="dialog"
            scrollable
            max-width="500px"
        >
            <template v-slot:activator="{ on, attrs }">
                <v-btn
                color="primary"
                dark
                v-bind="attrs"
                v-on="on"
                >
                <v-icon>mdi-format-list-bulleted</v-icon>
                </v-btn>
            </template>
            <v-card>
                <v-card-title>USERNAME's interactions</v-card-title>
                <v-divider></v-divider>
                <InteractionsTableVue/>
                <v-divider></v-divider>
                <v-card-actions>
                <v-btn
                    color="blue darken-1"
                    text
                    @click="dialog = false"
                >
                    Close
                </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-row>
</template>

<script>
  import InteractionsTableVue from './InteractionsTable.vue';

  export default {
    data () {
      return {
        dialogm1: '',
        dialog: false,
      }
    },
    
    components: {
        InteractionsTableVue,
    }
  }
</script>