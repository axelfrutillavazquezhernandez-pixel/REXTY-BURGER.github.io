import { db } from "./firebase.js"; 
// ⭐ Importar funciones de la sintaxis modular (v11) de Firestore ⭐
import { collection, query, where, orderBy, onSnapshot, doc, updateDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";


// 1. ESCUCHA DE PEDIDOS (Ahora es exportable)
export function cargarPedidosEnTiempoReal() {
    const contenedor = document.getElementById('lista-pedidos-empleado');

    // ⭐ SINTAXIS MODULAR: Construcción de la consulta con 'query' y 'collection' ⭐
    const q = query(
        collection(db, 'Solicitudes'), 
        where('estado', '==', 'Pendiente'), 
        orderBy('fecha', 'desc') 
    );
    
    // onSnapshot para la escucha en tiempo real
    const unsubscribe = onSnapshot(q, (snapshot) => {
          contenedor.innerHTML = ''; // Limpiar pedidos anteriores
          
          if (snapshot.empty) {
              contenedor.innerHTML = '<p>🎉 ¡No hay pedidos pendientes! 🎉</p>';
              return;
          }
          
          snapshot.forEach(doc => {
              const orden = doc.data(); 
              const ordenId = doc.id; 
              
              const nombre = orden.nombreCliente;
              const direccion = orden.direccionEntrega;
              const nota = orden.notaCliente;


              // fecha y hora formateada
              const timestamp = orden.fecha ? orden.fecha.toDate() : new Date();
              const horaStr = timestamp.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });

              let itemsHTML = orden.productos.map(p => 
                  `<li>${p.quantity}x ${p.name} ($${(p.price * p.quantity).toFixed(2)})</li>`
              ).join('');

              const totalStr = orden.total ? orden.total.toFixed(2) : 'N/A';

              const cardHTML = `
                <br>  
                  <div class="pedido-card">
                  <center>
                  <br>
                    <section class="card2" id="pedido-${ordenId}">
                    <br>
                        <h4>Orden #${ordenId.substring(0, 8)} (${horaStr})</h4>
                        <p>---------------------------------------</p>

                        <ul>${itemsHTML}</ul>

                        <p>---------------------------------------</p>
                        <p1><strong>Total:</strong> $${totalStr}</p1>
                        <p>---------------------------------------</p>

                        <p>Cliente: <strong>${nombre}</strong></p>
                        <p>Dirección: ${direccion}</p>
                        <p>Nota: <em>${nota}</em></p>
                        <br>
                        
                        <button data-id="${ordenId}" onclick="marcarComoListo(this.dataset.id)">Marcar como Listo</button>
                        
                        <br><br><br>
            
                    </section>
                    </center>
                  </div>
                <br>  <br> 
              `;
              contenedor.insertAdjacentHTML('afterbegin', cardHTML);
          });
    }, (error) => {
        // Manejo de error de permisos para notificar al usuario
        if (error.code === 'permission-denied') {
             contenedor.innerHTML = `<p style="color:red;">❌ Acceso Denegado. Revisa tus Reglas de Seguridad (necesitas rol de Empleado).</p>`;
             console.error("Error de permisos:", error);
        } else {
             contenedor.innerHTML = `<p style="color:red;">❌ Error al cargar pedidos: ${error.message}</p>`;
             console.error("Error desconocido:", error);
        }
    });
    
    return unsubscribe;
}


// 2. FUNCIÓN PARA CAMBIAR ESTADO (Exportada)
export function marcarComoListo(ordenId) {
    // ⭐ SINTAXIS MODULAR: Referencia al documento y actualización con 'doc' y 'updateDoc' ⭐
    const docRef = doc(db, 'Solicitudes', ordenId);

    updateDoc(docRef, {
        estado: 'Listo para recoger',
    })
    .then(() => {
        console.log(`Orden ${ordenId} marcada como Lista.`);
    })
    .catch(error => {
        console.error("Error al actualizar estado:", error);
        alert("Error al actualizar el estado del pedido. Revisa tus permisos.");
    });
}

// 3. SE ELIMINA el listener document.addEventListener('DOMContentLoaded', cargarPedidosEnTiempoReal);
//    y se mueve al archivo HTML para asegurar que se ejecuta después de los imports.