import { describe, expect, test } from "bun:test";
import { shouldOpenApiKeyDialogFromSettings } from "./VoiceSelect.logic";

describe("shouldOpenApiKeyDialogFromSettings", () => {
  test("opens the API key dialog when API key is missing", () => {
    expect(shouldOpenApiKeyDialogFromSettings("")).toBe(true);
    expect(shouldOpenApiKeyDialogFromSettings(undefined)).toBe(true);
  });

  test("does not force-open API key dialog when API key exists", () => {
    expect(
      shouldOpenApiKeyDialogFromSettings(
        "sk_e904a284382d8a2697a57c3b2c3332790d60b1e6acb2b86b"
      )
    ).toBe(false);
  });
});
