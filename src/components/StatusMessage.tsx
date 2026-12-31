interface StatusMessageProps {
  message: string;
  isError?: boolean;
}

function StatusMessage({ message, isError = false }: StatusMessageProps) {
  return <p role={isError ? 'alert' : 'status'}>{message}</p>;
}

export default StatusMessage;
