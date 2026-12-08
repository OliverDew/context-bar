export type Choices = string[]

declare module 'claude-code' {
  interface PluginState {
    'context-bar': {
      isRefining: boolean
      backup: string | null
      choices: Choices
    }
  }
}
