function TodoForm({ title, editingId, onTitleChange, onSubmit, onCancel }) {
  return (
    <form className="todo-form" onSubmit={onSubmit}>
      <input
        type="text"
        value={title}
        onChange={(event) => onTitleChange(event.target.value)}
        placeholder="Enter a task..."
        aria-label="Task title"
      />
      <button type="submit" className="submit-button">
        {editingId ? 'Update' : 'Add'}
      </button>
      {editingId && (
        <button type="button" className="cancel-button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  )
}

export default TodoForm
