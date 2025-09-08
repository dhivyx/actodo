
function AddToDoForm(props) {

const todo= props.todo
const handlechange=props.handlechange
const handleadd=props.handleadd

    return (
        <>
            {/* Manage-Activity Input Box */}
            <div className="flex flex-col gap-3">
                <h1 className="font-medium text-2xl">Manage Activities</h1>

                <div>
                    <input type="text" placeholder="Next Activity?" value={todo} onChange={handlechange} className="border border-black p-1 bg-transparent"></input>
                    <button onClick={handleadd} className="bg-black border border-black text-white p-1 ">Add</button>
                    {/* Here in the button border is added because, it gives equal space as in inputbox wher border makes extra space */}
                </div>

            </div>
        </>
    )
}

export default AddToDoForm
