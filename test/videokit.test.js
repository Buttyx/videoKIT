const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const VideoKIT = require("..");

test("exports the constructor for CommonJS and ES module consumers", async () => {
    const imported = await import("../videoKIT.js");
    assert.equal(typeof VideoKIT, "function");
    assert.equal(imported.default, VideoKIT);
});

test("exposes the constructor when loaded as a browser script", () => {
    const window = {};
    const source = fs.readFileSync(path.join(__dirname, "../videoKIT.js"), "utf8");
    vm.runInNewContext(source, { window });
    assert.equal(typeof window.VideoKIT, "function");
});

for (const ready of [true, false]) {
    test(`initializes its canvas when video is ${ready ? "already" : "not yet"} ready`, () => {
        const listeners = {};
        const canvas = { getContext: () => ({}) };
        const previousDocument = global.document;
        global.document = { createElement: () => canvas };
        try {
            const element = {
                tagName: "VIDEO",
                videoWidth: 640,
                videoHeight: 360,
                readyState: ready ? 1 : 0,
                addEventListener: (name, callback) => { listeners[name] = callback; }
            };
            const video = new VideoKIT(element);
            if (!ready) {
                assert.equal(video.getCanvas(), undefined);
                listeners.canplay.call(element);
            }
            assert.equal(video.getCanvas(), canvas);
            assert.equal(video.ratio, 640 / 360);
            assert.equal(canvas.width, 640);
            assert.equal(canvas.height, 360);
        } finally {
            if (previousDocument === undefined) delete global.document;
            else global.document = previousDocument;
        }
    });
}
