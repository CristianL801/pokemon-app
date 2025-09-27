import React, { useState, useEffect } from "react";

function App() {
  const [pokemones, setPokemones] = useState([]);

  useEffect(() => {
    // Generar 3 IDs aleatorias
    const numeros = Array.from({ length: 3 }, () =>
      Math.floor(Math.random() * 1001) + 1
    );

    // Pedir los 3 Pokémon en paralelo
    Promise.all(
      numeros.map((num) =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${num}`).then((res) =>
          res.json()
        )
      )
    )
      .then((data) => setPokemones(data))
      .catch((error) => console.error("Error al cargar:", error));
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#000", // Fondo negro
        color: "#fff", // Texto blanco por defecto
        minHeight: "100vh",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1>Pokémons al Azar</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {pokemones.map((poke) => (
          <div
            key={poke.id}
            style={{
              backgroundColor: "#fff", // Carta blanca
              color: "#000", 
              borderRadius: "10px",
              padding: "15px",
              width: "180px",
              boxShadow: "0 4px 8px rgba(255,255,255,0.2)",
            }}
          >
            <h3 style={{ textTransform: "capitalize" }}>
              #{poke.id} {poke.name}
            </h3>
            <img
              src={poke.sprites.front_default}
              alt={poke.name}
              width="120"
              height="120"
            />
            <p>
              <strong>Tipo:</strong>{" "}
              {poke.types.map((t) => t.type.name).join(", ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
