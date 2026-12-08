import getRootElement from '../../scripts/rootElement'

describe('getRootElement', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  test('should return the element with id "app" when it exists', () => {
    document.body.innerHTML = '<div id="app"></div>'
    const element: HTMLElement = getRootElement()
    expect(element.id).toBe('app')
  })

  test('should throw when the element with id "app" is missing', () => {
    expect(() => getRootElement()).toThrow(
      'Root element with id "app" was not found in the document'
    )
  })
})
