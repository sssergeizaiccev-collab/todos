import TodoItem from './TodoItem';

  const TodoList = ({posts, onDelete, onUpdate}) => {
    return (
      <div className='container'>
      {posts.map(post =>
        <TodoItem
          key={post.id}
          post={post}
          onDelete={onDelete}
          onUpdate={onUpdate}
        ></TodoItem>
      )}
      </div>
    )
  }
  export default TodoList;