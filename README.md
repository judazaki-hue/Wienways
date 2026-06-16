# Wienways

Die Stadt wie du sie noch nie gesehen hast.

## Setup en 5 pasos

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar Supabase
1. Crear proyecto en [supabase.com](https://supabase.com)
2. Ir a SQL Editor → pegar el contenido de `supabase/schema.sql` → ejecutar
3. Copiar Project URL y anon key
4. Crear `.env` desde `.env.example` y pegar las credenciales

### 3. Iniciar la app
```bash
npx expo start
```
Escanear el QR con Expo Go (iOS o Android)

### 4. Deploy de la Edge Function
```bash
npm install -g supabase
supabase login
supabase functions deploy validate-answer --project-ref TU_PROJECT_REF
```

### 5. CMS de puzzles (opcional para MVP)
Los puzzles se pueden cargar directamente en Supabase Dashboard → Table Editor → tabla `puzzles`.

## Estructura
```
src/
  screens/        # Pantallas principales
  components/     # Componentes reutilizables
    characters/   # SVGs animados de los 4 personajes
    map/          # Mapa isométrico
    puzzle/       # Componentes de juego
    ui/           # Botones, badges, etc.
  lib/            # Supabase client
  i18n/           # Traducciones DE/EN/ES
  theme/          # Colores, tipografía, spacing
  types/          # TypeScript types
  navigation/     # React Navigation setup
supabase/
  schema.sql      # Base de datos completa
  functions/      # Edge Functions
```

## Personajes
| Key | Nombre | Dificultad | Duración |
|-----|--------|------------|----------|
| `imperial` | Der Kammerherr | Fácil | 2h 30m |
| `dirigentin` | Die Dirigentin | Medio | 3h |
| `spion` | Der Spion | Difícil | 3h 30m |
| `burger` | Der/Die Bürger·in | Variable | Toda Viena |

## Puzzles
Tipos soportados: `logic` · `math` · `music` · `spatial`

Las respuestas se validan server-side via Edge Function. Nunca se exponen al cliente.
