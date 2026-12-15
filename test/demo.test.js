const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

test("the demo waits for the video and reports loading errors", () => {
    const html = fs.readFileSync(path.join(__dirname, "../DEMO/index.html"), "utf8");
    const script = html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
    const elements = {};
    for (const id of ["video", "toSave", "toImage", "status", "screenshots"]) {
        elements[id] = {
            disabled: id === "toSave" || id === "toImage",
            listeners: {},
            addEventListener(name, callback) { this.listeners[name] = callback; },
            appendChild(child) { this.child = child; }
        };
    }
    elements.video.readyState = 0;
    const body = { appendChild(child) { this.child = child; } };
    const streamTarget = {};
    const document = { getElementById: id => elements[id], body };
    const VideoKIT = function () {
        this.createStream = () => ({ target: streamTarget });
        this.copyFrameToImg = () => ({});
    };

    vm.runInNewContext(script, { document, VideoKIT });
    assert.equal(elements.toImage.disabled, true);
    assert.equal(body.child, undefined);
    elements.video.listeners.canplay();
    assert.equal(elements.toImage.disabled, false);
    assert.equal(elements.toSave.disabled, false);
    assert.equal(elements.status.textContent, "");
    assert.equal(body.child, streamTarget);
    elements.toImage.listeners.click();
    assert.ok(elements.screenshots.child);
    elements.video.listeners.error();
    assert.equal(elements.toImage.disabled, true);
    assert.equal(elements.toSave.disabled, true);
    assert.match(elements.status.textContent, /could not be loaded/);
});
