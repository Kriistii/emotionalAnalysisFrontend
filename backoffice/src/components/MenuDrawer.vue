<template>
    <v-card>
      <v-navigation-drawer
        app
        v-model="drawer"
        :mini-variant.sync="mini"
        expand-on-hover
        permanent
      >
        <v-list-item class="px-2">
          <v-list-item-avatar>
            <v-icon>mdi-account</v-icon>
          </v-list-item-avatar>
  
          <v-list-item-title>USERNAME</v-list-item-title>
        </v-list-item>
  
        <v-divider></v-divider>
  
        <v-list dense>
          <v-list-item
            v-for="item in items"
            :key="item.title"
            link
            :href="item.href"
          >
            <v-list-item-icon>
              <v-icon>{{ item.icon }}</v-icon>
            </v-list-item-icon>
  
            <v-list-item-content>
              <v-list-item-title>{{ item.title }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-navigation-drawer>
    </v-card>
</template>

<script>
  export default {
    data () {
      return {
        drawer: true,
        items: [
          { title: 'Home', icon: 'mdi-home', href: '/' },
          { title: 'Add Employer', icon: 'mdi-plus', href: 'AddEmployer' },
          { title: 'Manage Wheel', icon: 'mdi-gift', href: 'ManageWheel' },
          { title: 'Logout', icon: 'mdi-logout', href: 'Logout' }
        ],
        mini: true,
      }
    },
  }
</script>