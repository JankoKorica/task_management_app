import {useState} from "react";
import {AiOutlineMenu} from "react-icons/ai";

function NavBar({logout}){
    const [nav, setNav] = useState(false);

    const switchNav = () =>{
        setNav(!nav);
    }

    return(
        <div>
            <div className={"nav-trigger"} onClick={switchNav}>
                <AiOutlineMenu/>
                { nav &&
                    <div onClick={logout} className={"logout"} style={{width: "100%", display: "flex", justifyContent: "center", marginTop: "3px"}}>
                        LogOut
                    </div>
                }
            </div>
        </div>
    )
}

export default NavBar;