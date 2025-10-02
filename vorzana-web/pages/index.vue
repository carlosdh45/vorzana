<template>
  <div class="relative overflow-hidden">
    <!-- background -->
    <div class="pointer-events-none absolute inset-0 -z-10">
      <div class="absolute inset-0 bg-gradient-to-b from-white via-[#f6f9ff] to-white"></div>
      <div class="absolute -top-32 -left-32 h-96 w-96 rounded-full blur-3xl opacity-30 bg-brand-300"></div>
      <div class="absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl opacity-30 bg-brand-400"></div>
    </div>

    <!-- nav -->
    <header class="sticky top-0 z-20 border-b border-white/60 backdrop-blur-xl bg-white/70">
      <div class="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand-500 text-white font-bold">V</span>
          <span class="text-lg font-semibold tracking-tight">Vorzana <span class="text-gray-500">AI</span></span>
        </div>
        <nav class="hidden md:flex items-center gap-6 text-sm">
          <a href="#features" class="text-gray-600 hover:text-gray-900">Features</a>
          <a href="#how" class="text-gray-600 hover:text-gray-900">How it works</a>
          <a href="#pricing" class="text-gray-600 hover:text-gray-900">Pricing</a>
          <NuxtLink to="/login" class="btn">Sign in</NuxtLink>
        </nav>
      </div>
    </header>

    <!-- hero -->
    <section class="mx-auto max-w-7xl px-6 pt-16 pb-12 md:pt-24 md:pb-20">
      <div class="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div class="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 border border-gray-200 shadow-sm backdrop-blur">
            <span class="h-2 w-2 rounded-full bg-green-500"></span>
            <span class="text-xs text-gray-700">Early Access is open – 50% lifetime for first 10</span>
          </div>

          <h1 class="mt-4 text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
            Your <span class="text-brand-600">AI Marketing Copilot</span> to go from
            <span class="whitespace-nowrap">idea → ICP → assets</span> in minutes.
          </h1>
          <p class="mt-4 text-lg text-gray-600">
            Vorzana turns your brand into personas, ICPs, FAB statements and ready-to-send outreach.
            Look—and sell—like a pro without hiring an agency.
          </p>

          <!-- waitlist -->
          <form class="mt-6 flex flex-col sm:flex-row gap-3" @submit.prevent="joinWaitlist">
            <input v-model.trim="email" type="email" required placeholder="you@company.com"
                   class="input flex-1 bg-white/80 backdrop-blur" :disabled="loading" />
            <button class="btn" :disabled="loading">{{ loading ? 'Joining…' : 'Join the waitlist' }}</button>
          </form>
          <transition name="fade">
            <p v-if="toast" :class="['mt-3 text-sm', ok ? 'text-green-600' : 'text-red-600']">{{ toast }}</p>
          </transition>

          <div class="mt-8 text-xs text-gray-500">
            Trusted by early teams from:
            <div class="mt-3 grid grid-cols-3 sm:grid-cols-5 gap-4 opacity-70">
              <div class="h-8 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center">Acme</div>
              <div class="h-8 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center">Nimbus</div>
              <div class="h-8 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center">Orbit</div>
              <div class="h-8 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center">Pulse</div>
              <div class="h-8 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center">Signal</div>
            </div>
          </div>
        </div>

        <!-- glass board -->
        <div class="relative">
          <div class="absolute -inset-6 -z-10 bg-gradient-to-tr from-brand-200/60 via-white to-brand-300/60 rounded-3xl blur-2xl"></div>
          <div class="rounded-3xl border border-white/80 bg-white/60 p-6 shadow-xl backdrop-blur-xl">
            <div class="grid gap-4">
              <div class="card bg-white/70">
                <h3 class="font-semibold">Brand Memory</h3>
                <p class="text-sm text-gray-600">Paste your URL or PDF. We learn your tone, voice and offers.</p>
              </div>
              <div class="card bg-white/70">
                <h3 class="font-semibold">Personas & ICP</h3>
                <p class="text-sm text-gray-600">Auto-generate your buyers with pains, triggers and objections.</p>
              </div>
              <div class="card bg-white/70">
                <h3 class="font-semibold">FAB & Sequences</h3>
                <p class="text-sm text-gray-600">Get crisp benefits and a 5-step email/LinkedIn flow to launch today.</p>
              </div>
            </div>
            <div class="mt-6 flex items-center justify-between rounded-2xl border border-gray-200 bg-white/70 p-3">
              <div class="text-sm">
                <div class="font-medium">Ready in minutes</div>
                <div class="text-gray-500">From blank page to shipped campaign</div>
              </div>
              <NuxtLink to="/login" class="btn">Try demo</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- sections -->
    <section id="features" class="mx-auto max-w-7xl px-6 py-16">
      <h2 class="text-2xl md:text-3xl font-semibold text-center">What you get on day one</h2>
      <p class="text-center text-gray-600 mt-2">Cut weeks of agency work into a single afternoon.</p>

      <div class="mt-10 grid md:grid-cols-3 gap-6">
        <FeatureCard title="On-brand writing" desc="Upload your site or deck. Vorzana writes in your voice." />
        <FeatureCard title="Buyer clarity" desc="Personas & ICP you can act on." />
        <FeatureCard title="Assets that sell" desc="FAB & outreach ready to copy/paste." />
      </div>
    </section>

    <section id="how" class="mx-auto max-w-7xl px-6 py-16">
      <div class="grid md:grid-cols-3 gap-6">
        <StepCard step="1" title="Connect brand" desc="Paste your URL or drop a PDF." />
        <StepCard step="2" title="Generate strategy" desc="Personas, ICP and value props." />
        <StepCard step="3" title="Ship campaign" desc="Export assets and launch today." />
      </div>
    </section>

    <section id="pricing" class="mx-auto max-w-7xl px-6 py-16">
      <div class="grid md:grid-cols-3 gap-6">
        <PriceCard plan="Starter" price="$29" :features="['2 personas','1 ICP','5k tokens','Exports']" />
        <PriceCard plan="Growth" price="$99" highlight :features="['Unlimited personas','3 ICPs','50k tokens','Editor & exports']" />
        <PriceCard plan="Early Adopter" price="$49" :features="['All features','Founder support','Lifetime 50% for first 10']" />
      </div>
    </section>

    <footer class="border-t bg-white/70 backdrop-blur">
      <div class="mx-auto max-w-7xl px-6 py-10 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>© {{ new Date().getFullYear() }} Vorzana, Inc.</div>
        <div class="flex items-center gap-6">
          <a href="#" class="hover:text-gray-900">Privacy</a>
          <a href="#" class="hover:text-gray-900">Terms</a>
          <NuxtLink to="/login" class="text-brand-700 hover:underline">Sign in</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const email = ref(''); const toast = ref(''); const ok = ref(false); const loading = ref(false)
