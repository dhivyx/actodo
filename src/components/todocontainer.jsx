import { useState } from "react";
import AddToDoForm from "./AddToDoForm";
import ToDoList from "./ToDoList";


function Todolist() {

    const [todo, setTodo] = useState("")
    const [list, setList] = useState([])


    const handleadd = (e) => { 
        e.preventDefault()
        setList([...list, todo])
        setTodo("")
    }

    const handlechange = (evt) => {
        setTodo(evt.target.value)    }

    const handleDelete = (deleteindex) => {
        var templist = list.filter((item, index) => index !== deleteindex) 
            setList(templist)

}



return (
    <div className="flex gap-6 justify-between flex-wrap">
        <AddToDoForm todo={todo} setTodo={setTodo} handleadd={handleadd} handlechange={handlechange} ></AddToDoForm >

        <ToDoList list={list} setList={setList} todo={todo} handleDelete={handleDelete}  > </ToDoList>


    </div>
)
}
export default Todolist
