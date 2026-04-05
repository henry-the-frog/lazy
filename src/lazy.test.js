import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  range, map, filter, take, drop, zip, chain, repeat, cycle,
  enumerate, chunk, flatMap, unique, window,
  reduce, find, every, some, toArray, count, first, last, sum, pipe,
} from './lazy.js';

describe('range', () => {
  it('0 to n', () => { assert.deepStrictEqual(toArray(range(5)), [0,1,2,3,4]); });
  it('start to end', () => { assert.deepStrictEqual(toArray(range(2, 5)), [2,3,4]); });
  it('with step', () => { assert.deepStrictEqual(toArray(range(0, 10, 3)), [0,3,6,9]); });
  it('negative step', () => { assert.deepStrictEqual(toArray(range(5, 0, -1)), [5,4,3,2,1]); });
});

describe('map', () => {
  it('transforms', () => { assert.deepStrictEqual(toArray(map([1,2,3], x => x * 2)), [2,4,6]); });
  it('with index', () => { assert.deepStrictEqual(toArray(map(['a','b'], (v, i) => i)), [0,1]); });
});

describe('filter', () => {
  it('filters', () => { assert.deepStrictEqual(toArray(filter([1,2,3,4,5], x => x % 2 === 0)), [2,4]); });
});

describe('take/drop', () => {
  it('take', () => { assert.deepStrictEqual(toArray(take(range(100), 3)), [0,1,2]); });
  it('drop', () => { assert.deepStrictEqual(toArray(drop([1,2,3,4,5], 3)), [4,5]); });
});

describe('zip', () => {
  it('two arrays', () => { assert.deepStrictEqual(toArray(zip([1,2,3], ['a','b','c'])), [[1,'a'],[2,'b'],[3,'c']]); });
  it('uneven', () => { assert.deepStrictEqual(toArray(zip([1,2], ['a'])), [[1,'a']]); });
});

describe('chain', () => {
  it('concatenates', () => { assert.deepStrictEqual(toArray(chain([1,2], [3,4])), [1,2,3,4]); });
});

describe('repeat', () => {
  it('finite', () => { assert.deepStrictEqual(toArray(repeat('x', 3)), ['x','x','x']); });
  it('infinite (with take)', () => { assert.deepStrictEqual(toArray(take(repeat(42), 3)), [42,42,42]); });
});

describe('cycle', () => {
  it('cycles', () => { assert.deepStrictEqual(toArray(take(cycle([1,2,3]), 7)), [1,2,3,1,2,3,1]); });
});

describe('enumerate', () => {
  it('adds index', () => { assert.deepStrictEqual(toArray(enumerate(['a','b','c'])), [[0,'a'],[1,'b'],[2,'c']]); });
});

describe('chunk', () => {
  it('splits', () => { assert.deepStrictEqual(toArray(chunk([1,2,3,4,5], 2)), [[1,2],[3,4],[5]]); });
});

describe('flatMap', () => {
  it('flattens', () => { assert.deepStrictEqual(toArray(flatMap([1,2,3], x => [x, x*10])), [1,10,2,20,3,30]); });
});

describe('unique', () => {
  it('deduplicates', () => { assert.deepStrictEqual(toArray(unique([1,2,2,3,1,3])), [1,2,3]); });
});

describe('window', () => {
  it('sliding window', () => { assert.deepStrictEqual(toArray(window([1,2,3,4,5], 3)), [[1,2,3],[2,3,4],[3,4,5]]); });
});

describe('Terminal operations', () => {
  it('reduce', () => { assert.equal(reduce([1,2,3,4], (a,b) => a+b, 0), 10); });
  it('find', () => { assert.equal(find([1,2,3,4], x => x > 2), 3); });
  it('every true', () => { assert.ok(every([2,4,6], x => x % 2 === 0)); });
  it('every false', () => { assert.ok(!every([2,3,4], x => x % 2 === 0)); });
  it('some true', () => { assert.ok(some([1,2,3], x => x > 2)); });
  it('some false', () => { assert.ok(!some([1,2,3], x => x > 5)); });
  it('count', () => { assert.equal(count(range(10)), 10); });
  it('first', () => { assert.equal(first([5,6,7]), 5); });
  it('last', () => { assert.equal(last([5,6,7]), 7); });
  it('sum', () => { assert.equal(sum([1,2,3,4,5]), 15); });
});

describe('Lazy evaluation', () => {
  it('infinite range with take', () => {
    const result = toArray(take(filter(range(0, Infinity), x => x % 3 === 0), 5));
    assert.deepStrictEqual(result, [0,3,6,9,12]);
  });
});

describe('pipe', () => {
  it('composes', () => {
    const result = toArray(pipe(
      range(10),
      iter => filter(iter, x => x % 2 === 0),
      iter => map(iter, x => x * x),
      iter => take(iter, 3),
    ));
    assert.deepStrictEqual(result, [0, 4, 16]);
  });
});
