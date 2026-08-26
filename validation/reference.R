# Recomputes, in R, every number the book states about a dataset.
#
# The book's own checker proves that a chapter prints what its BioLang code
# produces. It cannot prove that the code is right: a wrong implementation of
# the mean would be reported faithfully and consistently. This is the second
# check -- an independent implementation, on the same data, from source.
#
# Prints one `name<TAB>value` line per quantity. compare.mjs runs this and the
# BioLang equivalent and compares them.

options(digits = 17)
emit <- function(name, value) cat(sprintf("%s\t%.15g\n", name, value))

w <- faithful$waiting
emit("faithful.waiting.n", length(w))
emit("faithful.waiting.mean", mean(w))
emit("faithful.waiting.median", median(w))
emit("faithful.waiting.sd", sd(w))
emit("faithful.waiting.var", var(w))
emit("faithful.waiting.min", min(w))
emit("faithful.waiting.max", max(w))
emit("faithful.waiting.q25", quantile(w, 0.25, names = FALSE))
emit("faithful.waiting.q75", quantile(w, 0.75, names = FALSE))
emit("faithful.waiting.se30", sd(w) / sqrt(30))

e <- faithful$eruptions
emit("faithful.eruptions.mean", mean(e))
emit("faithful.eruptions.sd", sd(e))
emit("faithful.eruptions.cor", cor(e, w))

m <- morley$Speed
emit("morley.speed.mean", mean(m))
emit("morley.speed.sd", sd(m))

p <- PlantGrowth$weight
emit("plantgrowth.weight.mean", mean(p))
emit("plantgrowth.weight.sd", sd(p))

s <- ToothGrowth$len
emit("toothgrowth.len.mean", mean(s))
emit("toothgrowth.len.sd", sd(s))

o <- airquality$Ozone
emit("airquality.ozone.missing", sum(is.na(o)))
emit("airquality.ozone.mean.complete", mean(o, na.rm = TRUE))

# Chapter 4: the other means, and how far skew separates them.
oc <- na.omit(airquality$Ozone)
emit("ozone.median", median(oc))
emit("ozone.geometric", exp(mean(log(oc))))
emit("ozone.harmonic", 1 / mean(1 / oc))

# Chapter 5: robust spread, and the coefficient of variation. R's mad() applies
# a 1.4826 consistency constant by default, so the raw definition is used here
# to match what the book computes and explains.
emit("ozone.iqr", IQR(oc, type = 7))
emit("ozone.mad.raw", median(abs(oc - median(oc))))
emit("ozone.cv", sd(oc) / mean(oc))
emit("ozone.q10", quantile(oc, 0.10, names = FALSE))
emit("ozone.q90", quantile(oc, 0.90, names = FALSE))
emit("morley.iqr", IQR(m, type = 7))
emit("morley.mad.raw", median(abs(m - median(m))))
emit("morley.cv", sd(m) / mean(m))
emit("morley.trimmed10", mean(m, trim = 0.1))

# Chapter 12: Student's sleep data, tested the wrong way and the right way.
a <- sleep$extra[1:10]
b <- sleep$extra[11:20]
unpaired <- t.test(a, b, var.equal = TRUE)
paired <- t.test(a, b, paired = TRUE)
emit("sleep.drug1.mean", mean(a))
emit("sleep.drug2.mean", mean(b))
emit("sleep.unpaired.t", unpaired$statistic)
emit("sleep.unpaired.df", unpaired$parameter)
emit("sleep.unpaired.p", unpaired$p.value)
emit("sleep.paired.t", paired$statistic)
emit("sleep.paired.df", paired$parameter)
emit("sleep.paired.p", paired$p.value)

