const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("ecours_token");

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: options.method || "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch (err) {
    throw new Error(
      `Network error: could not reach API at ${API_URL} — ${err.message}`,
    );
  }

  // attempt to parse JSON, but fall back to a generic error message
  let data;
  try {
    data = await response.json();
  } catch (err) {
    if (!response.ok) {
      throw new Error(
        `Server error: ${response.status} ${response.statusText}`,
      );
    }
    // If response is ok but not JSON, return empty
    return null;
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        `Request failed: ${response.status} ${response.statusText}`,
    );
  }

  return data;
}
