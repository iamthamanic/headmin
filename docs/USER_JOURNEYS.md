# User Journeys – Headmin Admin (laienfreundlich)

Jede Journey beschreibt **konkret**, was Nutzer:innen tun und sehen – so dass auch Einsteiger ohne Vorkenntnisse durchkommen.

---

## 1. Projekt anlegen (Einstieg)

**Ziel:** Ein neues Projekt anlegen, unter dem später Formulare, CMS und Integrationen laufen.

| Schritt | Was die Person tut | Was die Oberfläche zeigt |
|--------|----------------------|---------------------------|
| 1 | Nach dem Login auf **Dashboard** → Karte **„Projekte“** oder in der Sidebar **„Inhalt → Projekte“** klicken | Liste der Projekte (oder leere Liste mit Hinweis „Noch keine Projekte“) |
| 2 | Auf **„Erstellen“** / **„Neues Projekt“** klicken | Formular mit **Name** und **Slug** |
| 3 | **Name** eingeben (z. B. „Meine Website“), **Slug** bleibt automatisch oder wird angepasst (z. B. `meine-website`) | Felder ausgefüllt |
| 4 | **Speichern** klicken | Erfolgsmeldung, Rückkehr zur Projektliste; neues Projekt erscheint in der Liste |
| 5 | Optional: Projekt anklicken → **Anzeigen** oder **Bearbeiten** | Detail-Ansicht mit Name, Slug, Erstellt/Geändert |

**Laien-Hinweis in der UI:** „Projekte fassen alles zusammen: Formulare, CMS und Integrationen gehören zu einem Projekt.“

---

## 2. Formular erstellen und auf der Website nutzen

**Ziel:** Ein Formular (z. B. Kontakt) anlegen, freigeben und per Formular-ID auf der Website einbinden.

| Schritt | Was die Person tut | Was die Oberfläche zeigt |
|--------|----------------------|---------------------------|
| 1 | Sidebar **„Inhalt → Formulare“** oder Dashboard **„Formulare“** | Liste der Formulare (oder leere Liste) |
| 2 | **„Erstellen“** klicken | Formular anlegen: Name, Projekt auswählen |
| 3 | Entwurf speichern | Formular erscheint mit Status **Entwurf** |
| 4 | Formular öffnen → **„Veröffentlichen“** (wenn verfügbar) | Status wechselt auf **Veröffentlicht** |
| 5 | **Formular-ID** aus der Detail-Ansicht kopieren | ID z. B. für Website/CMS: „Dieses Formular mit form_id auf der Seite einbinden.“ |

**Laien-Hinweis:** „Formulare sind erst nach dem Veröffentlichen auf der Website nutzbar. Die Formular-ID wird beim Einbinden benötigt.“

---

## 3. CMS verbinden und aktiv schalten

**Ziel:** Eine Verbindung zum CMS (z. B. Storyblok) einrichten, ein Mapping anlegen und pro Umgebung (z. B. Dev/Prod) aktivieren.

| Schritt | Was die Person tut | Was die Oberfläche zeigt |
|--------|----------------------|---------------------------|
| 1 | **„CMS → CMS-Verbindungen“** öffnen | Liste der Verbindungen |
| 2 | **„Erstellen“** → Name, Provider (z. B. Storyblok), Zugangsdaten (API-Token etc.) eingeben | Formular für neue Verbindung |
| 3 | **„Verbindung testen“** (falls angeboten) | Meldung: Verbindung OK oder Fehler |
| 4 | **„CMS-Mappings“** öffnen → neues Mapping zur Verbindung anlegen | Mapping-Entwurf (Draft) |
| 5 | Mapping speichern → **„Veröffentlichen“** | Status **Veröffentlicht** |
| 6 | Pro **Umgebung** (z. B. Produktion) die gewünschte Verbindung + Mapping **aktivieren** | Aktivierung gespeichert; CMS-Inhalte werden über Headmin geliefert |

**Laien-Hinweis:** „Zuerst Verbindung anlegen und testen, dann Mapping erstellen und veröffentlichen. Zum Schluss pro Umgebung (z. B. Live) aktivieren.“

---

## 4. Integration / Tag ausrollen (z. B. VWO, PageSense)