# Chapters 11 and 13: intervals, ANOVA and the adjusted follow-ups.
# Simulated quantities are not compared here -- the two runtimes have different
# generators, so a coverage rate would only ever agree approximately. What is
# compared is everything with a closed form.
g <- function(x) PlantGrowth$weight[PlantGrowth$group == x]
for (name in c("ctrl", "trt1", "trt2")) {
  x <- g(name)
  ci <- t.test(x)
  emit(paste0("plant.", name, ".mean"), mean(x))
  emit(paste0("plant.", name, ".ci.lower"), ci$conf.int[1])
  emit(paste0("plant.", name, ".ci.upper"), ci$conf.int[2])
}
fit <- summary(aov(weight ~ group, data = PlantGrowth))[[1]]
emit("plant.anova.f", fit[1, 4])
emit("plant.anova.df.between", fit[1, 1])
emit("plant.anova.df.within", fit[2, 1])
emit("plant.anova.p", fit[1, 5])
emit("plant.anova.eta2", fit[1, 2] / (fit[1, 2] + fit[2, 2]))

pairs <- c(
  t.test(g("ctrl"), g("trt1"), var.equal = TRUE)$p.value,
  t.test(g("ctrl"), g("trt2"), var.equal = TRUE)$p.value,
  t.test(g("trt1"), g("trt2"), var.equal = TRUE)$p.value
)
adjusted <- p.adjust(pairs, "BH")
emit("plant.pair.ctrl.trt1.p", pairs[1])
emit("plant.pair.ctrl.trt2.p", pairs[2])
emit("plant.pair.trt1.trt2.p", pairs[3])
emit("plant.pair.ctrl.trt2.bh", adjusted[2])
emit("plant.pair.trt1.trt2.bh", adjusted[3])

for (s in c("A", "C", "F")) {
  x <- InsectSprays$count[InsectSprays$spray == s]
  emit(paste0("spray.", s, ".mean"), mean(x))
  emit(paste0("spray.", s, ".sd"), sd(x))
}

# Chapter 14: risk measures, and the Berkeley reversal.
tt <- as.data.frame(Titanic)
tn <- function(s, v) sum(tt$Freq[tt$Sex == s & tt$Survived == v])
fy <- tn("Female", "Yes"); fno <- tn("Female", "No")
my <- tn("Male", "Yes");   mno <- tn("Male", "No")
emit("titanic.women.survived", fy)
emit("titanic.women.total", fy + fno)
emit("titanic.men.survived", my)
emit("titanic.men.total", my + mno)
emit("titanic.risk.women", fy / (fy + fno))
emit("titanic.risk.men", my / (my + mno))
emit("titanic.risk.difference", fy / (fy + fno) - my / (my + mno))
emit("titanic.relative.risk", (fy / (fy + fno)) / (my / (my + mno)))
emit("titanic.odds.ratio", (fy * mno) / (fno * my))

ucb <- as.data.frame(UCBAdmissions)
ur <- function(g, d) {
  s <- ucb[ucb$Gender == g & (d == "" | ucb$Dept == d), ]
  a <- sum(s$Freq[s$Admit == "Admitted"])
  100 * a / (a + sum(s$Freq[s$Admit == "Rejected"]))
}
emit("berkeley.rate.men.all", ur("Male", ""))
emit("berkeley.rate.women.all", ur("Female", ""))
for (d in LETTERS[1:6]) {
  emit(paste0("berkeley.rate.men.", d), ur("Male", d))
  emit(paste0("berkeley.rate.women.", d), ur("Female", d))
}
agg <- xtabs(Freq ~ Gender + Admit, data = ucb)
emit("berkeley.chisq", chisq.test(agg, correct = FALSE)$statistic)

