<script>
  /**
   * Le vote des étudiant.e.s sur l'annulation de l'examen 3, en tête de l'accueil
   * (et sur /vote/). Tout passe par l'API des Pages Functions (functions/api/vote/).
   * Trois étapes: NI → code reçu par courriel → Oui ou Non. Résultats en direct.
   */
  import { onMount } from 'svelte';

  const NB = ' '; // espace fine insécable avant ? : ! ;
  const API = '/api/vote';
  // Valeurs par défaut, remplacées par celles du serveur (VOTE_OPENS, VOTE_CLOSES).
  const DEFAUT = { opens: '2026-12-06T03:00:00.000Z', closes: '2026-12-08T04:59:00.000Z' };

  const PONDERATIONS = [
    { nom: 'Examen 1', avant: 15, apres: 15 },
    { nom: 'Examen 2', avant: 15, apres: 15 },
    { nom: 'Examen 3', avant: 15, apres: null },
    { nom: 'Travail de mi-session', court: 'TP 1', avant: 20, apres: 20 },
    { nom: 'Travail final', court: 'TP 2', avant: 25, apres: 40 },
    { nom: 'Datacamp 1re partie', avant: 5, apres: 5 },
    { nom: 'Datacamp 2e partie', avant: 5, apres: 5 }
  ];

  let statut = $state(null);       // réponse de /api/vote/status
  let horsLigne = $state(false);
  let etape = $state('ni');        // ni → code → vote → merci
  let ni = $state('');
  let code = $state('');
  let choix = $state('');
  let raison = $state('');
  const RAISON_MAX = 1000;
  let masque = $state('');
  let message = $state('');
  let occupe = $state(false);
  let dernierStatut = 0;           // statut HTTP de la dernière réponse

  let phase = $derived(statut?.phase ?? 'chargement');
  let opens = $derived(statut?.opens ?? DEFAUT.opens);
  let closes = $derived(statut?.closes ?? DEFAUT.closes);

  // « mardi 8 décembre à 18 h », à l'heure de Québec.
  function quand(iso) {
    const d = new Date(iso);
    const p = Object.fromEntries(
      new Intl.DateTimeFormat('fr-CA', {
        timeZone: 'America/Toronto', weekday: 'long', day: 'numeric', month: 'long',
        hour: 'numeric', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(d).map((x) => [x.type, x.value])
    );
    const min = p.minute === '00' ? '' : ` ${p.minute}`;
    return `${p.weekday} ${p.day} ${p.month} à ${Number(p.hour)} h${min}`;
  }

  async function charger() {
    try {
      const r = await fetch(`${API}/status`, { cache: 'no-store' });
      if (!r.ok) throw new Error(String(r.status));
      statut = await r.json();
      horsLigne = false;
    } catch {
      horsLigne = true;
    }
  }

  async function appeler(chemin, corps) {
    occupe = true;
    message = '';
    try {
      const r = await fetch(`${API}/${chemin}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(corps)
      });
      const b = await r.json().catch(() => ({}));
      dernierStatut = r.status;
      if (!r.ok || !b.ok) {
        message = b.erreur || `Erreur ${r.status}. Réessayez ou écrivez à mail@mfoisy.com.`;
        return null;
      }
      return b;
    } catch {
      message = 'Le serveur ne répond pas. Vérifiez votre connexion et réessayez.';
      return null;
    } finally {
      occupe = false;
    }
  }

  async function demanderCode(e) {
    e?.preventDefault();
    ni = ni.replace(/\s+/g, '');
    if (!/^\d{9}$/.test(ni)) { message = 'Le NI compte 9 chiffres.'; return; }
    const b = await appeler('code', { ni });
    if (b) { masque = b.courriel; code = ''; etape = 'code'; }
  }

  async function verifier(e) {
    e.preventDefault();
    code = code.replace(/\s+/g, '');
    if (!/^\d{6}$/.test(code)) { message = 'Le code compte 6 chiffres.'; return; }
    if (await appeler('verify', { ni, code })) etape = 'vote';
  }

  async function voter(e) {
    e.preventDefault();
    if (!choix) { message = 'Choisissez Oui ou Non.'; return; }
    const corps = { ni, code, choice: choix };
    if (choix === 'non' && raison.trim()) corps.reason = raison.trim();
    if (await appeler('cast', corps)) {
      etape = 'merci';
      code = '';
      charger();
    } else if ([400, 410, 429].includes(dernierStatut)) {
      // Code expiré, remplacé ou épuisé entre la validation et le vote:
      // retour à l'étape du code, avec « Recevoir un autre code ».
      etape = 'code';
      code = '';
    }
  }

  function recommencer() {
    etape = 'ni';
    code = '';
    choix = '';
    raison = '';
    message = '';
  }

  onMount(() => {
    charger();
    const t = setInterval(charger, 15_000);
    return () => clearInterval(t);
  });
</script>

<div class="vote" id="vote">
  <header class="tete">
    <div class="tete-h">
      <p class="surtitre monte"><span class="n">Vote</span> Examen 3 et pondération</p>
      <p class="etat monte" class:ouvert={phase === 'open'}>
        <span class="pastille" aria-hidden="true"></span>
        {#if phase === 'open'}Vote ouvert{:else if phase === 'closed'}Vote fermé{:else if phase === 'before'}Bientôt{:else}…{/if}
      </p>
    </div>
    <div class="tete-l">
      <h2 class="titre monte">Annuler l'examen&nbsp;3&#8239;?</h2>
      <p class="lead monte">
        Grève des auxiliaires&#8239;: l'examen 3 du jeudi 10 décembre ne pourra pas avoir lieu.
        <strong>Nouvelle proposition (7 décembre)&#8239;: le vote repart à zéro, même si vous aviez déjà voté.</strong>
        <strong class="unanimite">La proposition est adoptée seulement si elle fait l'unanimité.</strong>
      </p>
    </div>
  </header>

  <div class="grille">
    <section class="proposition" aria-labelledby="t-prop">
      <h3 id="t-prop" class="surtitre">Ce que veut dire votre vote</h3>

      <div class="sens-vote">
        <div class="carte oui">
          <p class="mot">Oui</p>
          <p><strong>J'accepte la proposition.</strong> L'examen 3 est annulé&#8239;; ses 15&nbsp;% vont au travail final (TP&nbsp;2), qui passe à 40&nbsp;% et se remet au plus tard le <strong>dimanche 20 décembre à 23&nbsp;h&nbsp;59</strong>.</p>
        </div>
        <div class="carte non">
          <p class="mot">Non</p>
          <p><strong>Je refuse la proposition.</strong> Le plan de cours ne change pas&#8239;: l'examen 3 reste prévu, pondération actuelle.</p>
        </div>
      </div>

      <table>
        <thead>
          <tr><th>Évaluation</th><th class="pct">Actuel</th><th class="pct">Si Oui</th></tr>
        </thead>
        <tbody>
          {#each PONDERATIONS as p}
            <tr class:annule={p.apres === null} class:change={p.apres !== null && p.apres !== p.avant}>
              <td>{p.nom}{#if p.court}<span class="court">{p.court}</span>{/if}</td>
              <td class="pct">{p.avant}&nbsp;%</td>
              <td class="pct">{#if p.apres === null}annulé{:else}{p.apres}&nbsp;%{/if}</td>
            </tr>
          {/each}
        </tbody>
      </table>
      <p class="note">
        Si Oui, le travail final (TP&nbsp;2) se remet au plus tard le <strong>dimanche 20 décembre 2026 à 23&nbsp;h&nbsp;59</strong>
        (au lieu du vendredi 18 décembre). Datacamp&#8239;: inchangé, vendredi 18 décembre à 23&nbsp;h&nbsp;59.
        La boîte de remise sera ouverte, déposez dans les délais convenus.
        Si la grève se termine, les auxiliaires pourront corriger vos travaux normalement.
      </p>
    </section>

    <section class="urne" aria-labelledby="t-vote" aria-live="polite">
      <div class="urne-tete">
        <h3 id="t-vote" class="surtitre">Voter</h3>
        <p class="fenetre">
          {#if phase === 'before'}
            Le vote ouvre le <strong>{quand(opens)}</strong> et ferme le <strong>{quand(closes)}</strong>.
          {:else if phase === 'closed'}
            Le vote est fermé depuis le <strong>{quand(closes)}</strong>.
          {:else}
            Le vote ferme le <strong>{quand(closes)}</strong>.
          {/if}
        </p>
      </div>

      {#if phase === 'open'}
        <ol class="etapes" aria-label="Les trois étapes pour voter">
          <li class:actif={etape === 'ni'} class:fait={etape !== 'ni'}><span class="num">1</span><span>Votre NI <em>9&nbsp;chiffres</em></span></li>
          <li class:actif={etape === 'code'} class:fait={etape === 'vote' || etape === 'merci'}><span class="num">2</span><span>Le code <em>reçu à votre @ulaval.ca</em></span></li>
          <li class:actif={etape === 'vote'} class:fait={etape === 'merci'}><span class="num">3</span><span>Votre vote <em>Oui ou Non</em></span></li>
        </ol>
      {/if}

      <div class="action">
        {#if horsLigne}
          <p class="erreur">Le service de vote ne répond pas pour l'instant. Réessayez dans quelques minutes.</p>
        {:else if phase === 'chargement'}
          <p class="gris">Chargement…</p>
        {:else if phase === 'before'}
          <p class="gris">Revenez à l'ouverture du vote.</p>
        {:else if phase === 'closed'}
          <div class="verdict">
            <p>Unanimité parmi les votes exprimés{NB}: <strong>{statut.unanimous_of_votes_cast ? 'oui' : 'non'}</strong></p>
            <p>Unanimité de toute la liste du cours{NB}: <strong>{statut.unanimous_of_roster ? 'oui' : 'non'}</strong></p>
          </div>
        {:else if etape === 'ni'}
          <form onsubmit={demanderCode}>
            <label for="ni">Votre NI, numéro d'identification ULaval (9&nbsp;chiffres)</label>
            <div class="rangee">
              <input id="ni" bind:value={ni} inputmode="numeric" autocomplete="off" maxlength="11" placeholder="111 222 333" required />
              <button class="bouton plein" disabled={occupe}>Recevoir un code <span class="fl">→</span></button>
            </div>
            <p class="petit gris">Un code à 6&nbsp;chiffres sera envoyé à votre adresse @ulaval.ca.</p>
          </form>
        {:else if etape === 'code'}
          <form onsubmit={verifier}>
            <label for="code">
              Code envoyé à <strong>{masque}</strong>, valide 15&nbsp;minutes. Vérifiez aussi le courrier indésirable.
            </label>
            <div class="rangee">
              <input id="code" bind:value={code} inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="000000" required />
              <button class="bouton plein" disabled={occupe}>Valider le code <span class="fl">→</span></button>
            </div>
            <p class="actions">
              <button type="button" class="lien" onclick={demanderCode} disabled={occupe}>Recevoir un autre code</button>
              <button type="button" class="lien" onclick={recommencer}>Changer de NI</button>
            </p>
          </form>
        {:else if etape === 'vote'}
          <form onsubmit={voter}>
            <fieldset>
              <legend>Acceptez-vous d'annuler l'examen 3 et d'adopter la nouvelle pondération et la nouvelle date de remise du travail final{NB}?</legend>
              <div class="choix">
                <label class:actif={choix === 'oui'}><span class="ligne"><input type="radio" name="choix" value="oui" bind:group={choix} /> Oui</span><span class="sens">Annuler l'examen&nbsp;3, nouvelle pondération, TP&nbsp;2 le 20 décembre</span></label>
                <label class:actif={choix === 'non'}><span class="ligne"><input type="radio" name="choix" value="non" bind:group={choix} /> Non</span><span class="sens">Garder le plan de cours actuel (TP&nbsp;2 le 18 décembre)</span></label>
              </div>
            </fieldset>
            {#if choix === 'non'}
              <label class="raison">
                <span>Pourquoi{NB}? <em>Facultatif</em></span>
                <textarea bind:value={raison} maxlength={RAISON_MAX} rows="4"
                  placeholder="Expliquez votre Non si vous le souhaitez."></textarea>
                <span class="petit gris">Anonyme comme votre vote{NB}: seul l'enseignant le lira, sans savoir qui l'a écrit. N'y mettez pas votre nom.</span>
              </label>
            {/if}
            <div class="rangee">
              <button class="bouton plein" disabled={occupe || !choix}>Enregistrer mon vote <span class="fl">→</span></button>
              <p class="petit gris">Un seul vote par personne, non modifiable.</p>
            </div>
          </form>
        {:else}
          <p class="merci">Merci, votre vote est enregistré.</p>
        {/if}

        {#if message}<p class="erreur" role="alert">{message}</p>{/if}
      </div>

      {#if statut}
        {@const n = Math.max(statut.roster || 0, 1)}
        <div class="resultats">
          <div class="res-tete">
            <p class="etiq">{phase === 'closed' ? 'Résultat' : 'Résultat en direct'}</p>
            <p class="participation">
              <span class="gros">{statut.voted}</span> étudiant.e{statut.voted > 1 ? '.s' : ''} sur {statut.roster}
              {statut.voted > 1 ? 'ont' : 'a'} voté.
            </p>
          </div>
          <div class="jauge" aria-hidden="true">
            <span class="j-oui" style="width: {100 * (statut.oui ?? 0) / n}%"></span>
            <span class="j-non" style="width: {100 * (statut.non ?? 0) / n}%"></span>
          </div>
          <dl>
            <div class="d-oui"><dt>Oui · annuler</dt><dd>{statut.oui ?? 0}</dd></div>
            <div class="d-non"><dt>Non · garder</dt><dd>{statut.non ?? 0}</dd></div>
            <div><dt>N'ont pas voté</dt><dd>{statut.not_voted ?? 0}</dd></div>
          </dl>
        </div>
      {/if}

      <p class="secret">
        <strong>Vote secret.</strong> Votre NI et le code servent seulement à vérifier que vous êtes sur la liste
        du cours et que vous votez une seule fois. Votre choix est enregistré à part, sans lien avec votre NI ni
        avec votre courriel.
      </p>
    </section>
  </div>
</div>

<style>
  .vote {
    display: flex; flex-direction: column; justify-content: center;
    min-height: calc(100svh - 3.4rem);
    padding: clamp(14px, 3vh, 40px) 0 clamp(14px, 2.6vh, 32px);
    gap: clamp(14px, 2.6vh, 32px);
  }

  /* ---------- En-tête ---------- */
  .tete { display: flex; flex-direction: column; gap: clamp(0.5rem, 1.4vh, 0.9rem); padding-bottom: clamp(12px, 2.2vh, 24px); border-bottom: var(--trait); }
  .tete-h { display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; }
  .tete-h .surtitre { flex: 1; }
  .tete-l { display: flex; justify-content: space-between; align-items: flex-end; gap: clamp(1.5rem, 4vw, 4rem); }
  .titre { font-size: clamp(2.1rem, min(5.4vw, 7.6vh), 4.2rem); line-height: 0.98; letter-spacing: -0.05em; white-space: nowrap; }
  .lead { font-size: 0.86rem; line-height: 1.6; max-width: 27rem; }
  .lead .unanimite { display: block; margin-top: 0.35rem; padding-left: 0.7rem; border-left: 0.28rem solid var(--accent); }
  .etat { display: inline-flex; align-items: center; gap: 0.6em; flex: none; font-size: 0.68rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; border: var(--trait); padding: 0.4rem 0.7rem; white-space: nowrap; }
  .pastille { width: 0.6rem; height: 0.6rem; background: var(--gris-2); }
  .etat.ouvert { border-color: var(--accent); color: var(--accent); }
  .etat.ouvert .pastille { background: var(--accent); animation: pouls 1.6s ease-in-out infinite; }
  @keyframes pouls { 50% { opacity: 0.25; } }
  @media (max-width: 1100px) { .tete-l { flex-direction: column; align-items: flex-start; } .lead { max-width: 40rem; } }
  @media (max-width: 520px) { .titre { white-space: normal; } }

  /* ---------- Grille ---------- */
  .grille { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: clamp(28px, 4.5vw, 72px); align-items: start; }
  @media (max-width: 900px) {
    .grille { grid-template-columns: 1fr; }
    .vote { min-height: 0; }
  }
  section { display: flex; flex-direction: column; gap: clamp(0.8rem, 1.9vh, 1.2rem); }
  h3.surtitre { margin: 0; }

  /* ---------- La proposition ---------- */
  .sens-vote { display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; }
  @media (max-width: 520px) { .sens-vote { grid-template-columns: 1fr; } }
  .carte { border: var(--trait); padding: clamp(0.6rem, 1.5vh, 0.9rem) 1rem; display: flex; flex-direction: column; gap: 0.45rem; font-size: 0.8rem; line-height: 1.5; }
  .carte .mot { font-size: 1.5rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; line-height: 1; }
  .carte.oui { background: var(--encre); color: var(--fond); }
  .carte.non .mot { color: var(--accent); }
  .carte.non { border-color: var(--accent); }

  table { width: 100%; border-collapse: collapse; font-size: 0.8rem; border-top: var(--trait); border-bottom: var(--trait); }
  th { text-align: left; font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gris); font-weight: 500; padding: 0.4rem 0.4rem; border-bottom: var(--trait-fin); }
  td { padding: clamp(0.16rem, 0.45vh, 0.38rem) 0.4rem; border-bottom: var(--trait-fin); }
  tbody tr:last-child td { border-bottom: 0; }
  .pct { text-align: right; white-space: nowrap; width: 5.5rem; }
  .court { margin-left: 0.6em; font-size: 0.66rem; letter-spacing: 0.08em; color: var(--gris); border: 1px solid var(--filet); padding: 0 0.4em; }
  tr.change td:last-child { color: var(--accent); font-weight: 600; }
  tr.annule td:first-child { text-decoration: line-through; color: var(--gris); }
  tr.annule td:last-child { color: var(--accent); font-weight: 600; }
  .note { font-size: 0.76rem; line-height: 1.55; color: var(--gris); }

  /* ---------- L'urne ---------- */
  .urne { border: var(--trait); padding: clamp(1rem, 2.4vh, 1.6rem) clamp(1rem, 2vw, 1.7rem); gap: clamp(0.9rem, 2.2vh, 1.4rem); background: #fff; }
  .urne-tete { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; flex-wrap: wrap; }
  .fenetre { font-size: 0.8rem; }

  .etapes { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.6rem; }
  .etapes li { display: flex; align-items: flex-start; gap: 0.55em; font-size: 0.8rem; font-weight: 600; line-height: 1.35; color: var(--gris); border-top: 3px solid var(--filet); padding-top: 0.55rem; }
  .etapes li em { display: block; font-style: normal; font-weight: 400; font-size: 0.7rem; }
  .etapes li.actif { color: var(--encre); border-top-color: var(--accent); }
  .etapes li.fait { border-top-color: var(--encre); }
  .num { display: inline-grid; place-items: center; width: 1.5rem; height: 1.5rem; flex: none; background: var(--filet); color: var(--encre); font-size: 0.78rem; }
  .etapes li.actif .num { background: var(--accent); color: #fff; }
  .etapes li.fait .num { background: var(--encre); color: var(--fond); }
  @media (max-width: 520px) { .etapes { grid-template-columns: 1fr; } }

  .action { display: flex; flex-direction: column; gap: 0.6rem; min-height: 5.5rem; justify-content: center; }
  form { display: flex; flex-direction: column; gap: 0.6rem; align-items: stretch; }
  .rangee { display: flex; gap: 0.7rem; align-items: center; flex-wrap: wrap; }
  .rangee .petit { margin: 0; }
  label { font-size: 0.82rem; line-height: 1.5; }
  input:not([type='radio']) {
    font: inherit; font-size: 1.35rem; letter-spacing: 0.14em; flex: 1 1 11rem; min-width: 0; max-width: 15rem;
    padding: 0.4rem 0.6rem; border: var(--trait); border-radius: 0; background: var(--fond); color: var(--encre);
  }
  .rangee .bouton { padding-block: 0.75rem; }
  input:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  button[disabled] { opacity: 0.45; cursor: not-allowed; }
  .actions { display: flex; gap: 1.2rem; flex-wrap: wrap; }
  .lien { color: var(--accent); font-size: 0.78rem; text-decoration: underline; text-underline-offset: 3px; padding: 0; }
  fieldset { border: 0; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.6rem; width: 100%; }
  legend { font-weight: 600; font-size: 0.95rem; line-height: 1.4; margin-bottom: 0.6rem; }
  .choix { display: grid; grid-template-columns: 1fr 1fr; gap: 0.7rem; width: 100%; }
  .choix label {
    display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 0.3em; cursor: pointer;
    border: var(--trait); padding: 0.7rem; font-size: 1.15rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
  }
  .choix label.actif { background: var(--encre); color: var(--fond); }
  .choix input { accent-color: var(--accent); }
  .raison { display: grid; gap: 0.35rem; margin: 0.9rem 0 0; font-size: 0.8rem; }
  .raison em { font-style: normal; color: var(--gris); font-size: 0.7rem; letter-spacing: 0.04em; text-transform: uppercase; }
  .raison textarea { width: 100%; box-sizing: border-box; font: inherit; padding: 0.55rem 0.65rem; border: 1px solid var(--encre); background: var(--fond); color: var(--encre); resize: vertical; }
  .choix .ligne { display: flex; align-items: center; gap: 0.6em; }
  .choix .sens { font-size: 0.68rem; font-weight: 500; letter-spacing: 0.02em; text-transform: none; line-height: 1.35; }
  .merci { font-size: 1.3rem; font-weight: 600; border-left: 0.34rem solid var(--accent); padding: 0.4rem 0 0.4rem 0.9rem; }
  .erreur { color: var(--accent); font-weight: 600; font-size: 0.85rem; }
  .verdict { display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.9rem; }

  /* ---------- Résultats ---------- */
  .resultats { display: flex; flex-direction: column; gap: 0.55rem; border-top: var(--trait-fin); padding-top: clamp(0.7rem, 1.8vh, 1.1rem); }
  .res-tete { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; flex-wrap: wrap; }
  .etiq { font-size: 0.66rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gris); font-weight: 600; }
  .participation { font-size: 0.82rem; }
  .gros { font-size: 1.3rem; font-weight: 600; color: var(--accent); margin-right: 0.15em; }
  .jauge { display: flex; height: 0.55rem; background: var(--fond-2); }
  .jauge span { display: block; height: 100%; transition: width 0.6s var(--courbe); }
  .j-oui { background: var(--encre); }
  .j-non { background: var(--accent); }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); margin: 0; }
  dl div { padding: 0.2rem 0.6rem 0 0; }
  dl div + div { border-left: var(--trait-fin); padding-left: 0.8rem; }
  dt { font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gris); }
  dd { margin: 0; font-size: clamp(1.5rem, 3.6vh, 2rem); font-weight: 600; line-height: 1.15; }
  .d-non dd { color: var(--accent); }

  .secret { font-size: 0.7rem; line-height: 1.5; color: var(--gris); border-top: var(--trait-fin); padding-top: 0.7rem; }
  .secret strong { color: var(--encre); }
</style>
