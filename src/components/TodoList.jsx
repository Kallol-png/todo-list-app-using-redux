import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, toggleTodo } from '../redux/features/todos/todoSlice'
import { removeTodo } from '../redux/features/todos/todoSlice'

const TodoList = () => {
  const todos = useSelector((state)=>state.todos)
  const dispatch = useDispatch()
  const[text, setText] = useState("")
  // console.log(text);
  const handleAddTask =()=>{
    if(text.trim()){
      dispatch(addTodo(text))
      setText("")
    }

  }
  
  
  return (
    <div className='flex flex-col items-center space-y-4'>
        <h2 className='text-xl font-bold'>Todo List App</h2>
        <div className='flex space-x-2'>
            <input onChange={(e)=>setText(e.target.value)} value={text} type="text" placeholder='Add a todo' className='px-4 py-2 border border-gray-300 rounded bg-white placeholder:text-black' />
            <button onClick={handleAddTask} className='px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600'>Add</button>
        </div>
        <div>
            <ul className='w-full max-w-md'>
              {
                todos.length>0 ? (
                  todos.map((todo)=>(
                     <li key={todo.id} className={`flex justify-start items-center px-4 py-2 border-b border-gray-300 space-x-4`}>
                     <span className={`${todo.completed? 'line-through text-gray-600':''}`} onClick={()=>dispatch(toggleTodo((todo.id)))}>{todo.text}</span>
                     <button onClick={()=>dispatch(removeTodo(todo.id))} className='text-red-500 hover:underline'>Remove</button>
                     </li>
                  ))
                ):(<li>No task found!</li>)
              }
            </ul>
        </div>
    </div>
  )
}

export default TodoList