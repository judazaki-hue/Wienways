import './src/i18n'
import React, { useState } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import CharacterSelectScreen from './src/screens/CharacterSelectScreen'
import type { CharacterKey } from './src/types'

export default function App() {
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterKey | null>(null)

  return (
    <SafeAreaProvider>
      <CharacterSelectScreen onSelect={(key) => setSelectedCharacter(key)} />
    </SafeAreaProvider>
  )
}
