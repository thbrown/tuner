# Tuner

An online instrument tuner based on the Web Audio API: [https://thbrown.github.io/tuner/app/](https://thbrown.github.io/tuner/app/)

This is a fork of [qiuxiang/tuner](https://github.com/qiuxiang/tuner).

![](https://user-images.githubusercontent.com/1709072/30374834-e23d0bc2-98b8-11e7-91ae-8ac37bfd24b2.png)

## Changes in this fork

- **Installable:** it is a PWA with its own icon and opens full screen like an app.
- **Works offline:** a service worker saves every file on the first visit. aubiojs and SweetAlert2 are included in `app/lib` instead of being loaded from a CDN.
- **Screen stays awake:** from the first tap, the app holds a screen wake lock, and takes it again when you return to the app.

## Install

Open the link above once while online, then choose **Install app** (or **Add to Home screen**) in the browser menu.

## Development

There is no build step. Serve the repository with any static server, for example `python3 -m http.server`, and open `/app/`.

Bump `VERSION` in `app/sw.js` whenever a file in `app/` changes, or installed copies will keep running the old version.
