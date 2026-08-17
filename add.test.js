const { test } = require('node:test');
const assert = require('node:assert');
const { add } = require('./add.js');
test('add sums its arguments', () => { assert.strictEqual(add(2, 3), 5); });
