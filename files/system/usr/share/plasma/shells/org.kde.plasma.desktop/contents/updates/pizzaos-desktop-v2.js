// PizzaOS v2: sfondo e widget di monitoraggio configurati esplicitamente.
// Plasma esegue questo script una sola volta per ogni utente
// (anche per chi aveva gia' eseguito la v1, perche' ha un nome diverso).

var sfondo = "file:///usr/share/backgrounds/mio-os/pizza.jpg";

// Sfondo su tutti i desktop
desktops().forEach(function (d) {
    d.wallpaperPlugin = "org.kde.image";
    d.currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    d.writeConfig("Image", sfondo);
});

var desk = desktops()[0];
if (desk) {
    // Toglie i widget di monitoraggio esistenti (anche quelli vuoti della v1),
    // cosi' si riparte da una situazione pulita
    desk.widgets().forEach(function (w) {
        if (w.type.indexOf("org.kde.plasma.systemmonitor") === 0) {
            w.remove();
        }
    });

    // Stessa configurazione che Plasma salva per i widget funzionanti
    var monitor = [
        { titolo: "CPU", grafico: "org.kde.ksysguard.piechart",
          sensori: '["cpu/all/usage"]', totale: '["cpu/all/usage"]' },
        { titolo: "Memoria", grafico: "org.kde.ksysguard.piechart",
          sensori: '["memory/physical/used"]', totale: '["memory/physical/usedPercent"]' },
        { titolo: "Disco", grafico: "org.kde.ksysguard.horizontalbars",
          sensori: '["disk/.*/usedPercent"]', totale: '["disk/all/usedPercent"]' },
        { titolo: "Rete", grafico: "org.kde.ksysguard.linechart",
          sensori: '["network/all/download","network/all/upload"]', totale: '[]' }
    ];

    // Colonna sul lato destro dello schermo
    var larghezza = 220, altezza = 180, margine = 20, spazio = 10;
    var geo = screenGeometry(desk.screen);
    var x = (geo && geo.width) ? geo.width - larghezza - margine : 1000;

    monitor.forEach(function (m, i) {
        var y = margine + i * (altezza + spazio);
        var w = desk.addWidget("org.kde.plasma.systemmonitor", x, y, larghezza, altezza);
        if (!w) {
            return;
        }
        w.currentConfigGroup = ["Appearance"];
        w.writeConfig("title", m.titolo);
        w.writeConfig("chartFace", m.grafico);
        w.currentConfigGroup = ["Sensors"];
        w.writeConfig("highPrioritySensorIds", m.sensori);
        w.writeConfig("totalSensors", m.totale);
        w.reloadConfig();
    });
}
