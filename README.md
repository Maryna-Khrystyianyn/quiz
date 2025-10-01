[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/7gQBiZox)
# React Hooks Mini-Projekte: Kanban Board & Quiz Engine

Dieses Projekt enthält **anfängerfreundliche Übungen**, um drei wichtige
React Hooks in einer Next.js-Umgebung zu erlernen:

- `useReducer` → zum Verwalten von State auf vorhersehbare Weise\
- `useContext` → zum Teilen von State zwischen Komponenten ohne Prop
  Drilling\
- `useMemo` → zum Optimieren teurer Berechnungen

---

## 📌 Projekt 1: Quiz Engine

### Ziel

Erstelle ein Multiple-Choice-Quiz mit Timer.

### Was du lernst

- Zentralisiertes Quiz-State-Management mit `useReducer`\
- Quizdaten zwischen Komponenten mit `useContext` teilen\
- Mit `useMemo` Fortschritt und Punkte berechnen

### Schritte

1.  Erstelle einen State mit `useReducer`:
    - Aktueller Fragenindex\
    - Antworten des Benutzers\
    - Verbleibende Zeit\
    - Review-Modus\
2.  Erstelle einen **QuizProvider** mit `useContext`, damit Timer, Frage
    und Navigation auf den State zugreifen können.\
3.  Verwende `useMemo` für:
    - Punktzahlberechnung\
    - Fortschrittsanzeige\
4.  Baue die Benutzeroberfläche:
    - Frage mit Antwortoptionen\
    - Navigation (Vor/Zurück)\
    - Timer\
    - Fortschrittsbalken\
    - Zusammenfassungsbildschirm

**Zusatzaufgaben:**\

- Fragen zufällig mischen (aber deterministisch mit einem Seed).\
- Einen „Quiz neu starten"-Button hinzufügen.

## 📌 Projekt 2: Kanban Board (Optional)

### Ziel

Erstelle ein einfaches Board mit 3 Spalten: **Backlog → Doing → Done**.

### Was du lernst

- Wie man mehrere Aktionen (add, move, assign, label, remove) mit
  `useReducer` verwaltet\
- Wie man State global mit `useContext` teilt\
- Wie man „Work in Progress" (WIP)-Zähler mit `useMemo` berechnet

### Schritte

1.  Erstelle einen State mit `useReducer`, der alle Karten enthält.\
2.  Wickle deine App in einen **BoardProvider** mit `useContext`.\
3.  Verwende `useMemo`, um WIP-Zähler zu berechnen (wie viele Aufgaben
    jede Person hat).\
4.  Baue die Benutzeroberfläche:
    - Spalten für Backlog, Doing, Done\
    - Karten in jeder Spalte\
    - Eingabe, um neue Aufgaben hinzuzufügen\
5.  Teste es: Karten hinzufügen, verschieben und WIP-Zähler prüfen.

**Zusatzaufgaben:**\

- Speichere die Daten im `localStorage`, damit sie beim Neuladen
  bleiben.\
- Füge eine Undo/Redo-Funktion hinzu.

---

## 🚀 So startest du

1.  Erstelle eine neue Next.js-App:

    ```bash
    npx create-next-app hooks-lab --ts --eslint
    ```

2.  Füge die `components/`- und `data/`-Ordner für jedes Projekt hinzu.

3.  Starte den Dev-Server:

    ```bash
    npm run dev
    ```

4.  Öffne <http://localhost:3000> im Browser.

---

## 🎯 Lernziele

Wenn du diese Projekte abschließt, wirst du:\

- verstehen, **wann man useReducer** statt vieler `useState`-Hooks
  verwendet.\
- wissen, wie man **useContext** für globalen State ohne Prop Drilling
  nutzt.\
- lernen, wie **useMemo** unnötige Neuberechnungen vermeidet.\
- in der Lage sein, diese Hooks in realen Projekten anzuwenden.

---

Viel Spaß beim Coden und Lernen! 🎓
