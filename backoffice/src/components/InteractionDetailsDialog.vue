<template>
    <v-row justify="center">
      <v-dialog
        v-model="dialog"
        fullscreen
        hide-overlay
        transition="dialog-bottom-transition"
      >
        <template v-slot:activator="{ on, attrs }">
          <v-btn
            v-bind="attrs"
            v-on="on"
          >
          <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </template>
        <v-card>
          <v-toolbar
            dark
            color="primary"
          >
            <v-btn
              icon
              dark
              @click="dialog = false"
            >
              <v-icon>mdi-close</v-icon>
            </v-btn>
            <v-toolbar-title>Interaction DATE - USERNAME</v-toolbar-title>
          </v-toolbar>
          
          <StressSparklineVue/>
        </v-card>
      </v-dialog>
    </v-row>
</template>

<script>
import StressSparklineVue from './StressSparkline.vue';

export default {
    data () {
        return {
        dialog: false,
        notifications: false,
        sound: true,
        widgets: false,
        }
    },

    components: {
        StressSparklineVue
    }
}
</script>