import { HelloServerView } from './hello-server-view';

// React server components are async so you make database or API calls.
export async function HelloServer() {
  return <HelloServerView />;
}
