import React from "react";
import "./App.css";

function App() {
  // Example photo names in public folder: photo1.jpg, photo2.jpg, photo3.jpg
  const photos = ["2.jpeg", "erer.jpeg", "tre.jpeg", "okay.jpeg"];

  return (
    <div className="app">
      <header>
        <h1>Prototype Preview</h1>
      </header>

      <main>
        <h2>Offline Web app</h2>
        <div className="gallery">
          {photos.map((photo, index) => (
            <div className="card" key={index}>
              <img src={`/${photo}`} alt={`Gallery ${index}`} />
              <p>Photo {index + 1}</p>
            </div>
          ))}
        </div>
      </main>

      <footer>
        <p>Offline Mode Active</p>
      </footer>
    </div>
  );
}

export default App;
