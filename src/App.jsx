
import './App.css'
import Preferences from './components/Preferences'
import TodoList from './components/TodoList'

function App() {
 

  return (
    <>
      <div className='flex flex-col justify-center items-center min-h-screen dark:bg-gray-800 dark:text-white bg-gray-100 text-gray-900'>
       <div>
        <TodoList/>
        <Preferences/>
       </div>
      </div>
     
    </>
  )
}

export default App
