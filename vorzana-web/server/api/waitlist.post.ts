// server/api/waitlist.post.ts
import { z } from 'zod'
import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = z.object({ email: z.string().email() }).safeParse(body)
  if (!parsed.success) throw createError({ statusCode: 400, message: 'Invalid email' })

  const client = await serverSupabaseClient(event)
  const { error } = await client.from('waitlist').insert({
    email: parsed.data.email,
    source: 'landing'
  })

  if (error) {
    if ((error as any).code === '23505') {
      throw createError({ statusCode: 409, message: 'You are already on the list.' })
    }
    throw createError({ statusCode: 500, message: 'Could not save email.' })
  }
  return { ok: true }
})
