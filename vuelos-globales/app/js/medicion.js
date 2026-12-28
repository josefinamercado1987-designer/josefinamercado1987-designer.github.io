// Medición con Google Analytics (GA4), en la misma propiedad que el portfolio.
// Solo envía el nombre de la pantalla y tres eventos. Nunca lo que la persona escribe.
// Dentro de la página del caso (iframe) no cuenta nada hasta el primer toque.
(() => {
  const ID = "G-55HCZGML34";
  if (!/(^|\.)josefinamercado\.com\.ar$/.test(location.hostname)) return;
  const NOM = {
    home: "Búsqueda", promos: "Promos", favs: "Favoritos", acc: "Mi cuenta", trips: "Mis viajes",
    pd: "Datos personales", av: "Avisos", ax: "Accesibilidad", pv: "Privacidad", ar: "Arrepentimiento",
    lg: "Legales", doc: "Legales, detalle", find: "Destinos", cal: "Calendario", list: "Resultados",
    det: "Detalle del vuelo", pdet: "Detalle de promo", pax: "Datos del pasajero", method: "Medio de pago",
    card: "Tarjeta", done: "Compra confirmada", tix: "Pasajes", ck1: "Check-in, pasajeros",
    ck2: "Check-in, asientos", ck3: "Check-in, confirmar", bp: "Tarjeta de embarque", help: "Asistente",
  };
  const marco = window.self !== window.top;
  const lugar = marco ? "pagina_del_caso" : "pantalla_completa";
  let lista = false, uso = false, ultima = "", vista = "home";
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  const evento = (n) => gtag("event", n, { lugar });
  const pantalla = (v) => {
    if (!NOM[v] || v == ultima) return;
    ultima = v;
    gtag("event", "page_view", {
      page_title: "Prototipo: " + NOM[v],
      page_location: location.origin + "/vuelos-globales/app/" + v,
    });
  };
  const abrir = () => {
    if (lista) return;
    lista = true;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.append(s);
    // Sin publicidad ni detección automática de correo, teléfono o dirección
    gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("js", new Date());
    gtag("config", ID, {
      send_page_view: false,
      allow_enhanced_conversions: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    evento("prototipo_abierto");
    pantalla(vista);
  };
  // La llama app.js en cada cambio de pantalla
  window.medir = (v) => {
    vista = v;
    if (!lista) return;
    pantalla(v);
    if (v == "done") evento("prototipo_compra");
  };
  window.medirCheckin = () => lista && evento("prototipo_checkin");
  // Interactuar es tocar un control de la app. Saltear la animación de inicio no cuenta
  document.addEventListener("click", (e) => {
    if (uso || !e.target.closest("button, input, select, textarea, a")) return;
    abrir();
    uso = true;
    evento("prototipo_uso");
  }, true);
  if (!marco) abrir();
})();
