# ShiftSync - Intelligente Schichtarbeiter-App

Eine vollständige Web-App für Schichtarbeiter zur Optimierung von Schlaf, Gesundheit und Arbeitsleistung durch datenbasierte Erkenntnisse und KI-gestützte Empfehlungen.

## 🌟 Hauptfunktionen

### Datenbasierte Statistiken
- **Tagesbewertung**: Erfasse täglich dein Müdigkeitslevel, Stimmung und Schlafqualität
- **Schlafqualität-Tracking**: Detaillierte Analyse von Schlafdauer und -qualität (1-10)
- **Gesamtzustand-Dashboard**: Übersicht über alle wichtigen Gesundheitsmetriken
- **Intelligente Benachrichtigungen**: Warnungen bei extremer Müdigkeit und Schlafempfehlungen

### Schichtarbeiter-spezifische Features
- **Kalender für Tag- und Nachtschichten**: Übersichtliche Darstellung aller Schichten
- **Individuelle Schichteintragung**: Flexible Eingabe von benutzerdefinierten Zeiten
- **Tägliche Timeline-Funktion**: Strukturierter Tagesablauf je Schichttyp mit konkreten Tipps
  - Nachtschicht: Schlaf morgens-nachmittags → Essen → Light Exposure → Arbeit
- **Manuelle Selbstbewertung**: Kombiniert mit automatischen Analysen

### Digital Twin System
- **Persönliche Verhaltensmuster erkennen**: Automatische Erkennung von Mustern
  - Beispiel: "Müdigkeit jeden Mittwoch nach dritter Nachtschicht"
- **Personalisierte Lebensanpassungen**: Konkrete Empfehlungen basierend auf deinen Daten
- **Vorhersagegenauigkeit**: Zeigt an, wie gut das System deine Muster bereits kennt

### Lernmodul über circadianen Rhythmus
- **5 interaktive Lektionen**: Von Grundlagen bis zu fortgeschrittenen Strategien
- **Abschließbare Lektionen**: Fortschritt wird gespeichert
- **Gamification mit Abzeichen-System**: 10 verschiedene Abzeichen zu sammeln
- **Punktesystem**: Werde belohnt für das Abschließen von Lektionen und Aktivitäten

### Social & Gamification
- **Kollegen-Vernetzung**: Verbinde dich mit deinen Arbeitskollegen
- **Gemeinsame Arbeitszeiten**: Siehe, wann du mit Kollegen zusammenarbeitest
- **Leaderboard**: Spielerische Motivation durch sozialen Vergleich
- **Freizeit-Koordination**: Plane gemeinsame Aktivitäten außerhalb der Arbeit

## 🚀 Schnellstart

### Lokale Installation

1. **Repository klonen oder herunterladen**
   ```bash
   git clone https://github.com/Nikondrius/TUM-HIP-ShiftSync.git
   cd TUM-HIP-ShiftSync/app
   ```

2. **Lokalen Server starten**
   
   **Option A: Python**
   ```bash
   python -m http.server 8000
   ```
   
   **Option B: Node.js**
   ```bash
   npx http-server
   ```
   
   **Option C: PHP**
   ```bash
   php -S localhost:8000
   ```

3. **Im Browser öffnen**
   ```
   http://localhost:8000
   ```

### Als PWA installieren (Progressive Web App)

Die App kann als native App auf deinem Smartphone oder Desktop installiert werden:

1. **Öffne die App im Browser**
2. **Klicke auf "Zum Startbildschirm hinzufügen"** (Chrome/Android)
3. **Oder "Als App installieren"** (Edge/Chrome Desktop)
4. **Nutze sie wie eine native App** - auch offline!

## 📱 Funktionen im Detail

### Dashboard
- **Echtzeit-Übersicht**: Aktueller Müdigkeitslevel, Schlafqualität, Stimmung
- **Gesamtzustand-Score**: Berechneter Gesundheitswert (0-100%)
- **Wochenverlauf**: Interaktive Charts mit Chart.js
- **Benachrichtigungen**: Intelligente Warnungen und Empfehlungen
- **Schnellaktionen**: Direkter Zugriff auf häufige Funktionen

### Schichtkalender
- **Monatsübersicht**: Alle Schichten im Kalenderformat
- **Farbcodierung**: Grün (Tagschicht), Orange (Spätschicht), Lila (Nachtschicht)
- **Statistiken**: Anzahl der Schichten pro Monat, Tag/Nacht-Verteilung
- **Kommende Schichten**: Liste der nächsten 5 Schichten

### Timeline (Tagesablauf)
- **Schicht-spezifische Routinen**: Optimaler Tagesablauf für jede Schichtart
- **Konkrete Zeitpunkte**: Von Aufwachen bis Schlafengehen
- **Tipps & Tricks**: Praktische Ratschläge für jeden Zeitpunkt
- **Interaktive Auswahl**: Wechsel zwischen Tag-, Spät- und Nachtschicht

### Zustandsbewertung
- **Müdigkeitslevel**: 5-Stufen-Bewertung mit visuellen Icons
- **Schlaf-Tracking**: Stundenauswahl mit Slider (0-12h)
- **Qualitätsbewertung**: 10-Sterne-System
- **Stimmung**: Emoji-basierte Auswahl (5 Optionen)
- **Notizen**: Freitext für zusätzliche Informationen

