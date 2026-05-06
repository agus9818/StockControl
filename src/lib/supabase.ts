import { createClient } from '@supabase/supabase-js';

// Estas variables las sacaremos de un archivo seguro llamado .env.local
// Sirven para que Next.js sepa a qué base de datos conectarse
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Creamos y exportamos el cliente. 
// A partir de ahora, cada vez que queramos guardar una venta, usaremos este "supabase"
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
