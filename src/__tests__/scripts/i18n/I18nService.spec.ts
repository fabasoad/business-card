import type * as i18n from 'i18next'
import i18nService, {
  I18nServiceCallbackTypes
} from '../../../scripts/i18n/I18nService'

type I18nServiceInternal = {
  fireCallbacks: (
    type: I18nServiceCallbackTypes, code: string, t: i18n.TFunction
  ) => void
}

const service = i18nService as unknown as I18nServiceInternal
const tStub = (() => '') as unknown as i18n.TFunction

describe('I18nService', () => {
  test('should accumulate callbacks registered for the same type', () => {
    const first = vi.fn()
    const second = vi.fn()
    i18nService.registerCallback(I18nServiceCallbackTypes.ON_CHANGED, first)
    i18nService.registerCallback(I18nServiceCallbackTypes.ON_CHANGED, second)
    service.fireCallbacks(I18nServiceCallbackTypes.ON_CHANGED, 'gb', tStub)
    expect(first).toHaveBeenCalledWith('gb', tStub)
    expect(second).toHaveBeenCalledWith('gb', tStub)
  })

  test('should do nothing when firing a type without callbacks', () => {
    const serviceWithEmptyCallbacks = i18nService as unknown as {
      callbacks: Map<I18nServiceCallbackTypes, unknown>
      fireCallbacks: I18nServiceInternal['fireCallbacks']
    }
    const originalCallbacks = serviceWithEmptyCallbacks.callbacks
    serviceWithEmptyCallbacks.callbacks = new Map()
    try {
      expect(() => serviceWithEmptyCallbacks.fireCallbacks(
        I18nServiceCallbackTypes.ON_LOADED, 'gb', tStub
      )).not.toThrow()
    } finally {
      serviceWithEmptyCallbacks.callbacks = originalCallbacks
    }
  })
})