**Ziel:** Eine Integration (z. B. Analyse-Tool) für die Website einrichten, Targeting festlegen und per Release freigeben.

| Schritt | Was die Person tut | Was die Oberfläche zeigt |
|--------|----------------------|---------------------------|
| 1 | **„Integrationen → Tags“** öffnen | Liste der Integration-Tags |
| 2 | **„Erstellen“** → Vorlage wählen (z. B. VWO), Name, Projekt, Konfiguration (Account-ID, Snippet-URL etc.) | Formular für neuen Tag |
| 3 | Tag speichern (Status **Entwurf**) | Tag erscheint in der Liste |
| 4 | Optional: **Targeting-Regeln** setzen (z. B. nur bestimmte Seiten) | Regeln gespeichert |
| 5 | **„Integrationen → Releases“** → **„Neues Release“** → gewünschte Tags zum Release hinzufügen | Release im Status **Entwurf** |
| 6 | Release **„Veröffentlichen“** | Status **Veröffentlicht**; Integration ist auf der Website aktiv |

**Laien-Hinweis:** „Tags sind z. B. Analyse- oder A/B-Test-Tools. Erst als Entwurf anlegen, prüfen, dann per Release veröffentlichen.“

---

## 5. Issues prüfen und bearbeiten

**Ziel:** Gemeldete oder aus dem CMS kommende Issues sehen, Status setzen und ggf. zuweisen.

| Schritt | Was die Person tut | Was die Oberfläche zeigt |
|--------|----------------------|---------------------------|
| 1 | **„Inhalt → Issues“** oder Dashboard **„Issues“** öffnen | Liste aller Issues (Offen, In Bearbeitung, Erledigt) |
| 2 | Ein Issue anklicken → **Anzeigen** | Titel, Projekt, Status, Quelle (Manuell / CMS-Kommentar), Erstellt |
| 3 | Optional: Status ändern (z. B. **In Bearbeitung**, **Erledigt**) oder manuell ein neues Issue **Erstellen** | Aktualisierte Liste / neues Issue |

**Laien-Hinweis:** „Issues können manuell angelegt werden oder automatisch aus CMS-Kommentaren entstehen. Hier behältst du den Überblick.“

---

## 6. Automatisierung einrichten

**Ziel:** Bei einem Ereignis (z. B. „Tag-Release veröffentlicht“) automatisch eine Aktion auslösen (z. B. Webhook für Cache-Reload).

| Schritt | Was die Person tut | Was die Oberfläche zeigt |
|--------|----------------------|---------------------------|
| 1 | **„Automatisierung → Automations“** öffnen | Liste der Automations |
| 2 | **„Erstellen“** → Name, **Trigger** (z. B. tag.release.published), **Aktion** (z. B. Webhook-URL) | Formular für neue Automation |
| 3 | Speichern → Automation erscheint zunächst **Deaktiviert** | Eintrag in der Liste |
| 4 | **„Testlauf“** (falls angeboten) ausführen | Meldung: Aufruf erfolgreich oder Fehler |
| 5 | Automation **„Aktivieren“** | Status **Aktiv**; bei künftigen Events wird die Aktion ausgeführt |

**Laien-Hinweis:** „Automatisierungen reagieren auf Ereignisse (z. B. veröffentlichtes Release) und rufen z. B. eine URL auf. Erst testen, dann aktivieren.“

---

## Übersicht: Einstieg pro Journey

| Was ich tun will | Erster Klick |
|------------------|--------------|
| Projekt anlegen | Dashboard → **Projekte** oder Sidebar **Inhalt → Projekte** → Erstellen |
| Formular erstellen | Dashboard → **Formulare** oder **Inhalt → Formulare** → Erstellen |
| CMS verbinden | **CMS → CMS-Verbindungen** → Erstellen; danach **CMS-Mappings** |
| Integration/Tag ausrollen | **Integrationen → Tags** → Erstellen; danach **Releases** → Veröffentlichen |
| Issues ansehen/bearbeiten | **Inhalt → Issues** |
| Automatisierung einrichten | **Automatisierung → Automations** → Erstellen → Aktivieren |

Diese Journeys sind die Grundlage für Hilfetexte, leere Zustände und das Dashboard in der Admin-UI.
