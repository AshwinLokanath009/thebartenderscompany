import { Component, type ReactNode } from 'react';

type Props = { children: ReactNode; fallback?: ReactNode };
type State = { hasError: boolean };

/**
 * Keeps one failed section from taking down the whole page. The homepage
 * sections are code-split and loaded on demand, so a single chunk that fails
 * to fetch (a flaky mobile connection, a stale deploy) would otherwise throw
 * past the Suspense boundary and blank the entire app. Here we swallow that
 * and render the fallback (nothing by default) so the rest of the page stays up.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    if (import.meta.env.DEV) {
      console.error('Section failed to render:', error);
    }
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}
