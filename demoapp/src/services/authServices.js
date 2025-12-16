const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const registerUser = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/user/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }
  return data;
};

export const loginUser = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/user/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }
  return data;
};

export const isToken = async () => {
  const response = await fetch(`${API_BASE_URL}/user/verifytoken`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Not logged in");
  }
  return response;
};

export const forgotPassword = async (email) => {
  const response = await fetch(`${API_BASE_URL}/user/forgot-password`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Error Occured");
  }
  return response;
}

export const logoutUser = async () => {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/user/logout`,
    {
      method: "POST",
      credentials: "include",
    }
  );
  if (!response.ok) {
    throw new Error("Logout failed", response);
  }
};
