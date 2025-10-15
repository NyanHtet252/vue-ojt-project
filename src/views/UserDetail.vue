<template>
    <div class="container">

        <h2>User Detail</h2>
        <div v-if="user">
            <p>
                <strong>Name:</strong>
                {{ user.name }}
            </p>
            <p>
                <strong>Email:</strong>
                {{ user.email }}
            </p>
            <p>
                <strong>Role:</strong>
                {{ user.role }}
            </p>
        </div>
        <div v-else>
            <p>User not found</p>
        </div>
        <router-link to="/users" class="btn btn-secondary">Back to List</router-link>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { users } from '@/data/users.js';

const route=useRoute();
const user = computed(() => {
  const id = Number(route.params.id)
  return users.value.find(u => u.id === id)
})

</script>