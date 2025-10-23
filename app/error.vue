<template>
    <div class="text-red-600 text-center mt-20">
        <h1>Oops! Something went wrong</h1>
        <p>{{ error?.message }}</p>
        <NuxtLink to="/" class="text-blue-600 underline">Go Home</NuxtLink>
    </div>
</template>

<script setup>
defineProps({error:Object})
</script>