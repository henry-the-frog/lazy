// lazy.js — Lazy iterables

export function* range(start, end, step = 1) {
  if (end === undefined) { end = start; start = 0; }
  for (let i = start; step > 0 ? i < end : i > end; i += step) yield i;
}

export function* map(iterable, fn) { let i = 0; for (const item of iterable) yield fn(item, i++); }
export function* filter(iterable, fn) { let i = 0; for (const item of iterable) if (fn(item, i++)) yield item; }
export function* take(iterable, n) { let i = 0; for (const item of iterable) { if (i++ >= n) return; yield item; } }
export function* drop(iterable, n) { let i = 0; for (const item of iterable) { if (i++ >= n) yield item; } }
export function* zip(...iterables) { const iters = iterables.map(i => i[Symbol.iterator]()); while (true) { const vals = iters.map(i => i.next()); if (vals.some(v => v.done)) return; yield vals.map(v => v.value); } }
export function* chain(...iterables) { for (const it of iterables) yield* it; }
export function* repeat(value, n) { if (n === undefined) { while (true) yield value; } else { for (let i = 0; i < n; i++) yield value; } }
export function* cycle(iterable) { const items = []; for (const item of iterable) { items.push(item); yield item; } while (true) for (const item of items) yield item; }
export function* enumerate(iterable, start = 0) { let i = start; for (const item of iterable) yield [i++, item]; }
export function* chunk(iterable, size) { let batch = []; for (const item of iterable) { batch.push(item); if (batch.length === size) { yield batch; batch = []; } } if (batch.length > 0) yield batch; }
export function* flatMap(iterable, fn) { for (const item of iterable) yield* fn(item); }
export function* unique(iterable) { const seen = new Set(); for (const item of iterable) { if (!seen.has(item)) { seen.add(item); yield item; } } }
export function* window(iterable, size) { const buf = []; for (const item of iterable) { buf.push(item); if (buf.length === size) { yield [...buf]; buf.shift(); } } }

// Terminal operations
export function reduce(iterable, fn, init) { let acc = init; for (const item of iterable) acc = fn(acc, item); return acc; }
export function find(iterable, fn) { for (const item of iterable) if (fn(item)) return item; return undefined; }
export function every(iterable, fn) { for (const item of iterable) if (!fn(item)) return false; return true; }
export function some(iterable, fn) { for (const item of iterable) if (fn(item)) return true; return false; }
export function toArray(iterable) { return [...iterable]; }
export function count(iterable) { let n = 0; for (const _ of iterable) n++; return n; }
export function first(iterable) { for (const item of iterable) return item; }
export function last(iterable) { let v; for (const item of iterable) v = item; return v; }
export function sum(iterable) { return reduce(iterable, (a, b) => a + b, 0); }

// ===== Pipe =====
export function pipe(iterable, ...fns) { return fns.reduce((acc, fn) => fn(acc), iterable); }
