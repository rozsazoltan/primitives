# Stack Overflow Question 79707840

- Question ID: 79707840
- Title: VueJs emit event to parent template
- URL: https://stackoverflow.com/questions/79707840/vuejs-emit-event-to-parent-template
- Question author: Ohranj
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a page that inherits from a base template (GuestLayout)

***GuestLayout***

```
<script>
import Toast from '../Components/Toast.vue'

export default {
    components: {
        Toast
    },
    data() {
        return {
            errors: []
        }
    },
    methods: {
        receive() {
            console.log('here')
        }
    }
}
</script>

<template>
    <main class="flex flex-col h-full">
        <Toast :errors="errors" />
        <slot name="nav" />
        <slot name="content" />
    </main>
</template>
```

***Page***

```
<script>
import GuestLayout from '../Layouts/Guest.vue'
import Header from '../Components/Header.vue'
import JsonResponseHelpers from '../Helpers/JsonResponse'

export default {
    components: {
        GuestLayout, Header
    },
    data() {
        return {
            jsonResponseHelpers: new JsonResponseHelpers(),
        }
    },
    methods: {
        async onLoginSubmit() {
            const response = await fetch('/login', {
                method: 'POST',
                body: JSON.stringify(this.forms.login),
            })
            const json = await response.json()
            if (!response.ok) {
                const errors = this.jsonResponseHelpers.flattenErrors(json.errors);
                for (const x of errors) {
                    this.$emit('receive', x)
                }
            }
        }
    },
}
</script>

<template>
    <GuestLayout>
        <template v-slot:nav>
            <Header />
        </template>
        <template v-slot:content>
            <div></div>
        </template>
    </GuestLayout>
</template>
```

I have removed some content to reduce the amount shown. I've reverted the script to its basic starting point, as I had been experimenting with it for a while to get it working as desired.

My question: If you look at the page script, I'm trying to emit a "receive" event within a loop. I want to capture this event in the base template. How can I do this?

I've read through the documentation and tried to find a solution for passing data to a template, not a component. I'm not sure if that distinction matters. It seems like scoped slots might be a solution, but I'm looking for a simpler approach. Additionally, dispatching a custom event might work, but is there a more idiomatic Vue way to do this?