# Chapter 15: correlation, the fitted line, and Anscombe's quartet.
emit("faithful.spearman", cor(faithful$eruptions, faithful$waiting, method = "spearman"))
fit <- lm(waiting ~ eruptions, data = faithful)
emit("faithful.lm.slope", coef(fit)[2])
emit("faithful.lm.intercept", coef(fit)[1])
emit("faithful.lm.r2", summary(fit)$r.squared)
for (i in 1:4) {
  x <- anscombe[[paste0("x", i)]]
  y <- anscombe[[paste0("y", i)]]
  m <- lm(y ~ x)
  emit(paste0("anscombe.", i, ".r"), cor(x, y))
  emit(paste0("anscombe.", i, ".slope"), coef(m)[2])
  emit(paste0("anscombe.", i, ".intercept"), coef(m)[1])
  emit(paste0("anscombe.", i, ".mean.y"), mean(y))
  emit(paste0("anscombe.", i, ".var.y"), var(y))
}

# Chapters 6 and 7: shape, the Tukey fence, and the two transformations.
# BioLang's stats_shape reports the adjusted Fisher-Pearson coefficient (G1),
# which base R does not provide, so it is spelled out here rather than assumed.
g1 <- function(x) {
  n <- length(x); m <- mean(x); s2 <- mean((x - m)^2)
  sqrt(n * (n - 1)) / (n - 2) * mean((x - m)^3) / s2^1.5
}
emit("ozone.skewness", g1(oc))
emit("ozone.tukey.upper.fence", quantile(oc, 0.75, names = FALSE) + 1.5 * IQR(oc, type = 7))
emit("ozone.beyond.fence", sum(oc > quantile(oc, 0.75, names = FALSE) + 1.5 * IQR(oc, type = 7)))
emit("ozone.log.skewness", g1(log(oc)))
emit("ozone.log.mean", mean(log(oc)))
emit("ozone.log.median", median(log(oc)))
emit("ozone.log.backtransformed", exp(mean(log(oc))))

emit("iris.sepal.mean", mean(iris$Sepal.Length))
emit("iris.sepal.sd", sd(iris$Sepal.Length))
emit("iris.petal.mean", mean(iris$Petal.Width))
emit("iris.petal.sd", sd(iris$Petal.Width))
emit("iris.sepal.z1", (iris$Sepal.Length[1] - mean(iris$Sepal.Length)) / sd(iris$Sepal.Length))
emit("iris.petal.z1", (iris$Petal.Width[1] - mean(iris$Petal.Width)) / sd(iris$Petal.Width))

for (s in c("A", "C", "F")) {
  g <- InsectSprays$count[InsectSprays$spray == s]
  emit(paste0("spray.", s, ".sqrt.sd"), sd(sqrt(g)))
}

# Chapters 8 and 9: conditional probability, and the distribution checks.
tcount <- function(f) sum(tt$Freq[f])
everyone <- sum(tt$Freq)
lived <- tcount(tt$Survived == "Yes")
women <- tcount(tt$Sex == "Female")
women_lived <- tcount(tt$Sex == "Female" & tt$Survived == "Yes")
third <- tcount(tt$Class == "3rd")
third_lived <- tcount(tt$Class == "3rd" & tt$Survived == "Yes")
emit("titanic.everyone", everyone)
emit("titanic.p.survived", lived / everyone)
emit("titanic.p.female", women / everyone)
emit("titanic.p.female.and.survived", women_lived / everyone)
emit("titanic.p.survived.given.female", women_lived / women)
emit("titanic.p.female.given.survived", women_lived / lived)
emit("titanic.p.independent.product", (women / everyone) * (lived / everyone))
emit("titanic.p.survived.given.third", third_lived / third)

emit("normal.within.1sd", pnorm(1) - pnorm(-1))
emit("normal.within.2sd", pnorm(2) - pnorm(-2))
w <- function(x, k) mean(abs(x - mean(x)) <= k * sd(x))
emit("morley.within.1sd", w(morley$Speed, 1))
emit("morley.within.2sd", w(morley$Speed, 2))
emit("ozone.within.1sd", w(oc, 1))
emit("ozone.within.2sd", w(oc, 2))
for (s in c("A", "C", "F")) {
  g <- InsectSprays$count[InsectSprays$spray == s]
  emit(paste0("spray.", s, ".variance"), var(g))
}

