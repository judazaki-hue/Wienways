import React, { useState } from 'react'
import {
  View, Text, StyleSheet, TouchableOpacity,
  TextInput, Animated, KeyboardAvoidingView, Platform, Alert,
} from 'react-native'
import { useTranslation } from 'react-i18next'
import { colors, spacing, radius } from '../theme'
import type { Stop, CharacterKey } from '../types'
import { validateAnswer } from '../lib/supabase'

interface Props {
  stop: Stop
  character: CharacterKey
  stopIndex: number
  totalStops: number
  onSolved: () => void
  onBack: () => void
}

export default function PuzzleScreen({
  stop, character, stopIndex, totalStops, onSolved, onBack,
}: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'de' | 'en' | 'es'
  const theme = colors[character]

  const [answer, setAnswer] = useState('')
  const [hintVisible, setHintVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [shake] = useState(new Animated.Value(0))

  const puzzle = stop.puzzle
  if (!puzzle) return null

  const shakeAnimation = () => {
    Animated.sequence([
      Animated.timing(shake, { toValue: 10, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 6, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -6, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start()
  }

  const handleConfirm = async () => {
    if (!answer.trim()) return
    setLoading(true)
    try {
      const correct = await validateAnswer(puzzle.id, answer)
      if (correct) {
        onSolved()
      } else {
        shakeAnimation()
        Alert.alert('', t('wrong'))
      }
    } finally {
      setLoading(false)
    }
  }

  const handleHint = () => {
    Alert.alert(
      t('ask_hint'),
      t('hint_penalty'),
      [
        { text: lang === 'de' ? 'Abbrechen' : lang === 'es' ? 'Cancelar' : 'Cancel', style: 'cancel' },
        {
          text: lang === 'de' ? 'Zeigen' : lang === 'es' ? 'Mostrar' : 'Show',
          onPress: () => setHintVisible(true),
        },
      ]
    )
  }

  const puzzleTypeLabel = {
    logic: { de: 'Logik', en: 'Logic', es: 'Lógica' },
    math: { de: 'Mathematik', en: 'Mathematics', es: 'Matemática' },
    music: { de: 'Musik', en: 'Music', es: 'Música' },
    spatial: { de: 'Raumdenken', en: 'Spatial', es: 'Espacial' },
  }[puzzle.type][lang]

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: theme.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={[styles.backText, { color: theme.highlight }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.progress, { color: colors.ui.textMuted }]}>
          {t('stop_of', { current: stopIndex + 1, total: totalStops })}
        </Text>
        <View style={styles.typeBadge}>
          <Text style={[styles.typeBadgeText, { color: theme.accent }]}>{puzzleTypeLabel}</Text>
        </View>
      </View>

      {/* Stop name + history */}
      <View style={styles.context}>
        <Text style={[styles.stopName, { color: theme.accent }]}>
          {stop.name[lang]}
        </Text>
        <Text style={[styles.historyText, { color: colors.ui.textDim }]}>
          {stop.history[lang]}
        </Text>
      </View>

      {/* Divider */}
      <View style={[styles.divider, { backgroundColor: colors.ui.border }]} />

      {/* Puzzle question */}
      <View style={styles.puzzleArea}>
        <Text style={[styles.questionLabel, { color: colors.ui.textMuted }]}>
          {lang === 'de' ? 'Das Rätsel' : lang === 'es' ? 'El puzzle' : 'The puzzle'}
        </Text>
        <Animated.View style={{ transform: [{ translateX: shake }] }}>
          <Text style={[styles.question, { color: colors.ui.text }]}>
            {puzzle.question[lang]}
          </Text>
        </Animated.View>

        {/* Hint */}
        {hintVisible && (
          <View style={[styles.hintBox, { borderColor: theme.accentDim }]}>
            <Text style={[styles.hintLabel, { color: theme.accentDim }]}>
              {lang === 'de' ? 'Hinweis' : lang === 'es' ? 'Pista' : 'Hint'}
            </Text>
            <Text style={[styles.hintText, { color: colors.ui.textDim }]}>
              {puzzle.hint[lang]}
            </Text>
          </View>
        )}
      </View>

      {/* Answer input + actions */}
      <View style={styles.inputArea}>
        <TextInput
          style={[
            styles.input,
            {
              color: colors.ui.text,
              borderColor: answer.length > 0 ? theme.accent : colors.ui.border,
              backgroundColor: colors.ui.surface,
            },
          ]}
          value={answer}
          onChangeText={setAnswer}
          placeholder={t('your_answer')}
          placeholderTextColor={colors.ui.textMuted}
          returnKeyType="done"
          onSubmitEditing={handleConfirm}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity
          style={[styles.confirmBtn, { backgroundColor: theme.accent, opacity: loading ? 0.6 : 1 }]}
          onPress={handleConfirm}
          disabled={loading || !answer.trim()}
          activeOpacity={0.85}
        >
          <Text style={[styles.confirmText, { color: theme.bg }]}>
            {loading
              ? '...'
              : t('confirm')}
          </Text>
        </TouchableOpacity>

        {!hintVisible && (
          <TouchableOpacity onPress={handleHint} style={styles.hintBtn}>
            <Text style={[styles.hintBtnText, { color: colors.ui.textMuted }]}>
              {t('ask_hint')}
            </Text>
          </TouchableOpacity>
        )}

        {/* Partner tip if stop has a partner */}
        {stop.partner_id && (
          <View style={[styles.partnerTip, { borderColor: theme.accentDim }]}>
            <Text style={[styles.partnerTipText, { color: colors.ui.textDim }]}>
              {t('partner_tip')} —{' '}
              {lang === 'de'
                ? 'Du kannst dort eintreten und nach einem Hinweis fragen.'
                : lang === 'es'
                ? 'Podés entrar y pedir una pista.'
                : 'You can walk in and ask for a clue.'}
            </Text>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 52 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  backBtn: { marginRight: spacing.md },
  backText: { fontSize: 22, fontFamily: 'Georgia' },
  progress: { flex: 1, fontSize: 12, letterSpacing: 1 },
  typeBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(240,236,224,0.15)',
  },
  typeBadgeText: { fontSize: 10, letterSpacing: 1, textTransform: 'uppercase' },
  context: { paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  stopName: { fontFamily: 'Georgia', fontSize: 26, fontWeight: '400', marginBottom: spacing.sm },
  historyText: { fontSize: 14, lineHeight: 22, fontWeight: '300' },
  divider: { height: 0.5, marginHorizontal: spacing.lg, marginBottom: spacing.lg },
  puzzleArea: { flex: 1, paddingHorizontal: spacing.lg },
  questionLabel: {
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  question: {
    fontFamily: 'Georgia',
    fontSize: 20,
    lineHeight: 32,
    fontWeight: '400',
  },
  hintBox: {
    marginTop: spacing.lg,
    padding: spacing.md,
    borderWidth: 0.5,
    borderRadius: radius.md,
  },
  hintLabel: { fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 },
  hintText: { fontSize: 14, lineHeight: 22 },
  inputArea: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: spacing.md,
    fontSize: 16,
    fontFamily: 'Georgia',
    letterSpacing: 0.5,
  },
  confirmBtn: {
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  confirmText: { fontFamily: 'Georgia', fontSize: 15, letterSpacing: 1 },
  hintBtn: { alignItems: 'center', paddingVertical: spacing.sm },
  hintBtnText: { fontSize: 12, textDecorationLine: 'underline' },
  partnerTip: {
    padding: spacing.md,
    borderWidth: 0.5,
    borderRadius: radius.md,
    marginTop: spacing.sm,
  },
  partnerTipText: { fontSize: 13, lineHeight: 20 },
})
