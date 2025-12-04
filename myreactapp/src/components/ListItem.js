
function ListItem({data, deleteItem}){

    if (data.trim() === "")
        return null;

    return(
        <li className={"list-item"}>
            <div>{data}</div>
            <button className={"btn-remove-one"} onClick={deleteItem}><img src={require("../delete.png")} alt={"No image"}/></button>
        </li>
    )
}

export default ListItem;