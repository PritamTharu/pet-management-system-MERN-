const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const applyForAdoption = async (petId) => {  
  const response = await fetch(
    `${API_BASE_URL}/adoption/adopt/${petId}`,
    {
      method: "POST",
      credentials: "include",
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to apply");
  }
  return data;
};

export default applyForAdoption