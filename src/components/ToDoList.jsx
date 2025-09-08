
import ToDoItem from "./ToDoItem"


function ToDoList(props) {

    const list = props.list
    const handleDelete = props.handleDelete
  

    return (

        < div className="bg-purple-300 rounded p-2 flex-grow " >



            {/* List of Activity */}
            <h1 className="font-medium text-2xl my-2 p-1">Today's Activity</h1>
            {list.length === 0 ? <p>You haven't added yet</p> : ""}

            {
                list.map(function (item, index) {
                    return (
                        <ToDoItem item={item} index={index} handleDelete={handleDelete}></ToDoItem>
                    )
                })
            }

        </div >

    )
}

export default ToDoList