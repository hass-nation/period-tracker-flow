<div align="center">

<img src="icon.svg" width="88" alt="Flow logo">

# Flow

[![Tests](https://github.com/hass-nation/period-tracker-flow/actions/workflows/test.yml/badge.svg)](https://github.com/hass-nation/period-tracker-flow/actions/workflows/test.yml)

**A free, open source period tracker that keeps your data on your phone.**

No account. No server. No ads. No tracking. Ever.

[**Open the app →**](https://hass-nation.github.io/period-tracker-flow/) · [Report a bug](https://github.com/hass-nation/period-tracker-flow/issues) · [Suggest a feature](https://github.com/hass-nation/period-tracker-flow/issues)

<img src="docs/today.png" width="240" alt="Calendar with logged periods, predictions and fertile window">
<img src="docs/log.png" width="240" alt="Logging flow, symptoms and mood for a day">
<img src="docs/insights.png" width="240" alt="Averages, cycle history and common symptoms">

</div>

## Why Flow?

Period data is some of the most personal health information there is. Many popular tracking apps store it on their servers, and some have shared it with advertisers and analytics companies.

**Flow can't share your data, because it never has it.** Everything you log is saved only in your browser on your own device. There is no backend: the app is a handful of static files you can read in an afternoon.

## Features

- 📅 **Calendar**: log flow level (spotting, light, medium, heavy), symptoms, mood and notes for any day
- 🔮 **Predictions**: next period, fertile window and ovulation estimate, based on your own past cycles
- 🌸 **Cycle phase**: what's happening in your body today, in plain words
- 🌡️ **Temperature chart**: log basal body temperature and see the rise after ovulation
- 📝 **Track more**: discharge, sex, pregnancy tests and daily pill/medication
- 📊 **Insights**: average cycle and period length, cycle history, most common symptoms
- 💡 **Your patterns**: spots symptoms that come back at the same point in your cycle ("headaches usually 2 days before your period") and gives you a heads-up
- 🩸 **One-tap logging**: "My period started today" and today's flow level right on the Today screen
- ➕ **Add past periods**: new to Flow? Enter the start date and length of your last few periods so predictions work from day one
- 📊 **Cycle length chart**: see your recent cycles side by side against the typical 21–35 day range, with a plain-language note on how regular they are
- 👆 **Easy to get around**: swipe the calendar to change months, or use the arrow keys, Home/End and Page Up/Down with a keyboard or screen reader
- 🩺 **Report for your doctor**: a one-page summary of the last 6 months to print or save as a PDF
- 🔐 **Encrypted with your PIN**: set a PIN and your data is stored encrypted (AES-256-GCM), with auto-lock after 5 minutes
- 💾 **Backups**: export to a file and import on a new device; you own the file
- 📑 **Spreadsheets**: export your history as CSV for Excel or Google Sheets, or import from another period app
- 📴 **Works offline**: install it to your home screen like a regular app
- ⏰ **Reminders**: add predicted periods to your phone's calendar with an alarm, with discreet titles if you want them
- 🔢 **Icon badge & shortcuts**: optionally show days until your period on the app icon; long-press the icon for "Log today"
- 🌍 **In your language**: English, Español, Français and Português, picked automatically from your phone
- 🌙 **Dark mode**: follows your phone's setting
- ♿ **Accessible**: keyboard and screen reader friendly
- 🪶 **Tiny**: no frameworks, no build step, no dependencies

## Install it on your phone

1. Open **https://hass-nation.github.io/period-tracker-flow/**
2. **iPhone (Safari):** tap Share → **Add to Home Screen**
   **Android (Chrome):** tap ⋮ → **Install app**

It now opens like any other app and works without internet.

## ⚠️ Important

Flow's predictions are **estimates** based on averages. Cycles vary, and predictions can be wrong.
**Do not use Flow as birth control.** For anything that worries you, such as very irregular cycles, severe pain or a missed period, talk to a doctor.

**About the PIN:** with a PIN set, Flow encrypts your data with AES-256-GCM, using a key derived from your PIN (PBKDF2-SHA-256, 600,000 rounds). The key only exists in memory while the app is unlocked, and no copy or hash of the PIN is stored. A short number PIN can still be guessed by someone who copies your browser's storage and is willing to try every combination, so a longer passphrase is much safer. If you forget your PIN, the data cannot be recovered: keep a backup.

## Run it yourself

No install needed. Clone it and serve the folder:

```bash
git clone https://github.com/hass-nation/period-tracker-flow.git
cd period-tracker-flow
python3 -m http.server 8000
```

Then open http://localhost:8000. Run the tests with `node --test`.

| File | What it does |
|---|---|
| `index.html` | The page |
| `style.css` | Styles, including dark mode |
| `cycle.js` | Cycle math and predictions (pure functions, tested) |
| `app.js` | UI, storage, PIN lock, backups |
| `i18n.js` | Translations |
| `vault.js` | Encryption with the PIN (Web Crypto) |
| `reminders.js` | Builds the calendar file for reminders |
| `csv.js` | Spreadsheet (CSV) import and export |
| `sw.js` | Offline support |
| `test/` | Tests for the cycle math, patterns, encryption, reminders, CSV and translations |

## Roadmap

- [ ] Encrypted sync between your own devices

## Contributing

### Add a language 🌍

All text lives in [`i18n.js`](i18n.js). Copy the `en` block, translate the values (keep the keys and the `{placeholders}`), add your language to `LANGS`, and run `node --test`: a test checks that nothing is missing. Native speakers reviewing the existing Spanish, French and Portuguese are very welcome too.


Pull requests are welcome, especially translations, accessibility fixes and design ideas. Please keep the core rule: **user data never leaves the device.** No analytics, no third-party scripts, no remote fonts.

## License

[MIT](LICENSE). Free to use, change and share.

---

Flow is an independent project and is not affiliated with any company. If it helps you, a ⭐ helps others find it.
