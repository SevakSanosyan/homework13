import './App.css'
import { useReducer } from 'react'
import { globalState, reducer } from './Store/Store'
function App() {
let [state, dispatch] =  useReducer(reducer, globalState)
 
console.log(state);

return (
    <>
     <input value={state.text} onChange = {(e) => dispatch({type : 'changeText', payload : e.target.value })}/>
     <button onClick={() => dispatch({ type: 'add' })}>+</button>

  
     {state.todos
  .filter((todo) => todo.title.trim() !== '')
  .map((todo) => (
    <div>
      <button onClick={() => dispatch({type : 'done', payload: todo.id})}>\/</button>
      <input value={todo.title} readOnly className='inputs' />
      <button onClick={() => dispatch({type : 'delete', payload: todo.id})}>X</button>
    </div>
  ))}

    </>
  )
}

export default App
