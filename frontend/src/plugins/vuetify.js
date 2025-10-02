/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify } from 'vuetify'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'system',
    themes:{
      light: {
        colors: {
          primary: '#FFFFA9',
          secondary: '#DEA9FF',
          accent: '#4d79f3ff',
          accent_complementary: '#f0f34dff',
          error: '#d42525ff',
          info: '#2196F3',
          success: '#15CB0B',
          warning: '#FFA400',
        }
      }
    }
  },
}) 
