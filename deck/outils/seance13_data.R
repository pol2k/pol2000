# Séance 13 : les biais. Simulations inspirées d'Arel-Bundock (2021),
# chapitres 8 à 11 (variable omise, sélection, mesure).
#
#   Rscript outils/seance13_data.R      (depuis deck/)
#
# Écrit src/lib/data/seance13.js. Même principe qu'à la séance 11 : chaque
# simulation est un bloc complet, tel qu'il paraît sur la diapo, avec
# set.seed() et n. Un.e étudiant.e qui le recopie dans Positron obtient
# exactement les mêmes chiffres. Le texte affiché et le code exécuté sont la
# même chaîne : rien n'est tapé à la main. On connaît le vrai effet parce
# qu'on l'a écrit nous-mêmes, et on regarde quel modèle le retrouve.

options(width = 100)

BLOCS <- list(
  # Variable omise (ch. 8, p. 148-149) : l'éducation des parents agit sur
  # les livres à la maison et sur la performance de l'enfant. Vrai effet des
  # livres : 0,5. Biais vers le haut.
  omise = c(
    "set.seed(2026)\nn <- 100000\neduc_parents <- rnorm(n)\nlivres <- educ_parents + rnorm(n)\nperformance <- 0.5 * livres +\n  2 * educ_parents + rnorm(n)",
    "coef(lm(performance ~ livres))",
    "coef(lm(performance ~ livres + educ_parents))"
  ),
  # Variable omise, biais vers le bas (ch. 8, p. 154-155) : l'exercice
  # améliore la santé, et les gens qui font de l'exercice boivent moins.
  # Vrai effet de l'alcool : -0,2.
  omise_bas = c(
    "set.seed(2026)\nn <- 100000\nexercice <- rnorm(n)\nalcool <- -0.5 * exercice + rnorm(n)\nsante <- -0.2 * alcool +\n  1 * exercice + rnorm(n)",
    "coef(lm(sante ~ alcool))",
    "coef(lm(sante ~ alcool + exercice))"
  ),
  # Sélection sur la variable dépendante (ch. 9, figure 9.1). Vrai effet : 0,8.
  selection = c(
    "set.seed(2026)\nn <- 100000\nX <- rnorm(n)\nY <- 0.8 * X + rnorm(n)",
    "coef(lm(Y ~ X))",
    "coef(lm(Y ~ X, subset = Y > 0))",
    "coef(lm(Y ~ X, subset = X > 0))"
  ),
  # Sélection sur une collision : le biais de publication (ch. 9, figure
  # 9.2). L'intérêt et la rigueur n'ont aucun lien; la revue publie les
  # articles dont l'intérêt et la rigueur, ensemble, dépassent un seuil.
  publication = c(
    "set.seed(2026)\nn <- 100000\ninteret <- rnorm(n)\nrigueur <- rnorm(n)\npublie <- interet + rigueur > 1.5",
    "mean(publie)",
    "coef(lm(interet ~ rigueur))",
    "coef(lm(interet ~ rigueur, subset = publie))"
  ),
  # Sélection dans le traitement (ch. 9, p. 165-166) : l'aptitude pousse à
  # l'université et fait gagner plus, université ou pas. Vrai effet de
  # l'université : 5 (milliers de dollars, données simulées).
  traitement = c(
    "set.seed(2026)\nn <- 100000\naptitude <- rnorm(n)\nuniversite <- as.numeric(aptitude + rnorm(n) > 0)\nrevenu <- 50 + 5 * universite +\n  8 * aptitude + rnorm(n, sd = 10)",
    "coef(lm(revenu ~ universite))",
    "coef(lm(revenu ~ universite + aptitude))"
  ),
  # Mesure (ch. 10, p. 174-175). Vrai effet : 1. Une erreur dans X aplatit
  # la pente; une erreur dans Y la laisse en place, mais l'erreur type
  # grandit.
  mesure = c(
    "set.seed(2026)\nn <- 100000\nX <- rnorm(n)\nY <- 1 * X + rnorm(n)\nX_mesure <- X + rnorm(n)\nY_mesure <- Y + rnorm(n, sd = 2)",
    "coef(lm(Y ~ X))",
    "coef(lm(Y ~ X_mesure))",
    "coef(summary(lm(Y ~ X)))[, 1:2]",
    "coef(summary(lm(Y_mesure ~ X)))[, 1:2]"
  ),
  # La séance 9 : une échelle de plusieurs questions se trompe moins
  # qu'une seule question. Chaque question = le concept + une erreur.
  items = c(
    "set.seed(2026)\nn <- 100000\nconcept <- rnorm(n)\nY <- 1 * concept + rnorm(n)\nq1 <- concept + rnorm(n)\nq2 <- concept + rnorm(n)\nq3 <- concept + rnorm(n)\nq4 <- concept + rnorm(n)",
    "coef(lm(Y ~ q1))",
    "echelle <- (q1 + q2 + q3 + q4) / 4\ncoef(lm(Y ~ echelle))"
  ),
  # Une variable de contrôle mal mesurée (ch. 10, figure 10.3, et la
  # simulation de l'annexe, p. 349). Vrai effet de X : 1.
  controle = c(
    "set.seed(2026)\nn <- 100000\nZ <- rnorm(n)\nX <- Z + rnorm(n)\nY <- 1 * X + Z + rnorm(n)\nZ_mesure <- Z + rnorm(n)",
    "coef(lm(Y ~ X))",
    "coef(lm(Y ~ X + Z))",
    "coef(lm(Y ~ X + Z_mesure))"
  )
)

