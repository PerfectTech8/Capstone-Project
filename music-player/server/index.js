import express from "express";
import cors from "cors";

// Node 18+ has fetch built-in.
// If using Node <18, uncomment the line below:
// import fetch from "node-fetch";

const app = express();
app.use(cors());

// Deezer search route (robust & safe)
app.get("/api/search", async (req, res) => {
  const { q } = req.query;

  // 1️⃣ Guard clause
  if (!q) {
    return res.status(400).json({ error: "Missing search query" });
  }

  try {
    // 2️⃣ Fetch Deezer API
    const response = await fetch(
      `https://api.deezer.com/search?q=${encodeURIComponent(q)}&output=json`
    );

    // 3️⃣ Read response as text first
    const text = await response.text();

    let data;
    try {
      // 4️⃣ Parse JSON safely
      data = JSON.parse(text);
    } catch (parseError) {
      console.error("Deezer returned invalid JSON:", text);
      return res.status(502).json({
        error: "Deezer returned invalid JSON or blocked the request",
      });
    }

    // 5️⃣ Send data to frontend
    res.status(200).json(data);

  } catch (error) {
    console.error("Failed to fetch Deezer API:", error.message);
    res.status(500).json({ error: "Failed to fetch tracks from Deezer" });
  }
});

// Backend port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});








// import express from "express";
// import cors from "cors";

// // Node 18+ has fetch built-in. 
// // If using Node <18, uncomment the line below:
// // import fetch from "node-fetch";

// const app = express();
// app.use(cors());

// // Deezer search route (robust & safe)
// app.get("/api/search", async (req, res) => {
//   const { q } = req.query;

//   // Guard clause: make sure query exists
//   if (!q) {
//     return res.status(400).json({ error: "Missing search query" });
//   }

//   try {
//     // Fetch Deezer API
//     const response = await fetch(
//       `https://api.deezer.com/search?q=${encodeURIComponent(q)}&output=json`
//     );

//     // Read as text first (prevents crash if Deezer returns HTML)
//     const text = await response.text();

//     let data;
//     try {
//       // Try parsing JSON safely
//       data = JSON.parse(text);
//     } catch (parseError) {
//       console.error("Failed to parse Deezer response:", text);
//       return res.status(502).json({ error: "Deezer returned invalid JSON" });
//     }

//     // Send Deezer data to frontend
//     res.status(200).json(data);
//   } catch (error) {
//     console.error("Deezer API fetch failed:", error.message);
//     res.status(500).json({ error: "Failed to fetch tracks from Deezer" });
//   }
// });

// // Backend port
// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`API server running on http://localhost:${PORT}`);
// });








// import express from "express";
// import cors from "cors";

// const app = express();
// app.use(cors());

// // ✅ Deezer search route (safe version)
// app.get("/api/search", async (req, res) => {
//   const { q } = req.query;

//   // 1️⃣ Guard clause
//   if (!q) {
//     return res.status(400).json({ error: "Missing search query" });
//   }

//   try {
//     const response = await fetch(
//       `https://api.deezer.com/search?q=${encodeURIComponent(q)}&output=json`
//     );

//     // 2️⃣ Read as TEXT (important)
//     const text = await response.text();

//     let data;
//     try {
//       // 3️⃣ Parse JSON safely
//       data = JSON.parse(text);
//     } catch {
//       throw new Error("Deezer returned non-JSON response");
//     }

//     // 4️⃣ Send Deezer data to frontend
//     res.status(200).json(data);
//   } catch (error) {
//     console.error("Deezer API failed:", error.message);

//     res.status(500).json({
//       error: "Deezer API blocked the request",
//     });
//   }
// });

// // ✅ Backend port
// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`API server running on http://localhost:${PORT}`);
// });











// import express from "express";
// import cors from "cors";

// const app = express();
// app.use(cors());

// // ✅ Deezer search route
// app.get("/api/search", async (req, res) => {
//   const { q } = req.query;

//   // 1️⃣ Guard clause (prevents crashes)
//   if (!q) {
//     return res.status(400).json({ error: "Missing search query" });
//   }

//   try {
//     // 2️⃣ Use Node's built-in fetch (Node 18+)
//     const response = await fetch(
//       `https://api.deezer.com/search?q=${encodeURIComponent(q)}`
//     );

//     // 3️⃣ Handle Deezer errors explicitly
//     if (!response.ok) {
//       throw new Error(`Deezer error: ${response.status}`);
//     }

//     const data = await response.json();

//     // 4️⃣ Send Deezer data to frontend
//     res.status(200).json(data);
//   } catch (error) {
//     console.error("Deezer API failed:", error.message);

//     res.status(500).json({
//       error: "Failed to fetch tracks from Deezer",
//     });
//   }
// });

// // 5️⃣ Use a clear backend port
// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`API server running on http://localhost:${PORT}`);
// });










// import express from "express";
// import fetch from "node-fetch";
// import cors from "cors";

// const app = express();
// app.use(cors());

// app.get("/api/search", async (req, res) => {
//   const { q } = req.query;

//   try {
//     const response = await fetch(
//       `https://api.deezer.com/search?q=${encodeURIComponent(q)}`
//     );
//     const data = await response.json();
//     res.json(data);
//   } catch {
//     res.status(500).json({ error: "Deezer fetch failed" });
//   }
// });

// app.listen(3000, () => {
//   console.log("API server running on http://localhost:3000");
// });