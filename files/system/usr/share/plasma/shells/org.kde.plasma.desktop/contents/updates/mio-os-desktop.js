// mio-os: sfondo predefinito e widget di monitoraggio.
// Plasma esegue questo script una sola volta per ogni utente.

var sfondo = "file:///usr/share/backgrounds/mio-os/pizza.jpg";

// Widget di System Monitor: CPU, memoria, disco, rete
var widget = [
    "org.kde.plasma.systemmonitor.cpu",
    "org.kde.plasma.systemmonitor.memory",
    "org.kde.plasma.systemmonitor.diskusage",
    "org.kde.plasma.systemmonitor.net"
];

// Sfondo su tutti i desktop (anche con piu' monitor)
desktops().forEach(function (d) {
    d.wallpaperPlugin = "org.kde.image";
    d.currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    d.writeConfig("Image", sfondo);
});

// Widget sul primo desktop, in una griglia 2x2 in alto a sinistra
var desk = desktops()[0];
if (desk) {
    var larghezza = 360, altezza = 220, margine = 40, spazio = 20;
    widget.forEach(function (id, i) {
        var x = margine + (i % 2) * (larghezza + spazio);
        var y = margine + Math.floor(i / 2) * (altezza + spazio);
        desk.addWidget(id, x, y, larghezza, altezza);
    });
}
