import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { buildGreeting } from "../src/index.js";

describe("buildGreeting", () => {
  it("uses Whim by default", () => {
    assert.equal(buildGreeting(), "Hello from Whim. Your sandbox repo is ready.");
  });

  it("normalizes blank names", () => {
    assert.equal(buildGreeting("   "), "Hello from Whim. Your sandbox repo is ready.");
  });

  it("uses the provided name", () => {
    assert.equal(buildGreeting("Onboarding"), "Hello from Onboarding. Your sandbox repo is ready.");
  });
});
