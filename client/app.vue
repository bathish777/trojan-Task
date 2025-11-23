<template>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </template>
  
  <script setup>
  const auth = useAuthStore()
  
  onMounted(() => {
    auth.initializeAuth()
  })
  </script>