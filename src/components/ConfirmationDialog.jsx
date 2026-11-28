function ConfirmationDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="overlay">
      <div className="dialog">
        <h3>Confirm Delete</h3>
        <p>{message}</p>
        <div className="dialog-actions">
          <button className="btn btn-light" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationDialog;