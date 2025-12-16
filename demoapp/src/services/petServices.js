const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getAllPets = async () => {
  const response = await fetch(`${API_BASE_URL}/pet/pets`, {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch pets");
  }

  return response.json();
};