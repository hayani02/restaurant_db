import React from "react";
import "./Menu.css";

function Menu() {
  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.name === product.name);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
  };

  return (
    <div className="menu-container">
      <h2 className="menu-title">Our Menu</h2>

      <div className="menu-grid">
        {/* Gemischtes Grill */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Gemischtes_Grill.png"
            alt="Gemischtes Grill"
            className="menu-image"
          />
          <h3>Gemischtes Grill</h3>
          <p className="price">12 €</p>
          <button
            onClick={() => addToCart({ name: "Gemischtes Grill", price: 12 })}
          >
            Add to Cart
          </button>
        </div>

        {/* Molokhia mit Reis */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Molokhia_mit_Reis.png"
            alt="Molokhia mit Reis"
            className="menu-image"
          />
          <h3>Molokhia mit Reis</h3>
          <p className="price">10 €</p>
          <button
            onClick={() => addToCart({ name: "Molokhia mit Reis", price: 10 })}
          >
            Add to Cart
          </button>
        </div>

        {/* Okra mit Reis */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Okra_mit_Reis.png"
            alt="Okra mit Reis"
            className="menu-image"
          />
          <h3>Okra mit Reis</h3>
          <p className="price">11 €</p>
          <button
            onClick={() => addToCart({ name: "Okra mit Reis", price: 11 })}
          >
            Add to Cart
          </button>
        </div>

        {/* Cola */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Cola.png"
            alt="Cola"
            className="menu-image"
          />
          <h3>Cola</h3>
          <p className="price">2 €</p>
          <button onClick={() => addToCart({ name: "Cola", price: 2 })}>
            Add to Cart
          </button>
        </div>

        {/* Ouzi */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Ouzi.png"
            alt="Ouzi"
            className="menu-image"
          />
          <h3>Ouzi</h3>
          <p className="price">15 €</p>
          <button onClick={() => addToCart({ name: "Ouzi", price: 15 })}>
            Add to Cart
          </button>
        </div>

        {/* Gefüllte Weinblätter */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Gefüllte_Weinblätter.png"
            alt="Gefüllte Weinblätter"
            className="menu-image"
          />
          <h3>Gefüllte Weinblätter</h3>
          <p className="price">9 €</p>
          <button
            onClick={() =>
              addToCart({ name: "Gefüllte Weinblätter", price: 9 })
            }
          >
            Add to Cart
          </button>
        </div>

        {/* Cordon Bleu */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Cordon_Bleu.png"
            alt="Cordon Bleu"
            className="menu-image"
          />
          <h3>Cordon Bleu</h3>
          <p className="price">14 €</p>
          <button onClick={() => addToCart({ name: "Cordon Bleu", price: 14 })}>
            Add to Cart
          </button>
        </div>

        {/* Shish Barak */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Shish_Barak.png"
            alt="Shish Barak"
            className="menu-image"
          />
          <h3>Shish Barak</h3>
          <p className="price">13 €</p>
          <button onClick={() => addToCart({ name: "Shish Barak", price: 13 })}>
            Add to Cart
          </button>
        </div>

        {/* Maghrebi */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Maghrebi.png"
            alt="Maghrebi"
            className="menu-image"
          />
          <h3>Maghrebi</h3>
          <p className="price">12 €</p>
          <button onClick={() => addToCart({ name: "Maghrebi", price: 12 })}>
            Add to Cart
          </button>
        </div>

        {/* Gegrilltes Hähnchen */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Gegrilltes_Hähnchen.png"
            alt="Gegrilltes Hähnchen"
            className="menu-image"
          />
          <h3>Gegrilltes Hähnchen</h3>
          <p className="price">16 €</p>
          <button
            onClick={() =>
              addToCart({ name: "Gegrilltes Hähnchen", price: 16 })
            }
          >
            Add to Cart
          </button>
        </div>

        {/* Fleisch mit Kirschen */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Fleisch_mit_Kirschen.png"
            alt="Fleisch mit Kirschen"
            className="menu-image"
          />
          <h3>Fleisch mit Kirschen</h3>
          <p className="price">18 €</p>
          <button
            onClick={() =>
              addToCart({ name: "Fleisch mit Kirschen", price: 18 })
            }
          >
            Add to Cart
          </button>
        </div>

        {/* Yalanji */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Yalanji.png"
            alt="Yalanji"
            className="menu-image"
          />
          <h3>Yalanji</h3>
          <p className="price">8 €</p>
          <button onClick={() => addToCart({ name: "Yalanji", price: 8 })}>
            Add to Cart
          </button>
        </div>

        {/* Tabouleh */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Tabouleh.png"
            alt="Tabouleh"
            className="menu-image"
          />
          <h3>Tabouleh</h3>
          <p className="price">7 €</p>
          <button onClick={() => addToCart({ name: "Tabouleh", price: 7 })}>
            Add to Cart
          </button>
        </div>

        {/* Hummus */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Hummus.png"
            alt="Hummus"
            className="menu-image"
          />
          <h3>Hummus</h3>
          <p className="price">6 €</p>
          <button onClick={() => addToCart({ name: "Hummus", price: 6 })}>
            Add to Cart
          </button>
        </div>

        {/* Fattoush */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Fattoush.png"
            alt="Fattoush"
            className="menu-image"
          />
          <h3>Fattoush</h3>
          <p className="price">5 €</p>
          <button onClick={() => addToCart({ name: "Fattoush", price: 5 })}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Menu;
