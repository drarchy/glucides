// Exécuter avec node docs/tests/portions.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '../../index.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
new vm.Script(script);
const input = {focus() {}};
const row = {querySelector: () => input};
const context = vm.createContext({rows: [], render() {}, container: {children: [row]}});
for (const name of ['grams', 'gluc', 'selectAliment', 'togglePc', 'esc', 'r1']) {
  const definition = script.match(new RegExp('function ' + name + '\\([^]*?\\n?\\}(?=\\n)'));
  vm.runInContext(definition[0], context);
}
const food = {nom: 'Madeleine', unite: 30, pct: 50};
context.rows = [{poids: 2, unite: 30, pc: true, pct: 50}];
context.selectAliment(0, food);
assert.strictEqual(context.rows[0].poids, 2);
assert.strictEqual(context.gluc(context.rows[0]), 30);
context.selectAliment(0, {nom: 'Pain', pct: 50});
assert.strictEqual(context.rows[0].poids, 60);
for (const weight of [1, 100]) {
  context.rows = [{poids: weight, pc: false, pct: 50}];
  context.selectAliment(0, food);
  context.rows = JSON.parse(JSON.stringify(context.rows));
  for (let i = 0; i < 5; i++) context.togglePc(0);
  assert.strictEqual(context.rows[0].poids, weight);
}
assert.strictEqual(context.esc('Pain <b> & "'), 'Pain &lt;b&gt; &amp; &quot;');