# Chapter 1: Michelson's five experiments, and the uncertainty on his mean.
emit("morley.speed.se", sd(morley$Speed) / sqrt(length(morley$Speed)))
emit("morley.speed.bias", mean(morley$Speed) - 792.458)
for (k in 1:5) emit(paste0("morley.expt", k, ".mean"), mean(morley$Speed[morley$Expt == k]))
emit("airquality.rows", nrow(airquality))
emit("airquality.ozone.present", sum(!is.na(airquality$Ozone)))
emit("insectsprays.rows", nrow(InsectSprays))
emit("plantgrowth.rows", nrow(PlantGrowth))

# Chapter 2: means of coded columns, and the hair/eye contingency table.
emit("mtcars.cyl.mean", mean(mtcars$cyl))
emit("mtcars.am.mean", mean(mtcars$am))
emit("mtcars.gear.mean", mean(mtcars$gear))
emit("morley.expt.mean", mean(morley$Expt))
he <- margin.table(HairEyeColor, c(1, 2))
for (hv in dimnames(he)[[1]]) {
  for (ev in dimnames(he)[[2]]) {
    emit(paste0("haireye.", tolower(hv), ".", tolower(ev)), he[hv, ev])
  }
}
for (s in levels(iris$Species)) emit(paste0("iris.", s, ".n"), sum(iris$Species == s))

# Chapter 3: the default kernel bandwidth, which decides what figure 3.3 shows.
emit("faithful.waiting.bw.nrd0", bw.nrd0(faithful$waiting))

# Chapter 13: Student against Welch, where the groups differ in both size and
# spread. The book's claim that BioLang's Welch agrees with R rests on these.
ozjun <- airquality$Ozone[airquality$Month == 6 & !is.na(airquality$Ozone)]
ozaug <- airquality$Ozone[airquality$Month == 8 & !is.na(airquality$Ozone)]
emit("ozone.june.n", length(ozjun))
emit("ozone.august.n", length(ozaug))
emit("ozone.june.sd", sd(ozjun))
emit("ozone.august.sd", sd(ozaug))
st <- t.test(ozjun, ozaug, var.equal = TRUE)
we <- t.test(ozjun, ozaug)
emit("ozone.student.t", st$statistic)
emit("ozone.student.df", st$parameter)
emit("ozone.student.p", st$p.value)
emit("ozone.welch.t", we$statistic)
emit("ozone.welch.df", we$parameter)
emit("ozone.welch.p", we$p.value)

# Chapter 9 and 14: the tails that used to underflow, and the contingency test.
for (x in c(4, 16, 36, 64, 81, 200, 500)) {
  emit(paste0("chisq.tail.df1.", x), pchisq(x, 1, lower.tail = FALSE))
}
emit("normal.tail.at.10", pnorm(-10))
emit("normal.within.3sd", pnorm(3) - pnorm(-3))
ucb2 <- matrix(c(1198, 1493, 557, 1278), nrow = 2, byrow = TRUE)
yates <- chisq.test(ucb2)
plain <- chisq.test(ucb2, correct = FALSE)
emit("berkeley.yates.chi2", yates$statistic)
emit("berkeley.yates.df", yates$parameter)
emit("berkeley.yates.p", yates$p.value)
emit("berkeley.plain.chi2", plain$statistic)
emit("berkeley.plain.p", plain$p.value)

# Chapter 13: the three ways a rank test can be evaluated.
ct <- PlantGrowth$weight[PlantGrowth$group == "ctrl"]
t2 <- PlantGrowth$weight[PlantGrowth$group == "trt2"]
emit("wilcoxon.exact.p", suppressWarnings(wilcox.test(ct, t2))$p.value)
emit("wilcoxon.normal.p",
     suppressWarnings(wilcox.test(ct, t2, exact = FALSE, correct = FALSE))$p.value)
