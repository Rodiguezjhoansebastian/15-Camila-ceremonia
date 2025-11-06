$(document).ready(function () {
  $("#1, #2").click(function () {
    if ($("#1").is(":checked")) {
      $("#numerosCelular").show();
      $("#comentariosAsistente").val("");
    } else {
      $("#numerosCelular").hide();
      $("#comentariosAsistente").val("No puedo asistir debido a:");
    }
  });

  $("#sendAsistencia").click(function (e) {
    e.preventDefault();

    if ($("#1").is(":checked") || $("#2").is(":checked")) {
      var numeroWhatsApp = "";

      if ($("#contactar_novio").is(":checked")) {
        numeroWhatsApp = "+573148867621";
      } else if ($("#contactar_novia").is(":checked")) {
        numeroWhatsApp = "+573222913083";
      }

      if (!numeroWhatsApp) {
        alert("Por favor selecciona a quién contactar.");
        return;
      }

      var nombre = $("#nombreAsistente").val().trim();
      if (nombre === "") {
        alert("Por favor ingrese su nombre completo.");
        return;
      }

      var asistencia = $("#1").is(":checked") ? "SI - Confirmo" : "NO - No puedo asistir";
      var comentarios = $("#comentariosAsistente").val().trim();

      var mensaje =
        "Nombre: " + nombre +
        "\nAsistencia: " + asistencia +
        "\nComentarios: " + comentarios;

      var urlWhatsApp =
        "https://wa.me/" +
        numeroWhatsApp.replace("+", "") +
        "?text=" +
        encodeURIComponent(mensaje);

      window.open(urlWhatsApp, "_blank");
    } else {
      alert("Debes confirmar tu asistencia.");
    }
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const verInstagram = document.getElementById('verInstagram');

  // Asume que los enlaces son para el novio o la novia
  const novioLink = 'https://www.instagram.com/mairomerov_/';
  const noviaLink = 'https://www.instagram.com/arielquinones2/';

  // Cambia el texto del botón basado en el enlace
  verInstagram.addEventListener('click', function (event) {
    const currentHref = verInstagram.href;

    if (currentHref === novioLink) {
      verInstagram.textContent = 'Ver Insta del Novio';
    } else if (currentHref === noviaLink) {
      verInstagram.textContent = 'Ver Insta de la Novia';
    }
  });
});


