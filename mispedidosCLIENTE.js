// mispedidosCLIENTE.js (Versión FINAL y LIMPIA - Filtro por Nombre)

import { db } from "./firebase.js"; 
import { collection, query, where, orderBy, onSnapshot, doc, updateDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";


// 🔑 La función recibe el nombreCliente como parámetro, pasado desde MISPEDIDOS.HTML
export function cargarPedidosEnTiempoReal(nombredelCliente) {
    const contenedor = document.getElementById('lista-pedidos-empleado');
    
    // 🚨 LÍNEAS ELIMINADAS: La línea 'const docRef = doc(db, "usuarios", user.name);' 
    // y otras referencias a variables no definidas (user, nombreDelUsuario) fueron eliminadas.


    //NO ESTOY PASANDO DE AQUIII 
    contenedor.innerHTML = '<p>Cargando tus pedidos...</p>';

    // 1. DEFINICIÓN DE LA CONSULTA
    const q = query(
        collection(db, 'Solicitudes'), 
        // 🔑 FILTRO CORRECTO: Se usa *solamente* la variable del parámetro 'nombreCliente'
        where('nombreCliente', '==', nombredelCliente), 
        
        // Filtro de Estado
        where('estado', '==', 'Listo para recoger'), 
        orderBy('fecha', 'desc') 
    );
    
    // 2. Escucha en tiempo real (onSnapshot)
    const unsubscribe = onSnapshot(q, (snapshot) => {
          contenedor.innerHTML = ''; // Limpiar pedidos anteriores
          
          if (snapshot.empty) {
              console.log("No hay pedidos activos para este usuario:", nombreCliente);
              contenedor.innerHTML = `<p>🎉 ¡No tienes pedidos listos para recoger a nombre de ${nombreCliente}! 🎉</p>`;
              return;
          }
          
          snapshot.forEach(doc => {
              const orden = doc.data(); 
              const ordenId = doc.id; 
              
              const estado = orden.estado;

              const timestamp = orden.fecha ? orden.fecha.toDate() : new Date();
              const horaStr = timestamp.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });

              let itemsHTML = orden.productos.map(p => 
                  `<li>${p.quantity}x ${p.name} ($${(p.price * p.quantity).toFixed(2)})</li>`
              ).join('');

              const totalStr = orden.total ? orden.total.toFixed(2) : 'N/A';
              
              const botonHTML = (estado === 'Listo para recoger') 
                                ? `<button data-id="${ordenId}" onclick="marcarComoListo(this.dataset.id)">Confirmar Recolección</button>` 
                                : `<p style="color: #6d6d6d;">Estado: ${estado}</p>`;
                                
              const cardHTML = `
                <br>  
                  <div class="pedido-card">
                  <center>
                    <section class="card2" id="pedido-${nombreCliente}">
                    <br>
                        <h4>Pedido #${ordenId.substring(0, 8)} (${horaStr})</h4>
                        <p style="color:red;">Estado: ${estado}</p>
                        <p>---------------------------------------</p>
                        <ul>${itemsHTML}</ul>
                        <p>---------------------------------------</p>
                        <p1><strong>Total:</strong> $${totalStr}</p1>
                        <p>---------------------------------------</p>
                        ${botonHTML}
                        <br><br><br>
                    </section>
                  </center>
                  </div>
                <br>  <br> 
              `;
              contenedor.insertAdjacentHTML('afterbegin', cardHTML);
          });
    }, (error) => {
        // Manejo de error
        contenedor.innerHTML = `<p style="color:red;">❌ Error al cargar pedidos: ${error.message}. Revisa tus reglas de Firestore.</p>`;
        console.error("Error al cargar pedidos:", error);
    });
    
    return unsubscribe;
}


export function marcarComoListo(ordenId) {
    const docRef = doc(db, 'Solicitudes', ordenId);

    updateDoc(docRef, {
        estado: 'Recolectado',
    })
    .then(() => {
        console.log(`Orden ${ordenId} marcada como recolectada.`);
    })
    .catch(error => {
        console.error("Error al actualizar estado:", error);
        alert("Error al actualizar el estado del pedido.");
    });
}