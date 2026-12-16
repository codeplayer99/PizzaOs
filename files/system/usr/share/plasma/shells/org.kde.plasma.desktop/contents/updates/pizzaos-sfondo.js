// PizzaOS: imposta lo sfondo predefinito (eseguito una volta per ogni utente).
// Nessun widget: si aggiungeranno quando saranno provati a mano.
var sfondo = "file:///usr/share/backgrounds/mio-os/pizza.jpg";
desktops().forEach(function (d) {
    d.wallpaperPlugin = "org.kde.image";
    d.currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    d.writeConfig("Image", sfondo);
});
