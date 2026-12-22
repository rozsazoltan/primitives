# Stack Overflow Question 76058173

- Question ID: 76058173
- Title: Vue cant pass params on this.$router.push
- URL: https://stackoverflow.com/questions/76058173/vue-cant-pass-params-on-this-router-push
- Question author: Filip Simin
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I cant pass params from one component page that redirects to another page.
I have a confirmation that does some process of validation and redirects the user to the login page. In this case i want to display a message on the login page.

My confirmation page code that uses `this.$router.push` to redirect.
```javascript
methods: {
    async confirmSignUp() {
      this.$router.push({ name: 'Login page', params: {data: '1'} })
     ...
   }
},
async created() {
  await this.confirmSignUp()
}

``` 
My router code
```javascript
  {
    // student login
    path: '/login',
    name: 'login',
    component: () => import('layouts/student/MainLayout.vue'),
    children: [
      { path: '/login', name: 'Login page', component: () => import('pages/student/LogInPage.vue')}
    ],
    meta: { preventLoginUser: true },
    props: true
  },

```
My login page code

```javascript
  mounted() {
    let data = this.$route
    console.log('data is', data)
  },

```
Here i'm just logging the response from the whole router and i'm getting an empty object from params.

```
fullPath: "/login"
hash: ""
href: "/login"
matched: (2) [{…}, {…}]
meta: {preventLoginUser: true}
name: "Login page"
params: {}
path: "/login"
query: {}
redirectedFrom: undefined
```

Note that i'm using Quasar framework
