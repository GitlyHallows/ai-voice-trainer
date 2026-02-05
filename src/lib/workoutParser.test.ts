import { describe, expect, test } from "bun:test";
import { workoutParser } from "./workoutParser";

describe("workoutParser", () => {
  test("keeps top-level duration from front matter", () => {
    const content = `---
title: "Sample"
duration: 30
phases:
  - name: "Warm-up"
    duration: 5
  - name: "Main Workout"
    duration: 20
  - name: "Cool Down"
    duration: 5
---

# Warm-up Phase
duration: 5 minutes
`;

    const parsed = workoutParser.parse(content);
    expect(parsed.duration).toBe(30);
  });

  test("does not leak phase metadata into previous exercise and only parses exact exercise keys", () => {
    const content = `---
title: "Leak Test"
duration: 10
phases:
  - name: "Main"
    duration: 10
  - name: "Cool Down"
    duration: 2
---

# Main Phase
duration: 8 minutes

### Exercise 1: Squat
- exercise_type: "strength"
- sets: 3
- reps_per_set: 12
- rest_between_sets: 20
- timing: "0:00 - 0:40"
**[VOICE]**: "Start squats"

# Cool Down Phase
duration: 2 minutes
**[VOICE_START]**: "Cool down now"
`;

    const parsed = workoutParser.parse(content);
    const mainExercise = parsed.phases[0].exercises?.[0];

    expect(mainExercise?.sets).toBe(3);
    expect(mainExercise?.duration).toBe(40);
    expect(mainExercise?.voiceInstructions?.start).toBeUndefined();
    expect(parsed.phases[1].voiceInstructions?.start).toBe("Cool down now");
  });

  test("parses string VOICE_END without treating it as a JSON array", () => {
    const content = `---
title: "Voice End Test"
duration: 5
phases:
  - name: "Main"
    duration: 5
---

# Main Phase
duration: 5 minutes
**[VOICE_END]**: "Nice work!"
`;

    const parsed = workoutParser.parse(content);
    expect(parsed.phases[0].voiceInstructions?.end).toBe("Nice work!");
  });

  test("infers duration from timing when duration field is missing", () => {
    const content = `---
title: "Timing Duration Test"
duration: 5
phases:
  - name: "Main"
    duration: 5
---

# Main Phase
duration: 5 minutes

### Exercise 1: Hold
- exercise_type: "isometric"
- timing: "0:10 - 0:55"
**[VOICE]**: "Hold steady"
`;

    const parsed = workoutParser.parse(content);
    const exercise = parsed.phases[0].exercises?.[0];
    expect(exercise?.duration).toBe(45);
  });
});
