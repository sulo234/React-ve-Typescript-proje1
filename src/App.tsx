import React, { useState } from 'react';
import './App.css';
import InputFeild from './Components/InputFeild';
import TodoList from './Components/TodoList';
import { Todo } from './Components/model';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';

const App: React.FC = () => {
  const [todo, SetTodo] = useState<string>('');
  const [todos, SetTodos] = useState<Todo[]>([]);
  const [completedTodos, setcompletedTodos] = useState<Todo[]>([]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (todo) {
      SetTodos([...todos, { id: Date.now(), todo, isDone: false }]);
      SetTodo('');
    }
  };

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    let add; //let:Değeri değiştirilebilir değişken tanımlamak için kullanılır.
    let active = [...todos];
    let complete = [...completedTodos];

    if (source.droppableId === 'TodosList') {
      add = active[source.index];
      active.splice(source.index, 1);
    } else {
      add = complete[source.index];
      complete.splice(source.index, 1);
    }

    if (destination.droppableId === 'TodosList') {
      active.splice(destination.index, 0, add);
    } else {
      complete.splice(destination.index, 0, add);
    }

    SetTodos(active);
    setcompletedTodos(complete);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="App">
        <span className="heading">Taskify</span>
        <InputFeild todo={todo} setTodo={SetTodo} handleAdd={handleAdd} />
        <TodoList
          todos={todos}
          setTodos={SetTodos}
          completedTodos={completedTodos}
          setcompletedTodos={setcompletedTodos}
        />
      </div>
    </DragDropContext>
  );
};

export default App;