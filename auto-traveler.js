/**
 * This is useful for buying things like maps w/o having to tab between game client and browser.
 * Will attempt to travel to each item loaded in the search.
 * @param {number} timeBetweenSec How much time to wait before traveling to next hideout
 */
async function autoTravel(timeBetweenSec) {
  const btns = $$('button.direct-btn');
  for (let x = 0; x < btns.length; x++) {
    const btn = btns[x];
    btn.click();
    await wait(timeBetweenSec);
  }
}

async function wait(sec) {
  await new Promise((res) => {
    setTimeout(() => {
      res();
    }, sec * 1000);
  });
}
