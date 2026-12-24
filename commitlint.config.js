import { defineConfig } from 'cz-git'

export default defineConfig({
  extends: ['@commitlint/config-conventional'],
  prompt: {
    scopes: ['oxfmt', 'oxlint'],
  },
})
