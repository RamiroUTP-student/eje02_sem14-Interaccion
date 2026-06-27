/* ============================================================
DATOS DE LOS PLATOS
============================================================ */
const platos = [
  { emoji: "🍔", nombre: "Hamburguesa", desc: "Carne a la parrilla, queso y salsa de la casa.", precio: 18 },
  { emoji: "🍕", nombre: "Pizza Personal", desc: "Masa artesanal, mozzarella y albahaca fresca.", precio: 22 },
  { emoji: "🌭", nombre: "Hot Dog", desc: "Salchicha premium con papas al hilo crocantes.", precio: 12 },
  { emoji: "🌮", nombre: "Tacos al Pastor", desc: "Tortilla suave, piña y cilantro.", precio: 16 },
  { emoji: "🍟", nombre: "Papas Cargadas", desc: "Con queso fundido, tocino y cebollín.", precio: 14 },
  { emoji: "🥤", nombre: "Limonada Frozen", desc: "Refrescante, hecha al momento.", precio: 8 }
];

/* ============================================================
PINTAR LAS TARJETAS EN PANTALLA (RF01)
============================================================ */
const grid = document.getElementById("grid");

if (grid) {
  platos.forEach((plato) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="emoji">${plato.emoji}</div>
      <h3>${plato.nombre}</h3>
      <p class="desc">${plato.desc}</p>
      <div class="row">
        <span class="price">S/.${plato.precio}<br><small>el plato</small></span>
        <button class="btn-add">Agregar</button>
      </div>
    `;
    
    // RF02: evento click en el botón táctil
    card.querySelector(".btn-add").addEventListener("click", (e) => agregar(e.target));
    grid.appendChild(card);
  });
}

/* ============================================================
LÓGICA PRINCIPAL: contador de pedidos (RF03)
============================================================ */
let contador = 0;
const elContador = document.getElementById("contador");

function agregar(boton) {
  contador++; 
  if (elContador) {
    elContador.textContent = contador;

    // Animación de rebote en el número
    elContador.classList.remove("bump");
    void elContador.offsetWidth; // truco para reiniciar la animación
    elContador.classList.add("bump");
  }

  // Feedback visual en el botón: "Agregado ✓" por un instante
  const textoOriginal = boton.textContent;
  boton.textContent = "Agregado ✓";
  boton.classList.add("added");
  
  setTimeout(() => {
    boton.textContent = textoOriginal;
    boton.classList.remove("added");
  }, 800);
}

/*
============================================================
MENÚ HAMBURGUESA (RF05): mostrar / ocultar la navegación
============================================================
*/
const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menu");

if (btnMenu && menu) {
  btnMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("open");
    btnMenu.setAttribute("aria-expanded", abierto);
    btnMenu.textContent = abierto ? "✕" : "☰";
  });
}