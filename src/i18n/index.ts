import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  de: {
    translation: {
      // Nav
      routes: 'Routen',
      map: 'Karte',
      achievements: 'Erfolge',
      // Character select
      choose_character: 'Wähle deine Figur',
      start_route: 'Route starten',
      difficulty: 'Schwierigkeit',
      duration: 'Dauer',
      distance: 'Distanz',
      stops: 'Punkte',
      easy: 'Leicht',
      medium: 'Mittel',
      hard: 'Schwer',
      // Puzzle
      your_answer: 'Deine Antwort',
      confirm: 'Bestätigen',
      ask_hint: 'Hinweis anfordern',
      hint_penalty: 'Hinweis kostet 5 Minuten',
      correct: 'Richtig!',
      wrong: 'Nicht ganz — versuch es nochmal',
      // Stop unlocked
      unlocked: 'Entdeckt',
      continue_route: 'Route fortsetzen',
      // Partners
      partner_tip: 'Partnerlokal in der Nähe',
      partner_offer: 'Angebot für Spieler·innen',
      // Progress
      stop_of: 'Punkt {{current}} von {{total}}',
      route_complete: 'Route abgeschlossen!',
      // Misc
      wienways: 'Wienways',
      tagline: 'Die Stadt wie du sie noch nie gesehen hast',
      free: 'Kostenlos',
      wien_pass: 'Wien Pass',
    },
  },
  en: {
    translation: {
      routes: 'Routes',
      map: 'Map',
      achievements: 'Achievements',
      choose_character: 'Choose your character',
      start_route: 'Start route',
      difficulty: 'Difficulty',
      duration: 'Duration',
      distance: 'Distance',
      stops: 'Stops',
      easy: 'Easy',
      medium: 'Medium',
      hard: 'Hard',
      your_answer: 'Your answer',
      confirm: 'Confirm',
      ask_hint: 'Ask for a hint',
      hint_penalty: 'Hint costs 5 minutes',
      correct: 'Correct!',
      wrong: "Not quite — try again",
      unlocked: 'Discovered',
      continue_route: 'Continue route',
      partner_tip: 'Partner venue nearby',
      partner_offer: 'Offer for players',
      stop_of: 'Stop {{current}} of {{total}}',
      route_complete: 'Route complete!',
      wienways: 'Wienways',
      tagline: 'The city like you\'ve never seen it',
      free: 'Free',
      wien_pass: 'Wien Pass',
    },
  },
  es: {
    translation: {
      routes: 'Rutas',
      map: 'Mapa',
      achievements: 'Logros',
      choose_character: 'Elegí tu personaje',
      start_route: 'Iniciar ruta',
      difficulty: 'Dificultad',
      duration: 'Duración',
      distance: 'Distancia',
      stops: 'Puntos',
      easy: 'Fácil',
      medium: 'Medio',
      hard: 'Difícil',
      your_answer: 'Tu respuesta',
      confirm: 'Confirmar',
      ask_hint: 'Pedir una pista',
      hint_penalty: 'La pista cuesta 5 minutos',
      correct: '¡Correcto!',
      wrong: 'No del todo — intentá de nuevo',
      unlocked: 'Descubierto',
      continue_route: 'Continuar la ruta',
      partner_tip: 'Local partner cerca',
      partner_offer: 'Oferta para jugadores',
      stop_of: 'Punto {{current}} de {{total}}',
      route_complete: '¡Ruta completada!',
      wienways: 'Wienways',
      tagline: 'La ciudad como nunca la viste',
      free: 'Gratis',
      wien_pass: 'Wien Pass',
    },
  },
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'de', // Alemán por defecto
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  })

export default i18n
