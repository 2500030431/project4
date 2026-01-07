import { Link, useLocation } from "react-router-dom"
import "../components/styles.css"


function About() {
    const location = useLocation();
    return (
        <>
            <div className="head">
                <Link to="/">Main</Link>
                <Link to="/home">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/Contact">Contact</Link>
                <input type="text" placeholder="msg to destination page" name="textMsg"></input>
                <br></br>
                <h1>This is the about page u know!!!!</h1>
                <p>I'm belongs to --- CSE{location.state?.course}</p>
            </div>
        </>
    )
}

export default About