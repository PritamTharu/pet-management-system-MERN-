const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const addPet = async (petData) => {
    const res = await fetch(`${API_BASE_URL}/admin/pets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(petData),
    });
    if (!res.ok) throw new Error("Failed to add pet");
    return res.json();
};

export const getAdoptions = async () => {
    const res = await fetch(`${API_BASE_URL}/admin/adoptions`, {
        credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to load adoptions");
    return res.json();
};

export const updateAdoptionStatus = async (id, status) => {
    const res = await fetch(`${API_BASE_URL}/admin/adoptions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error("Failed to update status");
};
