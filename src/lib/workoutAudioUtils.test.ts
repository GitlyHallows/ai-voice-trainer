import { describe, expect, test } from "bun:test";
import {
  resolvePauseResumeAction,
  shouldStopAfterCompletion,
} from "./workoutAudioUtils";

describe("resolvePauseResumeAction", () => {
  test("returns pause when currently playing", () => {
    expect(resolvePauseResumeAction(true)).toBe("pause");
  });

  test("returns resume when currently stopped", () => {
    expect(resolvePauseResumeAction(false)).toBe("resume");
  });
});

describe("shouldStopAfterCompletion", () => {
  test("stops immediately when there is no end message", () => {
    expect(
      shouldStopAfterCompletion({
        hasEndMessage: false,
        queueLength: 0,
        isPlayingAudio: false,
      })
    ).toBe(true);
  });

  test("waits while queued completion audio still exists", () => {
    expect(
      shouldStopAfterCompletion({
        hasEndMessage: true,
        queueLength: 1,
        isPlayingAudio: false,
      })
    ).toBe(false);
  });

  test("waits while completion audio is currently playing", () => {
    expect(
      shouldStopAfterCompletion({
        hasEndMessage: true,
        queueLength: 0,
        isPlayingAudio: true,
      })
    ).toBe(false);
  });

  test("stops only after completion audio has drained and finished", () => {
    expect(
      shouldStopAfterCompletion({
        hasEndMessage: true,
        queueLength: 0,
        isPlayingAudio: false,
      })
    ).toBe(true);
  });
});
