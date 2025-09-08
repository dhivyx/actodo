
function ToDoItem(props) {

    const handleDelete = props.handleDelete
   

    return (
        <div className="flex justify-between">
            <p className="px-1">{props.index + 1}. {props.item}</p>
            <button onClick={() => handleDelete(props.index)}>Delete</button>
        </div>
    )
}

export default ToDoItem