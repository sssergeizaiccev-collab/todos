import { useState } from "react";

const AddTodo = ({onAdd}) => {
  const [value, setValue] = useState('');

  const onChange = (e) => {
    setValue(e.target.value);
  };

  const submitTodo = () => {
    if (!value.trim()) {
      return;
    }
    
    onAdd(value)
    setValue('')
  }

  return (
    <div className="form">
      <input 
      value={value}
      onChange={onChange}
      placeholder="Введите значение"
      ></input>
      <button onClick={submitTodo}>Добавить</button>
    </div>
  )
}

export default AddTodo;