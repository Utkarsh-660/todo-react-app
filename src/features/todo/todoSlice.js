
import { createSlice ,nanoid } from "@reduxjs/toolkit";
//nanoid is used to generate different ids
const initialState={
    todos:[{id:1,text:"Hello World"}]
}

export const todoSlice=createSlice({
name:'todo',
initialState,
reducers:{
addTodo:(state,action)=>{
const todo={
    id:nanoid(),
    text:action.payload
}
//ab state mai kaise laye bhi toh sirf todo bna hai
state.todos.push(todo)

},
removeTodo:(state,action)=>{
    state.todos=state.todos.filter((todo)=>todo.id!==action.payload)
},


}
})
//joh yeh reducer hai inse directly state change hogi toh yeh individually kaam aygei
//toh sbko export krna pdega
export const {addTodo,removeTodo,updateTodo}=todoSlice.actions
export default todoSlice.reducer