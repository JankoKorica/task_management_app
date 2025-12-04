import ListItem from "./ListItem";
import {useEffect, useRef, useState} from "react";
import NavBar from "./NavBar";

function TodoList({logout}){

    const [list, setList] = useState([]);
    const myElement = useRef();

    useEffect(() => {
        fetch("http://localhost:8080/todo/get",{credentials: "include"})
            .then(res => res.json())
            .then(data =>{
                setList(data.map(el => {return {key: el.id, value: el.value}}))
            })
            .catch(err => logout())

    },[])

    const search = () => {

        fetch("http://localhost:8080/todo/new",{
            method: "POST",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({
                value: myElement.current.value
            }),
            credentials: "include"
        })
            .then(res => res.json())
            .then(data =>{
                setList([...list, {key: data.id, value: myElement.current.value}]);
                myElement.current.value = "";
                myElement.current.focus();
            }).catch(err => logout())

    }

    const keyPress = (ev) =>{
        if(ev.key === "Enter")
            search();
    }

    const remove = (e) =>{
        fetch("http://localhost:8080/todo/deleteall",{method: "delete", credentials: "include"})
            .then(res => {
                if (res.ok)
                    setList([])
                else
                    alert("Could not delete.\nTry again.")
            })
            .catch(err => logout())
    }

    const deleteElement = (key) =>{
        fetch("http://localhost:8080/todo/delete/" + key,{method: "DELETE", credentials: "include"} )
            .then(res =>{
                if (!res.ok)
                    logout()
                setList(list.filter(el => el.key !== key))
            })
    }

    return(
        <>
            <NavBar logout={logout}/>
            <div className={"wrapper"}>
                <div className={"form"}>
                    <input className={"input"} type={"text"} ref={myElement} placeholder={"Add todo"} onKeyDown={keyPress}/>
                    <div className={"btn-container"}>
                        <div className={"btn-holder"}>
                            <button className={"btn-add"} onClick={search}>Add</button>
                        </div>
                        <div className={"btn-holder"}>
                            <button className={"btn-remove"} onClick={remove}>Clear all</button>
                        </div>
                    </div>
                </div>
                <ul>{list.map(data => <ListItem key={data.key} data={data.value} deleteItem={() => deleteElement(data.key)}/>)}</ul>
            </div>
        </>
    );
}

export default TodoList;