import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import LoginView from '../src/views/LoginView.vue'

const mocks = vi.hoisted(() => ({
  route: { query: { redirect: undefined as unknown } },
  push: vi.fn(),
  signIn: vi.fn(),
}))

vi.mock('vue-router', () => ({
  useRoute: () => mocks.route,
  useRouter: () => ({ push: mocks.push }),
}))

vi.mock('../src/stores/session', () => ({
  useSessionStore: () => ({ signIn: mocks.signIn }),
}))

describe('LoginView redirects', () => {
  beforeEach(() => {
    mocks.route.query.redirect = undefined
    mocks.push.mockReset()
    mocks.signIn.mockReset()
  })

  async function submitLogin(): Promise<void> {
    const wrapper = mount(LoginView)
    await wrapper.find('input').setValue('Ada')
    await wrapper.find('form').trigger('submit')
  }

  it('navigates to an allowlisted named route', async () => {
    mocks.route.query.redirect = 'board'
    await submitLogin()
    expect(mocks.push).toHaveBeenCalledWith({ name: 'board' })
  })

  it.each([
    { label: 'same-origin path', value: '/admin' },
    { label: 'protocol-relative URL', value: '//attacker.invalid' },
    { label: 'absolute URL', value: 'https://attacker.invalid' },
    { label: 'unknown route name', value: 'admin' },
    { label: 'array query value', value: ['board'] },
  ])('falls back for $label', async ({ value }) => {
    mocks.route.query.redirect = value
    await submitLogin()
    expect(mocks.push).toHaveBeenCalledWith({ name: 'board' })
  })
})
