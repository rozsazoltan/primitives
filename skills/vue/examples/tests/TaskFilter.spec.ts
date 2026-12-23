import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TaskFilter from '../src/components/TaskFilter.vue'

describe('TaskFilter', () => {
  it('emits model updates when the select changes', async () => {
    const wrapper = mount(TaskFilter, {
      props: { modelValue: 'all', counts: { todo: 2, doing: 1, done: 3 } },
    })

    await wrapper.find('select').setValue('doing')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['doing'])
  })
})
