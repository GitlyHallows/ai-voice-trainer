import { describe, expect, test } from "bun:test";
import { isValidApiKey } from "./elevenlabs";

describe("isValidApiKey", () => {
  test("accepts modern ElevenLabs key formats used by the app", () => {
    expect(
      isValidApiKey("sk_e904a284382d8a2697a57c3b2c3332790d60b1e6acb2b86b")
    ).toBe(true);
  });

  test("rejects clearly invalid keys", () => {
    expect(isValidApiKey("")).toBe(false);
    expect(isValidApiKey("abc123")).toBe(false);
    expect(isValidApiKey("sk_not-a-hex-key")).toBe(false);
  });
});