### Digital Twin
- **Persönliches Profil**: Chronotyp, Punktestand, Abzeichen
- **Erkannte Muster**: Automatisch identifizierte Verhaltensmuster
- **Konfidenz-Level**: Zeigt Zuverlässigkeit der Mustererkennung
- **Personalisierte Empfehlungen**: Maßgeschneiderte Ratschläge

### Lernen
- **5 Lektionen**:
  1. Einführung in den circadianen Rhythmus
  2. Chronotypen verstehen (Lerche, Eule, Zwischentyp)
  3. Strategisches Schlafen
  4. Lichttherapie für Schichtarbeiter
  5. Ernährung für Schichtarbeiter
- **Fortschrittsanzeige**: Visualisierung des Lernfortschritts
- **Punktesystem**: Belohnung für abgeschlossene Lektionen
- **10 Abzeichen**: Für verschiedene Meilensteine

### Social
- **Kollegen-Liste**: Verbundene Kollegen mit Online-Status
- **Gemeinsame Schichten**: Übersicht, wann du mit wem arbeitest
- **Leaderboard**: Rangliste der Punktestände
- **Team-Motivation**: Gesunder Wettbewerb

## 🎨 Technische Details

### Tech Stack
- **HTML5**: Semantische Struktur
- **CSS3**: Moderne Features (Grid, Flexbox, Custom Properties)
- **Vanilla JavaScript**: Keine Framework-Abhängigkeiten
- **Bootstrap 5.3**: UI-Komponenten und Layout
- **Chart.js**: Interaktive Diagramme
- **LocalStorage**: Lokale Datenspeicherung
- **Service Worker**: Offline-Funktionalität

### Datenpersistenz
Alle Daten werden lokal im Browser gespeichert (localStorage):
- Bewertungen
- Schichten
- Lektionsfortschritt
- Abzeichen und Punkte

**Datenschutz**: Keine Daten werden an externe Server gesendet.

### Responsives Design
- **Mobile-First**: Optimiert für Smartphones
- **Tablet**: Angepasstes Layout für mittlere Bildschirme
- **Desktop**: Voll ausgenutzter Platz auf großen Monitoren
- **Dark Mode**: Unterstützung für bevorzugten Farbmodus

## 🛠️ Entwicklung

### Dateistruktur
```
app/
├── index.html              # Haupt-HTML-Datei
├── manifest.json           # PWA-Konfiguration
├── sw.js                   # Service Worker
├── assets/
│   ├── css/
│   │   └── app.css        # Alle Styles (~1000 Zeilen)
│   ├── js/
│   │   └── app.js         # App-Logik (~1200 Zeilen)
│   └── images/            # Icons und Screenshots
└── README.md              # Diese Datei
```

### Wichtige JavaScript-Funktionen

**AppState**: Zentraler State-Container
```javascript
AppState = {
    currentUser: {...},
    assessments: [...],
    shifts: [...],
    lessons: [...],
    patterns: [...]
}
```

**Navigation**: Single-Page-Application Router
```javascript
navigateTo('dashboard')  // Wechselt zwischen Seiten
```

**Datenspeicherung**: Persistenz-Layer
```javascript
saveData()   // Speichert in localStorage
loadData()   // Lädt aus localStorage
```

## 🔄 Offline-Nutzung

Die App funktioniert auch ohne Internetverbindung:
- Alle statischen Ressourcen werden gecacht
- Daten werden lokal gespeichert
- Formulare können offline ausgefüllt werden
- Bei Wiederverbindung werden Daten synchronisiert

## 📝 Roadmap

### Geplante Features
- [ ] Push-Benachrichtigungen
- [ ] Export der Daten (PDF/CSV)
- [ ] Cloud-Synchronisation (optional)
- [ ] Integration mit Fitness-Trackern
- [ ] Erweiterte KI-Analyse
- [ ] Mehrsprachigkeit
- [ ] Dark Mode Toggle

## 🤝 Mitwirken

Dies ist ein Open-Source-Projekt des TUM Healthcare Innovation Program.

### Bug melden
- Erstelle ein Issue im GitHub-Repository
- Beschreibe das Problem detailliert
- Füge Screenshots hinzu wenn möglich

### Feature vorschlagen
- Erstelle ein Feature-Request-Issue
- Beschreibe den Nutzen und die Umsetzung

## 📄 Lizenz

MIT License - Siehe LICENSE Datei im Root-Verzeichnis

## 🙏 Credits

- Entwickelt für das **TUM Healthcare Innovation Program**
- Icons von [Bootstrap Icons](https://icons.getbootstrap.com/)
- Charts powered by [Chart.js](https://www.chartjs.org/)
- UI Framework [Bootstrap 5](https://getbootstrap.com/)

## 📧 Support

Bei Fragen oder Problemen:
- Erstelle ein GitHub Issue
- Kontaktiere das TUM HIP Team

---

**ShiftSync** - Schlaf besser. Arbeite smarter. Lebe gesünder.
