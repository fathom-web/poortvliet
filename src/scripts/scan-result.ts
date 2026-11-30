// Score en adviezen uit de pre-scan van J. Poortvliet BV.
export function scanResult(answers: FormData) {
  const frequency = answers.get('Frequentie');
  const issue = answers.get('Aandachtspunt');
  let score = answers.getAll('Signaal').length * 3;
  if (answers.get('Klachten') === 'Ja') score += 4;
  if (answers.get('Uitvoering') === 'Intern') score += 2;
  if (frequency === '1x per week') score += 3;
  if (frequency === '2x per week') score += 2;
  if (issue === 'Compliance') score += 4;
  if (issue === 'Kwaliteit' || issue === 'Controle') score += 3;
  score = Math.min(score, 35);
  return { score, ...getResult(score) };
}

function getResult(score: number) {
    if (score <= 10) {
        return {
            level: 'Laag risico',
            summary: 'De basis lijkt aanwezig, maar er zijn nog optimalisaties mogelijk in borging en zichtbaarheid.',
            advice: [
                'Borg de huidige werkwijze met een vaste controlelijst.',
                'Plan een periodieke kwaliteitsreview om terugval te voorkomen.',
                'Leg verantwoordelijkheden per ruimte en taak helder vast.'
            ]
        };
    }
    if (score <= 20) {
        return {
            level: 'Matig risico',
            summary: 'Er zijn duidelijke aandachtspunten die kunnen leiden tot kwaliteitsverlies, klachten of inefficiëntie.',
            advice: [
                'Voer een vaste frequentiematrix per ruimte in.',
                'Gebruik een controleformulier per schoonmaakronde.',
                'Laat Poortvliet een gerichte quickscan uitvoeren op uitvoering en proces.'
            ]
        };
    }
    if (score <= 30) {
        return {
            level: 'Hoog risico',
            summary: 'De locatie lijkt verhoogd risico te lopen op structurele kwaliteitsproblemen en gebrekkige procesbeheersing.',
            advice: [
                'Stel duidelijke werkinstructies en opleverstandaarden op.',
                'Introduceer periodieke inspecties en afwijkingsregistratie.',
                'Plan een vervolgafspraak met Poortvliet voor een verdiepend verbeterplan.'
            ]
        };
    }
    return {
        level: 'Kritisch risico',
        summary: 'Er zijn meerdere signalen dat de huidige situatie onvoldoende beheerst is en direct aandacht vraagt.',
        advice: [
            'Voer op korte termijn een locatie-inspectie uit.',
            'Richt procesmanagement en kwaliteitscontroles direct opnieuw in.',
            'Plan direct een intake met Poortvliet voor herstel, borging en vervolgafspraken.'
        ]
    };
}
