# Séance 13 : le problème fondamental de l'inférence causale, l'expérience
# aléatoire et la puissance statistique. Arel-Bundock (2021), chapitre 7;
# Arel-Bundock et al. (2025), Journal of Politics.
#
#   Rscript outils/seance13c_data.R      (depuis deck/)
#
# Écrit src/lib/data/seance13c.js. Tous les chiffres calculés que les
# diapos affichent viennent d'ici : le tableau des six personnes (fictif),
# les 20 tirages possibles, et 40 petites études simulées (la puissance).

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

# ---- La puissance : 40 équipes étudient le même vrai effet, petit (0,4
# point sur 10, écart type 2), avec 20 personnes par groupe chacune.
set.seed(2026)
vrai_p <- 0.4; n_p <- 20; k <- 40
etudes <- lapply(seq_len(k), function(i) {
  sans <- rnorm(n_p, mean = 5, sd = 2)
  avec <- rnorm(n_p, mean = 5 + vrai_p, sd = 2)
  t <- t.test(avec, sans)
  list(est = round(unname(diff(rev(t$estimate))), 3),
       bas = round(t$conf.int[1], 3), haut = round(t$conf.int[2], 3),
       sig = t$p.value < 0.05)
})
# Toutes les études mises ensemble : 800 personnes par groupe.
set.seed(2026)
tous_sans <- c(); tous_avec <- c()
for (i in seq_len(k)) {
  tous_sans <- c(tous_sans, rnorm(n_p, mean = 5, sd = 2))
  tous_avec <- c(tous_avec, rnorm(n_p, mean = 5 + vrai_p, sd = 2))
}
tt <- t.test(tous_avec, tous_sans)
sig <- sapply(etudes, `[[`, "sig")
est <- sapply(etudes, `[[`, "est")
PUISSANCE <- list(
  vrai = vrai_p, n = n_p, k = k,
  puissance = round(power.t.test(n = n_p, delta = vrai_p, sd = 2)$power, 3),
  etudes = etudes,
  n_sig = sum(sig),
  moy_sig = round(mean(est[sig & est > 0]), 3),
  n_sig_neg = sum(sig & est < 0),
  ensemble = list(est = round(unname(diff(rev(tt$estimate))), 3),
                  bas = round(tt$conf.int[1], 3), haut = round(tt$conf.int[2], 3))
)

js <- function(nom, x) paste0("export const ", nom, " = ", toJSON(x, auto_unbox = TRUE, digits = NA), ";")
writeLines(c(
  "// Généré par outils/seance13c_data.R — ne pas modifier à la main.",
  "/* Les six personnes (exemple fictif). */", js("SIX", SIX),
  "/* Les 20 façons de former deux groupes de trois. */", js("VINGT", VINGT),
  "/* La puissance : 40 petites études simulées, puis toutes ensemble. */", js("PUISSANCE", PUISSANCE)
), "src/lib/data/seance13c.js", useBytes = TRUE)
cat("ok\n")
