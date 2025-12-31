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

  const COUNTRY_LIST = [
    "Israel","United States","Canada","United Kingdom","Ireland",
    "Netherlands","Germany","France","Spain","Portugal","Poland",
    "Romania","Ukraine","Sweden","Denmark","Switzerland","India",
    "Pakistan","Philippines","Vietnam","Singapore","Brazil",
    "Mexico","Argentina"
  ];

  const LS_KEY = "fb_people_country";
  const selectedText = (window.getSelection && window.getSelection().toString().trim()) || "";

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

  const nameInput = document.createElement("input");
  nameInput.value = selectedText;
  nameInput.placeholder = "Type a name (or select text on the page first)";
  nameInput.style.cssText = `
    width:100%; padding:10px; border:1px solid #d0d7de;
    border-radius:10px; font-size:14px;
  `;
  box.appendChild(nameInput);

  const countrySelect = document.createElement("select");
  countrySelect.style.cssText = `
    width:100%; margin-top:10px; padding:10px 12px;
    min-height:42px; border-radius:10px;
    border:1px solid #d0d7de; font-size:14px;
  `;

  COUNTRY_LIST.forEach(c => {
    const o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    countrySelect.appendChild(o);
  });

  const saved = localStorage.getItem(LS_KEY);
  if (saved && COUNTRY_IDS[saved]) countrySelect.value = saved;

  box.appendChild(countrySelect);

  const searchBtn = document.createElement("button");
  searchBtn.textContent = "Search";
  searchBtn.style.cssText = `
    margin-top:12px; padding:9px 12px;
    background:#1f6feb; color:#fff;
    border-radius:10px; border:0; cursor:pointer;
  `;

  searchBtn.onclick = () => {
    const name = nameInput.value.trim();
    const id = COUNTRY_IDS[countrySelect.value];
    if (!name || !id) return;

    localStorage.setItem(LS_KEY, countrySelect.value);
    const payload = { city: JSON.stringify({ name:"users_location", args:id }) };
    const filters = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    window.open(
      `https://www.facebook.com/search/people/?q=${encodeURIComponent(name)}&epa=FILTERS&filters=${encodeURIComponent(filters)}`,
      "_blank"
    );
    overlay.remove();
  };

  box.appendChild(searchBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
})();
