<template>
    <div>
        <h2>User List</h2>
        <button class="btn btn-primary mb-3" @click="openModal">Add User</button>

        <ul class="list-group">
            <li class="list-group-item d-flex justify-content-between align-items-center" v-for="user in users"
                :key="user.id">
                <router-link :to='`/users/${user.id}`' class="text-decoration-none">
                    {{ user.name }}
                </router-link>
                <button class="btn btn-sm btn-info" @click="editUser(user)">Edit</button>
            </li>
        </ul>

        <UserModal v-if="showModal" :selectedUser="selectedUser" @close="closeModal" @save="saveUser" />
    </div>
</template>

<script setup>
import { ref } from 'vue';
import UserModal from '@/components/UserModal.vue';
import { users } from '@/data/users';

const showModal = ref(false);
const selectedUser = ref(null);

function openModal() {
    selectedUser.value = null;
    showModal.value = true;
}

function closeModal() {
    showModal.value = false;
}

function saveUser(user) {
    if (user.id) {
        const index = users.value.findIndex(u => u.id === user.id);
        users.value[index] = user
    } else {
        user.id = Date.now()
        users.value.push(user)
    }
    showModal.value = false
}

function editUser(user) {
    selectedUser.value = { ...user }
    showModal.value = true
}
</script>