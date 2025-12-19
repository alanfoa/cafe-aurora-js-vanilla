document.addEventListener("DOMContentLoaded", function() {
  const listaProductos = document.getElementById("productos");
  const inputFiltro = document.getElementById("filtro");
  const btnAgregar = document.getElementById("btnAgregar");
  const seccionAgregar = document.getElementById("seccionAgregar");
  const btnGuardarNuevo = document.getElementById("btnGuardarNuevo");
  const nuevoNombre = document.getElementById("nuevoNombre");
  const nuevoPrecio = document.getElementById("nuevoPrecio");
  const contadorSeleccionados = document.getElementById("contadorSeleccionados");
  const recomendaciones = document.getElementById("recomendaciones");

  inputFiltro.addEventListener("input", function() {
    const textoBusqueda = this.value.toLowerCase();
    const productos = listaProductos.querySelectorAll('.item-producto');
    
    productos.forEach(producto => {
      const nombreProducto = producto.querySelector('.nombre-producto').textContent.toLowerCase();
      if (nombreProducto.includes(textoBusqueda)) {
        producto.style.display = 'flex';
      } else {
        producto.style.display = 'none';
      }
    });
  });

  fetch('productos.json')
    .then(response => response.json())
    .then(data => {
      data.productos.forEach(producto => {
        agregarProducto(producto);
      });

      setTimeout(() => {
        recomendaciones.innerHTML = `
          <div class="recomendacion-container">
            <img src="${data.recomendaciones[0].imagen}" alt="${data.recomendaciones[0].nombre}" class="imagen-recomendacion">
            <div class="texto-recomendacion">
              <h3>${data.recomendaciones[0].nombre}</h3>
              <p>${data.recomendaciones[0].descripcion}</p>
            </div>
          </div>
        `;
      }, 2000);
    })
    .catch(error => {
      console.error("Error cargando productos:", error);

      const productosRespaldo = [
        { nombre: "Café Americano", precio: "120" },
        { nombre: "Café con Leche", precio: "150" }
      ];
      productosRespaldo.forEach(agregarProducto);

      recomendaciones.innerHTML = `
        <div class="recomendacion-container">
          <img src="img/cafe-default.jpg" alt="Café recomendado" class="imagen-recomendacion">
          <div class="texto-recomendacion">
            <h3>Nuestra Recomendación</h3>
            <p>Prueba nuestro café especial de la casa</p>
          </div>
        </div>
      `;
    });

  btnAgregar.addEventListener("click", () => {
    seccionAgregar.style.display = "block";
  });

  btnGuardarNuevo.addEventListener("click", () => {
    const nombre = nuevoNombre.value.trim();
    const precio = nuevoPrecio.value;

    if (!nombre) {
      alert("El nombre no puede estar vacío");
      return;
    }

    if (isNaN(precio) || precio <= 0) {
      alert("Ingrese un precio válido");
      return;
    }

    const nuevoProducto = { nombre, precio };
    agregarProducto(nuevoProducto);

    nuevoNombre.value = "";
    nuevoPrecio.value = "";
    seccionAgregar.style.display = "none";
  });

  listaProductos.addEventListener("change", (e) => {
    if (e.target.classList.contains("checkbox-producto")) {
      const seleccionados = document.querySelectorAll(".checkbox-producto:checked");
      contadorSeleccionados.textContent = seleccionados.length;
    }
  });

  function agregarProducto(producto) {
    const li = document.createElement("li");
    li.className = "item-producto";
    li.innerHTML = `
      <div>
        <input type="checkbox" class="checkbox-producto">
        <span class="nombre-producto">${producto.nombre}</span>
        <span class="precio-producto">$${producto.precio}</span>
      </div>
      <div>
        <button class="btnModificar">Modificar</button>
        <button class="btnQuitar">Quitar</button>
      </div>
    `;

    li.querySelector(".btnModificar").addEventListener("click", () => {
      const nuevoPrecio = prompt("Nuevo precio:", producto.precio);
      if (nuevoPrecio && !isNaN(nuevoPrecio)) {
        li.querySelector(".precio-producto").textContent = `$${nuevoPrecio}`;
        producto.precio = nuevoPrecio;
      }
    });

    li.querySelector(".btnQuitar").addEventListener("click", () => {
      if (confirm("¿Eliminar este producto?")) {
        li.remove();
      }
    });

    listaProductos.appendChild(li);
  }
});