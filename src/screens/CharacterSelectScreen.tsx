import React, { useState } from 'react'
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Dimensions, StatusBar, Animated,
} from 'react-native'
import { useTranslation } from 'react-i18next'
import { colors, spacing, radius, type CharacterKey } from '../theme'
import type { Route } from '../types'

const { width } = Dimensions.get('window')

const CHARACTERS: Array<{
  key: CharacterKey
  nameDE: string
  nameEN: string
  nameES: string
  level: { de: string; en: string; es: string }
  duration: number
  distance: number
  stops: number
  difficulty: 1 | 2 | 3
}> = [
  {
    key: 'imperial',
    nameDE: 'Der Kammerherr',
    nameEN: 'Der Kammerherr',
    nameES: 'Der Kammerherr',
    level: { de: 'Kaiserliche Route · Leicht', en: 'Imperial Route · Easy', es: 'Ruta Imperial · Fácil' },
    duration: 150,
    distance: 2.1,
    stops: 8,
    difficulty: 1,
  },
  {
    key: 'dirigentin',
    nameDE: 'Die Dirigentin',
    nameEN: 'Die Dirigentin',
    nameES: 'Die Dirigentin',
    level: { de: 'Musik-Route · Mittel', en: 'Musical Route · Medium', es: 'Ruta Musical · Medio' },
    duration: 180,
    distance: 3.2,
    stops: 9,
    difficulty: 2,
  },
  {
    key: 'spion',
    nameDE: 'Der Spion',
    nameEN: 'Der Spion',
    nameES: 'Der Spion',
    level: { de: 'Ende des Imperiums · Schwer', en: 'End of Empire · Hard', es: 'Fin de Imperio · Difícil' },
    duration: 210,
    distance: 3.8,
    stops: 10,
    difficulty: 3,
  },
  {
    key: 'burger',
    nameDE: 'Der/Die Bürger·in',
    nameEN: 'Der/Die Bürger·in',
    nameES: 'Der/Die Bürger·in',
    level: { de: 'Alle Routen · Ganz Wien', en: 'All Routes · All Vienna', es: 'Todas las Rutas · Toda Viena' },
    duration: 0,
    distance: 0,
    stops: 0,
    difficulty: 2,
  },
]

