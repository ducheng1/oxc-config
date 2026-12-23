import { vueConfig, typescriptConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [vueConfig(), typescriptConfig()],
})
