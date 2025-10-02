<script>
import { authService } from '@/services/auth.service'; // Ajusta la ruta según tu estructura

const getImageUrl = (name) => {
  return new URL(`../assets/capecky.png`, import.meta.url).href
}

export default {
  data: () => ({
    step: 1,
    visible: false,
    error_login: false,
    message: "",
    username: '',
    password: '',
  }),
  methods: {
    getImageUrl,
    async handleLogin() {
      try {
        const response = await authService.login({
          username: this.username,
          password: this.password,
        });

        // Si el login es exitoso, response.data contendrá la respuesta del servidor
        // Por ejemplo, si el servidor devuelve un token, lo guardamos en localStorage
        if (response.data.token) {
          localStorage.setItem('token', response.data.token);
          // Redirigir al dashboard o a la página principal
          this.$router.push('/');
        }
      } catch (error) {
        
        console.error('Error durante el login:', error);
        this.error_login = true;
        this.message = error.response.data.message || 'Login failed. Please try again.';
        // Manejar el error
      }
    },
  },
};
</script>

<template>
  <v-app :style="{ background: $vuetify.theme.themes.light.colors.primary }">
    <v-main>
      <v-container>
        <v-row align="center" justify="center">
          <v-col cols="12" sm="10">
            <v-card
              class="mx-auto pa-12 pb-8"
              elevation="8"
              max-width="448"
              rounded="lg"
              :style="{ background: $vuetify.theme.themes.light.colors.secondary }"
            >
              <v-alert
                closable
                :text="message"
                :style="{ background: $vuetify.theme.themes.light.colors.error }"
                v-if="error_login"
              ></v-alert>
              <v-img
                class="mx-auto"
                max-width="60"
                :src="getImageUrl('capecky')"
              ></v-img>
              <h1>Login</h1>

              <form @submit.prevent="handleLogin">
                <div class="text-subtitle-1 text-medium-emphasis">Account</div>

                <v-text-field
                  v-model="username"
                  density="compact"
                  placeholder="Username"
                  prepend-inner-icon="mdi-email-outline"
                  variant="outlined"
                ></v-text-field>

                <div
                  class="text-subtitle-1 text-medium-emphasis d-flex align-center justify-space-between"
                >
                  Password
                </div>

                <v-text-field
                  v-model="password"
                  :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
                  :type="visible ? 'text' : 'password'"
                  density="compact"
                  placeholder="Enter your password"
                  prepend-inner-icon="mdi-lock-outline"
                  variant="outlined"
                  @click:append-inner="visible = !visible"
                ></v-text-field>

                <v-btn
                  type="submit"
                  class="mb-8"
                  size="large"
                  variant="tonal"
                  block
                  :style="{ background: $vuetify.theme.themes.light.colors.accent_complementary }"
                >
                  LogIn
                </v-btn>
              </form>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>