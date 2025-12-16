import { useEffect, useState } from "react";
import { getAllPets } from "../../services/petServices.js";
import applyForAdoption from '../../services/adoptionService.js'
import "./Dashboard.css";

function Dashboard() {
    const [pets, setPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [bookingPetId, setBookingPetId] = useState(null);

    useEffect(() => {
        const fetchPets = async () => {
            try {
                const data = await getAllPets();
                setPets(data);
            } catch (err) {
                console.error("Failed to load pets", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPets();
    }, []);

    const handleBookPet = async (petId) => {
        try {
            setBookingPetId(petId);
            await applyForAdoption(petId);
            alert("Adoption request submitted!");
        } catch (err) {
            alert(err.message);
        } finally {
            setBookingPetId(null);
        }
    };

    if (loading) return <p>Loading pets...</p>;

    return (
        <div className="dashboard">
            <div className="pet-list">
                {pets.map(pet => (
                    <div key={pet._id} className="pet-card">
                        <img src={pet.image} alt={pet.name} />
                        <div className="pet-info">
                            <h3>{pet.name}</h3>
                            <p>Type: {pet.type}</p>
                            <p>Age: {pet.age || "N/A"}</p>
                            <p>Breed: {pet.breed || "N/A"}</p>
                            <span className={`status ${pet.status}`}>   
                                {pet.status}
                            </span>
                            <button className="adopt-btn" disabled={bookingPetId === pet._id || pet.status !== "Available"} onClick={() => handleBookPet(pet._id)}>
                                {bookingPetId === pet._id ? "Booking..." : "Apply for Adoption"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Dashboard;
