import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import StatusCard from '../../src/StatusCard.vue'

describe('StatusCard', () => {
  it('updates the rendered state after a prop change', async () => {
    const wrapper = mount(StatusCard, {
      props: { title: 'Deploy', state: 'loading' },
    })

    expect(wrapper.get('[data-test="label"]').text()).toBe('Loading...')
    expect(wrapper.attributes('data-state')).toBe('loading')

    await wrapper.setProps({
      state: 'ready',
      detail: 'Version 42 is live',
    })

    expect(wrapper.get('[data-test="label"]').text()).toBe('Ready')
    expect(wrapper.get('[data-test="detail"]').text()).toBe(
      'Version 42 is live',
    )
  })

  it('shows retry only for errors and emits on click', async () => {
    const wrapper = mount(StatusCard, {
      props: { title: 'Deploy', state: 'ready' },
    })

    expect(wrapper.find('button').exists()).toBe(false)

    await wrapper.setProps({ state: 'error' })
    await wrapper.get('button').trigger('click')

    expect(wrapper.emitted('retry')).toHaveLength(1)
  })
})
