export const searchTracks = async (query) => {
  try {
    const response = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(
        query
      )}&media=music&entity=song&limit=25`
    );

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("iTunes API error:", error);
    return [];
  }
};



// export const searchTracks = async (query) => {
//   if (!query) return [];

//   try {
//     // Call YOUR backend, not Deezer directly
//     const response = await fetch(
//       `/api/search?q=${encodeURIComponent(query)}`
//     );

//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }

//     const data = await response.json();

//     // Deezer returns { data: [...] }
//     return data.data;
//   } catch (error) {
//     console.error("Error fetching tracks:", error);
//     return [];
//   }
// };










// const BASE_URL =
//   import.meta.env.VITE_ENV === "local"
//     ? "https://cors-anywhere.herokuapp.com/https://api.deezer.com"
//     : "https://api.deezer.com";

// export const searchTracks = async (query) => {
//   try {
//     const response = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
//     //just added this new line below on 18/12
//     if (!response.ok) {
//   throw new Error(`HTTP error! status: ${response.status}`);
// }


//     const data = await response.json();
//     return data.data;
//   } catch (error) {
//     console.error("Error fetching tracks:", error);
//     return [];
//   }
// };
