const BASE_URL =
  import.meta.env.VITE_ENV === "local"
    ? "https://cors-anywhere.herokuapp.com/https://api.deezer.com"
    : "https://api.deezer.com";

export const searchTracks = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching tracks:", error);
    return [];
  }
};
