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
