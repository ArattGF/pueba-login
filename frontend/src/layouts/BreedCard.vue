<template>
  <v-container
    :style="{ background: $vuetify.theme.themes.light.colors.secondary }"
    >
    <v-row v-if="breeds.length === 0" class="my-3" justify="center">
      <h1 class="my-5" justify="center">Dog Breeds</h1>
    </v-row>
    <v-row v-if="breeds.length === 0" class="my-3" justify="center">
      <h3>{{ error === true ? `An error occurred ${this.error_message}` :  "Loading..." }}</h3>
    </v-row>
    <v-row v-if="breeds.length != 0">
      <v-col v-for="breed in breeds" :key="breed.id" cols="12" sm="6" md="4">
        <v-card class="mx-auto" max-width="400">
          <!-- Breed Image -->
          <v-img
            :src="
              breed.image?.url ||
              `https://cdn2.thedogapi.com/images/${breed.reference_image_id}.jpg`
            "
            :alt="breed.name"
            height="200px"
            cover
          ></v-img>

          <v-card-item>
            <!-- Breed Name and Origin -->
            <v-card-title>{{ breed.name }}</v-card-title>
            <v-card-subtitle>
              <v-icon icon="mdi-map-marker" size="small"></v-icon>
              {{ breed.origin }}
            </v-card-subtitle>
          </v-card-item>

          <v-card-text>
            <!-- Breed Details -->
            <div class="my-2">
              <strong>Breed Group:</strong> {{ breed.breed_group || "N/A" }}
            </div>
            <div class="my-2">
              <strong>Life Span:</strong> {{ breed.life_span }}
            </div>
            <div class="my-2">
              <strong>Height:</strong> {{ breed.height.metric }} cm
            </div>
            <div class="my-2">
              <strong>Weight:</strong> {{ breed.weight.metric }} kg
            </div>

            <!-- Temperament Tags -->
            <div class="my-2">
              <strong>Temperament:</strong>
              <v-chip
                v-for="(trait, index) in getTraits(breed.temperament)"
                :key="index"
                size="small"
                class="ma-1"
                variant="outlined"
              >
                {{ trait }}
              </v-chip>
            </div>

            <!-- Breeding Purpose -->
            <div class="my-2 text-caption">
              <em>{{
                breed.bred_for || "No specific breeding purpose listed"
              }}</em>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from "axios";

export default {
  name: "DogBreedsCard",
  data() {
    return {
      breeds: [], // This will store your API data
      error: false,
      error_message: "",
    };
  },
  methods: {
    async fetchBreeds() {
      try {
        // Replace with your actual API endpoint
        const response = await axios.get(
          "https://api.thedogapi.com/v1/breeds",
         
        );
        this.breeds = response.data;
      } catch (error) {
        this.error = true;
        this.error_message = error.response.data.message;
        console.error("Error fetching dog breeds:", error);
      }
    },
    // Helper method to split temperament string into individual traits
    getTraits(temperament) {
      return temperament ? temperament.split(", ") : [];
    },
  },
  mounted() {
    this.fetchBreeds();
  },
};
</script>
