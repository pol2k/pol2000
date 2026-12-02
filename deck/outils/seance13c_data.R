# Séance 13 : le problème fondamental de l'inférence causale et l'expérience
# aléatoire. Arel-Bundock (2021), chapitre 7.
#
#   Rscript outils/seance13c_data.R      (depuis deck/)
#
# Écrit src/lib/data/seance13c.js. Tous les chiffres calculés que les
# diapos affichent viennent d'ici : le tableau des six personnes (fictif),
# les 20 tirages possibles, et trois tirages qu'on montre un à un.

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

js <- function(nom, x) paste0("export const ", nom, " = ", toJSON(x, auto_unbox = TRUE, digits = NA), ";")
writeLines(c(
  "// Généré par outils/seance13c_data.R — ne pas modifier à la main.",
  "/* Les six personnes (exemple fictif). */", js("SIX", SIX),
  "/* Les 20 façons de former deux groupes de trois. */", js("VINGT", VINGT),
  "/* On relance la pièce : trois tirages, et l'étendue des 20. */", js("RELANCE", RELANCE)
), "src/lib/data/seance13c.js", useBytes = TRUE)
cat("ok\n")
