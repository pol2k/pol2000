# Séance 13 : le problème fondamental de l'inférence causale, et comment
# le contourner. Arel-Bundock (2021), chapitres 7, 12, 13 et 15.
#
#   Rscript outils/seance13c_data.R      (depuis deck/)
#
# Écrit src/lib/data/seance13c.js. Tous les chiffres calculés que les
# diapos affichent viennent d'ici : le tableau des six personnes (fictif),
# les 20 tirages possibles, les consoles R (le texte affiché et le code
# exécuté sont la même chaîne), les 1 000 tirages, et la double différence
# de la CES 2025 (lue dans seance8.js, produit par seance8_data.R).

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

# ---- Les consoles. Chaque bloc s'exécute dans le même environnement.
BLOCS <- list(
  deux_mondes = c(
    "set.seed(2026)\nn <- 10000\nsans_univ <- rnorm(n, mean = 5, sd = 2)\navec_univ <- sans_univ + 2   # effet : 2 points",
    "mean(avec_univ - sans_univ)"
  ),
  choix = c(
    "# les plus intéressé.e.s choisissent l'université\nuniversite <- ifelse(sans_univ > 5, 1, 0)\ninteret <- ifelse(universite == 1, avec_univ, sans_univ)",
    "moy_univ <- mean(interet[universite == 1])\nmoy_autres <- mean(interet[universite == 0])\nmoy_univ - moy_autres"
  ),
  hasard = c(
    "# pile ou face\nuniversite <- sample(c(0, 1), n, replace = TRUE)\ninteret <- ifelse(universite == 1, avec_univ, sans_univ)",
    "moy_univ <- mean(interet[universite == 1])\nmoy_autres <- mean(interet[universite == 0])\nmoy_univ - moy_autres"
  )
)
executer <- function(entree, env) {
  out <- capture.output(source(textConnection(entree), local = env, echo = FALSE, print.eval = TRUE))
  paste(out, collapse = "\n")
}
env <- new.env(parent = globalenv())
R13 <- lapply(BLOCS, function(b) lapply(b, function(e) list(`in` = e, out = executer(e, env))))

# ---- 1 000 tirages à pile ou face, 200 personnes chaque fois.
set.seed(2026)
pop_sans <- rnorm(200, mean = 5, sd = 2)
pop_avec <- pop_sans + 2
est_mille <- replicate(1000, {
  u <- sample(c(0, 1), 200, replace = TRUE)
  y <- ifelse(u == 1, pop_avec, pop_sans)
  mean(y[u == 1]) - mean(y[u == 0])
})
u_c <- ifelse(pop_sans > 5, 1, 0)
y_c <- ifelse(u_c == 1, pop_avec, pop_sans)
MILLE <- list(
  vrai = 2, n = 200, tirages = 1000,
  estimes = round(est_mille, 3),
  moyenne = round(mean(est_mille), 3),
  choix = round(mean(y_c[u_c == 1]) - mean(y_c[u_c == 0]), 3)
)

# ---- La double différence, CES 2025 (satisfaction envers la démocratie,
# 0 à 1, avant et après l'élection). Lu dans seance8.js.
s8 <- readLines("src/lib/data/seance8.js", encoding = "UTF-8")
ligne <- grep("^export const AVANT_APRES", s8, value = TRUE)
aa <- fromJSON(sub(";\\s*$", "", sub("^export const AVANT_APRES = ", "", ligne)))
g <- aa$gagnants; p <- aa$perdants
DD <- list(
  gagnants = g, perdants = p,
  var_g = round(g$apres - g$avant, 3),
  var_p = round(p$apres - p$avant, 3),
  ecart_avant = round(g$avant - p$avant, 3),
  ecart_apres = round(g$apres - p$apres, 3),
  contrefactuel = round(g$avant + (p$apres - p$avant), 3),
  dd = round((g$apres - g$avant) - (p$apres - p$avant), 3)
)

js <- function(nom, x) paste0("export const ", nom, " = ", toJSON(x, auto_unbox = TRUE, digits = NA), ";")
writeLines(c(
  "// Généré par outils/seance13c_data.R — ne pas modifier à la main.",
  "/* Les six personnes (exemple fictif). */", js("SIX", SIX),
  "/* Les 20 façons de former deux groupes de trois. */", js("VINGT", VINGT),
  "/* Consoles R, sorties réelles (options(width = 100)). */", js("R13", R13),
  "/* 1 000 tirages à pile ou face, 200 personnes. */", js("MILLE", MILLE),
  "/* Double différence, CES 2025 (valeurs de seance8.js). */", js("DD", DD)
), "src/lib/data/seance13c.js", useBytes = TRUE)
cat("ok\n")
