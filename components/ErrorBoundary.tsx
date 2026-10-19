import { Component, type ReactNode, ErrorInfo, Suspense } from "react";
import { Text, View, ActivityIndicator, TouchableOpacity } from "react-native";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  retry?: () => void;
  retryLabel?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("[ErrorBoundary]", error, errorInfo);
  }

  public override render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <View className="flex-1 items-center justify-center bg-brand-body px-6">
          <View className="bg-white rounded-2xl border border-[#E8E6DF] px-6 py-5 shadow-sm max-w-sm w-full">
            <View className="w-10 h-10 rounded-full bg-brand-coral items-center justify-center mb-3">
              <Text className="text-white text-lg">⚠️</Text>
            </View>
            <Text className="text-brand-bg font-semibold text-base mb-1">
              Something went wrong
            </Text>
            <Text className="text-brand-text-secondary text-sm text-center leading-relaxed">
              {this.state.error?.message ?? "An unexpected error occurred. Please reload the screen."}
            </Text>
            {this.props.retry && (
              <TouchableOpacity
                onPress={() => {
                  this.setState({ hasError: false, error: null });
                  this.props.retry!();
                }}
                className="mt-4 bg-brand-bg rounded-full px-5 py-2.5"
              >
                <Text className="text-white text-sm font-semibold">
                  {this.props.retryLabel ?? "Try again"}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

export function ErrorBoundaryWithSuspense({
  children,
  fallback,
  retry,
  retryLabel,
}: Props) {
  return (
    <Suspense
      fallback={
        <View className="flex-1 items-center justify-center bg-brand-body">
          <ActivityIndicator color="#4A9EFF" />
        </View>
      }
    >
      <ErrorBoundary fallback={fallback} retry={retry} retryLabel={retryLabel}>
        {children}
      </ErrorBoundary>
    </Suspense>
  );
}
