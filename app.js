document.getElementById("btnInventario").addEventListener("click", function(){

document.getElementById("contenido").innerHTML=`

<h2>📦 Inventario</h2>

<p>Este módulo está en construcción.</p>

<button onclick="volverInicio()">
Volver
</button>

`;

});



document.getElementById("btnVentas").addEventListener("click", function(){

document.getElementById("contenido").innerHTML=`

<h2>💰 Ventas</h2>

<p>Este módulo está en construcción.</p>

<button onclick="volverInicio()">
Volver
</button>

`;

});



document.getElementById("btnGastos").addEventListener("click", function(){

document.getElementById("contenido").innerHTML=`

<h2>🧾 Gastos</h2>

<p>Este módulo está en construcción.</p>

<button onclick="volverInicio()">
Volver
</button>

`;

});



document.getElementById("btnClientes").addEventListener("click", function(){

document.getElementById("contenido").innerHTML=`

<h2>👥 Clientes</h2>

<p>Este módulo está en construcción.</p>

<button onclick="volverInicio()">
Volver
</button>

`;

});



function volverInicio(){

document.getElementById("contenido").innerHTML=`

<h2>Bienvenido</h2>

<p>Selecciona una opción del menú.</p>

`;

}
