import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from './components/DefaultLayout.vue'
import MyImages from './pages/MyImages.vue'
import Home from './pages/Home.vue'
import Login from './pages/Login.vue'
import SignUp from './pages/SignUp.vue'
import NotFound from './pages/NotFound.vue'

import { useCurrentUser } from './store/user'

// const routes = [
//     {
//         path: "/",
//         component: DefaultLayout,
//         children: [
//             {
//                 path: '/',
//                 name: 'Home',
//                 component: Home
//             },
//             {
//                 path: '/images',
//                 name: 'MyImages',
//                 component: MyImages
//             }
//         ],
//         beforeEnter: async (to, from, next) => {
//             try {
//                 const userStore = useCurrentUser()
//                 const user = await userStore.fetchUser()
//                 if (user) {
//                     next()
//                 } else {
//                     next({ name: 'Login' })
//                 }
//             } catch (error) {
//                 // This will trigger if /user returns 401 or any network error
//                 next({ name: 'Login' })
//             }
//         }
//     },
//     {
//         path: '/login',
//         component: Login,
//         name: 'Login',
//         beforeEnter: async (to, from, next) => {
//             try {
//                 const userStore = useCurrentUser()
//                 const user = await userStore.fetchUser()

//                 if (user) {
//                     next({ name: 'Home' })
//                 } else {
//                     next()
//                 }
//             } catch (error) {
//                 // This will trigger if /user returns 401 or any network error
//                 next()
//             }
//         }
//     },
//     {
//         path: '/signup',
//         component: SignUp,
//         name: 'Signup',
//         beforeEnter: async (to, from, next) => {
//             try {
//                 const userStore = useCurrentUser()
//                 const user = await userStore.fetchUser()

//                 if (user) {
//                     next({ name: 'Home' })
//                 } else {
//                     next()
//                 }
//             } catch (error) {
//                 // This will trigger if /user returns 401 or any network error
//                 next()
//             }
//         }
//     },
//     {
//         path: '/:pathMatch(.*)*',
//         component: NotFound,
//         name: 'NotFound'
//     }
// ]

const routes = [
    {
        path: "/",
        component: DefaultLayout,
        children: [
            {
                path: '/',
                name: 'Home',
                component: Home,
                meta: { requiresAuth: true }
            },
            {
                path: '/images',
                name: 'MyImages',
                component: MyImages,
                meta: { requiresAuth: true }
            }
        ]
    },
    {
        path: '/login',
        component: Login,
        name: 'Login',
        meta: { guestOnly: true }
    },
    {
        path: '/signup',
        component: SignUp,
        name: 'Signup',
        meta: { guestOnly: true }
    },
    {
        path: '/:pathMatch(.*)*',
        component: NotFound,
        name: 'NotFound'
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach(async (to, from, next) => {
    const userStore = useCurrentUser()
    let user
    try {
        user = await userStore.fetchUser()
    } catch (err) {
        user = null
    }

    if (to.meta.requiresAuth && !user) {
        // Not authenticated, redirect to Login
        return next({ name: 'Login' })
    }

    if (to.meta.guestOnly && user) {
        // Already authenticated, redirect to Home
        return next({ name: 'Home' })
    }

    next()
})

export default router