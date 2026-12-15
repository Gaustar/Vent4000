import { test } from "node:test";
import assert from "node:assert/strict";
import { paques, feriesBelges, estFerie, dansSaison, statutOuverture, changementHeureOctobre, journeeContinue,
  ouvertureReelle, fermeParLeClub, reouverture } from "./ouverture.js";

test("Pâques 2026 tombe le 5 avril (vérifié via référence liturgique)", () => {
  const p = paques(2026);
  assert.equal(p.getMonth(), 3); // avril = index 3
  assert.equal(p.getDate(), 5);
});

test("Pâques 2024 tombe le 31 mars", () => {
  const p = paques(2024);
  assert.equal(p.getMonth(), 2);
  assert.equal(p.getDate(), 31);
});

test("Lundi de Pâques 2026 (6 avril) est bien férié", () => {
  assert.equal(estFerie(new Date(2026, 3, 6)), true);
});

test("Fête nationale belge (21 juillet) toujours fériée", () => {
  assert.equal(estFerie(new Date(2026, 6, 21)), true);
  assert.equal(estFerie(new Date(2027, 6, 21)), true);
});

test("dansSaison : 1er mars inclus, 12 décembre inclus, 13 décembre exclu", () => {
  assert.equal(dansSaison(new Date(2026, 2, 1)), true);
  assert.equal(dansSaison(new Date(2026, 1, 28)), false);
  assert.equal(dansSaison(new Date(2026, 11, 12)), true);
  assert.equal(dansSaison(new Date(2026, 11, 13)), false);
});

test("Un samedi en pleine saison : 2 créneaux, premier saut à 9h, split 14h, fin au coucher", () => {
  // Samedi 2026-08-22 (vérifié : samedi)
  const d = new Date(2026, 7, 22);
  assert.equal(d.getDay(), 6);
  const o = statutOuverture(d);
  assert.equal(o.type, "weekend");
  assert.equal(o.creneaux.length, 2);
  // Sauts dès l'ouverture (8h30), du lever au coucher du soleil (précisé
  // par un membre le 2026-10-25) ; le lever du soleil est appliqué par l'app.
  assert.equal(o.creneaux[0].debut, 8.5);
  assert.equal(o.creneaux[0].fin, 14);
  assert.equal(o.creneaux[1].fin, null); // coucher du soleil
});

test("Après le changement d'heure de fin octobre : journée continue, un seul créneau", () => {
  // « À partir de fin octobre (avec le changement d'heure), les journées
  // sont continues, de 8h30 jusqu'au coucher du soleil. »
  // (paraclubnamur.be, page formation AFF)
  const avant = new Date(2026, 9, 24);  // samedi 24 octobre 2026
  const apres = new Date(2026, 10, 7);  // samedi 7 novembre 2026
  assert.equal(avant.getDay(), 6);
  assert.equal(apres.getDay(), 6);
  assert.equal(statutOuverture(avant).creneaux.length, 2, "pleine saison = 2 créneaux");
  const o = statutOuverture(apres);
  assert.equal(o.creneaux.length, 1, "fin de saison = journée continue");
  assert.equal(o.creneaux[0].debut, 8.5);
  assert.equal(o.creneaux[0].fin, null);
});

test("changementHeureOctobre tombe bien sur le dernier dimanche d'octobre", () => {
  for (const annee of [2025, 2026, 2027, 2028]) {
    const d = changementHeureOctobre(annee);
    assert.equal(d.getDay(), 0, `${annee} : devrait être un dimanche`);
    assert.equal(d.getMonth(), 9, `${annee} : devrait être en octobre`);
    // Dernier dimanche : ajouter 7 jours sortirait du mois d'octobre.
    const suivant = new Date(d);
    suivant.setDate(d.getDate() + 7);
    assert.notEqual(suivant.getMonth(), 9, `${annee} : il reste un dimanche après`);
  }
});

test("Un mardi ordinaire en saison est fermé", () => {
  const d = new Date(2026, 7, 25); // mardi
  assert.equal(d.getDay(), 2);
  assert.equal(statutOuverture(d), null);
});

