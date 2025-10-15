import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/HomeView.vue";
import Users from "@/views/UserView.vue";
import UserDetail from "@/views/UserDetail.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "Home", component: Home },
    { path: "/users", name: "About", component: Users },
    {
      path: "/users/:id",
      name: "UserDetail",
      component: UserDetail,
      props: true,
    },
  ],
});

export default router;
