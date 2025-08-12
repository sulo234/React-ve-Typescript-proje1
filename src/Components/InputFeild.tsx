import React, { useRef } from 'react';
import "./styles.css";

interface props{
  todo:string;
  setTodo:React.Dispatch<React.SetStateAction<string>>;
  handleAdd:(e:React.FormEvent)=>void;
}


const InputFeild:React.FC<props>= ({todo,setTodo,handleAdd}) => {
  const inputref = useRef<HTMLInputElement>(null);

  return( 
      
      <form className="input" onSubmit={(e)=> {
        handleAdd(e)
        inputref.current?.blur();
        }}>
      <input 
      ref={inputref}
      
      type="input"
      value={todo}
      onChange={(e)=>setTodo(e.target.value)}
      
      placeholder='Enter a task' 
      className='input__box'/>
  <button className='input_submit' type='submit'>GO    </button>
      </form>
  )
};

export default InputFeild;
