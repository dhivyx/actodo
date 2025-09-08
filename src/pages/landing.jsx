import Header from "../components/header"
import Card from "../components/card"
import Todolist from "../components/todocontainer";
import { useLocation } from "react-router-dom"

function Landing() {

    const data = useLocation()

    return (
        <>
            <div className="bg-black p-16">
                <div className="bg-[#EFEFEF] p-10 border rounded-md" >

                    {/* Header */}
                    <Header name={data.state.uname}/>

                    {/* Card */}
                    <div className="flex justify-between gap-7 my-5 flex-wrap">
                        <Card bgcolor={"#8272DA"} title={"23°"} subtitle={"chennai"} />
                        <Card bgcolor={"#FD6663"} title={"20 August"} subtitle={"Time"}></Card >
                        <Card bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"}></Card >
                    </div>

                    {/* To Do List */}
                    <div>
                        <Todolist></Todolist>
                    </div>


                </div>
            </div >
        </>
    )
}

export default Landing