emit("wilcoxon.continuity.p",
     suppressWarnings(wilcox.test(ct, t2, exact = FALSE, correct = TRUE))$p.value)

# Chapter 14: the two odds ratios. fisher.test's own estimate is solved with
# uniroot's default tolerance of about 1.2e-4, so the reference here is the same
# root computed tightly -- see FINDINGS.
titanic_mle <- local({
  a <- 308; b <- 142; cc <- 154; d <- 709
  m <- a + b; n <- cc + d; k <- a + cc
  support <- max(0, k - n):min(k, m)
  logdc <- dhyper(support, m, n, k, log = TRUE)
  mnhyper <- function(ncp) {
    w <- logdc + log(ncp) * support
    w <- exp(w - max(w))
    sum(support * w) / sum(w)
  }
  uniroot(function(t) mnhyper(t) - a, c(1e-8, 1e8), tol = 1e-12)$root
})
emit("titanic.sample.odds.ratio", (308 * 709) / (142 * 154))
emit("titanic.conditional.odds.ratio", titanic_mle)

# Workshop-specific checks not already emitted by the foundation chapters.
for (k in 1:5) {
  emit(paste0("workshop.morley.expt", k, ".sd"),
       sd(morley$Speed[morley$Expt == k]))
}
workshop_prediction <- ifelse(
  iris$Petal.Length < 2.5,
  "setosa",
  ifelse(iris$Petal.Width < 1.75, "versicolor", "virginica")
)
emit("workshop.iris.rule.correct", sum(workshop_prediction == iris$Species))
emit("workshop.screening.ppv", 90 / 585)

# Advanced routes: effect translation and diagnostic updating.
adv_control_risk <- 20 / 100
adv_treated_risk <- 12 / 100
emit("advanced.risk.arr", adv_control_risk - adv_treated_risk)
emit("advanced.risk.rr", adv_treated_risk / adv_control_risk)
emit("advanced.risk.rrr", 1 - adv_treated_risk / adv_control_risk)
emit("advanced.risk.nnt", ceiling(1 / (adv_control_risk - adv_treated_risk)))

adv_sensitivity <- 0.90
adv_specificity <- 0.95
adv_pretest <- 0.02
adv_lr_pos <- adv_sensitivity / (1 - adv_specificity)
adv_lr_neg <- (1 - adv_sensitivity) / adv_specificity
adv_pre_odds <- adv_pretest / (1 - adv_pretest)
emit("advanced.diagnostic.lr.pos", adv_lr_pos)
emit("advanced.diagnostic.lr.neg", adv_lr_neg)
emit("advanced.diagnostic.post.pos", (adv_pre_odds * adv_lr_pos) / (1 + adv_pre_odds * adv_lr_pos))
emit("advanced.diagnostic.post.neg", (adv_pre_odds * adv_lr_neg) / (1 + adv_pre_odds * adv_lr_neg))

two_sample_normal_n <- function(d, alpha, power) {
  ceiling(2 * ((qnorm(1 - alpha / 2) + qnorm(power)) / d)^2)
}
emit("advanced.power.d03.n", two_sample_normal_n(0.3, 0.05, 0.80))
emit("advanced.power.d05.n", two_sample_normal_n(0.5, 0.05, 0.80))
emit("advanced.power.d05.p90.n", two_sample_normal_n(0.5, 0.05, 0.90))

adv_method_a <- c(10, 12, 15, 18, 21, 24)
adv_method_b <- c(10.8, 12.6, 16.1, 18.7, 22.0, 25.4)
adv_diffs <- adv_method_b - adv_method_a
adv_bias <- mean(adv_diffs)
adv_diff_sd <- sd(adv_diffs)
emit("advanced.agreement.bias", adv_bias)
emit("advanced.agreement.lower", adv_bias - 1.96 * adv_diff_sd)
emit("advanced.agreement.upper", adv_bias + 1.96 * adv_diff_sd)

