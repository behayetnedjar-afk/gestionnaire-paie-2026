/* Sujets d'examen : bulletins de paie sous différentes conventions collectives, avec corrigé.
 * Données : packages/contenu/cas-examen/cas-examen.json (sujets fictifs).
 * Le bulletin corrigé est calculé en direct par le moteur (MoteurPaie) avec les paramètres 2026 :
 * il reste cohérent avec le simulateur et avec les valeurs « À VÉRIFIER » signalées. */
(function () {
  'use strict';
  window.Pages = window.Pages || {};
  var A = function () { return window.App; };
  var esc = function (s) { return A().esc(s); };
  var eur = function (n) { return Number(n).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'; };
  var NIVEAUX = { facile: 'Facile', moyen: 'Intermédiaire', difficile: 'Avancé' };
  var LIB_STATUT = { 'a-faire': 'À faire', 'en-cours': 'En cours', maitrise: 'Maîtrisé' };

  function charger() {
    return Promise.all([A().charger(A().CHEMINS.casExamen, true), A().charger(A().CHEMINS.parametres, true)]);
  }

  window.Pages.casExamen = function (main, id) {
    return charger().then(function (r) {
      var liste = r[0], parametres = r[1];
      var cas = id && liste.filter(function (c) { return c.id === id; })[0];
      if (cas) return sujet(main, cas, parametres);
      return listeSujets(main, liste);
    });
  };

  /* ---------- liste ---------- */
  function listeSujets(main, liste) {
    main.innerHTML = '<h1>📝 Sujets d\'examen — bulletins de paie</h1>' +
      '<p class="intro">Entraînez-vous à la mise en situation professionnelle : chaque sujet présente une entreprise fictive relevant d\'une convention collective, ' +
      'le salarié et les éléments du mois. Établissez le bulletin, puis comparez avec le corrigé, calculé par le moteur de paie à partir des paramètres 2026.</p>' +
      '<div class="alerte"><strong>Sujets fictifs.</strong> Les entreprises et les salariés sont inventés. Les valeurs conventionnelles (taux, primes, minima) sont <strong>données par le sujet</strong>, ' +
      'comme à l\'examen : vérifiez-les dans la convention réelle avant tout usage professionnel (<a href="#/conventions">résumés des conventions</a>).</div>' +
      '<div class="grille-modules">' + liste.map(function (c) {
        var st = window.Jeu ? Jeu.statut('cas-' + c.id) : 'a-faire';
        return '<article class="carte carte-outil" data-univers="cas"><div class="carte-tete"><span class="carte-emoji" aria-hidden="true">🧾</span>' +
          '<span class="num">IDCC ' + esc(c.idcc) + '</span><span class="pastille-statut st-' + st + '">' + LIB_STATUT[st] + '</span></div>' +
          '<h3>' + esc(c.titre) + '</h3><ul><li>' + esc(c.ccn) + '</li><li>' + esc(NIVEAUX[c.niveau] || c.niveau) + ' · ' + c.duree + ' min · ' + esc(c.periode) + '</li>' +
          '<li>Bloc ' + esc(c.bloc) + '</li></ul><div class="actions"><a class="bouton" href="#/cas-examen/' + esc(c.id) + '">Ouvrir le sujet</a></div></article>';
      }).join('') + '</div>';
  }

  /* ---------- sujet ---------- */
  function sujet(main, c, parametres) {
    A().titrePage('Sujet — ' + c.titre);
    var liste = function (t) { return '<ul>' + t.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    main.innerHTML = '<div class="sujet-examen">' +
      '<p class="no-print"><a href="#/cas-examen">← Tous les sujets</a></p>' +
      '<h1>' + esc(c.titre) + '</h1>' +
      '<div class="meta-q"><span class="etiquette">Convention : ' + esc(c.ccn) + ' (IDCC ' + esc(c.idcc) + ')</span>' +
      '<span class="etiquette">Bloc ' + esc(c.bloc) + '</span><span class="etiquette">' + esc(NIVEAUX[c.niveau] || c.niveau) + '</span>' +
      '<span class="etiquette">Durée conseillée : ' + c.duree + ' min</span><span class="etiquette">Paie de ' + esc(c.periode) + '</span></div>' +
      (window.Jeu ? Jeu.controleStatut('cas-' + c.id, c.titre) : '') +
      '<div class="tdb">' +
      '<section class="bloc"><h2>🏢 Entreprise</h2><p><strong>' + esc(c.entreprise.nom) + '</strong></p>' + liste(c.entreprise.details) + '</section>' +
      '<section class="bloc"><h2>👤 Salarié</h2><p><strong>' + esc(c.salarie.nom) + '</strong></p>' + liste(c.salarie.details) + '</section>' +
      '<section class="bloc bloc-large"><h2>📋 Éléments du mois</h2>' + liste(c.donnees) + '</section>' +
      '<section class="bloc bloc-large valeurs-sujet"><h2>📌 Valeurs conventionnelles données par le sujet</h2>' + liste(c.valeursSujet) +
      '<p class="param-note">Valeurs fixées pour l\'exercice : dans la réalité, vérifiez-les dans la convention et ses avenants (<a href="#/conventions/' + esc(c.ancre) + '">résumé de la convention</a>).</p></section>' +
      '<section class="bloc bloc-large"><h2>✍️ Travail à faire</h2><ol>' + c.travail.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol></section>' +
      '</div>' +
      '<section class="bloc no-print" id="zoneEssai"><h2>⏱️ À vous de jouer</h2>' +
      '<div class="qcm-actions"><button type="button" class="bouton secondaire" id="chronoBtn">Démarrer le chronomètre (' + c.duree + ' min)</button>' +
      '<span class="chrono" id="chronoCas" role="timer" aria-live="off"></span></div>' +
      '<form id="essai" class="form-grille" novalidate>' +
      '<div class="champ"><label for="essaiBrut">Votre salaire brut (€)</label><input type="text" inputmode="decimal" id="essaiBrut" autocomplete="off"></div>' +
      '<div class="champ"><label for="essaiNet">Votre net payé (€)</label><input type="text" inputmode="decimal" id="essaiNet" autocomplete="off"></div>' +
      '<div class="champ champ-check"><button type="submit" class="bouton">Vérifier mes résultats</button></div></form>' +
      '<div id="retourEssai" aria-live="polite"></div>' +
      '<div class="qcm-actions"><button type="button" class="bouton" id="voirCorrige" aria-expanded="false" aria-controls="corrige">Afficher le corrigé</button>' +
      '<button type="button" class="bouton secondaire" id="imprimerSujet">Imprimer / PDF</button></div></section>' +
      '<section id="corrige" class="corrige-examen" hidden></section></div>';

    // Statut à 3 états
    var surStatut = function (e) {
      var r = e.target;
      if (r.type === 'radio' && r.closest('fieldset.statut') && window.Jeu) Jeu.definirStatut(r.closest('fieldset.statut').dataset.statut, r.value);
    };
    main.addEventListener('change', surStatut);
    A().surDepart(function () { main.removeEventListener('change', surStatut); });

    // Calcul du corrigé par le moteur (saisie complétée des valeurs par défaut attendues par l'affichage)
    var saisie = Object.assign({ elementsSoumis: [], avantagesNature: [] }, c.saisie);
    var resultat = null, erreurCalcul = null;
    try { resultat = window.MoteurPaie.calculerBulletin(saisie, parametres); } catch (e) { erreurCalcul = e; }
    if (window.Jeu) Jeu.demarrerStatut('cas-' + c.id);

    // Chronomètre
    var minuteur = null;
    main.querySelector('#chronoBtn').onclick = function () {
      var fin = Date.now() + c.duree * 60000, aff = main.querySelector('#chronoCas'), btn = this;
      btn.disabled = true;
      clearInterval(minuteur);
      var tic = function () {
        var s = Math.max(0, Math.round((fin - Date.now()) / 1000));
        aff.textContent = Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0') + ' s';
        aff.classList.toggle('urgent', s <= 300);
        if (!s) { clearInterval(minuteur); aff.textContent = 'Temps écoulé'; if (window.Anim) Anim.toast('Temps écoulé : comparez avec le corrigé.'); }
      };
      tic(); minuteur = setInterval(tic, 1000);
    };
    A().surDepart(function () { clearInterval(minuteur); });

    // Auto-vérification
    var nombre = function (v) { var n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : null; };
    main.querySelector('#essai').onsubmit = function (e) {
      e.preventDefault();
      var z = main.querySelector('#retourEssai');
      if (!resultat) { z.innerHTML = '<p class="resultat resultat-erreur">Corrigé indisponible : ' + esc(erreurCalcul && erreurCalcul.message) + '</p>'; return; }
      var b = nombre(main.querySelector('#essaiBrut').value), n = nombre(main.querySelector('#essaiNet').value);
      var verdict = function (lib, v, attendu) {
        if (v === null) return '';
        var ecart = Math.round((v - attendu) * 100) / 100;
        return Math.abs(ecart) <= 0.05
          ? '<li class="ok-essai">✅ ' + lib + ' : exact.</li>'
          : '<li class="ko-essai">❌ ' + lib + ' : écart de ' + eur(ecart) + '. Reprenez votre calcul avant d\'ouvrir le corrigé.</li>';
      };
      var html = verdict('Salaire brut', b, resultat.brut) + verdict('Net payé', n, resultat.netPaye);
      z.innerHTML = html ? '<ul class="liste-essai">' + html + '</ul>' : '<p class="param-note">Saisissez au moins un montant.</p>';
      if (b !== null && Math.abs(b - resultat.brut) <= 0.05 && n !== null && Math.abs(n - resultat.netPaye) <= 0.05 && window.Anim) Anim.confettis();
    };

    // Corrigé
    main.querySelector('#voirCorrige').onclick = function () {
      var zone = main.querySelector('#corrige'), btn = this;
      var ouvert = !zone.hidden;
      if (ouvert) { zone.hidden = true; btn.textContent = 'Afficher le corrigé'; btn.setAttribute('aria-expanded', 'false'); return; }
      zone.innerHTML = corrigeHtml(c, resultat, saisie, erreurCalcul);
      zone.hidden = false;
      btn.textContent = 'Masquer le corrigé';
      btn.setAttribute('aria-expanded', 'true');
      zone.querySelector('h2').setAttribute('tabindex', '-1');
      zone.querySelector('h2').focus();
      if (window.Anim) Anim.activer(zone);
      if (window.Jeu) Jeu.gagner('casExamen', { unique: 'cas:' + c.id });
      Stock.ajouterHistorique({ type: 'cas', id: c.id, titre: c.titre });
    };
    main.querySelector('#imprimerSujet').onclick = function () { window.print(); };
  }

  function corrigeHtml(c, r, saisie, erreur) {
    var total = c.corrige.brut.reduce(function (s, b) { return s + b[2]; }, 0);
    return '<h2>✅ Corrigé</h2>' +
      '<h3>1. Salaire brut</h3><div class="table-wrap"><table class="tableau"><thead><tr><th scope="col">Élément</th><th scope="col">Calcul</th><th scope="col" class="num">Montant</th></tr></thead><tbody>' +
      c.corrige.brut.map(function (b) { return '<tr><th scope="row">' + esc(b[0]) + '</th><td>' + esc(b[1]) + '</td><td class="num">' + eur(b[2]) + '</td></tr>'; }).join('') +
      '<tr class="total"><th scope="row">Salaire brut</th><td></td><td class="num"><strong>' + eur(total) + '</strong></td></tr></tbody></table></div>' +
      '<ul class="liste-puces">' + c.corrige.commentaires.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<h3>2. Bulletin de paie</h3>' +
      (r ? (r.avertissements.length ? '<p class="param-note">Certains taux légaux utilisés sont encore « À VÉRIFIER » pour 2026 (assurance chômage, réduction générale…) : les nets sont indicatifs.</p>' : '') +
        window.PagesOutils.bulletinHtml(r, saisie)
        : '<p class="resultat resultat-erreur">Calcul impossible : ' + esc(erreur && erreur.message) + '</p>') +
      '<h3>3. Questions</h3><dl class="reponses-cas">' + c.corrige.reponses.map(function (x) {
        return '<div><dt>' + esc(x.q) + '</dt><dd>' + esc(x.r) + '</dd></div>';
      }).join('') + '</dl>';
  }
})();
