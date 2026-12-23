# Stack Overflow Question 79707839 — Answers

- Question ID: 79707839
- Question title: How to change Tree folder icon in Ant Vue Design with another SVG?
- Question URL: https://stackoverflow.com/questions/79707839/how-to-change-tree-folder-icon-in-ant-vue-design-with-another-svg
- Question author: Abolfazl Soheilyfar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79707887
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79707839/how-to-change-tree-folder-icon-in-ant-vue-design-with-another-svg/79707887#79707887
- Question author: Abolfazl Soheilyfar

### Answer Markdown

By interpreting the example found in the following docs, you can easily implement your custom icons into your own code using `#switcherIcon` and `#icon` for the custom icons.

> You can customize icons for different nodes.
> 
> ```html
> <template>
>   <a-tree v-model:selectedKeys="selectedKeys" :tree-data="treeData" show-icon default-expand-all>
>     <template #switcherIcon="{ switcherCls }"><down-outlined :class="switcherCls" /></template>
>     <template #icon="{ key, selected }">
>       <template v-if="key === '0-0'">
>         <smile-outlined />
>       </template>
>       <template v-else-if="key === '0-0-0'">
>         <smile-outlined />
>       </template>
>       <template v-else>
>         <frown-filled v-if="selected" />
>         <frown-outlined v-else />
>       </template>
>     </template>
>   </a-tree>
> </template>
> <script lang="ts" setup>
> import { ref } from 'vue';
> import { DownOutlined, SmileOutlined, FrownOutlined, FrownFilled } from '@ant-design/icons-vue';
> import type { TreeProps } from 'ant-design-vue';
> 
> const treeData: TreeProps['treeData'] = [
>   {
>     title: 'parent 1',
>     key: '0-0',
>     children: [
>       { title: 'leaf', key: '0-0-0' },
>       { title: 'leaf', key: '0-0-1' },
>     ],
>   },
> ];
> const selectedKeys = ref(['0-0-0']);
> </script>
> ```

* [Tree Component](https://antdv.com/components/tree) - Ant Design Vue Docs
* [CodeSandbox Example](https://codesandbox.io/p/sandbox/yh9syl)
