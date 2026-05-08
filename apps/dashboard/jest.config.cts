// React 19 only exports `act` in non-production builds. Jest preserves an
// inherited NODE_ENV=production, which makes React's package exports resolve
// to the production bundle and breaks @testing-library/react.
;(process.env as Record<string, string>).NODE_ENV = 'test'

const nextJest = require('next/jest.js')

const createJestConfig = nextJest({
  dir: './'
})

const config = {
  displayName: 'dashboard',
  preset: '../../jest.preset.js',
  transform: {
    '^(?!.*\\.(js|jsx|ts|tsx|css|json)$)': '@nx/react/plugins/jest'
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  coverageDirectory: '../../coverage/dashboard',
  testEnvironment: 'jsdom'
}

const jestConfig = createJestConfig(config)

module.exports = async () => {
  const resolved = await jestConfig()
  // Disable SWC path alias resolution — handled by Nx jest resolver.
  for (const value of Object.values(resolved.transform)) {
    if (Array.isArray(value) && value[1]?.resolvedBaseUrl) {
      value[1] = { ...value[1], resolvedBaseUrl: undefined }
    }
  }
  return resolved
}
