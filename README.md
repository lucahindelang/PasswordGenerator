# Password Generator

Sichere Passwörter und Passphrasen direkt im Browser erzeugen.

**Live:** https://www.lucahindelang.com/password-generator/

## Funktionen
- **Passwort-Modus:** Länge 8–64, Groß-/Kleinbuchstaben, Zahlen, Sonderzeichen, ähnliche Zeichen (`l 1 I O 0`) vermeiden. Aus jeder gewählten Gruppe ist garantiert mindestens ein Zeichen enthalten.
- **Passphrase-Modus:** 3–10 Wörter aus einer deutschen Wortliste, wählbares Trennzeichen, Großschreibung und Zahl.
- **Stärke-Anzeige** mit Entropie in Bit und geschätzter Knackzeit (Offline-Angriff mit 10 Mrd. Versuchen/s).
- Kopieren per Klick, neu erzeugen mit der **Leertaste**.

## Sicherheit
- Zufall aus `crypto.getRandomValues()` (kryptografisch sicher), gleichverteilt per Rejection Sampling – kein Modulo-Bias.
- Läuft **komplett lokal**: keine externen Skripte, nichts wird gespeichert oder übertragen.
- Die Entropie der Passphrase wird aus der tatsächlichen Größe der Wortliste berechnet. Für sehr hohe Sicherheit lieber mehr Wörter wählen.
