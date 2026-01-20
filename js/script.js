$(document).ready(function() {
    // 1. Lógica simple para el saldo (Paso 5)
    // Uso localStorage para que el saldo se mantenga entre páginas
    let saldoActual = localStorage.getItem('saldo') ? parseFloat(localStorage.getItem('saldo')) : 1000000;
    
    // Muestro el saldo en el menú si el elemento existe
    if ($('#balance-monto').length) {
        $('#balance-monto').text('$' + saldoActual.toLocaleString('es-CL'));
    }

    // 2. Evento para depositar (Lección 5)
    // Aquí capturo el click del botón y sumo el valor al saldo local
    $('#btn-realizar-deposito').click(function(e) {
        let monto = parseFloat($('#input-deposito').val());
        if (monto > 0) {
            saldoActual += monto;
            localStorage.setItem('saldo', saldoActual);
            alert('¡Depósito exitoso! Tu nuevo saldo es: $' + saldoActual.toLocaleString('es-CL'));
        } else {
            alert('Por favor, ingresa un monto válido para depositar.');
            e.preventDefault(); // Evito que avance si hay error
        }
    });

    // 3. Efectos visuales con jQuery (Lección 6)
    // Le doy un poco de vida al menú cuando el mouse pasa por encima
    $('.btn-secondary').hover(
        function() { $(this).css('opacity', '0.8'); },
        function() { $(this).css('opacity', '1'); }
    );

    // 4. Validación rápida de Login (Simulada)
    $('#btn-login-enviar').click(function(e) {
        let email = $('#Email').val();
        let pass = $('#contraseña').val();
        if(email === "" || pass === "") {
            alert("Oye, faltan datos en el login");
            e.preventDefault();
        }
    });
});