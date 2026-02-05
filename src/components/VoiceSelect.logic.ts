export function shouldOpenApiKeyDialogFromSettings(apiKey?: string): boolean {
  return !apiKey || apiKey.trim().length === 0;
}
