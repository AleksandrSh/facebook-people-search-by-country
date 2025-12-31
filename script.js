(() => {
  const COUNTRY_IDS = {
    "Israel": "108099562543414",
    "United States": "112463092102121",
    "Canada": "107480665948163",
    "United Kingdom": "112483542097587",
    "Ireland": "105580162808279",
    "Netherlands": "106123262753066",
    "Germany": "108100019211318",
    "France": "105604449474183",
    "Spain": "113019615379046",
    "Portugal": "104023262966156",
    "Poland": "106085842755444",
    "Romania": "106076642756874",
    "Ukraine": "112077062136994",
    "Sweden": "2079480708959871",
    "Denmark": "108615412494037",
    "Switzerland": "106292996069444",
    "India": "109524955741121",
    "Pakistan": "108296905858381",
    "Philippines": "104081596294838",
    "Vietnam": "108153009209321",
    "Singapore": "105565836144069",
    "Brazil": "105429806157119",
    "Mexico": "109486839070556",
    "Argentina": "103129156394545",
  };

  // Keep it “top recruiting countries” but include Israel by default.
  // If you want EXACTLY 20, delete entries or adjust this list.
  const COUNTRY_LIST = [
    "Israel",
    "United States",
    "Canada",
    "United Kingdom",
    "Ireland",
    "Netherlands",
    "Germany",
    "France",
    "Spain",
    "Portugal",
    "Poland",
    "Romania",
    "Ukraine",
    "Sweden",
    "Denmark",
    "Switzerland",
    "India",
    "Pakistan",
    "Philippines",
    "Vietnam",
    "Singapore",
    "Brazil",
    "Mexico",
    "Argentina",
  ];

  const LS_KEY = "fb_people_country";
  const selectedText =
    (window.getSelection && window.getSelection().toString().trim()) || "";

  // --- UI modal ---
  const existing = document.getElementById("__fbCountryPeopleSearchModal");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "__fbCountryPeopleSearchModal";
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 2147483647;
    background: rgba(0,0,0,.35);
    font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
    display: flex; align-items: center; justify-content: center;
  `;

  const box = document.createElement("div");
  box.style.cssText = `
    width: 420px; max-width: calc(100vw - 24px);
    background: #fff; border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0,0,0,.25);
    padding: 14px 14px 12px;
  `;

  const title = document.createElement("div");
  title.textContent = "Facebook People search by country";
  title.style.cssText = "font-size: 16px; font-weight: 650; margin-bottom: 10px;";
  box.appendChild(title);

  const nameLabel = document.createElement("div");
  nameLabel.textContent = "Name";
  nameLabel.style.cssText = "font-size: 12px; opacity: .75; margin: 6px 0 4px;";
  box.appendChild(nameLabel);

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Type a name (or select text on the page first)";
  nameInput.value = selectedText;
  nameInput.style.cssText = `
    width: 100%; box-sizing: border-box;
    padding: 10px; border: 1px solid #d0d7de; border-radius: 10px;
    font-size: 14px;
  `;
  box.appendChild(nameInput);

  const countryLabel = document.createElement("div");
  countryLabel.textContent = "Country";
  countryLabel.style.cssText = "font-size: 12px; opacity: .75; margin: 10px 0 4px;";
  box.appendChild(countryLabel);

  const countrySelect = document.createElement("select");
  // NOTE: This is the UI change that prevents the country name from being clipped.
  countrySelect.style.cssText = `
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    min-height: 42px;
    line-height: 1.4;
    border: 1px solid #d0d7de;
    border-radius: 10px;
    font-size: 14px;
    background: #fff;
  `;

  COUNTRY_LIST.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    countrySelect.appendChild(opt);
  });

  const savedCountry = localStorage.getItem(LS_KEY);
  if (savedCountry && COUNTRY_IDS[savedCountry]) countrySelect.value = savedCountry;

  box.appendChild(countrySelect);

  const help = document.createElement("div");
  help.style.cssText =
    "margin-top: 10px; font-size: 12px; opacity: .75; line-height: 1.35;";
  help.innerHTML = `
    Missing country ID? Fill it inside the bookmarklet’s <code>COUNTRY_IDS</code> map.
    To find a working ID: open the country as a Facebook Page (often <code>/pages/Country/NUMBER</code>),
    or View Page Source → search for <code>associated_page_id</code>.
  `;
  box.appendChild(help);

  const actions = document.createElement("div");
  actions.style.cssText =
    "display: flex; gap: 8px; justify-content: flex-end; margin-top: 12px;";

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Cancel";
  cancelBtn.style.cssText = `
    padding: 9px 12px; border-radius: 10px;
    border: 1px solid #d0d7de; background: #fff; cursor: pointer;
  `;

  const goBtn = document.createElement("button");
  goBtn.textContent = "Search";
  goBtn.style.cssText = `
    padding: 9px 12px; border-radius: 10px;
    border: 1px solid #1f6feb; background: #1f6feb; color: #fff; cursor: pointer;
    font-weight: 600;
  `;

  const close = () => overlay.remove();
  cancelBtn.onclick = close;

  const buildFilters = (countryId) => {
    // The “city/users_location” hack described by Plessas.
    // Base64-encode the JSON payload.
    const payload = {
      city: JSON.stringify({ name: "users_location", args: String(countryId) }),
    };
    return btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  };

  goBtn.onclick = () => {
    const name = nameInput.value.trim();
    const countryName = countrySelect.value;
    const countryId = COUNTRY_IDS[countryName];

    if (!name) {
      nameInput.focus();
      nameInput.style.borderColor = "#d1242f";
      return;
    }

    if (!countryId) {
      alert(
        `Missing country ID for: ${countryName}\n\nAdd it to COUNTRY_IDS in the script.`
      );
      return;
    }

    localStorage.setItem(LS_KEY, countryName);

    const filters = buildFilters(countryId);
    const url = `https://www.facebook.com/search/people/?q=${encodeURIComponent(
      name
    )}&epa=FILTERS&filters=${encodeURIComponent(filters)}`;

    // Triggered by a click -> much less likely to be blocked.
    window.open(url, "_blank", "noopener,noreferrer");
    close();
  };

  actions.appendChild(cancelBtn);
  actions.appendChild(goBtn);
  box.appendChild(actions);

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  // UX: focus name field, select text if it already exists
  nameInput.focus();
  if (nameInput.value) nameInput.select();
})();