const LANG_OPTIONS: Array<{ code: 'de' | 'en' | 'es'; label: string }> = [
  { code: 'de', label: 'DE' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
]

interface Props {
  onSelect: (key: CharacterKey) => void
}

export default function CharacterSelectScreen({ onSelect }: Props) {
  const { t, i18n } = useTranslation()
  const [selected, setSelected] = useState<CharacterKey>('imperial')
  const lang = i18n.language as 'de' | 'en' | 'es'

  const theme = colors[selected]

  const difficultyDots = (d: number) =>
    [1, 2, 3].map((i) => (
      <View
        key={i}
        style={[
          styles.dot,
          { backgroundColor: i <= d ? theme.accent : theme.ui?.border ?? 'rgba(240,236,224,0.15)' },
        ]}
      />
    ))

  return (
    <View style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle="light-content" />

      {/* Language switcher */}
      <View style={styles.langRow}>
        <Text style={[styles.logo, { color: theme.accent }]}>WIENWAYS</Text>
        <View style={styles.langSwitcher}>
          {LANG_OPTIONS.map((l) => (
            <TouchableOpacity
              key={l.code}
              onPress={() => i18n.changeLanguage(l.code)}
              style={[
                styles.langBtn,
                { borderColor: theme.ui?.border ?? 'rgba(240,236,224,0.15)' },
                i18n.language === l.code && { backgroundColor: theme.accent },
              ]}
            >
              <Text
                style={[
                  styles.langBtnText,
                  { color: i18n.language === l.code ? theme.bg : colors.ui.textDim },
                ]}
              >
                {l.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Title */}
      <View style={styles.header}>
        <Text style={[styles.subtitle, { color: theme.highlight }]}>
          {t('choose_character')}
        </Text>
        <Text style={[styles.tagline, { color: colors.ui.textDim }]}>
          {t('tagline')}
        </Text>
      </View>

      {/* Character cards — horizontal scroll */}
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cardsContainer}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / (width - spacing.lg * 2))
          setSelected(CHARACTERS[Math.max(0, Math.min(idx, CHARACTERS.length - 1))].key)
        }}
      >
        {CHARACTERS.map((char, idx) => {
          const isSelected = char.key === selected
          const cardTheme = colors[char.key]
          return (
            <TouchableOpacity
              key={char.key}
              onPress={() => setSelected(char.key)}
              style={[
                styles.card,
                { backgroundColor: cardTheme.bgAlt },
                isSelected && { borderColor: cardTheme.accent, borderWidth: 1.5 },
              ]}
              activeOpacity={0.85}
            >
              {/* Character SVG placeholder — se reemplaza con el SVG animado */}
              <View style={[styles.characterPlaceholder, { borderColor: cardTheme.accent }]}>
                <Text style={[styles.characterEmoji, { color: cardTheme.accent }]}>
                  {char.key === 'imperial' ? '🎩' :
                   char.key === 'dirigentin' ? '🎻' :
                   char.key === 'spion' ? '🧥' : '🗺'}
                </Text>
              </View>

              {/* Name + level */}
              <Text style={[styles.charName, { color: cardTheme.accent }]}>
                {lang === 'de' ? char.nameDE : lang === 'en' ? char.nameEN : char.nameES}
              </Text>
              <Text style={[styles.charLevel, { color: colors.ui.textDim }]}>
                {char.level[lang]}
              </Text>

              {/* Difficulty */}
              <View style={styles.diffRow}>
                <Text style={[styles.metaLabel, { color: colors.ui.textMuted }]}>
                  {t('difficulty')}
                </Text>
                <View style={styles.dots}>{difficultyDots(char.difficulty)}</View>
              </View>

              {/* Meta: duration, distance, stops */}
              {char.key !== 'burger' && (
                <View style={styles.metaRow}>
                  <View style={styles.metaItem}>
                    <Text style={[styles.metaValue, { color: cardTheme.accent }]}>
                      {char.duration}m
                    </Text>
                    <Text style={[styles.metaLabel, { color: colors.ui.textMuted }]}>
                      {t('duration')}
                    </Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Text style={[styles.metaValue, { color: cardTheme.accent }]}>
                      {char.distance}km
                    </Text>
                    <Text style={[styles.metaLabel, { color: colors.ui.textMuted }]}>
                      {t('distance')}
                    </Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Text style={[styles.metaValue, { color: cardTheme.accent }]}>
                      {char.stops}
                    </Text>
                    <Text style={[styles.metaLabel, { color: colors.ui.textMuted }]}>
                      {t('stops')}
                    </Text>
                  </View>
                </View>
              )}
              {char.key === 'burger' && (
                <Text style={[styles.burgerNote, { color: colors.ui.textDim }]}>
                  {lang === 'de' ? 'Voller Zugang · Ganz Wien entdecken' :
                   lang === 'en' ? 'Full access · Discover all of Vienna' :
                   'Acceso completo · Descubrí toda Viena'}
                </Text>
              )}
            </TouchableOpacity>
          )
        })}
      </ScrollView>

      {/* Pagination dots */}
      <View style={styles.pagination}>
        {CHARACTERS.map((c) => (
          <View
            key={c.key}
            style={[
              styles.pageDot,
              {
                backgroundColor: c.key === selected ? theme.accent : colors.ui.border,
                width: c.key === selected ? 20 : 6,
              },
            ]}
          />
        ))}
      </View>

      {/* CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.startBtn, { backgroundColor: theme.accent }]}
          onPress={() => onSelect(selected)}
          activeOpacity={0.85}
        >
          <Text style={[styles.startBtnText, { color: theme.bg }]}>
            {t('start_route')} →
          </Text>
        </TouchableOpacity>
        <Text style={[styles.freeNote, { color: colors.ui.textMuted }]}>
          {t('free')} · Wienways
        </Text>
      </View>
    </View>
  )
}

const CARD_W = width - spacing.lg * 2.5

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 52 },
  langRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  logo: {
    fontFamily: 'Georgia',
    fontSize: 13,
    letterSpacing: 3,
  },
  langSwitcher: { flexDirection: 'row', gap: 1 },
  langBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 0.5,
    borderRadius: 4,
  },
  langBtnText: { fontSize: 11, fontWeight: '500', letterSpacing: 1 },
  header: { paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  subtitle: {
    fontFamily: 'Georgia',
    fontSize: 22,
    fontWeight: '400',
    marginBottom: 4,
  },
  tagline: { fontSize: 14, fontWeight: '300' },
  cardsContainer: { paddingHorizontal: spacing.lg, gap: spacing.md },
  card: {
    width: CARD_W,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 0.5,
    borderColor: 'rgba(240,236,224,0.1)',
  },
  characterPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    alignSelf: 'center',
  },
  characterEmoji: { fontSize: 36 },
  charName: {
    fontFamily: 'Georgia',
    fontSize: 22,
    fontWeight: '400',
    marginBottom: 4,
  },
  charLevel: {
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: spacing.md,
  },
  diffRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  dots: { flexDirection: 'row', gap: 4 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(240,236,224,0.1)',
  },
  metaItem: { alignItems: 'center' },
  metaValue: { fontFamily: 'Georgia', fontSize: 18, fontWeight: '400' },
  metaLabel: { fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 },
  burgerNote: { marginTop: spacing.md, fontSize: 13, lineHeight: 20 },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  pageDot: { height: 6, borderRadius: 3 },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    paddingTop: spacing.sm,
    gap: spacing.sm,
    alignItems: 'center',
  },
  startBtn: {
    width: '100%',
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  startBtnText: {
    fontFamily: 'Georgia',
    fontSize: 15,
    letterSpacing: 1,
  },
  freeNote: { fontSize: 11, letterSpacing: 1 },
})
