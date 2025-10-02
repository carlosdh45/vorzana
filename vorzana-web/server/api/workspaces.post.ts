import { z } from 'zod'
import { serverSupabaseClient, serverSupabaseUser } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const user = await serverSupabaseUser(event)
  if (!user) throw createError({ statusCode: 401, message: 'Not authenticated' })

  const body = await readBody(event)
  const parsed = z.object({ name: z.string().min(2).max(60) }).safeParse(body)
  if (!parsed.success) throw createError({ statusCode: 400, message: 'Invalid name' })

  const client = await serverSupabaseClient(event)
  // owner_id debe existir en profiles (el trigger lo crea al registrarse)
  const { error } = await client.from('workspaces').insert({
    name: parsed.data.name,
    owner_id: user.id
  })
  if (error) throw createError({ statusCode: 500, message: 'Could not create workspace' })

  return { ok: true }
})
