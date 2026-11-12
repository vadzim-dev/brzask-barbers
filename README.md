# Brzask Barbers

A website concept for a barber shop in Warsaw, with online booking in three languages.

**Live demo:** https://vadzim-dev.github.io/brzask-barbers/

> Brzask Barbers is a fictional brand. The address, phone number, team and reviews are placeholders.

## Features

- **Online booking in four steps:** service, barber (or any barber), day and time, contact details
- **Real availability logic:** time slots follow opening hours and service length, past times are blocked, overlapping bookings are not allowed
- **"Any barber" option** that assigns the first barber who is free at the chosen time
- **Live booking summary** that updates with every choice
- **Your visits:** bookings are saved in `localStorage` and can be cancelled
- **Add to calendar:** generates an `.ics` file for Google Calendar, Apple Calendar and Outlook
- **Three languages:** Polish, English and Russian, remembered between visits and detected from the browser on the first one
- **Open / closed indicator** calculated in the Europe/Warsaw time zone
- **Price list, team, reviews, opening hours with today highlighted, map link, FAQ**
- **Responsive:** mobile menu and a sticky booking button on phones
- **Accessible:** semantic HTML, keyboard navigation, visible focus, form errors linked to fields, `prefers-reduced-motion` support

## Tech

Plain HTML, CSS and JavaScript. No frameworks, no build step, no dependencies.

```
index.html
css/style.css
js/i18n.js     translations
js/main.js     rendering, booking flow, availability, calendar export
assets/
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy

Works as-is on GitHub Pages, Netlify or Cloudflare Pages. Point the host at the repository root, no build command needed.

## Next steps

- Connect booking to a backend or a calendar API instead of `localStorage`
- SMS or e-mail reminders
- Admin view for the shop

## Author

Vadzim · [github.com/vadzim-dev](https://github.com/vadzim-dev)
