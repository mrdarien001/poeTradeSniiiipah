window.POE_TRADE_SNIPER_RUNNING = true;

async function goToHideout(token) {
  const referrer = window.location.href;

  const url = (() => {
    // old trade site
    if (referrer.includes('pathofexile.com')) {
      return '/api/trade2/whisper';
    }

    // new trade site
    return '/api/trade/whisper';
  })();

  const res = await fetch(url, {
    headers: {
      'content-type': 'application/json',
      'x-requested-with': 'XMLHttpRequest',
    },
    referrer,
    body: JSON.stringify({ token }),
    method: 'POST',
    mode: 'cors',
    credentials: 'include',
  });

  if (!res.ok) {
    throw new Error('Non 200 response');
  }

  try {
    const resData = await res.json();
    console.log('goToHideout response', resData);
  } catch (error) {
    console.error(error);
  }

  if (!resData.success) {
    throw new Error('Not success travel to hideout');
  }
}

/**
 *
 * @param {string} url
 */
function checkIfLiveSearchUrl(url) {
  return url.includes('trade/fetch') || url.includes('trade2/fetch');
}

let hideoutFlag = true;
let flagTimeout = 1000 * 20;
// monkey patch fetch
let originalFetch = window.fetch;
window.fetch = async (...args) => {
  //console.log("Request:", args);
  const [url] = args;

  const response = await originalFetch(...args);

  // implement the money logic
  if (checkIfLiveSearchUrl(url)) {
    try {
      const clonedRes = response.clone();
      const resData = await clonedRes.json();

      console.log('Response:', resData);
      const hideoutToken = resData.result[0].listing.hideout_token;
      console.log('hideoutToken', hideoutToken);

      if (hideoutFlag) {
        hideoutFlag = false;
        console.log('going to hideout');
        await goToHideout(hideoutToken);
      } else {
        console.warn('hideout flag was set to false!');
      }
    } catch (error) {
      console.error(
        `@${new Date().toLocaleTimeString()} Failed to snipe. another damn bot won. resetting hideoutFlag`,
        error.message,
      );
      hideoutFlag = true;
    } finally {
      setTimeout(() => {
        hideoutFlag = true;
      }, flagTimeout);
    }
    // TODO: should reset flag on a timeout? edge cases like you are about to buy an item and timeout kicks in to reset flag when another search hits and travels you
  }

  return response;
};

console.log('poe trade sniper set. good luck');

/* 
- programmatic keyboard & mouse control - https://pyautogui.readthedocs.io/en/latest/
*/
