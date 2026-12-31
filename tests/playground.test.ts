import { describe, expect, it } from "vitest";
import { readDraft } from "../src/features/playground/templates";

describe("playground draft validation", () => {
  it("accepts a supported template and source files", () => {
    const draft = { id: "static", files: { "/index.html": "<h1>Hello</h1>" } };
    expect(readDraft(JSON.stringify(draft))).toEqual(draft);
  });

  it.each([
    '{"id":"toString","files":{}}',
    '{"id":"static","files":{"/../index.html":"test"}}',
    '{"id":"static","files":{"/index.html":null}}',
    '{"id":"static","files":[]}',
    '{"id":"unknown","files":{}}',
    "{",
  ])("rejects malformed or unsupported draft %s", (raw) => {
    expect(readDraft(raw)).toBeNull();
  });

  it("enforces the supplied size limit", () => {
    const raw = JSON.stringify({
      id: "static",
      files: { "/index.html": "Hi" },
    });
    expect(readDraft(raw, raw.length - 1)).toBeNull();
    expect(readDraft(raw, raw.length)).not.toBeNull();
  });
});
