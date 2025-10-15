import { ref } from "vue";

export const users = ref([
  { id: 1, name: "John", email: "john@example.com", role: "Admin" },
  { id: 2, name: "Smith", email: "smith@example.com", role: "User" },
  { id: 3, name: "Alice", email: "alice@example.com", role: "Moderator" },
]);
