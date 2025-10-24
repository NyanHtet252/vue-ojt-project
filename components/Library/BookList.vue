<template>
    <div>
        <BookCard v-for="book in books" :key="book.id" :book="book" @delete="removeBook" @update="updateBook"/>
    </div>
</template>

<script setup>
import BookCard from "~~/components/Library/BookCard.vue"
import { useBooks } from "~~/composables/useBooks";
const { books,removeBook,updateBook } = useBooks();
</script>