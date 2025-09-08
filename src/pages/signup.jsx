import { Link } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Signup(props) {

    const navigate = useNavigate()
    const uname = props.uname
    const setUname = props.setUname

    const [name, setName] = useState("")
    const [pass, setPass] = useState("")


    const handleUname = (evt) => {
        setName(evt.target.value)
    }

    const handlePass = (evt) => {
        setPass(evt.target.value)
    }

    const handleSign = (e) => {
        e.preventDefault()
        setUname([...uname, { Username: name, Password: pass }])
        console.log("Saved")
        navigate("/")

    }


    return (
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 rounded-md">
                <h1 className="font-medium text-2xl">Hey Hi</h1>
                <p>You can Signup here :)</p>

                <div className=" flex flex-col gap-2 my-2">
                    <input onChange={handleUname} type="text" className="w-52 border border-black  bg-transparent p-1 rounded-md" placeholder="username"></input>
                    <input onChange={handlePass} type="text" className="w-52 border border-black  bg-transparent p-1 rounded-md" placeholder="password"></input>
                    <input type="text" className="w-52 border border-black  bg-transparent p-1 rounded-md" placeholder="confirm password"></input>

                    <button onClick={handleSign} className="bg-[#FCA201] w-24 p-1 rounded-md">Sign Up</button>

                    <p>Registered User? <Link className="underline" to="/">Login</Link></p>
                </div>

            </div>

        </div>
    )
}



export default Signup