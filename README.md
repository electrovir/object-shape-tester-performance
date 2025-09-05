# object-shape-tester benchmark

Comparing the performance of version 5 of [object-shape-tester](https://www.npmjs.com/package/object-shape-tester) to version 6.

```
$ npm start

> start
> tsx src/benchmark.script.ts

five: 6886ms
six: 9ms
```

Confirmed that version 6 is ~1000x faster.
