// Snapshot test for header copy (CTD-3)
const fs = require('fs');
test('header title reflects updated copy', () => {
  const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
  expect(html).toContain('ClawWorker — Cost Dashboard');
});