test("Un vendredi de juin est ouvert dès 16h", () => {
  const d = new Date(2026, 5, 5); // vendredi 5 juin 2026
  assert.equal(d.getDay(), 5);
  const o = statutOuverture(d);
  assert.equal(o.type, "vendredi");
  assert.equal(o.creneaux[0].debut, 16);
});

test("Un vendredi hors saison (janvier) est fermé", () => {
  const d = new Date(2026, 0, 9); // vendredi
  assert.equal(statutOuverture(d), null);
});

test("feriesBelges retourne 10 jours fériés fixes/mobiles", () => {
  assert.equal(feriesBelges(2026).length, 10);
});

test("Un jour férié en semaine ouvre comme un week-end (matin + après-midi)", () => {
  const d = new Date(2026, 6, 21); // mardi 21 juillet 2026 = Fête nationale
  assert.equal(d.getDay(), 2);
  const o = statutOuverture(d);
  assert.equal(o.type, "ferie");
  assert.equal(o.creneaux.length, 2);
});

test("Un vendredi hors fenêtre mai-septembre (avril) est fermé même en saison", () => {
  const d = new Date(2026, 3, 3); // vendredi 3 avril 2026, en saison mais avant mai
  assert.equal(d.getDay(), 5);
  assert.equal(statutOuverture(d), null);
});

test("Un vendredi hors fenêtre mai-septembre (octobre) est fermé même en saison", () => {
  const d = new Date(2026, 9, 2); // vendredi 2 octobre 2026
  assert.equal(d.getDay(), 5);
  assert.equal(statutOuverture(d), null);
});

test("Pâques 2027 tombe le 28 mars (vérification croisée sur une 3e année)", () => {
  const p = paques(2027);
  assert.equal(p.getMonth(), 2);
  assert.equal(p.getDate(), 28);
});

test("ouvertureReelle : planning du club prioritaire sur le calendrier habituel", () => {
  const club = {
    recu: "2026-10-25T09:58:00Z",
    jours: [
      { date: "2026-10-31", jour: "Samedi", pointMeteo: "7h30", start: "8h30", note: null },
      { date: "2026-11-04", jour: "Mercredi", pointMeteo: null, start: "10h", note: null },
      { date: "2026-11-08", jour: "Dimanche", pointMeteo: null, start: "11h", note: null },
    ],
  };
  // Jour habituel confirmé : créneaux habituels, dès 8h30.
  const sam = ouvertureReelle(new Date(2026, 9, 31), club);
  assert.equal(sam.source, "club");
  assert.equal(sam.pointMeteo, "7h30");
  assert.equal(sam.creneaux[0].debut, 8.5);
  // Ouverture exceptionnelle un mercredi : une journée dès le start annoncé.
  const mer = ouvertureReelle(new Date(2026, 10, 4), club);
  assert.equal(mer.type, "club");
  assert.equal(mer.creneaux[0].debut, 10);
  // Start plus tardif que 9h : la journée commence au start.
  assert.equal(ouvertureReelle(new Date(2026, 10, 8), club).creneaux[0].debut, 11);
  // Week-end habituel absent du planning qui le couvre : fermé.
  assert.equal(ouvertureReelle(new Date(2026, 10, 1), club), null);
  assert.equal(fermeParLeClub(new Date(2026, 10, 1), club), true);
  assert.equal(fermeParLeClub(new Date(2026, 10, 2), club), false); // lundi : pas un jour habituel
  // Au-delà du planning, ou sans planning : calendrier habituel.
  assert.equal(ouvertureReelle(new Date(2026, 10, 14), club).source, "habituel");
  assert.equal(ouvertureReelle(new Date(2026, 10, 1), null).source, "habituel");
  // Jour de lecture absent du planning : jamais déclaré fermé.
  assert.equal(ouvertureReelle(new Date(2026, 9, 25), club).source, "habituel");
});

test("reouverture : premier jour habituel de la saison suivante, null en saison", () => {
  assert.equal(reouverture(new Date(2026, 5, 13)), null);
  assert.equal(reouverture(new Date(2026, 11, 15)).toDateString(), new Date(2027, 2, 6).toDateString());
  assert.equal(reouverture(new Date(2027, 1, 28)).toDateString(), new Date(2027, 2, 6).toDateString());
});
