import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import type { CharacterKey } from '../types'
import CharacterSelectScreen from '../screens/CharacterSelectScreen'

export type RootStackParamList = {
  CharacterSelect: undefined
  Map: { character: CharacterKey; routeId: string }
  Puzzle: { stopId: string; character: CharacterKey; stopIndex: number; totalStops: number }
  StopUnlocked: { stopId: string; character: CharacterKey; isLast: boolean }
}

const Stack = createNativeStackNavigator<RootStackParamList>()

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="CharacterSelect" component={CharacterSelectScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
