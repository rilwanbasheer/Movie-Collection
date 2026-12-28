interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({
  message = "Loading...",
}: LoadingSpinnerProps) {
  return (
    <div className="loading-spinner" role="status">
      <p>{message}</p>
    </div>
  );
}