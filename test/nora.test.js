import { describe, it } from "node:test";
import assert from "node:assert/strict";
import nora, { ቀይ, ደማቅ } from "../index.js";

describe("nora", () => {
  it("colors text red in Amharic", () => {
    const result = ቀይ("ሰላም");
    assert.ok(result.includes("\x1b[31m"));
    assert.ok(result.includes("ሰላም"));
    assert.ok(result.includes("\x1b[39m"));
  });

  it("makes text bold in Amharic", () => {
    const result = ደማቅ("ጽሑፍ");
    assert.ok(result.includes("\x1b[1m"));
  });

  it("chains styles via default export", () => {
    const result = nora.ቀይ.ደማቅ("ሰላም");
    assert.ok(result.includes("\x1b[31m"));
    assert.ok(result.includes("\x1b[1m"));
  });

  it("keeps English aliases working", () => {
    const result = nora.red("hello");
    assert.ok(result.includes("\x1b[31m"));
  });
});
