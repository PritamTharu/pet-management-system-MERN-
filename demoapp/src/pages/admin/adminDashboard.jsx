import { useEffect, useState } from "react";
import { getAdoptions, updateAdoptionStatus } from "../../services/adminService";

function AdminDashboard() {
    const [requests, setRequests] = useState([]);
    useEffect(() => {
        getAdoptions().then(setRequests);
    }, []);

    const handleAction = async (id, status) => {
        await updateAdoptionStatus(id, status);
        setRequests(prev =>
            prev.map(r =>
                r._id === id ? { ...r, status } : r
            )
        );
    };
    return (
        <div>
            <h2>Adoption Requests</h2>
            {requests.map(req => (
                <div key={req._id}>
                    <p>
                        {req.user.email} → {req.pet.name}
                    </p>
                    <p>Status: {req.status}</p>

                    {req.status === "Pending" && (
                        <>
                            <button onClick={() => handleAction(req._id, "Approved")}>
                                Approve
                            </button>
                            <button onClick={() => handleAction(req._id, "Rejected")}>
                                Reject
                            </button>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}

export default AdminDashboard;
