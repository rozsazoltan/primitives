# Stack Overflow Question 75458911

- Question ID: 75458911
- Title: Vuejs v-model with 2-dimensional array dynamic name
- URL: https://stackoverflow.com/questions/75458911/vuejs-v-model-with-2-dimensional-array-dynamic-name
- Question author: mpalencia
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How can you name a dynamic v-model with 2 dynamic variables? If I used only 1 dynamic variable like `v-model="shirt_count[brand]"` it works, however using `v-model="shirt_count[brand][color]"` does not work, code below for sample:


    <template>  
    <div v-for="brand in brands" >
        <div v-for="color in colors" >
            <input type="text" v-model="shirt_count[brand][color]" />
        </div>
    </div>
    </template>
    <script>
    export default {
        props: ['brands', 'colors'],
        data(){
           return {
               shirt_count: []
           }
        }
    }
    </script>

I want to have an output like below, that's why I need it 2 dimensional:

    shirt_count: [
      'brand_a': [
           'red': 5
           'blue': 4
       ],
      'brand_b': [
           'red': 1
           'blue': 3
      ]
    ]
