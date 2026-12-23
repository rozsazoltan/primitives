# Stack Overflow Question 76423798

- Question ID: 76423798
- Title: How to do multiple nested route with Vue3?
- URL: https://stackoverflow.com/questions/76423798/how-to-do-multiple-nested-route-with-vue3
- Question author: Elnaz
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a folder component with routing.  Every time I click on it, the same component is loaded with a new api call and the foldername as the  query parameter. I can't add children forever, right? What can I do?

/folders/f1/f1-1/f1-1-1


    
    window.router = new VueRouter({
    routes: [
    ...
    {
        path: '/folder',
        component: require('./components/folder.vue'),
        children: [
            {
                path: '/folder:folderName',
                name: 'innerFolder'
                component: require('./components/folder.vue')
            },
    }
