import { Component, ReactNode } from 'react';
import { useToast } from '@/components/ui/use-toast';

interface ErrorBoundaryProps {
  children: ReactNode;
}

export class ErrorBoundary extends Component<{ children: ReactNode }> {
  private state: { hasError: boolean; error?: Error } = { hasError: false };
  
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: Error) {
    console.error('[ErrorBoundary] Error:', error);
    console.error('[ErrorBoundary] Error info:', errorInfo);
    
    // Show toast notification for production errors
    if (process.env.NODE_ENV !== 'development') {
      const { toast } = useToast();
      toast({
        title: 'Application error',
        description: error.message,
        variant: 'destructive',
      });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800">Something went wrong</h1>
            <p className="text-gray-600 mt-2">{this.state.error?.message}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}