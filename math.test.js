const { sum, subtract, multiply, divide } = require('./math')

test('sum: 2 + 3 = 5', () => {
  expect(sum(2, 3)).toBe(5)
})

test('subtract: 5 - 3 = 2', () => {
  expect(subtract(5, 3)).toBe(2)
})

test('multiply: 2 * 4 = 8', () => {
  expect(multiply(2, 4)).toBe(8)
})

test('divide: 10 / 2 = 5', () => {
  expect(divide(10, 2)).toBe(5)
})