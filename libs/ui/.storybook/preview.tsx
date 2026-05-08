import type { Preview } from '@storybook/nextjs';

import '../src/styles/globals.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Light / dark (shadcn-style `.dark` class)',
      defaultValue: 'light',
      toolbar: {
        icon: 'mirror',
        title: 'Theme',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' }
        ]
      }
    }
  },
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    nextjs: {
      appDirectory: true,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/
      }
    },
    a11y: {
      /** axe context: limit scanning to the story root */
      context: '#storybook-root',
      /** axe.configure — rule tweaks shared across stories */
      config: {
        rules: [
          { id: 'color-contrast', enabled: true },
          { id: 'duplicate-id-active', enabled: true },
          { id: 'duplicate-id-aria', enabled: true }
        ]
      },
      /** axe.run options — tags narrow which WCAG buckets run */
      options: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag21aa', 'best-practice']
        }
      },
      /** 'todo' surfaces issues without failing CI-style gates; use 'error' to enforce */
      test: 'todo'
    }
  },
  decorators: [
    (Story, context) => {
      const isDark = context.globals.theme === 'dark'

      return (
        <div className={isDark ? 'dark' : ''} lang="en">
          <div className="bg-background font-sans text-foreground antialiased">
            <div className="min-h-[100vh] w-full p-4">
              <Story />
            </div>
          </div>
        </div>
      )
    }
  ],
  tags: ['autodocs']
}

export default preview;
