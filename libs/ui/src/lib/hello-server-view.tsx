/**
 * Synchronous presentation used by {@link HelloServer} in Next.js and by Storybook.
 * Storybook cannot render async Server Components as story `component` targets.
 */
export function HelloServerView() {
  return <h1>Hello Server</h1>;
}
