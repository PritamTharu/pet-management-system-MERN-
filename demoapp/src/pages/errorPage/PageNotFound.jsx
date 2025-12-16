import React from 'react';
import { useNavigate } from 'react-router-dom';

const PageNotFound = () => {
    const navigate = useNavigate();
    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>404 Error</h1>
            <p>The page you are looking for does not exist.</p>

            <p style={{cursor: 'pointer', color: 'blue'}}>
                Back to
                <span onClick={() => navigate("/dashboard")}> Dashboard</span>
            </p>

        </div>
    );
};

export default PageNotFound;