executer <- function(entree, env) {
  out <- capture.output(source(textConnection(entree), local = env, echo = FALSE, print.eval = TRUE))
  paste(out, collapse = "\n")
}

SIMS <- list()
ENVS <- list()
for (nom in names(BLOCS)) {
  env <- new.env(parent = globalenv())
  SIMS[[nom]] <- lapply(BLOCS[[nom]], function(e) list(`in` = e, out = executer(e, env)))
  ENVS[[nom]] <- env
}

b <- function(f, env, var, subset = NULL) {
  d <- as.data.frame(as.list(env)[sapply(as.list(env), length) == env$n])
  if (!is.null(subset)) d <- d[subset, , drop = FALSE]
  unname(coef(lm(f, data = d))[var])
}
r3 <- function(v) round(v, 3)

# ---- les coefficients que les figures écrivent (mêmes données que les consoles)
e <- ENVS$omise
OMISE <- list(vrai = 0.5,
              sans = b(performance ~ livres, e, "livres"),
              avec = b(performance ~ livres + educ_parents, e, "livres"))
e <- ENVS$omise_bas
OMISE_BAS <- list(vrai = -0.2,
                  sans = b(sante ~ alcool, e, "alcool"),
                  avec = b(sante ~ alcool + exercice, e, "alcool"))

# L'aiguille : le biais ne disparaît pas avec plus de données. Pour chaque
# taille d'échantillon, 40 échantillons tirés des mêmes équations; chaque
# estimé est un trait sur le cadran.
set.seed(2026)
AIGUILLE <- lapply(c(100, 1000, 100000), function(taille) {
  est <- replicate(40, {
    ep <- rnorm(taille)
    li <- ep + rnorm(taille)
    pe <- 0.5 * li + 2 * ep + rnorm(taille)
    unname(coef(lm(pe ~ li))[2])
  })
  list(n = taille, estimes = r3(est))
})

# Sélection sur Y : 300 points et les trois droites.
e <- ENVS$selection
co <- function(f, sub = NULL) { d <- data.frame(X = e$X, Y = e$Y); if (!is.null(sub)) d <- d[sub, ]; m <- coef(lm(f, data = d)); list(a = unname(m[1]), b = unname(m[2])) }
SELECTION <- list(
  vrai = 0.8,
  points = lapply(1:300, function(i) list(x = r3(e$X[i]), y = r3(e$Y[i]))),
  tout = co(Y ~ X), surY = co(Y ~ X, e$Y > 0), surX = co(Y ~ X, e$X > 0)
)

# Publication : 400 points, publié ou non, et les deux droites.
e <- ENVS$publication
dp <- data.frame(i = e$interet, r = e$rigueur)
m0 <- coef(lm(i ~ r, data = dp)); m1 <- coef(lm(i ~ r, data = dp[e$publie, ]))
PUBLICATION <- list(
  seuil = 1.5, part = mean(e$publie),
  points = lapply(1:400, function(k) list(x = r3(e$rigueur[k]), y = r3(e$interet[k]), p = e$publie[k])),
  tout = list(a = unname(m0[1]), b = unname(m0[2])), publies = list(a = unname(m1[1]), b = unname(m1[2]))
)

