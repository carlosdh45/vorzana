<template>
  <div class="max-w-md mx-auto mt-16 card">
    <h1 class="text-2xl font-semibold">Sign in</h1>
    <p class="mt-1 text-gray-600 text-sm">We’ll email you a magic link to sign in.</p>

    <form class="mt-6 space-y-3" @submit.prevent="signin">
      <input v-model.trim="email" type="email" required placeholder="you@company.com" class="input" />
      <button class="btn w-full" :disabled="loading">
        {{ loading ? 'Sending…' : 'Send magic link' }}
      </button>
    </form>

    <p v-if="msg" class="mt-3 text-sm" :class="ok ? 'text-green-600' : 'text-red-600'">{{ msg }}</p>
  </div>
</template>

<script setup lang="ts">
const email = ref(''); const msg = ref(''); const ok = ref(false); const loading = ref(false)
const supabase = useSupabaseClient(); const config = useRuntimeConfig()
const signin = async () => {
  msg.value=''; ok.value=false; loading.value=true
  const { error } = await supabase.auth.signInWithOtp({
    email: email.value,
    options: { emailRedirectTo: `${config.public.siteUrl}/app` }
  })
  loading.value=false
  if (error) return msg.value='Could not send link.'
  ok.value=true; msg.value='Check your email — link sent ✉️'
}
</script>
