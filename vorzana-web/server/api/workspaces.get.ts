import { serverSupabaseClient, serverSupabaseUser } from '#supabase/server'

export default defineEventHandler( async (event) => {
  const user = await serverSupabaseUser(event)
  if (!user) throw createError({ statusCode: 401, message: 'Not authenticated' })

  const client = await serverSupabaseClient(event)
  const { data, error } = await client
    .from('workspaces')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw createError({ statusCode: 500, message: 'Could not fetch workspaces' })
  return { data }
})
