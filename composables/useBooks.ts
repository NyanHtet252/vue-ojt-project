import { ref } from 'vue'
const books = ref([
    { id: 1, title: "Clean Code", author: "Rhys Ifans" },
    { id: 2, title: "Fix the Code", author: "Stan Lee" },
    { id: 1, title: "The Programmer", author: "Andrew Garfield" }
]);

export const useBooks = () => {
    const addBook = (title: string, author: string) => {
        books.value.push({
            id: books.value.length + 1,
            title,
            author
        });
    };

    const removeBook = (id: number) => {
        books.value = books.value.filter(book => book.id != id);
    };

    const updateBook = (id: number, newTitle: string, newAuthor: string) => {
        const book = books.value.find(book => book.id === id);
        if (book) {
            book.title = newTitle;
            book.author = newAuthor;
        }
    }

    return { books, addBook, removeBook, updateBook };
}