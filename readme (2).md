# Facebook People Search by Country (Bookmarklet)

A lightweight browser bookmarklet that opens **Facebook People Search filtered by country**, with a clean dropdown UI.

Designed for recruiters, sourcers, and researchers who want a fast way to cross-reference people by name and location directly from any webpage.

---

## ✨ What this tool does

- Opens a small in-page modal (no browser prompts)
- Lets you:
  - Enter a person’s name (or auto-uses selected text)
  - Select a **country from a dropdown**
- Opens Facebook **People Search** filtered by:
  - Name
  - User location (country)
- Remembers your last selected country

No extensions. No external dependencies. One click.

---

## 🧠 How it works (technical overview)

Facebook People Search supports internal filters via a hidden URL parameter:

```
&filters=<BASE64_ENCODED_JSON>
```

This bookmarklet:

1. Builds a filter payload using Facebook’s internal `users_location` filter
2. Wraps it in the legacy `"city"` key (used by Facebook for countries as well)
3. Base64-encodes the payload
4. Opens a URL like:

```
https://www.facebook.com/search/people/?q=NAME&epa=FILTERS&filters=ENCODED_VALUE
```

Despite the confusing key name, Facebook correctly interprets this as a **country-level location filter**.

---

## 🌍 Supported countries

The default configuration includes common recruiting locations such as Israel, United States, Canada, United Kingdom, Germany, France, Netherlands, India, Poland, Romania, Ukraine, Sweden, Switzerland, Singapore, Brazil, Mexico, Argentina, and more.

You can easily add or remove countries by editing the `COUNTRY_IDS` map.

---

## 🚀 Installation (Bookmarklet)

1. Create a new browser bookmark
2. Name it for example: `FB People by Country`
3. Copy the contents of `bookmarklet.txt`
4. Paste it into the **URL** field of the bookmark
5. Save

---

## 🛠 Customization

Edit the `COUNTRY_IDS` object in `script.js` to add or remove countries. To find a new country ID, open the country as a Facebook Page (often `/pages/CountryName/NUMBER`) or view page source and search for `associated_page_id`.

---

## ⚠️ Notes & limitations

- Facebook may change internal filters at any time
- Results depend on Facebook privacy settings
- This tool does **not** scrape or automate Facebook
- Best used while logged into Facebook

---

## 📜 Disclaimer

This project is not affiliated with or endorsed by Meta / Facebook.
Use responsibly and in accordance with Facebook’s Terms of Service.

