# videoKIT.js

A compact, dependency-free browser library for working with HTML5 video elements.
It exposes the `VideoKIT` constructor globally and uses the browser's video,
canvas, and DOM APIs.

The demo uses native DOM event listeners; it does not require jQuery or another
runtime dependency.

## Installation

```sh
npm install @buttyx/videokit
```

```js
import VideoKIT from '@buttyx/videokit';
// CommonJS: const VideoKIT = require('@buttyx/videokit');

const video = new VideoKIT(document.querySelector('video'));
```

The package can also be loaded directly in a browser with a script tag. Wait
until the video can play before calling methods that use its canvas.

## Demo

The [demo](https://buttyx.github.io/videoKIT/) uses an MDN sample video hosted
on GitHub. Its video must load with CORS enabled for canvas screenshots to work.
To run it locally, serve the repository root over HTTP and open `/DEMO/`.

The GitHub Actions workflow deploys the demo on pushes to `master` and can
also be started manually. In the repository's Pages settings, select
**GitHub Actions** as the deployment source.

Run the tests with `npm test`. Publishing the scoped package requires access
to the `@buttyx` npm scope; run `npm publish` after authenticating with npm.
