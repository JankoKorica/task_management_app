import {useRef, useState} from "react";
import SignUpForm from "./SignUpForm";

function LoginForm(props){

    const [alertBox, setAlertBox] = useState("");
    const [signUp, setSignUp] = useState(false);
    const inUsername = useRef();
    const inPassword = useRef();

    const authenticate = () =>{

        fetch("http://localhost:8080/todo/auth/authenticate",{
            method: "POST",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({
                username: inUsername.current.value,
                password: inPassword.current.value
            }),
            credentials: "include"
        }).then(res =>{
            if (res.ok){
                props.auth()
            }
            else{
                setAlertBox("Invalid credentials");
            }
        })

    }

    const redirectSignUp = () =>{
        setSignUp(true);
    }

    const regirectLogIn = () =>{
        setSignUp(false);
    }

    return(
        <>
            {signUp ? <SignUpForm redirect={regirectLogIn} redirectSignUp={props.auth}/> :
            <form className={"wrapper"}>
                <div className={"form"}>
                    <label htmlFor={"in-username"}>Username</label>
                    <input className={"input"} ref={inUsername} type={"text"} placeholder={"Username"} id={"in-username"}/>
                    <label htmlFor={"in-password"}>Password</label>
                    <input className={"input"} ref={inPassword} type={"password"} placeholder={"Password"} id={"in-password"}/>
                    <p style={{color: "red"}}>{alertBox}</p>
                    <div style={{
                        display: "flex",
                        flexDirection: "row"
                    }}>
                        <button className={"login-btn"} onClick={authenticate} type={"button"}>LogIn</button>
                        <button className={"login-btn"} onClick={() => redirectSignUp()}>SignUp</button>
                    </div>
                </div>
            </form>}
        </>
    )
}

export default LoginForm;