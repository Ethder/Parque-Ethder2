var g_Dominio = "localhost";
var TLC = 60;
function btnMontana() {
    $.cookie('Nombre de la Atraccion', 'Montaña Rusa', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Tipo de Atraccion', 'Mecanica', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Horario', 'Diurno', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Capacidad', '10 ', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Duracion', '10 ', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Disponibilidad', 'False', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Estado', 'False', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Velocidad', '0', { expires: TLC, path: "/", domain: g_Dominio });
    seleccionAtraccion();
}

function btnChocones() {
    $.cookie('Nombre de la Atraccion', 'Carros Chocones', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Tipo de Atraccion', 'Mecanica', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Horario', 'Diurno,Nocturno', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Capacidad', '20 ', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Duracion', '10 ', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Disponibilidad', 'false', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Estado', 'False', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Velocidad', '0', { expires: TLC, path: "/", domain: g_Dominio });
    seleccionAtraccion();
}

function btnRueda() {
    $.cookie('Nombre de la Atraccion', 'Rueda de la fortuna', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Tipo de Atraccion', 'Mecanica', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Horario', 'Diurno', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Capacidad', '50 ', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Duracion', '15', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Disponibilidad', 'false', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Estado', 'False', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Velocidad', '0', { expires: TLC, path: "/", domain: g_Dominio });
    seleccionAtraccion();
}

function btnCarrusel() {
    $.cookie('Nombre de la Atraccion', 'Carrusel', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Tipo de Atraccion', 'Mecanica', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Horario', 'Diurno', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Capacidad', '6 ', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Duracion', '14 ', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Disponibilidad', 'false', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Estado', 'true', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Velocidad', '0', { expires: TLC, path: "/", domain: g_Dominio });
    seleccionAtraccion();
}

function btnBarco() {
    $.cookie('Nombre de la Atraccion', 'Barco Pirata', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Tipo de Atraccion', 'Mecanica', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Horario', 'Diurno,Nocturno', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Capacidad', '18', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Duracion', '1', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Disponibilidad', 'true', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Estado', 'false', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Velocidad', '0', { expires: TLC, path: "/", domain: g_Dominio });
    seleccionAtraccion();
}


function btnVideo() {
    $.cookie('Nombre de la Atraccion', 'Video Juegos', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Tipo de Atraccion', 'Electronicos', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Horario', 'Diurno, Nocturno', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Capacidad', '15', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Duracion', '15', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Disponibilidad', 'false', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Estado', 'False', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Velocidad', '0', { expires: TLC, path: "/", domain: g_Dominio });
    seleccionAtraccion();
}

function btnSnacks() {
    $.cookie('Nombre de la Atraccion', 'Alimentos y Bebidas', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Tipo de Atraccion', 'Alimenticia', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Horario', 'Diurno,Nocturno', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Capacidad', '45', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Duracion', '0', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Disponibilidad', 'false', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Estado', 'False', { expires: TLC, path: "/", domain: g_Dominio });
    $.cookie('Velocidad', '0', { expires: TLC, path: "/", domain: g_Dominio });


    seleccionAtraccion();
}


function seleccionAtraccion() {
    var obj_Parametros_JS = new Array();

    obj_Parametros_JS[0] = $.cookie("Nombre de la Atraccion");
    obj_Parametros_JS[1] = $.cookie("Tipo de Atraccion");
    obj_Parametros_JS[2] = $.cookie("Horario");
    obj_Parametros_JS[3] = $.cookie("Capacidad");
    obj_Parametros_JS[4] = $.cookie("Duracion");
    obj_Parametros_JS[5] = $.cookie("Disponibilidad");
    obj_Parametros_JS[6] = $.cookie("Estado");
    obj_Parametros_JS[7] = $.cookie("Velocidad");

    var parametros = JSON.stringify({ 'obj_Parametros_JS': obj_Parametros_JS });

    jQuery.ajax({
        type: "POST",
        url: "frmAtraccionesHTML.aspx/seleccionAtraccion",
        data: parametros,
        contentType: "application/json; chartset=utf-8",
        dataType: "json",
        cache: false,
        success: function (msg) {
            var res = msg.d;

            if (res == undefined) {
                alert('Ocurrio un error ');
            }
            else {
                if ((res != "") && (res != undefined)) {
                    $("#divTablaInfoAtracciones").html(res);
                }
                else { 
                    $("#divTablaInfoAtracciones").html("");
                }
            }

        },
        failure: function(msg) {

        },
        error: function (msg) {

        }




    })

}


function btnAbrir() {
    if ($.cookie("Nombre de la Atraccion") != undefined) {
        if ($.cookie("Estado") !== "true") {
            if ($.cookie("Disponibilidad") !== "true") {
                accionarAtraccion("Abrir")
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Fuera de servicio"
                });
            }
        } else {
            Swal.fire({
                icon: "error",
                title: "Alto..",
                title: "No se puede Abrir, estamos en mantenimiento!!"
            });

        }
    }
    else {
        Swal.fire({
            icon: "error",
            title: "Alto..",
            text: "Selecciona primero una atraccion!!",
        });
    }
}
function btnCerrar() {
    if ($.cookie("Nombre de la Atraccion") != undefined) {
        if ($.cookie("Estado") !== "true") {
            if ($.cookie("Disponibilidad") !== "true") {
                accionarAtraccion("Cerrar")
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Fuera de servicio"
                });
            }
        } else {
            Swal.fire({
                icon: "error",
                title: "Alto..",
                title: "No se puede Cerrar, estamos en mantenimiento!!"
            });

        }
    }
    else {
        Swal.fire({
            icon: "error",
            title: "Alto..",
            text: "Selecciona primero una atraccion!!",
        });
    }
}

function btnIniciar() {
    if ($.cookie("Nombre de la Atraccion") != undefined) {
        if ($.cookie("Estado") !== "true") {
            if ($.cookie("Disponibilidad") !== "true") {
                accionarAtraccion("Iniciar")
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Fuera de servicio"
                });
            }
        } else {
            Swal.fire({
                icon: "error",
                title: "Alto..",
                title: "Para Iniciar la atraccion debe estar abierta!!"
            });

        }
    }
    else {
        Swal.fire({
            icon: "error",
            title: "Alto..",
            text: "Selecciona primero una atraccion!!",
        });
    }
}

function btnDetener() {
    if ($.cookie("Nombre de la Atraccion") != undefined) {
        if ($.cookie("Estado") !== "true") {
            if ($.cookie("Disponibilidad") !== "true") {
                accionarAtraccion("Detener")
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Fuera de servicio"
                });
            }
        } else {
            Swal.fire({
                icon: "error",
                title: "Alto..",
                title: "Para Detener la atraccion debe estar abierta!!"
            });

        }
    }
    else {
        Swal.fire({
            icon: "error",
            title: "Alto..",
            text: "Selecciona primero una atraccion!!",
        });
    }
}

function btnMantenimiento() {
    if ($.cookie("Nombre de la Atraccion") != undefined) {
        if ($.cookie("Estado") !== "true") {

            accionarAtraccion("Mantenimiento") 
        } else {
            Swal.fire({
                icon: "error",
                title: "Mantenimiento activo"
            });

        }
        if ($.cookie("Disponibilidad") !== "true") {
            accionarAtraccion("Mantenimiento")
        } else {
            Swal.fire({
                icon: "error",
                title: "Fuera de servicio"
            });

        }
    }
    else {
        Swal.fire({
            icon: "error",
            title: "Alto..",
            text: "Selecciona primero una atraccion!!",
        });
    }
}

function btnAcelerar()
{
    if ($.cookie("Nombre de la Atraccion") != undefined) {
        if ($.cookie("Estado") !== "true") {
            if ($.cookie("Disponibilidad") !== "true") {
                accionarAtraccion("Acelerar")
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Fuera de servicio"
                });
            }
        } else {
            Swal.fire({
                icon: "error",
                title: "Alto..",
                title: "Para Iniciar la atraccion debe estar abierta!!"
            });

        }
    }
    else {
        Swal.fire({
            icon: "error",
            title: "Alto..",
            text: "Selecciona primero una atraccion!!",
        });
    }
}
    
