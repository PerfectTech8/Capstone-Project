const BASE_URL =
  import.meta.env.VITE_ENV === "local"
    ? "https://cors-anywhere.herokuapp.com/https://api.deezer.com"
    : "https://api.deezer.com";

export const searchTracks = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
    //just added this new line below on 18/12
    if (!response.ok) {
  throw new Error(`HTTP error! status: ${response.status}`);
}


    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching tracks:", error);
    return [];
  }
};
