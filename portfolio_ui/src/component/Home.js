import React, { useState, useEffect } from 'react'
import { Baseurl } from "../configure"
import axios from "axios"
import "../style/home.css"
function Home() {
    const [state, setState] = useState(null)
    useEffect(() => {
        console.log(Baseurl)
        axios.get(Baseurl)
            .then((res) => {
                setState(res.data)
                console.log(res)
            })
            .catch((err) => {
                alert(err.message)
            })
    }, [])

    return (
        <div className="homepage">
            {state ? <div >{state.message}</div> : <div>Loading</div>}
        </div>
    )
}

export default Home
