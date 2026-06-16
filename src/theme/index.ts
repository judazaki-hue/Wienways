export const colors = {
  // Fondos nocturnos por personaje
  imperial: {
    bg: '#0d0820',
    bgAlt: '#1a0e2e',
    accent: '#f5c842',
    accentDim: '#c49020',
    highlight: '#AFA9EC',
    highlightDeep: '#3C3489',
  },
  dirigentin: {
    bg: '#080510',
    bgAlt: '#1a0408',
    accent: '#c0392b',
    accentDim: '#8b1a0a',
    highlight: '#f08090',
    highlightDeep: '#a02020',
  },
  spion: {
    bg: '#0a0a08',
    bgAlt: '#1a1a18',
    accent: '#d4a843',
    accentDim: '#8b6010',
    highlight: '#f0ece8',
    highlightDeep: '#2C2C2A',
  },
  burger: {
    bg: '#0a0702',
    bgAlt: '#1a0e04',
    accent: '#EF9F27',
    accentDim: '#854F0B',
    highlight: '#FAC775',
    highlightDeep: '#BA7517',
  },
  // UI global
  ui: {
    text: '#f0ece0',
    textDim: '#b8b0a8',
    textMuted: '#6b6358',
    surface: 'rgba(240,236,224,0.06)',
    border: 'rgba(240,236,224,0.15)',
    borderStrong: 'rgba(240,236,224,0.3)',
  },
}

export const fonts = {
  serif: 'Georgia',
  sans: 'System',
  mono: 'Courier',
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
}

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  full: 999,
}

export type CharacterKey = 'imperial' | 'dirigentin' | 'spion' | 'burger'
