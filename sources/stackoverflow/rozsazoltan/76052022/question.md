# Stack Overflow Question 76052022

- Question ID: 76052022
- Title: Problem with ionic/vue router animation bleeds
- URL: https://stackoverflow.com/questions/76052022/problem-with-ionic-vue-router-animation-bleeds
- Question author: baimyrza beishenaliev
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm building an ionic/vue app and I'm having a problem with the animation on logout. Animation stutters when moving from the main page to the authorization page

I think problem in router

[enter image description here][1]


  [1]: https://i.sstatic.net/svSjT.png

```
 const routes: Array<RouteRecordRaw> = [
  {
    path: '/auth',
    name: 'auth',
    component: FeatureAuthByLoginAndPassword,
    meta: {
      middleware: [guest],
    },
  },
  {
    path: '/pinCode',
    name: 'pinCode',
    component: FeatureAuthByPinCode,
    meta: {
      middleware: [pincode],
    },
  },
  {
    path: '/',
    redirect: '/tabs/tab1',
  },
  {
    path: '/tabs/',
    component: TabsPage,
    meta: {
      middleware: [auth],
    },
    children: [
      {
        path: '',
        redirect: 'tab1',
      },
      {
        path: 'tab1',
        component: () => import('@/pages/ActiveClaimsList.vue'),
      },
      {
        path: 'tab2',
        component: () => import('@/pages/AllClaimList.vue'),
      },
      {
        path: 'tab3',
        component: () => import('@/pages/ClaimsHistory.vue'),
      },
    ],
  },
```

this is how my routes look like

I logout from TabsPage to PinCodePage

```
    const signOut = () => {
      logout();
      router.replace('/pinCode');
    };
```
