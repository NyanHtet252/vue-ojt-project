<template>
    <div class="book-card flex flex-col gap-2 border p-3 rounded">
        <div class="flex justify-between items-center">
            <h4>{{ book.title }}</h4>
            <p>{{ book.author }}</p>
        </div>
        <div class="flex gap-2">
            <button @click="isEditing = !isEditing" class="btn btn-warning btn-sm me-3">Edit</button>
            <button @click="$emit('delete', book.id)" class="btn btn-danger btn-sm">DELETE</button>
        </div>
        <form v-if="isEditing" class="mt-2">
            <div class="form-group">
                <input type="text" v-model="editTitle" placeholder="Title" class="form-control mt-2 p-6">
            </div>
            <div class="form-group">
                <input type="text" v-model="editAuthor" placeholder="Author" class="form-control mt-2 p-6">
            </div>
            <div class="flex gap-3 mt-2">
                <button @click="saveEdit" class="btn btn-success btn-sm me-2">Save</button>
                <button @click="cancelEdit" class="btn btn-secondary btn-sm">Cancel</button>
            </div>
        </form>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue';
const props = defineProps({
    book: {
        type: Object,
        required: true
    }
});
const emit = defineEmits(["delete", "update"]);

const isEditing = ref(false);
const editTitle = ref("");
const editAuthor = ref("");

watch(
    () => props.book,
    (newBook) => {
        editTitle.value = newBook.title;
        editAuthor.value = newBook.author;
    },
    { deep: true, immediate: true }
);

const saveEdit = () => {
    emit("update", props.book.id, editTitle.value, editAuthor.value);
    isEditing.value = false;
};

const cancelEdit = () => {
    isEditing.value = false;
    editAuthor.value = props.book.author;
    editTitle.value = props.book.title;
};
</script>

<style scopped>
.book-card {
    border: 1px solid #ddd;
    padding: 12px;
    border-radius: 5px;
    margin-bottom: 8px;
}
</style>