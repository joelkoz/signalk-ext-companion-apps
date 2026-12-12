# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-12-11

### Added
- Many more toolbar button icons: 270 instead of 22, grouped (Navigation,
  Weather, Power, Tanks & systems, Safety & alerts and more). Every one draws
  on the Freeboard-SK toolbar (#6).

### Changed
- The toolbar button icon picker is now an icon grid with a search box. Type a
  word such as "fuel", "wind" or "anchor" to narrow it down (#6).

## [1.1.2] - 2026-12-09

### Fixed
- "Remember last" and the hidden-title-bar choice are kept per device again.
  With Freeboard-SK 3.5 they had followed the signed-in user to every device.
  The first device to start with this version keeps the choices made under
  3.5; other devices start without them.

## [1.1.1] - 2026-11-09

### Changed
- The App Store also lists the plugin under the Plotter Extensions category.

## [1.1.0] - 2026-10-11

### Added
- Hide a window's title bar: a switch on each window app's row in the App
  Manager makes the title bar fade when idle, for a kiosk-like view. It is
  set per device and needs no login; an open window reloads to apply it.

### Fixed
- Changing an open window app's source or close behavior no longer leaves a
  second copy of the window on screen when the old one cannot be closed; the
  new settings then apply the next time it opens.

## [1.0.1] - 2026-10-10

### Changed
- The App Store lists the plugin as "Freeboard Companion Apps".

## [1.0.0] - 2026-10-10

### Added
- Show Signal K webapps or web pages beside the chart of a plotter-extension
  chartplotter such as Freeboard-SK: in floating windows over the chart, or in
  its side panel.
- App Manager in the side panel: add, edit and delete apps; open, close, hide
  and show their windows.
- Per app: what it shows (an installed webapp with an optional extra path, or a
  web page), where it opens, what closing it does (*Unload* or *Hide*), whether
  a window opens at startup (*Always open*, *Remember last*, *Never open*), and
  an optional toolbar button.
- A navigation bar in the side panel that steps through the App Manager and
  the side-panel apps, with a shortcut back to the App Manager.
- Replaces Freeboard-SK's built-in Instruments drawer.
