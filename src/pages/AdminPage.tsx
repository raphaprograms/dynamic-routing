import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


function AdminPage() {
    const { isAuthenticated } = useContext(AuthContext);

    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated === false) {
        return navigate('/login');
        }
    }, [isAuthenticated, navigate]);
    
    
    return (
        <>
            <h2>Welocome to the Admin Page</h2>
        </>
    );
}

export default AdminPage;