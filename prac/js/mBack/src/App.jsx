
import React from 'react'
import './App.css'
import axios from 'axios'

const pageStyles = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)',
  fontFamily: 'Inter, Arial, sans-serif',
  padding: '40px 0',
};

const cardStyles = {
  background: '#fff',
  borderRadius: '16px',
  boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
  padding: '24px',
  margin: '16px auto',
  maxWidth: '480px',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
};

const inputStyles = {
  padding: '10px 14px',
  borderRadius: '8px',
  border: '1px solid #cbd5e1',
  fontSize: '1rem',
  outline: 'none',
  width: '100%',
  marginTop: '6px',
};

const buttonStyles = {
  background: 'linear-gradient(90deg, #6366f1 0%, #60a5fa 100%)',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  padding: '10px 20px',
  fontWeight: '600',
  fontSize: '1rem',
  cursor: 'pointer',
  boxShadow: '0 2px 8px rgba(99,102,241,0.12)',
  transition: 'background 0.2s',
};

const deleteButtonStyles = {
  ...buttonStyles,
  background: 'linear-gradient(90deg, #ef4444 0%, #f59e42 100%)',
  marginTop: '8px',
};

function useTodo(){
  const [todos, setTodo] = React.useState([])
  React.useEffect(() => {
    fetch("http://localhost:3000/todos",{
      method : "GET"
    }).then((response) => {
      response.json().then((data) => {
        console.log(data);
        setTodo(data)
      })
    })
    setInterval(() => {
      fetch("http://localhost:3000/todos",{
      method : "GET"
    }).then((response) => {
      response.json().then((data) => {
        console.log(data);
        setTodo(data)
      })
    })
    },10000)
  },[]);
  return todos
}




function App() {
  const todos = useTodo();
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');

  const handleSubmit = async () => {
    try {
      const response = await axios.post('http://localhost:3000/todos', {
        title: title,
        description: description,
      });
      setTitle('');
      setDescription('');
      console.log(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:3000/todos/${id}`);
      console.log(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={pageStyles}>
      <div style={{ ...cardStyles, maxWidth: '420px', marginBottom: '32px' }}>
        <h2 style={{ textAlign: 'center', color: '#6366f1', marginBottom: '18px', fontWeight: 700 }}>Todo App</h2>
        <div>
          <label style={{ fontWeight: 500, color: '#334155' }}>Title</label>
          <input
            type='text'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyles}
            placeholder='Enter todo title...'
          />
        </div>
        <div>
          <label style={{ fontWeight: 500, color: '#334155' }}>Description</label>
          <input
            type='text'
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={inputStyles}
            placeholder='Enter description...'
          />
        </div>
        <button
          onClick={handleSubmit}
          style={buttonStyles}
        >
          Create
        </button>
      </div>
      <div>
        {todos.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#64748b', fontSize: '1.1rem', marginTop: '32px' }}>
            No todos yet. Add your first todo!
          </div>
        ) : (
          todos.map((todo) => (
            <Todo
              key={todo.id}
              title={todo.title}
              description={todo.description}
              handleDelete={handleDelete}
              id={todo.id}
            />
          ))
        )}
      </div>
    </div>
  );
}
 

function Todo(props) {
  return (
    <div style={cardStyles}>
      <div style={{ fontSize: '1.15rem', fontWeight: 600, color: '#334155' }}>{props.title}</div>
      <div style={{ color: '#64748b', marginBottom: '8px' }}>{props.description}</div>
      <button
        onClick={() => props.handleDelete(props.id)}
        style={deleteButtonStyles}
      >
        Delete
      </button>
    </div>
  );
}

export default App
