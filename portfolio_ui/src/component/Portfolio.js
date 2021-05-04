import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { Baseurl } from '../configure'
import '../style/portfolio.css'
function Portfolio() {
    const { id } = useParams()
    const [state, setState] = useState(null)

    useEffect(() => {
        axios.get(Baseurl + 'portfolio/' + id)
            .then((res) => {
                setState(res.data)
            })
            .catch((err) => {
                alert(err.message)
            })
    }, [])
    console.log(state)

    function Time(value) {
        const monthstr = ['Januray', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
        let date = new Date(value)
        let month = date.getMonth()
        let year = date.getFullYear()
        return monthstr[month] + " " + year
    }

    return (
        <div>
            {state && <div>
                <div>{state.data.fullname}</div>
                <div>{state.data.current_status}</div>
                <div>
                    {state.data.email}
                    {state.data.phone}
                    {state.data.location}
                    {state.data.social_link.map((item) => <div><b>{item.site_name}</b>:{item.site_link}</div>)}
                </div>
                {state.data.objective && <div><div className="underline">
                    <h3>Objective</h3>
                </div>
                    <div>{state.data.objective}</div></div>}
                <div className="underline">
                    <h3>Education</h3>
                </div>
                <div>
                    {state.data.education.map((item) => <div>
                        <div>
                            {item.degree_name}
                        </div>
                        <div>{item.college_name}</div>
                        <div>{item.location}</div>
                        <div>{Time(item.start_session)}-{Time(item.end_session)}</div>
                        <div>{item.marking_scheme}:{item.mark}</div>
                    </div>)}
                </div>
                <div className="underline">
                    <h3>Techincal Skill</h3>
                </div>
                <div>
                    {state.data.techincal_skill.map((item) => <div>
                        <div><b>{item.name}</b></div>
                        <div>{item.skills}</div></div>)}
                </div>
                {state.data.internship && <div>
                    <div className="underline">
                        <h3>Internship</h3>
                    </div>
                    <div>
                        {state.data.internship.map((item) => <div>
                            <div>
                                {item.post}
                            </div>
                            <div>{item.company_name}</div>
                            <div>{Time(item.start_period)}-{Time(item.end_period)}</div>
                            <div>{item.description.map((point) => <ul><li>{point.point}</li></ul>)}</div>
                        </div>)}
                    </div>
                </div>}

                {state.data.projects && <div>
                    <div className="underline">
                        <h3>Projects</h3>
                    </div>
                    {state.data.projects.map((item) => <div>
                        <div>
                            {item.name}
                        </div>
                        {item.special_ && <div>{item.special_}</div>}
                        <div>{Time(item.start_duration)}-{Time(item.end_duration)}</div>
                        <div>{item.description.map((point) => <ul><li>{point.point}</li></ul>)}</div>
                    </div>)}
                </div>}
                {state.data.publications && <div>
                    <div className="underline">
                        <h3>Publications</h3>
                    </div>
                    {state.data.publications.map((item) => <div>
                        <div>
                            {item.paper_title}
                        </div>
                        <div>{item.paper_publication}</div>
                        {item.paper_link && <div>{item.paper_link}</div>}
                    </div>)}
                </div>}
            </div>}
        </div >
    )
}

export default Portfolio