# Independent product-limit calculation, avoiding a shared survival package.
adv_time <- c(2, 3, 4, 5, 7, 8, 10, 12)
adv_event <- c(1, 0, 1, 1, 0, 1, 0, 1)
adv_event_times <- sort(unique(adv_time[adv_event == 1]))
adv_survival <- 1
for (i in seq_along(adv_event_times)) {
  ti <- adv_event_times[i]
  ni <- sum(adv_time >= ti)
  di <- sum(adv_time == ti & adv_event == 1)
  adv_survival <- adv_survival * (1 - di / ni)
  emit(paste0("advanced.km.time", i), ti)
  emit(paste0("advanced.km.risk", i), ni)
  emit(paste0("advanced.km.survival", i), adv_survival)
}

# Independent inverse-variance and DerSimonian-Laird calculations.
adv_effects <- c(0.10, 0.28, 0.05, 0.42, 0.18)
adv_variances <- c(0.010, 0.018, 0.008, 0.030, 0.012)
adv_w <- 1 / adv_variances
adv_fixed <- sum(adv_w * adv_effects) / sum(adv_w)
adv_fixed_se <- sqrt(1 / sum(adv_w))
adv_q <- sum(adv_w * (adv_effects - adv_fixed)^2)
adv_df <- length(adv_effects) - 1
adv_c <- sum(adv_w) - sum(adv_w^2) / sum(adv_w)
adv_tau2 <- max(0, (adv_q - adv_df) / adv_c)
adv_wr <- 1 / (adv_variances + adv_tau2)
adv_random <- sum(adv_wr * adv_effects) / sum(adv_wr)
adv_random_se <- sqrt(1 / sum(adv_wr))
adv_i2 <- max(0, (adv_q - adv_df) / adv_q * 100)
emit("advanced.meta.fixed.effect", adv_fixed)
adv_z95 <- qnorm(0.975)
emit("advanced.meta.fixed.lower", adv_fixed - adv_z95 * adv_fixed_se)
emit("advanced.meta.fixed.upper", adv_fixed + adv_z95 * adv_fixed_se)
emit("advanced.meta.random.effect", adv_random)
emit("advanced.meta.random.lower", adv_random - adv_z95 * adv_random_se)
emit("advanced.meta.random.upper", adv_random + adv_z95 * adv_random_se)
emit("advanced.meta.i2", adv_i2)
emit("advanced.meta.tau2", adv_tau2)

# Real-data advanced workshops. Read the committed CSVs independently rather
# than using the BioLang loader or workshop code.
read_stat <- function(name) read.csv(file.path("packages", "statdata", "datasets", paste0(name, ".csv")), na.strings = "")

val_lung <- read_stat("lung")
emit("workshop.lung.n", nrow(val_lung))
emit("workshop.lung.events", sum(val_lung$event))
km_median_manual <- function(time, event) {
  event_times <- sort(unique(time[event == 1]))
  surv <- 1
  for (t in event_times) {
    surv <- surv * (1 - sum(time == t & event == 1) / sum(time >= t))
    if (surv <= 0.5) return(t)
  }
  NA_real_
}
emit("workshop.lung.median.all", km_median_manual(val_lung$time, val_lung$event))
emit("workshop.lung.median.female", km_median_manual(val_lung$time[val_lung$sex == "female"], val_lung$event[val_lung$sex == "female"]))
emit("workshop.lung.median.male", km_median_manual(val_lung$time[val_lung$sex == "male"], val_lung$event[val_lung$sex == "male"]))
suppressPackageStartupMessages(library(survival))
val_lr <- survdiff(Surv(time, event) ~ sex, data = val_lung)
emit("workshop.lung.logrank.chi2", unname(val_lr$chisq))
emit("workshop.lung.logrank.p", pchisq(val_lr$chisq, 1, lower.tail = FALSE))
val_cox <- coxph(Surv(time, event) ~ I(age/10) + I(sex == "male"), data = val_lung, ties = "breslow")
emit("workshop.lung.cox.hr.age10", exp(coef(val_cox)[1]))
emit("workshop.lung.cox.hr.male", exp(coef(val_cox)[2]))

