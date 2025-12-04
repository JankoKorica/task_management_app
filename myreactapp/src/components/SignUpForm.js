import {useState} from "react";
import {useRef} from "react";

function SignUpForm({redirect, redirectSignUp}){

    const [alertBox, setAlertBox] = useState("");
    const inUsernameSignUp = useRef();
    const inPasswordSignUp = useRef();
    const inPasswordRepeat = useRef();

    const handleSignUp = () => {
        if(inPasswordSignUp.current.value !== inPasswordRepeat.current.value){
            setAlertBox("Passwords not matching!")
            return;
        }

        if (
            inUsernameSignUp.current.value.trim() === "" ||
            inPasswordSignUp.current.value.trim() === "" ||
            inPasswordRepeat.current.value.trim() === ""
        ){

        }


        fetch("http://localhost:8080/todo/auth/register",{
            method: "POST",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({
                username: inUsernameSignUp.current.value,
                password: inPasswordSignUp.current.value
            }),
            credentials: "include"
        }).then(res => {
            if (!res.ok)
                setAlertBox("Username taken");
            else
                redirectSignUp();

        }).catch(err => setAlertBox(err.message));
    }


    return(
        <>
            <div>
                <button onClick={redirect} type={"button"}>Back</button>
            </div>
            <form className={"wrapper"}>
                <div className={"form"}>
                    <label htmlFor={"in-username"}>Username</label>
                    <input className={"input"} ref={inUsernameSignUp} type={"text"} placeholder={"Username"} id={"in-username"}/>
                    <label htmlFor={"in-password"}>Password</label>
                    <input className={"input"} ref={inPasswordSignUp} type={"password"} placeholder={"Password"} id={"in-password"}/>
                    <label htmlFor={"in-password-repeat"}>Repeat password</label>
                    <input className={"input"} ref={inPasswordRepeat} type={"password"} placeholder={"Repeat Password"} id={"in-password-repeat"}/>
                    <p style={{color: "red"}}>{alertBox}</p>
                    <button className={"login-btn"} type={"button"} onClick={handleSignUp}>SignUp</button>
                </div>
            </form>
        </>
    )
}

export default SignUpForm;