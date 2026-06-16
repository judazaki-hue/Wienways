import { createClient } from '@supabase/supabase-js'

// Reemplazá estos valores con los de tu proyecto en supabase.com
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://TU_PROYECTO.supabase.co'
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? 'TU_ANON_KEY'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    // Sesión anónima — no requiere registro
    autoRefreshToken: true,
    persistSession: true,
  },
})

// Helpers tipados
export const db = {
  routes: () => supabase.from('routes'),
  stops: () => supabase.from('stops'),
  puzzles: () => supabase.from('puzzles'),
  partners: () => supabase.from('partners'),
  progress: () => supabase.from('progress'),
}

// Validar respuesta de puzzle en el servidor
export async function validateAnswer(puzzleId: string, answer: string): Promise<boolean> {
  const { data, error } = await supabase.functions.invoke('validate-answer', {
    body: { puzzle_id: puzzleId, answer: answer.trim().toLowerCase() },
  })
  if (error) return false
  return data?.correct === true
}
