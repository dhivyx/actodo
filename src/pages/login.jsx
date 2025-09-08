
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";



function Login(props) {

    const navigate = useNavigate()
    const uname = props.uname


    const [name, setName] = useState("")
    const [pass, setPass] = useState("")
    const [ruser, setRuser] = useState(true)


    const handleUname = (evt) => {
        setName(evt.target.value)
    }

    const handlePass = (evt) => {
        setPass(evt.target.value)
    }


    const handleLogin = () => {

        var nouserfound = false

        console.log(uname)
        uname.forEach(function (item) {
            if (item.Username === name && item.Password === pass) {
                console.log("Login success")
                nouserfound = true
                navigate("/landing", { state: { uname: name } })
            }
        })
        if (nouserfound === false) {
            console.log("Login failed")
            setRuser(false)

        }

    }


    return (
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 rounded-md">
                <h1 className="font-medium text-2xl">Hey Hi </h1>
                {ruser ? <p>I help you to manage activities after you login</p> : <p className="text-red-500">Please sign up before you Login</p>}


                <div className=" flex flex-col gap-2 my-2">
                    <input onChange={handleUname} className="w-52 border border-black p-1 bg-transparent rounded-md" type="text" placeholder="username"></input>
                    <input onChange={handlePass} className="w-52  border border-black p-1 bg-transparent  rounded-md" type="text" placeholder="password"></input>
                </div>

                <button className="bg-purple-500 px-4 py-1 my-2 rounded" onClick={handleLogin}>Login</button>
                <p>Don't have an account?<Link className=" underline" to={"/signup"}> Sign Up</Link></p>
            </div>

        </div>
    )
}

export default Login