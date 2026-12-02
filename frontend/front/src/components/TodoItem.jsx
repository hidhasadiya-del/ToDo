function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  return (
    <li className="todo-item">
      <button
        type="button"
        className={`todo-title ${todo.completed ? 'completed' : ''}`}
        onClick={() => onToggle(todo)}
        title="Toggle completed"
      >
        {todo.title}
      </button>
      <div className="todo-actions">
        <button type="button" className="edit-button" onClick={() => onEdit(todo)}>
          Edit
        </button>
        <button type="button" className="delete-button" onClick={() => onDelete(todo._id)}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
