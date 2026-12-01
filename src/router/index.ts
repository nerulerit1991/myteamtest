import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const DEFAULT_TITLE = 'Sandbox Co.';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('../pages/HomePage.vue'),
    meta: { title: 'Products | Sandbox Co.' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../pages/ContactPage.vue'),
    meta: { title: 'Contact us | Sandbox Co.' },
  },
  { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

/*========== UPDATE DOCUMENT TITLE ==========*/
router.afterEach((to) => {
  const title = to.meta.title;
  document.title = typeof title === 'string' ? title : DEFAULT_TITLE;
});
/*========== END UPDATE DOCUMENT TITLE ==========*/

export default router;