function accionarAtraccion(accion){

    var obj_Parametros_JS = new Array();
    obj_Parametros_JS[0] = accion;
    obj_Parametros_JS[1] = $.cookie("Nombre de la Atraccion");
    obj_Parametros_JS[2] = $.cookie("Tipo de Atraccion");
    obj_Parametros_JS[3] = $.cookie("Horario");
    obj_Parametros_JS[4] = $.cookie("Capacidad");
    obj_Parametros_JS[5] = $.cookie("Duracion");
    obj_Parametros_JS[6] = $.cookie("Disponibilidad");
    obj_Parametros_JS[7] = $.cookie("Estado");
    obj_Parametros_JS[8] = $.cookie("Velocidad");

    var parametros = JSON.stringify({ 'obj_Parametros_JS': obj_Parametros_JS });

    jQuery.ajax({
        type: "POST",
        url: "frmAtraccionesHTML.aspx/accionarAtraccion",
        data: parametros,
        contentType: "application/json; chartset=utf-8",
        dataType: "json",
        cache: false,
        success: function (msg) {
            var res = msg.d;
            if (res == undefined) {
                alert('errror')
            }
            else {
                var arreglo = new Array();
                var str;

                str = res;

                arreglo = (str.split("<SPLITER>"));

                var resultado = arreglo[0];

                if (resultado != "" && resultado != undefined) {
                    var velocidad = parseInt(arreglo[1]); // pseseInt covierte a numero entero los string 
                    if (velocidad == 3) {
                        Swal.fire({
                            title: "Alto?",
                            text: "Estas seguro de subir la velocidad establecida,Esto puede traer CONSECUENCIAS?",
                            icon: "warning",
                        }).then(() => {
                            $.cookie('Velocidad', velocidad, { expires: TLC, path: "/", domain: g_Dominio });
                            $("#divTablaEstadoAtracciones").html(resultado);
                        });
                    }
                    else if (velocidad >= 5) {
                        Swal.fire({
                            title: "Vas muy rápido, la gente se vomita!",
                            width: 600,
                            padding: "3em",
                            color: "#800080",
                            background: `#fff url(/img/vomito2.jpeg) no-repeat`,
                            backdrop: `rgba(0,0,123,0.4) url("/img/vomito.gif") center no-repeat`,
                            didOpen: () => {
                                const swalPopup = document.querySelector('.swal2-popup');
                                swalPopup.style.backgroundSize = '600px 270px';
                            }
                        }).then(() => {
                            $.cookie('Velocidad', velocidad, { expires: TLC, path: "/", domain: g_Dominio });
                            $("#divTablaEstadoAtracciones").html(resultado);
                        });
                    }
                    else {
                        $.cookie('Velocidad', velocidad, { expires: TLC, path: "/", domain: g_Dominio });
                        $("#divTablaEstadoAtracciones").html(resultado);
                    }
                } else {
                    $("#divTablaEstadoAtracciones").html("");
                }

            }
        },
        failure: function (msg) {

        },
        error: function (msg) {

        }




    })

}

function btnColorRed() {
    const cardSellers = document.querySelectorAll('div.card-seller');

    cardSellers.forEach(cardSeller => {
        cardSeller.style.backgroundColor = 'red';
    });
}

function btnColorOriginal() {
    const cardSellers = document.querySelectorAll('div.card-seller');


    cardSellers.forEach(cardSeller => {
        cardSeller.style.backgroundColor = '#22207e';
    });
}



