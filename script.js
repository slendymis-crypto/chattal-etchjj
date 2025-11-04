/**
 * ============================================
 * SCRIPT PRINCIPAL - MANEJO DEL FORMULARIO
 * ============================================
 * 
 * Este script se encarga de:
 * 1. Capturar el envío del formulario de contacto
 * 2. Validar los datos ingresados
 * 3. Mostrar un mensaje en la consola cuando se envía correctamente
 * 4. Prevenir el envío por defecto del formulario
 */

// Esperamos a que el DOM (Document Object Model) esté completamente cargado
// Esto asegura que todos los elementos HTML estén disponibles antes de ejecutar el código
document.addEventListener('DOMContentLoaded', function() {
    
    // Obtenemos el formulario de contacto usando su ID
    // El método getElementById busca un elemento con el ID especificado
    const contactForm = document.getElementById('contactForm');
    
    // Verificamos que el formulario exista en la página
    if (contactForm) {
        
        // Agregamos un "escuchador de eventos" al formulario
        // Cuando el usuario hace clic en "Enviar", se ejecutará la función
        contactForm.addEventListener('submit', function(event) {
            
            // Prevenimos el comportamiento por defecto del formulario
            // Normalmente, un formulario intentaría enviar los datos a un servidor
            // Con preventDefault(), evitamos ese comportamiento y manejamos todo con JavaScript
            event.preventDefault();
            
            // Obtenemos los valores de los campos del formulario
            // El método getElementById obtiene cada campo por su ID
            // La propiedad .value obtiene el texto que el usuario escribió
            
            const nombre = document.getElementById('nombre').value.trim();
            // .trim() elimina espacios en blanco al inicio y final del texto
            
            const correo = document.getElementById('correo').value.trim();
            
            const mensaje = document.getElementById('mensaje').value.trim();
            
            // Validación básica: verificamos que los campos no estén vacíos
            // Aunque el HTML tiene "required", es buena práctica validar también con JavaScript
            if (nombre === '' || correo === '' || mensaje === '') {
                // Si algún campo está vacío, mostramos una alerta al usuario
                alert('Por favor, completa todos los campos del formulario.');
                return; // Salimos de la función sin continuar
            }
            
            // Validación simple del formato de correo electrónico
            // Usamos una expresión regular (regex) para verificar el formato
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(correo)) {
                alert('Por favor, ingresa un correo electrónico válido.');
                return; // Salimos si el correo no es válido
            }
            
            // Si llegamos aquí, todos los datos son válidos
            // Mostramos el mensaje en la consola del navegador
            console.log('Formulario enviado correctamente');
            console.log('Datos del formulario:');
            console.log('Nombre:', nombre);
            console.log('Correo:', correo);
            console.log('Mensaje:', mensaje);
            
            // Mostramos un mensaje visual al usuario
            alert('¡Formulario enviado correctamente! Revisa la consola para ver los detalles.');
            
            // Opcional: Limpiar el formulario después del envío
            // Esto deja los campos vacíos para que el usuario pueda enviar otro mensaje
            contactForm.reset();
            
        });
        
    } else {
        // Si el formulario no existe, mostramos un error en la consola
        // Esto ayuda a los desarrolladores a detectar problemas
        console.error('Error: No se encontró el formulario con ID "contactForm"');
    }
    
});

