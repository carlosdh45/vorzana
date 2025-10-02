<template>
  <div class="max-w-xl">
    <h1 class="text-2xl font-semibold">Workspaces</h1>

    <form class="card mt-4 flex gap-3" @submit.prevent="createWS">
      <input v-model="name" placeholder="Workspace name" class="input flex-1" />
      <button class="btn" :disabled="loading">{{ loading ? 'Creating…' : 'Create' }}</button>
    </form>

    <div class="mt-6 card">
      <h3 class="font-semibold mb-2">My Workspaces</h3>
      <ul class="space-y-2">
        <li v-for="w in list" :key="w.id" class="flex items-center justify-between">
          <span>{{ w.name }}</span>
          <span class="text-xs text-gray-500">{{ new Date(w.created_at).toLocaleString() }}</span>
        </li>
      </ul>
      <p v-if="!list?.length" class="text-sm text-gray-500">No workspaces yet.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
const name = ref(''); const loading = ref(false); const list = ref<any[]>([])

const load = async () => { const res:any = await $fetch('/api/workspaces'); list.value = res.data || [] }
onMounted(load)

const createWS = async () => {
  loading.value = true
  try {
    await $fetch('/api/workspaces', { method: 'POST', body: { name: name.value } })
    name.value=''; await load()
  } finally { loading.value=false }
}
</script>
