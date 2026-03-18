const assert = require('assert');
const { I } = inject();

Given('I open {string}', (path) => {
  I.amOnPage(path);
});

When('I click xpath {string}', (xpath) => {
  I.click(xpath);
});

Then('I should see title {string}', (title) => {
  I.seeInTitle(title);
});

Then('I should see text {string}', (text) => {
  I.see(text);
});

Then('I should see element {string}', (selector) => {
  I.seeElement(selector);
});

Then('I should see in URL {string}', (value) => {
  I.seeInCurrentUrl(value);
});

Then('I should see {int} visible elements for {string}', async (count, selector) => {
  const actual = await I.grabNumberOfVisibleElements(selector);
  assert.strictEqual(actual, count);
});

Then('I wait {int} second', (seconds) => {
  I.wait(seconds);
});