val_biopsy <- read_stat("biopsy")
val_truth <- val_biopsy$class == "malignant"
for (cut in c(3,4,5,6)) {
  pred <- val_biopsy$cell_size_uniformity >= cut
  tp <- sum(pred & val_truth); fp <- sum(pred & !val_truth)
  tn <- sum(!pred & !val_truth); missed <- sum(!pred & val_truth)
  emit(paste0("workshop.biopsy.cut",cut,".sensitivity"), tp/(tp+missed))
  emit(paste0("workshop.biopsy.cut",cut,".specificity"), tn/(tn+fp))
  emit(paste0("workshop.biopsy.cut",cut,".tp"), tp)
  emit(paste0("workshop.biopsy.cut",cut,".fp"), fp)
}

val_coop <- read_stat("coop")
val_cell <- aggregate(concentration ~ laboratory + specimen + batch, val_coop, mean)
val_pair <- merge(subset(val_cell, laboratory == "L1"), subset(val_cell, laboratory == "L2"), by = c("specimen","batch"))
val_diff <- val_pair$concentration.x-val_pair$concentration.y
emit("workshop.coop.correlation", cor(val_pair$concentration.x,val_pair$concentration.y))
emit("workshop.coop.bias", mean(val_diff))
emit("workshop.coop.lower", mean(val_diff)-1.96*sd(val_diff))
emit("workshop.coop.upper", mean(val_diff)+1.96*sd(val_diff))

val_bcg <- read_stat("bcg")
val_yi <- with(val_bcg, log((treated_cases/(treated_cases+treated_non_cases))/(control_cases/(control_cases+control_non_cases))))
val_vi <- with(val_bcg, 1/treated_cases-1/(treated_cases+treated_non_cases)+1/control_cases-1/(control_cases+control_non_cases))
val_wi <- 1/val_vi
val_fixed <- sum(val_wi*val_yi)/sum(val_wi)
val_q <- sum(val_wi*(val_yi-val_fixed)^2)
val_c <- sum(val_wi)-sum(val_wi^2)/sum(val_wi)
val_tau2 <- max(0,(val_q-(length(val_yi)-1))/val_c)
val_wr <- 1/(val_vi+val_tau2)
val_random <- sum(val_wr*val_yi)/sum(val_wr)
val_random_se <- sqrt(1/sum(val_wr))
emit("workshop.bcg.q",val_q)
emit("workshop.bcg.tau2",val_tau2)
emit("workshop.bcg.rr",exp(val_random))
emit("workshop.bcg.lower",exp(val_random-1.96*val_random_se))
emit("workshop.bcg.upper",exp(val_random+1.96*val_random_se))

val_za <- qnorm(0.975); val_zb <- qnorm(0.80)
emit("advanced.power.prevalence.n",ceiling(val_za^2*0.20*0.80/0.03^2))
emit("advanced.power.paired.n",ceiling(((val_za+val_zb)*8/5)^2))
val_p1 <- 0.25; val_p2 <- 0.15; val_pb <- (val_p1+val_p2)/2
emit("advanced.power.proportions.n",ceiling((val_za*sqrt(2*val_pb*(1-val_pb))+val_zb*sqrt(val_p1*(1-val_p1)+val_p2*(1-val_p2)))^2/(val_p1-val_p2)^2))
emit("advanced.power.survival.events",ceiling(4*(val_za+val_zb)^2/log(0.75)^2))
emit("advanced.power.cluster.n",ceiling(63*(1+(20-1)*0.05)))
emit("advanced.power.cluster.loss.n",ceiling(ceiling(63*(1+(20-1)*0.05))/0.90))
