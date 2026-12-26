
interface ConfirmDialogProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <div className="dialog-overlay">
      <div
        className="confirm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <h2 id="dialog-title">{title}</h2>

        <p>{message}</p>

        <div className="dialog-actions">
          <button onClick={onCancel} className="cancel-button">
            Cancel
          </button>

          <button onClick={onConfirm} className="delete-button">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
