<template>
  <div>
    <h1 class="text-2xl font-bold">Dashboard</h1>
    <p class="text-gray-600 mt-2">Welcome, {{ user?.email }}</p>

    <div class="mt-6 grid gap-4">
      <NuxtLink to="/app/workspaces" class="card hover:shadow-md transition">
        <h3 class="font-semibold">Workspaces</h3>
        <p class="text-sm text-gray-600">Create and manage your spaces.</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
const user = useSupabaseUser()
</script>
