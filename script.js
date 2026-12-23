// Cierra el menú en celular al elegir una sección
document.querySelectorAll('#menu a').forEach(enlace => {
  enlace.addEventListener('click', () => {
    const menu = bootstrap.Collapse.getInstance(document.getElementById('menu'));
    if (menu) menu.hide();
  });
});