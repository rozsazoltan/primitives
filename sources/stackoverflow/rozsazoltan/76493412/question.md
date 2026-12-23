# Stack Overflow Question 76493412

- Question ID: 76493412
- Title: In Vue3 how to transfer async data to the child component
- URL: https://stackoverflow.com/questions/76493412/in-vue3-how-to-transfer-async-data-to-the-child-component
- Question author: Samuel
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to transfer async data from a parent file to a child component. It is currently giving error in the child component as the parent loads the data in the onMounted event. What is the correct way to do this?

Parent:

    <script setup lang="ts">
    import { ref, onMounted } from 'vue';
    import TestForm from '../components/TestForm.vue';
    
    const testMe = ref();
    // testMe.value = {
    //   id: 1,
    //   startDateTime: '2023-06-26T09:43:32.203Z',
    // };
    
    onMounted(() => {
      const newObject2 = fetchData();
      console.log('onMounted testing newObject2', newObject2);
      testMe.value = newObject2;
    });
    
    async function fetchData() {
      const res = await fetch('http://localhost:4000/testMes');
      const data = await res.json();
      const newObject = data[0];
      console.log('testing the async function data from json:', newObject);
      return newObject;
    }
    </script>
    
    <template>
      <div>
        <TestForm :testProps="testMe" />
      </div>
    </template>

Child: TestForm.vue

    <script setup lang="ts">
    import { ref } from 'vue';
    
    const props = defineProps(['testProps']);
    
    const startDateTime = ref('');
    
    // eslint-disable-next-line vue/no-setup-props-destructure
    startDateTime.value = props.testProps.startDateTime;
    </script>
    
    <template>
      <div>
        {{ startDateTime }}
      </div>
    </template>

I am getting the error: 

> TypeError: Cannot read properties of undefined (reading
> 'startDateTime')

which I think I understand why, but what is the right way to transfer these values to the child?
