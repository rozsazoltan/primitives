# Stack Overflow Question 79864980

- Question ID: 79864980
- Title: Computed list not updating correctly when merging reactive and non‑reactive arrays
- URL: https://stackoverflow.com/questions/79864980/computed-list-not-updating-correctly-when-merging-reactive-and-non-reactive-arra
- Question author: Sheikh ShihabAhamed
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am building an activity/notification list in Vue 3 where notifications about documents being viewed/edited/deleted/published by a user at what time, comes from a Laravel backend as `documents`, with a separate local `Recent` variable is for newly arrived notifications from broadcasting/laravel echo/reverb. The goal is to combine both sources (as `allActivities`), filter notifications by `checked = 0` (new) and `checked = 1` (old), and display them in two sections while allowing a user to mark a new notification as seen.

`ActivityLog.vue` used by `dashboard.vue`. `documents` is correctly received from controller to `dashboard.vue`, then provided and injected to `ActivityLog.vue`. `documents` is all rows from table with users and actions relation. `ActivityLog.vue` shows action table's new and old data from `allActivities`.

When a user clicks a new notification, it should immediately disappear from the "new" list and move to the "old" list. But after some of the notification were successfully moved and updated on the backend, one clicked notification did not disappear right away in the UI. Repeated clicking eventually caused all notifications to be updated on the backend (reload showed) but didn't move to the old list.

I have reproduced the bug in 
[Vue SFC Playground](https://play.vuejs.org/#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).

There were no visible error messages or failed requests; the issue appeared to be related to frontend state updates or reactivity rather than a backend or network error.

Backend code that provides `documents` is provided at the last. `Recent` is to provide by Laravel broadcasting (I haven't figured that out yet) the main problem is with UI.

I have tried:

- ```:key="`${doc}-${act}`"```
- naming doc and act for unseen  
- naming doc1 and act1 for seen  

Why do UI updates stop?

**dashboard.vue** (which contains `ActivityLog.vue` component)
```js
const props = defineProps<{ documents?: Documents[] }>();
provide('documents', props.documents ?? []);
```

**ActivityLog.vue**
```html
<script setup lang="ts">
import { ref, computed, inject } from 'vue';
import axios from 'axios';
import listrow from '../listrow.vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar';
import 'vue3-perfect-scrollbar/style.css';
import ActivityLog from './ActivityLog.vue';
import { Documents, Actions, Users } from '@/Documents';

let labelstyle = inject('labelstyle');

let Recent = ref<Documents[]>([]);
const documents = inject<Documents[]>('documents', []);

const allActivities = computed(() => [...documents, ...Recent.value]);

function getclrcls(evnt_type: string) {
    switch (evnt_type) {
        case 'created':
            return 'bg-green-500';
        case 'published':
            return 'bg-blue-500';
        case 'updated':
            return 'bg-yellow-500';
        case 'deleted':
            return 'bg-red-500';
        case 'viewed':
            return 'bg-gray-500';
        default:
            return 'bg-slate-500';
    }
}

// async function dbuncheck(actid: number) {
//     try {

//         let res = await axios.post(route('checked', {}, undefined, Ziggy), { actid });

//         console.log('res',res.data.error);

//     } catch (error: any) {
//         console.log('exeption->',error,actid)
//     }
// }

async function dbuncheck(actid: number) {
    try {
        const res = await axios.post(route('checked'), { 'actid':actid });

        console.log('dbuncheck response:', res.data);
        return res; // return it for awaiting
    } catch (error: any) {
        if (error.response) {
            console.log('validation errors:', error.response.data.errors);
            console.log('Controller error message:', error.response.data.error);
            console.log('Message:', error.response.data.message);
        } else {
            console.log('Unexpected error:', error.message);
        }
        throw error; // rethrow if you want to handle it in uncheck
    }
}


// function uncheck(id: number) {
//     let trgtelmt = allActivities.value.find(doc => doc.user.action.find(b => b.id === id))

//     if (trgtelmt) {
//         const trgtact = trgtelmt.user.action.find(actobj => actobj.id === id);
//         trgtact ? trgtact.checked = 1 : trgtact
//         console.log('trgtact->',trgtact?.checked)
//         console.log('function->',dbuncheck(id))

//     }
// }


async function uncheck(id: number) {
    let trgtelmt = allActivities.value.find(doc => doc.user?.action?.some(act => act.id === id));

    if (!trgtelmt || !trgtelmt.user?.action) return; // safety check

    const trgtact = trgtelmt.user.action.find(act => act.id === id);

    if (trgtact) {
        trgtact.checked = 1; // update local state
        console.log('trgtact.checked->', trgtact.checked,'trgtact->', trgtact,'actid->', id,'dashboard->',route('checked'));
        try {
            const res = await dbuncheck(id);
            console.log('dbuncheck response:', res?.data);
        } catch (e) {
            console.error('dbuncheck failed', e);
        }
    }
}


let listrowstyle = 'flex flex-col gap-1'
</script>

<template>
    <div class="h-full flex flex-col border border-white rounded-md p-2 ">
        <p :class="labelstyle">Activity Log </p>
        <!--  -->
        <!-- Scrollable container :href="doc.link"-->
        <PerfectScrollbar class="flex-1 mt-2">
            <listrow class="flex flex-col gap-1">
                <div v-if="allActivities.length">
                    <div id="unseen" v-for="doc in allActivities" :key="doc.id">
                        <div v-for="act in doc.user.action" :key="act.id">
                            <div v-if="act.checked === 0">
                                <a href="#" @click="uncheck(act.id)"
                                    class="px-3 text-[0.5em] sm:text-[0.6em] md:text-[0.6em] lg:text-[0.65em] xl:text-[0.7em] font-bold py-1 text-black border block rounded-md relative"
                                    :class="getclrcls(act.event_type)">
                                    {{ act.filename }} was {{ act.event_type }} by {{ doc.user.name }} ({{ doc.user.role
                                    }})
                                    <br>
                                    {{ act.created_at }}
                                    <div
                                        class="right-[5px] top-[5px] size-[6px] rounded-xl absolute border-1 border-white  bg-red-500">
                                    </div>
                                </a>
                            </div>
                            <div v-else>
                            </div>
                        </div>
                    </div>
                    <div id="seen" v-for="doc in allActivities" :key="doc.id">
                        <div v-if="allActivities.length">
                            <div v-for="act in doc.user.action" :key="act.id">
                                <div v-if="act.checked === 1">
                                    <a href="#" @click="uncheck(act.id)"
                                        class="px-3 text-[0.5em] sm:text-[0.6em] md:text-[0.6em] lg:text-[0.65em] xl:text-[0.7em] font-bold py-1 text-black border block rounded-md relative"
                                        :class="getclrcls(act.event_type)">
                                        {{ doc.filename }} was {{ act.event_type }} by {{ doc.user.name }} ({{
                                            doc.user.role }})
                                        <br>
                                        {{ act.created_at }}
                                    </a>
                                </div>
                                <div v-else>
                                </div>
                            </div>
                        </div>
                        <div v-else>
                            <p class="text-white">No activities found.</p>
                        </div>
                    </div>
                </div>
            </listrow>
        </PerfectScrollbar>
    </div>
</template>

<style scoped></style> 
```
