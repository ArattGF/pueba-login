<template>
  <v-app-bar :elevation="2" v-if="$route.path !== '/login'" prominent>
    <v-app-bar-title>Welcome</v-app-bar-title>
    <v-btn 
      variant="tonal" 
      :style="{ background: $vuetify.theme.themes.light.colors.error }" 
      @click="handleLogout"
    >
      Logout
    </v-btn>
  </v-app-bar>
</template>

<script>
export default {
  name: 'DefaultBar',
  methods: {
    handleLogout() {
      // Remove the token from localStorage:cite[2]:cite[9]
      localStorage.removeItem('token');
      // Redirect to login page using Vue Router:cite[1]:cite[3]
      this.$router.push('/login');
    }
  }
}
</script>