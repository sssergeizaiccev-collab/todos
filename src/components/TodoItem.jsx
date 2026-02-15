const TodoItem = ({ post, onDelete, onUpdate }) => {
  return (
    <div className="todo">
      <h3>{post.title}</h3>
      <p>{post.userId}</p>

      <div className="todo-buttons">
        <button  onClick={() => onDelete(post.id)}>Удалить</button>
        <button  onClick={() => onUpdate(post.id)}>Обновить</button>
      </div>
    </div>
  )
}

export default TodoItem;