/*useEffect:React bileşeni her render edildiğinde veya bir veri değiştiinde
çalışan fonksiyondur.
 
 useRef:JSX içindeki bir DOM elementine veya değişmeyen bir değere referans 
 tutmak için kullanılır.Değeri değişse bile bileşen yeniden render edilemez.
 
 useState: Bir bileşenin durumunu saklamaya yarar.
 Sayfa yenilenmeden,bir veri değiştiğinde yeniden render edilmesini sağlar.
 */


import React, { useEffect, useRef, useState } from "react";
import { Todo } from "./model";
import { AiFillEdit, AiFillDelete } from "react-icons/ai";
import { MdDone } from "react-icons/md";
import { Draggable } from "@hello-pangea/dnd";
import "./styles.css";

/*Probs:Bir üst Bileşenden Alt bileşene veri 
ve fonksiyon geçirmeyi sağlar.*/
type Props = {
  index: number; //Listede kaçıncı sırada olduğunu gösterir
  todo: Todo; //String türünde veri
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>; //Bir state güncelleme fonksiyonu
};
/*const:Değiştirilemeyen sabit bir değişken tanımlamak için kullanılır.*/ 
const SingleTodo: React.FC<Props> = ({ index, todo, todos, setTodos }) => {
  const [edit, setEdit] = useState<boolean>(false);
  const [editTodo, setEditTodo] = useState<string>(todo.todo);

  const handleDone = (id: number) => {
    setTodos(
      todos.map((todo) => //map:Görevlerin olduğu diziyi alır ve her görev için görsel bir kart üretir.
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEdit = (e: React.FormEvent, id: number) => {
    e.preventDefault();
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, todo: editTodo } : todo
      )
    );
    setEdit(false);
  };

  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, [edit]);

  return (
    /**Draggable:Sürükle ve bırak(drag and drop) işlevi için kullanılan bileşendir.
     * DraggableID:Her öğe için benzersiz kimlik
     * Provided:@hello-pangea/dnd vb. gibi kütüphanelerin yardımcı elemanıdır.
     * Provided.innerRef:DOM bağlantısını sağlar.Sürükleme düzgün çalışır.
     * ...Provided.draggableProps:Elemanı  draggable yapar.
     * ...Provided.dragHandleProps:Kullanıcın hangi alana sürükleyeceğini belirler.
     
     */
    <Draggable draggableId={String(todo.id)} index={index}>
      {(provided) => (
        <form
          className="todos__single"
          onSubmit={(e) => handleEdit(e, todo.id)}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          {edit ? (
            <input
              ref={inputRef}
              value={editTodo}
              onChange={(e) => setEditTodo(e.target.value)}
              className="todos__single--text"
            />
          ) : todo.isDone ? (
            <s className="todos__single--text">{todo.todo}</s>
          ) : (
            <span className="todos__single--text">{todo.todo}</span>
          )}

          <div>
            <span className="icon" onClick={() => !edit && !todo.isDone && setEdit(true)}>
              <AiFillEdit />
            </span>
            <span className="icon" onClick={() => handleDelete(todo.id)}>
              <AiFillDelete />
            </span>
            <span className="icon" onClick={() => handleDone(todo.id)}>
              <MdDone />
            </span>
          </div>
        </form>
      )}
    </Draggable>
  );
};

export default SingleTodo;
