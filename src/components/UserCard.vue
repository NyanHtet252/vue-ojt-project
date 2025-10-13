<template>
    <div class="card">
        <p>
            <strong>{{ user.name }}</strong>
        </p>
        <p>{{ user.email }}</p>
        <button @click="removeUser">Delete</button>
    </div>
</template>

<script>
export default {
    name: 'UserCard',
    props: {
        user: {
            type: Object
        }
    },
    methods: {
        removeUser() {
            this.$emit('delete-user', this.user.id)
        }
    }
}
</script>

<style>
.card {
    border: 1px solid #ccc;
    padding: 10px;
    border-radius: 8px;
    background: #f9f9f9;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

button {
    background-color: #e74c;
    color: white;
    border: none;
    padding: 6px 10px;
    border-radius: 5px;
}
</style>