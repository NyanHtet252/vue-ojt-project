<template>
    <div class="container pt-5">
        <h2 class="text-3xl font-bold mb-4">
            My Library
        </h2>
        <BookList />
        <form class="mt-4">
            <div class="form-group">
                <input type="text" v-model="title" placeholder="Title" class="form-control mt-2 p-6">
            </div>
            <div class="form-group">
                <input type="text" v-model="author" placeholder="Author" class="form-control mt-2 p-6">
            </div>
            <button type="button" @click="addBookToList" class="btn btn-secondary mt-2 mb-5"> + Add</button>
        </form>
    </div>
</template>

<script setup>
import { ref } from "vue";
import BookList from "~~/components/Library/BookList.vue";
import { useBooks } from "~~/composables/useBooks";

const { addBook } = useBooks();

const title = ref("");
const author = ref("");

const addBookToList = () => {
    if (!title.value || !author.value) return;
    addBook(title.value, author.value);
    title.value = "";
    author.value = "";
};

</script>