const joinWaitlist = async () => {
  toast.value = ''; if (!email.value) return (toast.value = 'Please enter your email.')
  loading.value = true
  try {
    await $fetch('/api/waitlist', { method: 'POST', body: { email: email.value } })
    ok.value = true; toast.value = 'You are in! We will email you soon.'; email.value = ''
  } catch (e: any) {
    ok.value = false; toast.value = e?.data?.message || 'Could not save your email.'
  } finally { loading.value = false }
}
</script>

<script lang="ts">
export default {
  components: {
    FeatureCard: { props: ['title','desc'], template: `
      <div class="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur">
        <div class="h-10 w-10 rounded-xl bg-brand-100 text-brand-700 grid place-items-center mb-4 font-semibold">✓</div>
        <h3 class="font-semibold">{{ title }}</h3>
        <p class="text-sm text-gray-600 mt-1">{{ desc }}</p>
      </div>` },
    StepCard: { props: ['step','title','desc'], template: `
      <div class="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur">
        <div class="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-3 py-1 text-xs text-gray-700">Step {{ step }}</div>
        <h3 class="mt-3 font-semibold">{{ title }}</h3>
        <p class="text-sm text-gray-600 mt-1">{{ desc }}</p>
      </div>` },
    PriceCard: { props: { plan:String, price:String, features:Array, highlight:Boolean }, template: `
      <div :class="['rounded-2xl p-6 border shadow-sm backdrop-blur',
        highlight ? 'bg-white/80 border-brand-200 ring-2 ring-brand-200' : 'bg-white/70 border-gray-200']">
        <div class="flex items-baseline justify-between">
          <h3 class="font-semibold">{{ plan }}</h3>
          <div class="text-3xl font-bold">{{ price }} <span class="text-sm font-normal text-gray-500">/mo</span></div>
        </div>
        <ul class="mt-4 space-y-2 text-sm text-gray-700">
          <li v-for="(f,i) in features" :key="i" class="flex items-start gap-2">
            <span class="mt-1 h-2 w-2 rounded-full bg-brand-500"></span>{{ f }}
          </li>
        </ul>
        <button class="btn w-full mt-6">Get started</button>
      </div>` }
  }
}
</script>

<style>
.fade-enter-active,.fade-leave-active{transition:opacity .2s;}
.fade-enter-from,.fade-leave-to{opacity:0;}
</style>
