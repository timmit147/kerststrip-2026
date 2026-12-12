---
name: werkdocumenten
description: Maak en bewerk visuele HTML-werkdocumenten in GitHub en geef altijd een directe previewlink die niet afhankelijk is van GitHub Pages-deployments.
---

# Werkdocumenten: vaste werkwijze

Gebruik deze werkwijze wanneer de gebruiker een werkdocument, concept, verhaal, plan of ander document wil maken of aanpassen.

## Doel
De gebruiker wil:
- GitHub als vaste opslagplaats en versiegeschiedenis.
- Een visueel HTML-document dat prettig leest als een digitaal document/boek, niet de ruwe HTML-code.
- Een previewlink waarmee de laatst opgeslagen versie direct te bekijken is, zonder te wachten op GitHub Pages.

## Werkwijze
1. Gebruik het bestaande GitHub-repository dat bij het project hoort. Vraag niet opnieuw naar de repository als die al bekend is.
2. Bewerk of maak het HTML-bestand in GitHub. Gebruik `index.html` als startpagina wanneer passend en behoud bestaande projectbestanden tenzij de gebruiker vraagt ze te verwijderen.
3. Na elke wijziging geef je een directe previewlink in deze vorm:
   `https://html-preview.github.io/?url=https://github.com/OWNER/REPO/blob/BRANCH/PATH`
   Voor dit project is dat:
   `https://html-preview.github.io/?url=https://github.com/timmit147/kerstvideo-2026/blob/main/index.html`
4. Gebruik GitHub Pages niet als primaire preview tijdens het bouwen. Pages mag als openbare publicatie blijven bestaan, maar wijzigingen kunnen deploymenttijd kosten.
5. Vertel duidelijk dat de preview de laatst naar GitHub opgeslagen versie toont. Niet-opgeslagen lokale wijzigingen zijn daar niet zichtbaar.
6. Geef geen ruwe HTML-code tenzij de gebruiker daar expliciet om vraagt.
7. Houd uitleg kort en geef de gebruiker direct de previewlink na een wijziging.
8. Controleer vóór het overschrijven van een bestaand bestand eerst de huidige inhoud/SHA en gebruik die SHA voor de update.
9. Verwijder geen pagina's, bestanden of inhoud tenzij de gebruiker dat expliciet vraagt.

## Presentatie
- Maak het document visueel verzorgd, responsief en prettig leesbaar op mobiel.
- Denk aan een document-/boekopmaak met duidelijke koppen, witruimte en waar nuttig een print-/PDF-optie.
- Noem de preview consequent "Directe preview" of "Werkdocument bekijken".
