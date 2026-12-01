import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const DEFAULT_TITLE = 'Sandbox Co.';

const routes: RouteRecordRaw[] = [
  // Contact us is currently the only page, so the site root lands on it.
  { path: '/', redirect: { name: 'contact' } },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../pages/ContactPage.vue'),
    meta: { title: 'Contact us | Sandbox Co.' },
  },
  { path: '/:pathMatch(.*)*', redirect: { name: 'contact' } },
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
