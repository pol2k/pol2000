# Séance 13 : le problème fondamental de l'inférence causale et l'expérience
# aléatoire. Arel-Bundock (2021), chapitre 7.
#
#   Rscript outils/seance13c_data.R      (depuis deck/)
#
# Écrit src/lib/data/seance13c.js. Tous les chiffres calculés que les
# diapos affichent viennent d'ici : le tableau des six personnes (fictif),
# les 20 tirages possibles, trois tirages qu'on montre un à un, et les
# schémas des biais (données inventées).

options(width = 100, OutDec = ",")
library(jsonlite)

# ---- Les six personnes (exemple fictif). Intérêt pour la politique, 0 à 10.
noms <- c("Jade", "Félix", "Karim", "Léa", "Samuel", "Anh")
sans <- c(3, 6, 2, 7, 4, 5)
avec <- c(6, 8, 3, 8, 6, 8)
effet <- avec - sans
vrai <- mean(effet)
stopifnot(vrai == 2)

# Chacun choisit : les trois plus intéressé.e.s au départ vont à l'université.
choix <- noms[order(-sans)][1:3]
t_c <- noms %in% choix
est_choix <- mean(avec[t_c]) - mean(sans[!t_c])
depart <- mean(sans[t_c]) - mean(sans[!t_c])
stopifnot(est_choix == 5, depart == 3)

# Les 20 façons de former deux groupes de trois.
combis <- combn(6, 3)
VINGT <- lapply(seq_len(ncol(combis)), function(k) {
  t <- seq_len(6) %in% combis[, k]
  list(membres = noms[t], estime = round(mean(avec[t]) - mean(sans[!t]), 3))
})
moy20 <- mean(sapply(VINGT, `[[`, "estime"))
stopifnot(abs(moy20 - 2) < 1e-9)

# Le tirage montré en classe : Jade, Félix, Samuel.
piece <- c("Jade", "Félix", "Samuel")
t_p <- noms %in% piece
est_piece <- mean(avec[t_p]) - mean(sans[!t_p])
stopifnot(abs(est_piece - 2) < 1e-9)

SIX <- list(
  noms = noms, sans = sans, avec = avec, effet = effet, vrai = vrai,
  choix = choix, est_choix = est_choix, depart = depart,
  moy_choix_avec = mean(avec[t_c]), moy_choix_sans = mean(sans[!t_c]),
  piece = piece, est_piece = est_piece,
  moy_piece_avec = round(mean(avec[t_p]), 2), moy_piece_sans = round(mean(sans[!t_p]), 2),
  moy20 = moy20
)

# ---- On relance la pièce : trois tirages parmi les 20 (le premier est
# celui de la diapo « À pile ou face »).
tirages <- list(piece, c("Jade", "Léa", "Anh"), c("Félix", "Karim", "Samuel"))
RELANCE <- list(
  tirages = lapply(tirages, function(g) {
    t <- noms %in% g
    list(membres = g, estime = round(mean(avec[t]) - mean(sans[!t]), 2),
         moy_avec = round(mean(avec[t]), 2), moy_sans = round(mean(sans[!t]), 2))
  }),
  n = length(VINGT),
  min = min(sapply(VINGT, `[[`, "estime")), max = max(sapply(VINGT, `[[`, "estime")),
  moy = moy20
)

# ---- Les biais (données inventées, pour les schémas). Scolarité (années)
# et intérêt pour la politique (0 à 10). Arel-Bundock (2021), ch. 8 à 10.
set.seed(13)
n_b <- 60
scol <- round(runif(n_b, 8, 20), 1)
inter <- round(0.5 + 0.3 * scol + rnorm(n_b, sd = 1.2), 1)
pente <- function(x, y) unname(coef(lm(y ~ x)))
complet <- pente(scol, inter)
# Sélection sur Y : les moins intéressés ne répondent pas au sondage.
seuil <- 5
garde <- inter >= seuil
selec <- pente(scol[garde], inter[garde])
# Mesure : la scolarité déclarée avec des erreurs.
scol_obs <- round(scol + rnorm(n_b, sd = 3), 1)
obs <- pente(scol_obs, inter)
# Une échelle : quatre questions, chacune avec autant d'erreur que la
# mesure ci-dessus; leur moyenne a moins d'erreur.
items <- sapply(1:4, function(k) scol + rnorm(n_b, sd = 3))
scol_4 <- round(rowMeans(items), 1)
echelle <- pente(scol_4, inter)
# Variable omise : une famille qui parle de politique (Z) pousse vers plus de
# scolarité et vers plus d'intérêt. Vrai effet de la scolarité : 0,3.
z <- rnorm(2000)
xo <- 14 + 1.5 * z + rnorm(2000, sd = 2)
yo <- 0.3 * xo + 0.8 * z + rnorm(2000)
omise <- pente(xo, yo)
stopifnot(selec[2] < complet[2], obs[2] < complet[2], omise[2] > 0.3, echelle[2] > obs[2])
BIAIS <- list(
  points = lapply(seq_len(n_b), function(i) c(scol[i], inter[i], scol_obs[i], scol_4[i])),
  seuil = seuil,
  complet = round(complet, 3), selection = round(selec, 3), mesure = round(obs, 3), echelle = round(echelle, 3),
  omise = list(vrai = 0.3, trouve = round(omise[2], 3))
)

js <- function(nom, x) paste0("export const ", nom, " = ", toJSON(x, auto_unbox = TRUE, digits = NA), ";")
writeLines(c(
  "// Généré par outils/seance13c_data.R — ne pas modifier à la main.",
  "/* Les six personnes (exemple fictif). */", js("SIX", SIX),
  "/* Les 20 façons de former deux groupes de trois. */", js("VINGT", VINGT),
  "/* On relance la pièce : trois tirages, et l'étendue des 20. */", js("RELANCE", RELANCE),
  "/* Les biais : 60 points inventés (X, intérêt, X mal mesuré, X mesuré par quatre questions) et les pentes. */", js("BIAIS", BIAIS)
), "src/lib/data/seance13c.js", useBytes = TRUE)
cat("ok\n")
