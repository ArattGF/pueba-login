<script>
import axios from "axios";
import DogBreedsCard from '../layouts/BreedCard.vue';

export default {
  components: {
    DogBreedsCard  // This registers the component
  },
  data() {
    return {
      step: 1,
      apiData: null,
      loading: false,
      errored: false,
    };
  },
};
</script>

<template>
  <v-app :style="{ background: $vuetify.theme.themes.light.colors.primary }">
    <v-main>
      <v-container>
        <v-row align="center" justify="center">
          <v-col cols="12" sm="10">
            <v-card class="mt-10" elevation="6">
              <v-window
                v-model="step"
                
                :style="{
                  background: $vuetify.theme.themes.light.colors.primary,
                }"
              >
                <v-window-item :value="1">
                  <v-row>
                    <dog-breeds-card/>
                  </v-row>
                </v-window-item>
              </v-window>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>

</style>