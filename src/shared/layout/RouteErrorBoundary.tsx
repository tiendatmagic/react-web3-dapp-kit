import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button, Card, EmptyState } from '@/shared/components';

interface RouteErrorBoundaryProps {
  resetKey: string;
  title: string;
  description: string;
  retryLabel: string;
  reloadLabel: string;
  children: ReactNode;
}

interface RouteErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

const CHUNK_ERROR_RE =
  /loading chunk|failed to fetch dynamically imported module|importing a module script failed|error loading dynamically imported module/i;

export class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  state: RouteErrorBoundaryState = { hasError: false, isChunkError: false };

  static getDerivedStateFromError(error: Error): RouteErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: CHUNK_ERROR_RE.test(error?.message ?? ''),
    };
  }

  componentDidUpdate(prevProps: RouteErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, isChunkError: false });
    }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    return;
  }

  render() {
    if (this.state.hasError) {
      return (
        <Card className="mx-auto max-w-xl py-10">
          <EmptyState
            icon={<AlertTriangle className="h-6 w-6 text-rose-500" strokeWidth={2} />}
            title={this.props.title}
            description={this.props.description}
          >
            {!this.state.isChunkError && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => this.setState({ hasError: false, isChunkError: false })}
              >
                <RefreshCw className="h-3.5 w-3.5" strokeWidth={2.2} />
                {this.props.retryLabel}
              </Button>
            )}
            <Button
              variant="primary"
              size="sm"
              onClick={() => window.location.reload()}
            >
              {this.props.reloadLabel}
            </Button>
          </EmptyState>
        </Card>
      );
    }

    return this.props.children;
  }
}
