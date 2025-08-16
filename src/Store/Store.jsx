 export const globalState = {
    todos : [],
    text : '',

 }

export const reducer = (state, action) => {
    switch (action.type) {
        case 'changeText' : return {
            ...state, 
            text : action.payload
        }

        case 'add' : 
        return {
            ...state, 
            todos : [...state.todos, 
     {id : Date.now(), 
     title : state.text, 
     isDone : false, 
     isChange : false}
    ],
    text : ''
        }

        case 'done' : 
        return {
            ...state, 
            todos : state.todos.map (todo =>
                todo.id == action.payload ? {...todo, isDone: !todo.isDone} : todo
            ),
        }

        case 'delete' : 
        return {
            ...state,
            todos: state.todos.filter((todo) => todo.id !== action.payload),
        }

        default : 
        return state
    }
}