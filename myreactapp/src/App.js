import './App.css';
import {useEffect, useState} from "react";
import TodoList from "./components/TodoList";
import LoginForm from "./components/LoginForm";

function App() {
    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {

    })

    const authenticate = () =>{
        setAuthenticated(true);
    }

    const logout = () => {
        fetch("http://localhost:8080/todo/auth/logout",{credentials: "include"})
            .then(res => {
                setAuthenticated(false);
            })
    }

  return (
      <>
          {authenticated ? <TodoList logout={logout}/> : <LoginForm auth={authenticate}/>}
      </>
  );
}

export default App;
