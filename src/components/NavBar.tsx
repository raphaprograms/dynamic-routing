import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function NavBar() {
    const { isAuthenticated, logout } = useContext(AuthContext);

    return(
        <nav>
            <div>
                <NavLink
                    to='/'
                    style={({isActive}) => ({ color: isActive ? "blue" : "black" })}
                >   Home
                </NavLink>
                <NavLink
                    to='/blog'
                    style={({isActive}) => ({ color: isActive ? "blue" : "black" })}
                >   Blog Posts
                </NavLink>
            </div>
            <div>
        {isAuthenticated === false ? (
            <NavLink
                to='/login'
                style={({isActive}) => ({ color: isActive ? "blue" : "black" })}
            >   Log In
            </NavLink> ) : (
                <>
                    <button onClick={() => logout()}>Logout</button>
                    <NavLink
                        to='/admin'
                        style={({isActive}) => ({ color: isActive ? "blue" : "black" })}
                    >   Admin Page
                    </NavLink>
                </>
            )}
            </div>
        </nav>
    )
}

export default NavBar;