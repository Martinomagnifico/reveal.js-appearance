# Changelog

## [1.4.6] - 2026-12-11
### Fixed
- With `transition: 'none'` (for the deck, or `data-transition` on both slides), Appearance starts. Reveal then sends no `slidetransitionend`, so nothing appeared.
- An element that auto-animate moves from the slide before is `in` at once. It stayed `pending`, so a chart inside it never started.
- In the speaker view, no element is `pending` any more. Nothing animates there, so a chart inside an element never started.

## [1.4.5] - 2026-11-07
### Changed
- Built with reveal.js-plugintoolkit 1.2.8, which no longer includes deepmerge. deepmerge has a prototype poisoning advisory.

### Removed
- `will-change: animation` in the stylesheet. It is not a valid value, so browsers ignored it.

## [1.4.4] - 2026-10-04
### Added
- Every element Appearance animates says when it is shown: `data-entrance` is `pending`, then `shown` half way in (or at its `data-entrance-at`), then `in`, with the events `entranceshown` and `entrancein`. Other plugins, such as Tablechart, start what is inside the element then. See "Signals for other plugins" in the README.

### Changed
- Built with reveal.js-plugintoolkit 1.2.7, for `entranceTools`.

## [1.4.3] - 2026-10-04
### Fixed
- With `appearevent: 'slidetransitionend'` (the default), a slide's first appearance could start while the slide was still moving in. Reveal sends `slidetransitionend` for the first transition that ends on any section, and a section elsewhere in the deck can end one straight away. Appearance now waits for the slide itself, and the stack it moves with, to finish moving before it starts.

## [1.4.2] - 2026-09-28
### Fixed
- The plugin files, the stylesheet and `package.json` can be imported by path again.

## [1.4.1] - 2026-08-06
### Fixed
- Fix bug where Function("return import.meta")() does not work.

### Changed
- Updated dependencies (TypeScript, Vite, etc) 
- Updated for the use of the latest version of Reveal.js.

## [1.4.0] - 2026-01-31
### Changed
- This new version is built with Vite
- The plugin will now check if it is running in a module environment and will then not autoload the CSS. You can still set `cssautoload` to `true` if you like, but your bundler (Vite, Webpack) may not like that. In any of these cases, `import` the CSS file yourself.
- Appearance now no longer loads Animate.css on request, but bundles it in the CSS.

### Added
- Added `container-delay` for auto-elements, that influences how a first element of a group can have a different delay.
- Added `initdelay` for when a slide is loaded/reloaded for the first time.



## [1.3.4] - 2023-07-31
### Changed
- Fixed a typo (was srcipt but should be script)
- Fixed visible appearance items in print view (#13)
- Dependency fixes

### Added
- Added `cssautoload` option to automatically load the CSS file. Can be switched off if you want to load the CSS file yourself with `import` when using bundlers like Webpack or Parcel.
- Added `baseline` effect for use with words and letters, to make them appear from the baseline of the text.


## [1.3.3] - 2023-11-18
### Added
- Added embedded example to the demo’s

### Changed
- Fixed a bug where the plugin would not work if in an embedded presentation


## [1.3.1] - 2023-11-05
### Added
- Added Terser to minimize files

### Changed
- Fixed invisible elements in auto-animate slides
- Changed demo to align normal and MarkDown slides
- Changed loadStyle function
- Updated gulp file and dev dependencies

## [1.3.0] - 2023-10-25
### Added
- Added word and character appearances

### Changed
- The plugin is totally refactored and uses a promise.
- Fix for fragments as Appearance items
- Another fix for hidden items in speaker view


## [1.2.1] - 2023-07-22
### Added
- Fix for hidden items in print and speaker view


## [1.2.0] - 2023-05-05
### Added
- Added local, specified, auto-appear
- Added Markdown example
- Added fix for Quarto list items

### Changed
- Reordered documentation
- Fragments can now be Appearance items


## [1.1.3] - 2022-06-26
### Changed
- Fixed a bug if there was no previous slide


## [1.1.2] - 2022-06-26
### Added
- Added auto-loading of styles.

### Changed
- Changed the internal delay mechanism to use CSS animation delay in combination to adding the trigger on the parent, not each animated element. This will improve the performance.
- ***Breaking change***: Moved to Animate.css version 4, but added a compatibility mode

## [1.1.1] - 2021-11-27
### Added
- Added a new `autoappear` mode, for use in cases where adding animation classes is too much of a hassle, like inside Markdown.
- Started keeping the changelog.



## [1.1.0] - 2021-09-03
### Added
- Added Github corner badge

### Changed
- Changed readme



## [1.0.9] - 2021-06-30
### Changed
- Fixed a bug where '=' was '=='.



## [1.0.8] - 2021-06-27
### Added
- Choose an event at which Appearance launches its animations

### Changed
- Appearance now shows the complete slides from the overview



## [1.0.7] - 2020-06-28
### Changed
- Clearing timeouts that are in past slides. This solves 'hanging' Appearance items if you slide back and forth.



## [1.0.6] - 2020-06-28
### Changed
- Fix bug that hid Appearance items in PDF exports.



## [1.0.5] - 2020-05-20
### Added
- Added compatibility with the new Reveal.js 4 that changes the way plugins work.



## [1.0.4] - 2020-05-20
### Added
- The 1.0.4 release is compatible with Reveal.js 3. Reveal versions lower than 4 have no "slidetransitionend" event, so this release also has the Transit.js plugin included (see https://github.com/Martinomagnifico/reveal.js-transit for more information).
