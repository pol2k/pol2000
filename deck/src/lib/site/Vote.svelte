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
  const DEFAUT = { opens: '2026-12-07T14:00:00.000Z', closes: '2026-12-08T23:00:00.000Z' };

  const PONDERATIONS = [
    { nom: 'Examen 1', avant: 15, apres: 20 },
    { nom: 'Examen 2', avant: 15, apres: 20 },
    { nom: 'Examen 3', avant: 15, apres: null },
    { nom: 'Travail de mi-session', court: 'TP 1', avant: 20, apres: 20 },
    { nom: 'Travail final', court: 'TP 2', avant: 25, apres: 30 },
    { nom: 'Datacamp 1re partie', avant: 5, apres: 5 },
    { nom: 'Datacamp 2e partie', avant: 5, apres: 5 }
  ];

  let statut = $state(null);       // réponse de /api/vote/status
  let horsLigne = $state(false);
  let etape = $state('ni');        // ni → code → vote → merci
  let ni = $state('');
  let code = $state('');
  let choix = $state('');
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
    if (await appeler('cast', { ni, code, choice: choix })) {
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
    <p class="surtitre monte"><span class="n">Vote</span> Examen 3 et pondération</p>
    <h2 class="titre monte">Annuler l'examen&nbsp;3&#8239;?</h2>
    <hr class="filet monte" />
    <p class="lead monte">
      L'examen 3 du jeudi 10 décembre ne pourra pas avoir lieu en raison de la grève des auxiliaires.
      La proposition&#8239;: on annule l'examen 3, qui vaut 15&nbsp;%, et on répartit ces 15&nbsp;% sur l'examen 1,
      l'examen 2 et le travail final.
    </p>
  </header>

  <div class="grille">
    <section class="proposition" aria-labelledby="t-prop">
      <h2 id="t-prop" class="surtitre">La proposition</h2>
      <table>
        <thead>
          <tr><th>Évaluation</th><th class="pct">Avant</th><th class="pct">Après</th></tr>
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
        <tfoot>
          <tr><td>Total</td><td class="pct">100&nbsp;%</td><td class="pct">100&nbsp;%</td></tr>
        </tfoot>
      </table>
      <p class="note">
        Pour le travail final (TP&nbsp;2), la boîte de remise sera ouverte et vous n'aurez qu'à déposer votre
        travail dans les délais convenus. Si un jour la grève se termine, les auxiliaires pourront corriger
        vos travaux normalement.
      </p>
      <p class="unanimite">La proposition est adoptée seulement si elle fait l'unanimité.</p>
    </section>

    <section class="urne" aria-labelledby="t-vote" aria-live="polite">
      <h2 id="t-vote" class="surtitre">Voter</h2>

      {#if phase === 'open'}
        <ol class="etapes" aria-label="Les trois étapes pour voter">
          <li class:actif={etape === 'ni'} class:fait={etape !== 'ni'}><span class="num">1</span> Votre NI (numéro de dossier, 9&nbsp;chiffres)</li>
          <li class:actif={etape === 'code'} class:fait={etape === 'vote' || etape === 'merci'}><span class="num">2</span> Le code à 6&nbsp;chiffres reçu à votre adresse @ulaval.ca</li>
          <li class:actif={etape === 'vote'} class:fait={etape === 'merci'}><span class="num">3</span> Votre vote&#8239;: Oui ou Non</li>
        </ol>
      {/if}

      <div class="question">
        <p class="q">Acceptez-vous d'annuler l'examen&nbsp;3 et d'adopter la nouvelle pondération{NB}?</p>
        <p><strong class="oui">Oui</strong> J'accepte la proposition&#8239;: l'examen 3 est annulé et ses 15&nbsp;% vont à l'examen 1 (20&nbsp;%), à l'examen 2 (20&nbsp;%) et au travail final (30&nbsp;%).</p>
        <p><strong class="non">Non</strong> Je refuse la proposition&#8239;: le plan de cours ne change pas (l'examen 3 reste prévu, pondération actuelle).</p>
      </div>

      <p class="fenetre">
        {#if phase === 'before'}
          Le vote ouvre le <strong>{quand(opens)}</strong> et ferme le <strong>{quand(closes)}</strong>.
        {:else if phase === 'closed'}
          Le vote est fermé depuis le <strong>{quand(closes)}</strong>.
        {:else}
          Le vote ferme le <strong>{quand(closes)}</strong>.
        {/if}
      </p>

      {#if statut}
        <p class="participation">
          <span class="gros">{statut.voted}</span> étudiant.e{statut.voted > 1 ? '.s' : ''} sur {statut.roster}
          {statut.voted > 1 ? 'ont' : 'a'} voté.
        </p>
      {/if}

      {#if statut && phase === 'open'}
        <div class="resultats direct">
          <p class="etiq encre">Résultat en direct</p>
          <dl>
            <div><dt>Oui · annuler</dt><dd>{statut.oui ?? 0}</dd></div>
            <div><dt>Non · garder</dt><dd>{statut.non ?? 0}</dd></div>
            <div><dt>N'ont pas voté</dt><dd>{statut.not_voted ?? 0}</dd></div>
          </dl>
        </div>
      {/if}

      {#if horsLigne}
        <p class="erreur">Le service de vote ne répond pas pour l'instant. Réessayez dans quelques minutes.</p>
      {:else if phase === 'chargement'}
        <p class="gris">Chargement…</p>
      {:else if phase === 'closed'}
        <div class="resultats">
          <p class="etiq encre">Résultat</p>
          <dl>
            <div><dt>Oui · annuler</dt><dd>{statut.oui}</dd></div>
            <div><dt>Non · garder</dt><dd>{statut.non}</dd></div>
            <div><dt>N'ont pas voté</dt><dd>{statut.not_voted}</dd></div>
          </dl>
          <p>Unanimité parmi les votes exprimés{NB}: <strong>{statut.unanimous_of_votes_cast ? 'oui' : 'non'}</strong></p>
          <p>Unanimité de toute la liste du cours{NB}: <strong>{statut.unanimous_of_roster ? 'oui' : 'non'}</strong></p>
        </div>
      {:else if phase === 'before'}
        <p class="gris">Revenez à l'ouverture du vote.</p>
      {:else if etape === 'ni'}
        <form onsubmit={demanderCode}>
          <p class="pas"><span class="num">1</span> Votre NI</p>
          <label for="ni">Numéro d'identification de l'Université Laval (9 chiffres)</label>
          <input id="ni" bind:value={ni} inputmode="numeric" autocomplete="off" maxlength="11" placeholder="111 222 333" required />
          <button class="bouton plein" disabled={occupe}>Recevoir un code <span class="fl">→</span></button>
          <p class="petit gris">
            Un code à 6 chiffres sera envoyé à votre adresse @ulaval.ca inscrite au cours.
          </p>
        </form>
      {:else if etape === 'code'}
        <form onsubmit={verifier}>
          <p class="pas"><span class="num">2</span> Le code reçu</p>
          <p>
            Un code a été envoyé à <strong>{masque}</strong>. Il est valide 15 minutes.
            Vérifiez aussi le courrier indésirable.
          </p>
          <label for="code">Code à 6 chiffres</label>
          <input id="code" bind:value={code} inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="000000" required />
          <button class="bouton plein" disabled={occupe}>Valider le code <span class="fl">→</span></button>
          <p class="actions">
            <button type="button" class="lien" onclick={demanderCode} disabled={occupe}>Recevoir un autre code</button>
            <button type="button" class="lien" onclick={recommencer}>Changer de NI</button>
          </p>
        </form>
      {:else if etape === 'vote'}
        <form onsubmit={voter}>
          <p class="pas"><span class="num">3</span> Votre vote</p>
          <fieldset>
            <legend>Acceptez-vous d'annuler l'examen 3 et d'adopter la nouvelle pondération{NB}?</legend>
            <div class="choix">
              <label class:actif={choix === 'oui'}><span class="ligne"><input type="radio" name="choix" value="oui" bind:group={choix} /> Oui</span><span class="sens">Annuler l'examen&nbsp;3, nouvelle pondération</span></label>
              <label class:actif={choix === 'non'}><span class="ligne"><input type="radio" name="choix" value="non" bind:group={choix} /> Non</span><span class="sens">Garder le plan de cours actuel</span></label>
            </div>
          </fieldset>
          <button class="bouton plein" disabled={occupe || !choix}>Enregistrer mon vote <span class="fl">→</span></button>
          <p class="petit gris">Un seul vote par personne. Il ne pourra pas être modifié.</p>
        </form>
      {:else}
        <p class="merci">Merci, votre vote est enregistré.</p>
      {/if}

      {#if message}<p class="erreur" role="alert">{message}</p>{/if}

      <p class="secret petit gris">
        Le vote est secret. Votre NI et le code servent seulement à vérifier que vous êtes sur la liste du
        cours et que vous votez une seule fois. Votre choix est enregistré à part, sans lien avec votre NI ni
        avec votre courriel.
      </p>
    </section>
  </div>
</div>

<style>
  
  .tete { display: flex; flex-direction: column; gap: 1rem; padding: clamp(28px, 5vh, 56px) 0 clamp(20px, 4vh, 36px); border-bottom: var(--trait); }
  .titre { font-size: clamp(2.2rem, 6vw, 4.2rem); line-height: 0.98; letter-spacing: -0.05em; }
  .grille { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); padding-top: 2rem; align-items: start; }
  @media (max-width: 860px) { .grille { grid-template-columns: 1fr; } }
  section { display: flex; flex-direction: column; gap: 1rem; }

  table { width: 100%; border-collapse: collapse; font-size: 0.86rem; border-top: var(--trait); border-bottom: var(--trait); }
  th { text-align: left; font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gris); font-weight: 500; padding: 0.55rem 0.4rem; border-bottom: var(--trait); }
  td { padding: 0.5rem 0.4rem; border-bottom: var(--trait-fin); }
  .pct { text-align: right; white-space: nowrap; width: 5.5rem; }
  .court { margin-left: 0.6em; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--gris); border: 1px solid var(--filet); padding: 0.05em 0.4em; }
  tr.change td:last-child { color: var(--accent); font-weight: 600; }
  tr.annule td:first-child { text-decoration: line-through; color: var(--gris); }
  tr.annule td:last-child { color: var(--accent); font-weight: 600; }
  tfoot td { font-weight: 600; border-bottom: 0; }
  .note { font-size: 0.86rem; line-height: 1.6; }
  .unanimite { border: var(--trait); border-color: var(--accent); border-width: 3px; padding: 0.8rem 1rem; font-weight: 600; }

  .urne { border: var(--trait); padding: 1.2rem 1.3rem 1.4rem; }
  .fenetre { font-size: 0.9rem; }
  .participation { font-size: 0.9rem; border-top: var(--trait-fin); border-bottom: var(--trait-fin); padding: 0.6rem 0; }
  .gros { font-size: 1.6rem; font-weight: 600; color: var(--accent); margin-right: 0.2em; }
  form { display: flex; flex-direction: column; gap: 0.7rem; align-items: flex-start; }
  .pas { font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 600; display: flex; align-items: center; gap: 0.6em; }
  .num { display: inline-grid; place-items: center; width: 1.6rem; height: 1.6rem; background: var(--encre); color: var(--fond); }
  label { font-size: 0.82rem; }
  input:not([type='radio']) {
    font: inherit; font-size: 1.4rem; letter-spacing: 0.14em; width: 100%; max-width: 16rem;
    padding: 0.45rem 0.6rem; border: var(--trait); border-radius: 0; background: #fff; color: var(--encre);
  }
  input:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  button[disabled] { opacity: 0.45; cursor: not-allowed; }
  .actions { display: flex; gap: 1.2rem; flex-wrap: wrap; }
  .lien { color: var(--accent); font-size: 0.8rem; text-decoration: underline; text-underline-offset: 3px; padding: 0; }
  fieldset { border: 0; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.8rem; width: 100%; }
  legend { font-weight: 600; font-size: 1.02rem; line-height: 1.4; margin-bottom: 0.8rem; }
  .choix { display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; width: 100%; }
  .choix label {
    display: flex; align-items: center; justify-content: center; gap: 0.6em; cursor: pointer;
    border: var(--trait); padding: 0.9rem; font-size: 1.15rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
  }
  .choix label.actif { background: var(--encre); color: var(--fond); }
  .choix input { accent-color: var(--accent); }
  .merci { font-size: 1.3rem; font-weight: 600; border-left: 0.34rem solid var(--accent); padding: 0.4rem 0 0.4rem 0.9rem; }
  .erreur { color: var(--accent); font-weight: 600; font-size: 0.88rem; }
  .resultats { display: flex; flex-direction: column; gap: 0.7rem; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); border-top: var(--trait); border-bottom: var(--trait); }
  dl div { padding: 0.6rem 0.4rem; border-right: var(--trait-fin); }
  dl div:last-child { border-right: 0; }
  dt { font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gris); }
  dd { font-size: 2rem; font-weight: 600; }
  .secret { border-top: var(--trait-fin); padding-top: 0.8rem; margin-top: 0.4rem; }
  .direct { border-top: var(--trait-fin); padding-top: 0.6rem; }
  .etapes { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.45rem; border-top: var(--trait-fin); border-bottom: var(--trait-fin); padding: 0.7rem 0; }
  .etapes li { display: flex; align-items: center; gap: 0.6em; font-size: 0.86rem; color: var(--gris); }
  .etapes li .num { background: var(--filet); color: var(--encre); flex: none; }
  .etapes li.actif { color: var(--encre); font-weight: 600; }
  .etapes li.actif .num { background: var(--accent); color: #fff; }
  .etapes li.fait .num { background: var(--encre); color: var(--fond); }
  .question { border: var(--trait); border-color: var(--encre); padding: 0.8rem 0.9rem; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.84rem; line-height: 1.5; }
  .question .q { font-weight: 600; font-size: 0.98rem; line-height: 1.4; }
  .question strong { display: inline-block; min-width: 2.6rem; text-transform: uppercase; letter-spacing: 0.08em; }
  .choix label { flex-direction: column; text-align: center; }
  .choix .ligne { display: flex; align-items: center; gap: 0.6em; }
  .choix .sens { font-size: 0.68rem; font-weight: 500; letter-spacing: 0.02em; text-transform: none; line-height: 1.35; }
</style>
