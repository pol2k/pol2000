# Séance 13 : l'atelier du travail final, refait de bout en bout sur la
# CES 2025 (Medeiros 2021, adapté). Le même code que le script montré en
# classe (~/pol2000-seance13-atelier.R) : Y, X, quatre contrôles, deux
# régressions.
#
#   CES2025_DTA=~/ces2025_project/ces2025.dta Rscript outils/seance13_atelier.R   (depuis deck/)
#
# Écrit src/lib/data/seance13_atelier.js (les deux modèles) et les deux
# graphiques univariés, tels que ggplot les dessine en classe :
# brouillons/img/s13-atelier-y.png et s13-atelier-x.png (la séance 13 est
# retenue hors du site; voir brouillons/README.md).

suppressMessages({ library(dplyr); library(haven); library(ggplot2); library(jsonlite) })
df_raw <- read_dta(Sys.getenv("CES2025_DTA", "~/ces2025_project/ces2025.dta"))
df_clean <- data.frame(id = 1:nrow(df_raw))
df_clean$conservateur <- case_when(df_raw$cps25_party_rating_24 >= 0 ~ as.numeric(df_raw$cps25_party_rating_24))
df_clean$populiste <- case_when(
  df_raw$pes25_populism_3 == 1 ~ 0, df_raw$pes25_populism_3 == 2 ~ 0.25,
  df_raw$pes25_populism_3 == 3 ~ 0.5, df_raw$pes25_populism_3 == 4 ~ 0.75,
  df_raw$pes25_populism_3 == 5 ~ 1)
df_clean$age <- as.numeric(df_raw$cps25_age_in_years)
df_clean$femme <- case_when(df_raw$cps25_genderid == 2 ~ 1, df_raw$cps25_genderid == 1 ~ 0)
df_clean$universitaire <- case_when(df_raw$cps25_education >= 9 & df_raw$cps25_education <= 11 ~ 1,
                                    df_raw$cps25_education <= 8 ~ 0)
df_clean$quebec <- case_when(df_raw$cps25_province == 11 ~ 1, df_raw$cps25_province != 11 ~ 0)

g_y <- ggplot(df_clean, aes(x = conservateur)) +
  geom_histogram(binwidth = 10, boundary = 0, fill = "grey40", color = "white") +
  labs(x = "Sentiment envers le Parti conservateur (0 à 100)", y = "Nombre de répondants")
g_x <- df_clean |> filter(!is.na(populiste)) |>
  ggplot(aes(x = populiste)) +
  geom_bar(fill = "grey40") +
  labs(x = "« Les politiciens ne se soucient pas des gens »\n(0 = fortement en désaccord, 1 = fortement d'accord)",
       y = "Nombre de répondants")
ggsave("brouillons/img/s13-atelier-y.png", g_y, width = 6.4, height = 4.2, dpi = 150)
ggsave("brouillons/img/s13-atelier-x.png", g_x, width = 6.4, height = 4.2, dpi = 150)

modele1 <- lm(conservateur ~ populiste, data = df_clean)
modele2 <- lm(conservateur ~ populiste + age + femme + universitaire + quebec, data = df_clean)
ligne <- function(m) {
  s <- summary(m)$coefficients
  list(coef = setNames(as.list(round(s[, 1], 3)), rownames(s)),
       se = setNames(as.list(round(s[, 2], 3)), rownames(s)),
       p = setNames(as.list(signif(s[, 4], 3)), rownames(s)),
       n = nobs(m), r2 = round(summary(m)$r.squared, 3))
}
ATELIER <- list(
  n_ces = nrow(df_raw),
  modele1 = ligne(modele1), modele2 = ligne(modele2),
  x_compte = as.list(table(df_clean$populiste)),
  y_moyenne = round(mean(df_clean$conservateur, na.rm = TRUE), 2)
)
writeLines(c("// Généré par outils/seance13_atelier.R — ne pas modifier à la main.",
  paste0("export const ATELIER = ", toJSON(ATELIER, auto_unbox = TRUE, digits = NA), ";")),
  "src/lib/data/seance13_atelier.js", useBytes = TRUE)
cat("ok\n")
