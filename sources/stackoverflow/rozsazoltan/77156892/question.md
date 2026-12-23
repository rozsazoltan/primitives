# Stack Overflow Question 77156892

- Question ID: 77156892
- Title: How to reload the same route in vue 3 (vue-router 4)
- URL: https://stackoverflow.com/questions/77156892/how-to-reload-the-same-route-in-vue-3-vue-router-4
- Question author: Ivan_OFF
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I encountered a curious case during development.

I have a **modal component** that warns users about a change in price: <br>*If a user clicks the button I want the page to reload and automatically run the **onMounted** hook, after that calculate a new price inside the hook with an apiCall*.

The behavior I encountered is that nothing changes about the page and the modal remains open like it's ignoring the **router.push()** method.

I wanted to implement this solution in Vue 3 and understand why **router.push() doesn't work**.
I found a workaround with window.location.href but I'd love to hear the reason why using the standard router is not allowing me to succed with the standard vue-router.

> I am inside the route /payment?code=123&hash=123, the object ***routerEnums.PAYMENT*** is equal to ***'/payment'***, It works fine with any other route except this one.

    
    /**script**/

    import {useRouter} from "vue-router"; 
    const router = useRouter();

    /**template**/

    <change-price-modal-good
        v-if="showModalPriceChange"
        @price-change-button-clicked="router.push(routerEnums.PAYMENT)"
    />