# Traitement : les trois revenus moyens. Le revenu des diplômé.e.s dans le
# monde sans université ne s'observe jamais; la simulation, elle, le connaît
# (même aptitude, même bruit, sans les 5).
e <- ENVS$traitement
r0 <- e$revenu - 5 * e$universite
TRAITEMENT <- list(
  vrai = 5,
  diplomes = mean(e$revenu[e$universite == 1]),
  autres = mean(e$revenu[e$universite == 0]),
  diplomes_sans = mean(r0[e$universite == 1]),
  sans = b(revenu ~ universite, e, "universite"),
  avec = b(revenu ~ universite + aptitude, e, "universite")
)

# Mesure : 300 points, X vrai et mesuré, Y vrai et mesuré; les pentes et
# les erreurs types (estimées sur les 100 000).
e <- ENVS$mesure
se <- function(f) { s <- coef(summary(lm(f, data = data.frame(X = e$X, Y = e$Y, X_mesure = e$X_mesure, Y_mesure = e$Y_mesure)))); list(a = s[1, 1], b = s[2, 1], se = s[2, 2]) }
MESURE <- list(
  vrai = 1,
  points = lapply(1:300, function(i) list(x = r3(e$X[i]), y = r3(e$Y[i]), xm = r3(e$X_mesure[i]), ym = r3(e$Y_mesure[i]))),
  juste = se(Y ~ X), erreurX = se(Y ~ X_mesure), erreurY = se(Y_mesure ~ X)
)

# Plusieurs questions : la pente selon le nombre de questions dans
# l'échelle, de 1 à 8 (mêmes équations, chaque question a son erreur).
set.seed(2026)
nn <- 100000
concept <- rnorm(nn)
Yc <- 1 * concept + rnorm(nn)
Q <- sapply(1:8, function(k) concept + rnorm(nn))
ITEMS <- lapply(1:8, function(k) list(k = k, pente = unname(coef(lm(Yc ~ rowMeans(Q[, 1:k, drop = FALSE])))[2])))
e <- ENVS$items
ITEMS_CONSOLE <- list(une = b(Y ~ q1, e, "q1"),
                      quatre = unname(coef(lm(e$Y ~ I((e$q1 + e$q2 + e$q3 + e$q4) / 4)))[2]))

# Contrôle mal mesuré.
e <- ENVS$controle
CONTROLE <- list(vrai = 1,
                 sans = b(Y ~ X, e, "X"),
                 avec = b(Y ~ X + Z, e, "X"),
                 mesure = b(Y ~ X + Z_mesure, e, "X"))
# La part du biais qui passe malgré le contrôle mal mesuré (pour Flux).
CONTROLE$passe <- (CONTROLE$mesure - CONTROLE$vrai) / (CONTROLE$sans - CONTROLE$vrai)

J <- function(x) jsonlite::toJSON(x, auto_unbox = TRUE, digits = NA)
sortie <- file.path("src", "lib", "data", "seance13.js")
writeLines(c(
  "// Généré par outils/seance13_data.R : ne pas modifier à la main.",
  "// Simulations inspirées d'Arel-Bundock (2021), chapitres 8 à 10, avec set.seed(2026).",
  paste0("export const SIMS = ", J(SIMS), ";"),
  paste0("export const OMISE = ", J(OMISE), ";"),
  paste0("export const OMISE_BAS = ", J(OMISE_BAS), ";"),
  paste0("export const AIGUILLE = ", J(AIGUILLE), ";"),
  paste0("export const SELECTION = ", J(SELECTION), ";"),
  paste0("export const PUBLICATION = ", J(PUBLICATION), ";"),
  paste0("export const TRAITEMENT = ", J(TRAITEMENT), ";"),
  paste0("export const MESURE = ", J(MESURE), ";"),
  paste0("export const ITEMS = ", J(ITEMS), ";"),
  paste0("export const ITEMS_CONSOLE = ", J(ITEMS_CONSOLE), ";"),
  paste0("export const CONTROLE = ", J(CONTROLE), ";")
), sortie)

for (nom in names(SIMS)) {
  cat("\n==", nom, "\n")
  for (l in SIMS[[nom]]) if (nzchar(l$out)) cat(l$out, "\n")
}
cat("\n== AIGUILLE\n"); for (a in AIGUILLE) cat(a$n, range(a$estimes), "\n")
cat("\n== TRAITEMENT\n"); str(TRAITEMENT)
cat("\n== ITEMS\n"); for (i in ITEMS) cat(i$k, round(i$pente, 3), "\n")
cat("\n== CONTROLE\n"); str(CONTROLE)
cat("\n== PUBLICATION part", PUBLICATION$part, "\n")
