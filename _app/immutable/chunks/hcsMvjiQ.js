var e={n:20180,moyenne:49.72,ecartType:17.54},t=[30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70],n=[{n:10,effectifs:[0,0,0,0,1,1,0,9,9,14,11,25,22,39,55,51,69,59,70,66,79,66,76,50,63,35,35,24,24,16,13,7,3,4,1,2,0,0,1,0],moyenne:49.87,ecartTypeDesMoyennes:5.33,erreurType:5.55,min:34.9,max:68.6},{n:50,effectifs:[0,0,0,0,0,0,0,0,1,0,0,2,0,15,17,40,79,112,139,139,162,122,78,51,30,8,4,1,0,0,0,0,0,0,0,0,0,0,0,0],moyenne:49.6,ecartTypeDesMoyennes:2.55,erreurType:2.48,min:38.78,max:57.14},{n:200,effectifs:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,11,60,200,328,256,113,28,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],moyenne:49.72,ecartTypeDesMoyennes:1.19,erreurType:1.24,min:45.93,max:53.48},{n:1e3,effectifs:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,72,606,311,11,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],moyenne:49.76,ecartTypeDesMoyennes:.53,erreurType:.55,min:48.24,max:51.93}],r={n:50,moyenne:105,variance:300,ecartType:17.3,h0:100,ecart:5,erreurType:2.45,t:2.04,p:.047,seuilCritique:2.01,ic:[100.1,109.9]},i={postes:1e7,retournes:23e5,taux:.25,prevision:{Landon:55,Roosevelt:41,Lemke:4},resultat:{Roosevelt:61,Landon:37}},a={vide:{code:`ggplot(df_clean)`,image:`s5-vide.png`,messages:[]},axes:{code:`ggplot(df_clean, aes(x = age, y = gauche_droite))`,image:`s5-axes.png`,messages:[]},points:{code:`ggplot(df_clean, aes(x = age, y = gauche_droite)) +
  geom_point()`,image:`s5-points.png`,messages:"Removed 3184 rows containing missing values or values outside the scale range (`geom_point()`)."},jitter:{code:`ggplot(df_clean, aes(x = age, y = gauche_droite)) +
  geom_jitter(alpha = 0.1)`,image:`s5-jitter.png`,messages:"Removed 3184 rows containing missing values or values outside the scale range (`geom_point()`)."},smooth:{code:`ggplot(df_clean, aes(x = age, y = gauche_droite)) +
  geom_jitter(alpha = 0.1) +
  geom_smooth()`,image:`s5-smooth.png`,messages:[`\`geom_smooth()\` using method = 'gam' and formula = 'y ~ s(x, bs = "cs")'`,"Removed 3184 rows containing non-finite outside the scale range (`stat_smooth()`).","Removed 3184 rows containing missing values or values outside the scale range (`geom_point()`)."]},labs:{code:`ggplot(df_clean, aes(x = age, y = gauche_droite)) +
  geom_jitter(alpha = 0.1) +
  geom_smooth() +
  labs(title = "L'âge et la position gauche-droite",
       x = "Âge",
       y = "Gauche (0) à droite (10)",
       caption = "Source : Étude électorale canadienne 2025")`,image:`s5-labs.png`,messages:[`\`geom_smooth()\` using method = 'gam' and formula = 'y ~ s(x, bs = "cs")'`,"Removed 3184 rows containing non-finite outside the scale range (`stat_smooth()`).","Removed 3184 rows containing missing values or values outside the scale range (`geom_point()`)."]},theme:{code:`ggplot(df_clean, aes(x = age, y = gauche_droite)) +
  geom_jitter(alpha = 0.1) +
  geom_smooth() +
  labs(title = "L'âge et la position gauche-droite",
       x = "Âge",
       y = "Gauche (0) à droite (10)",
       caption = "Source : Étude électorale canadienne 2025") +
  theme_minimal()`,image:`s5-theme.png`,messages:[`\`geom_smooth()\` using method = 'gam' and formula = 'y ~ s(x, bs = "cs")'`,"Removed 3184 rows containing non-finite outside the scale range (`stat_smooth()`).","Removed 3184 rows containing missing values or values outside the scale range (`geom_point()`)."]},couleur:{code:`ggplot(partis, aes(x = age, y = gauche_droite, colour = vote)) +
  geom_smooth() +
  labs(x = "Âge", y = "Gauche (0) à droite (10)", colour = NULL) +
  theme_minimal()`,image:`s5-couleur.png`,messages:`\`geom_smooth()\` using method = 'gam' and formula = 'y ~ s(x, bs = "cs")'`},bleuAes:{code:`ggplot(df_clean, aes(x = age, fill = "blue")) +
  geom_histogram(binwidth = 5)`,image:`s5-bleu-aes.png`,messages:[]},bleu:{code:`ggplot(df_clean, aes(x = age)) +
  geom_histogram(binwidth = 5, fill = "blue")`,image:`s5-bleu.png`,messages:[]},histo:{code:`ggplot(data.frame(moyennes), aes(x = moyennes)) +
  geom_histogram(binwidth = 0.5)`,image:`s5-histo.png`,messages:[]},ic:{code:`ggplot(moyennes_partis, aes(x = moyenne, y = vote)) +
  geom_pointrange(aes(xmin = moyenne - 1.96 * et,
                      xmax = moyenne + 1.96 * et)) +
  xlim(0, 10) +
  labs(x = "Gauche (0) à droite (10)", y = NULL)`,image:`s5-ic.png`,messages:[],n:{"1. Liberal Party":5896,"2. Conservative Party":4064,"3. NDP":1072,"4. Bloc Québécois":868,"5. Green Party":273}},icPetit:{code:`ggplot(petit_partis, aes(x = moyenne, y = vote)) +
  geom_pointrange(aes(xmin = moyenne - 1.96 * et,
                      xmax = moyenne + 1.96 * et)) +
  xlim(0, 10) +
  labs(x = "Gauche (0) à droite (10)", y = NULL)`,image:`s5-ic-petit.png`,messages:[],n:{"1. Liberal Party":90,"2. Conservative Party":60,"3. NDP":27,"4. Bloc Québécois":18,"5. Green Party":5}}};export{r as a,a as i,i as n,e as o,n as r,t};