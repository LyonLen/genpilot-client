import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

// 直接导入MainPage组件以确保正确渲染
import MainPage from "../views/mainpage/MainPage.vue";
const Settings = () => import("../views/settings/Settings.vue");
const Help = () => import("../views/help/Help.vue");
const MyLiterature = () => import("../views/literature/MyLiterature.vue");

// 定义路由记录
const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/mainpage",
  },
  {
    path: "/mainpage",
    name: "MainPage",
    component: MainPage,
    meta: {
      title: "学术搜索",
      icon: "Search",
      keepAlive: true,
    },
  },

  {
    path: "/settings",
    name: "Settings",
    component: Settings,
    meta: {
      title: "系统设置",
      icon: "Setting",
      keepAlive: true,
    },
  },

  {
    path: "/help",
    name: "Help",
    component: Help,
    meta: {
      title: "帮助中心",
      icon: "HelpFilled",
      keepAlive: true,
    },
  },
  {
    path: "/literature",
    name: "MyLiterature",
    component: MyLiterature,
    meta: {
      title: "我的文献",
      icon: "Collection",
      keepAlive: true,
    },
  },
  {
    path: "/article",
    name: "Article",
    component: () => import("../views/article/article-writing.vue"),
    redirect: "/article/writing",
    meta: {
      title: "我的创作",
      icon: "EditPen",
      keepAlive: true,
    },
    children: [
      {
        path: "writing",
        name: "ArticleWriting",
        component: () => import("../views/article/article-writing.vue"),
        meta: {
          title: "写作",
          keepAlive: true,
        },
      },
      {
        path: "review",
        name: "ArticleReview",
        component: () => import("../views/article/article-writing.vue"),
        meta: {
          title: "审稿",
          keepAlive: true,
        },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    redirect: "/mainpage",
  },
];

// 创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

// 路由守卫
router.beforeEach((to, _from, next) => {
  // 设置页面标题
  document.title = `${to.meta.title ? `${to.meta.title} - ` : ""}Genpilot`;

  // 可以在这里添加权限验证逻辑
  // 例如检查用户是否登录，是否有权限访问该路由等

  next();
});

router.afterEach(() => {
  // 路由切换后的处理逻辑
  // 例如清除特定的数据，记录访问日志等
});

export default router;
