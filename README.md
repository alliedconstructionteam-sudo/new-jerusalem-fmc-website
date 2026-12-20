# New Jerusalem Free Methodist Church website

A responsive, bilingual Swahili and English website for New Jerusalem Free Methodist Church in Dayton, Ohio. The site uses plain HTML, CSS, and JavaScript, so there is no build step, framework, or paid widget.

## Pages and features

- index.html — welcome, worship playlists, visitor information, ministries, prayer request, and contact links.
- give.html — interim giving information page. The giving page links to the Cash App destination supplied for the church: https://cash.app/$NewjerusalemDAYTON. Visitors are reminded to verify the account name and amount in Cash App before confirming a payment.
- style.css — shared navy, ivory, and warm gold design, with responsive layouts and keyboard focus styles.
- app.js — language switch, playlist selection, latest-video cards, and email-app forms.
- logo.webp — church logo used on the site.
- videos.json — six recent public videos for each playlist.
- fetch_videos.py and .github/workflows/update-videos.yml — refresh both playlists daily, sort by upload time, and save the newest six videos and playlist positions. No YouTube API key is needed.
- Video H68rJ0SxMFU is excluded from the website’s Sermons cards because it appears in the wrong playlist. It will remain excluded from refreshes until the source playlist is corrected.

## Run a local preview

Open index.html directly, or run a static web server from this folder so the page can load videos.json. The site does not need a build step.

## Publish with GitHub Pages

1. Open this repository’s Settings, then select Pages.
2. Under Build and deployment, choose Deploy from a branch.
3. Select the main branch and the /(root) folder, then save.
4. Wait for the first Pages deployment. GitHub shows its status and public URL in Settings → Pages and the Actions tab.
5. Check that the scheduled Update latest videos workflow appears in Actions. It runs daily and can also be started manually.

Keep .github/workflows/update-videos.yml at that exact path so GitHub Actions can find it.

## Church details and playlists

At the top of app.js, update CONFIG.email if the church’s contact changes. The Cash App link currently published is the church-provided destination. Church leadership should ensure the account remains church-controlled and monitored.

The playlist IDs are stored in both app.js and fetch_videos.py. Sermons uses PLX5k0JrjGJhRvfCf0if80IdeGpnhINOqN. Praise, Worship & Choir uses PLX5k0JrjGJhR7z2M56YM1SGHI01VVaCIk. Keep the IDs in sync if either YouTube playlist changes. The player starts at the newest dated video, and the six latest cards link directly to YouTube.

## Forms and privacy

Visitor and prayer forms open the visitor’s email app with a message addressed to the church. The site does not save or send form entries on its own. Prayer requests may contain sensitive personal information. Email is not a secure channel; the form warns visitors not to include medical details, information about children, or other sensitive information.

## Before sharing

- Confirm the church address, service time, and public contact details. Public directories associate 3661 Evansville Ave with another congregation, so confirm whether New Jerusalem meets at that same location.
- Confirm both YouTube playlists are public and appropriate for the site.
- Confirm the church owns or controls every public donation destination before enabling online giving.
- Use member photos only with permission.
- Open the site on both a phone and a computer after publishing.
