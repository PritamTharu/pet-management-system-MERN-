import { useState } from "react";
import { addPet } from "../../services/adminService";
function AddPet() {
    const [form, setForm] = useState({
        name: "",
        type: "Dog",
        age: "",
        breed: "",
        description: "",
        image: "",
    });
    const handleSubmit = async () => {
        await addPet(form);
        alert("Pet added!");
    };
    return (
        <div>
            <h2>Add Pet</h2>

            <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
            <select onChange={e => setForm({ ...form, type: e.target.value })}>
                <option>Dog</option>
                <option>Cat</option>
                <option>Other</option>
            </select>
            <input placeholder="Age" onChange={e => setForm({ ...form, age: e.target.value })} />
            <input placeholder="Breed" onChange={e => setForm({ ...form, breed: e.target.value })} />
            <input placeholder="Image URL" onChange={e => setForm({ ...form, image: e.target.value })} />

            <button onClick={handleSubmit}>Add Pet</button>
        </div>
    );
}

export default AddPet;
