// module.test.js
import mut from './module.js'; // MUT = Module Under Test

test('Testing sum -- success', () => {
  const expected = 30;
  const got = mut.sum(12, 18);
  expect(got).toBe(expected);
});

test('Testing div --success', () => {
  const expected = 6;
  const got = mut.div(12, 2);
  expect(got).toBe(expected);
});

test('Testing div --div by zero', () => {
  const expected = Infinity;
  const got = mut.div(10, 0);
  expect(got).toBe(expected);
});

test('Testing div --negative', () => {
  const expected = -6;
  const got = mut.div(-12, 2);
  expect(got).toBe(expected);
});

test('Testing div --decimal', () => {
  const expected = 2.5;
  const got = mut.div(5, 2);
  expect(got).toBe(expected);
});

test('Testing containsNumbers -- contains digits', () => {
  const expected = true;
  const got = mut.containsNumbers('123xyz');
  expect(got).toBe(expected);
});

test('Testing containsNumbers -- letters only', () => {
  const expected = false;
  const got = mut.containsNumbers('wxyz');
  expect(got).toBe(expected);
});

test('Testing containsNumbers -- empty string', () => {
  const expected = false;
  const got = mut.containsNumbers('');
  expect(got).toBe(expected);
});

test('Testing containsNumbers -- speacial char', () => {
  const expected = false;
  const got = mut.containsNumbers('!@#$%');
  expect(got).toBe(expected);
});

test('Testing containsNumbers -- with spaces', () => {
  const expected = true;
  const got = mut.containsNumbers('a 1 2 3 a');
  expect(got).toBe(expected);
});

test('Testing containsNumbers -- spaces', () => {
  const expected = false;
  const got = mut.containsNumbers('    ');
  expect(got).toBe(expected);
});
