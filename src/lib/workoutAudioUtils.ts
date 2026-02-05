export type WorkoutCompletionState = {
  hasEndMessage: boolean;
  queueLength: number;
  isPlayingAudio: boolean;
};

export function resolvePauseResumeAction(isPlaying: boolean): "pause" | "resume" {
  return isPlaying ? "pause" : "resume";
}

export function shouldStopAfterCompletion(state: WorkoutCompletionState): boolean {
  if (!state.hasEndMessage) {
    return true;
  }

  return state.queueLength === 0 && !state.isPlayingAudio;
}
