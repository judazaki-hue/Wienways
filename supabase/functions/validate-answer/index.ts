// supabase/functions/validate-answer/index.ts
// Deploy con: supabase functions deploy validate-answer

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { puzzle_id, answer } = await req.json()

    if (!puzzle_id || !answer) {
      return new Response(
        JSON.stringify({ correct: false, error: 'Missing fields' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      )
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    // Fetch the stored answer hash (never exposed to the client)
    const { data: puzzle, error } = await supabase
      .from('puzzles')
      .select('answer_hash')
      .eq('id', puzzle_id)
      .single()

    if (error || !puzzle) {
      return new Response(
        JSON.stringify({ correct: false }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Simple comparison normalizada — en producción usar bcrypt
    const normalizedAnswer = answer.trim().toLowerCase()
    const normalizedHash = puzzle.answer_hash.trim().toLowerCase()
    const correct = normalizedAnswer === normalizedHash

    return new Response(
      JSON.stringify({ correct }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (err) {
    return new Response(
      JSON.stringify({ correct: false, error: 'Server error' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})
