/* Interactive figures.
 *
 * A widget in the markup looks like this:
 *
 *   <div class="bl-widget" data-widget="sampling-means" data-values="79,54,74,...">
 *     ...the static SVG for this figure, inlined by mdbook...
 *   </div>
 *
 * The SVG is the figure. This script replaces it with a canvas version only
 * when it can: no scripting, an unknown widget name, a missing dataset or a
 * thrown error all leave the static figure in place, which is also what print
 * and PDF get. A widget is an enhancement of a figure that already works, never
 * the only way to see it.
 *
 * The numbers a widget draws are the same real measurements the chapter uses,
 * passed in through data-values. Nothing here invents data.
 */

(function () {
  "use strict";

  const widgets = {};

  // ---------------------------------------------------------------- helpers

  function readValues(element) {
    const raw = element.dataset.values;
    if (!raw) return null;
    const values = raw
      .split(",")
      .map((piece) => Number(piece.trim()))
      .filter((value) => Number.isFinite(value));
    return values.length > 0 ? values : null;
  }

  function mean(values) {
    let total = 0;
    for (const value of values) total += value;
    return total / values.length;
  }

  /* A seeded generator, so a reader who reloads the page sees the same picture
   * they were looking at, and so a screenshot in a discussion is reproducible.
   * mulberry32: small, and adequate for resampling a few hundred values. */
  function seededRandom(seed) {
    let state = seed >>> 0;
    return function () {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function setupCanvas(element, height) {
    const canvas = document.createElement("canvas");
    const ratio = window.devicePixelRatio || 1;
    const width = element.clientWidth || 760;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.height = height + "px";
    const context = canvas.getContext("2d");
    context.scale(ratio, ratio);
    return { canvas, context, width, height };
  }

  function controls(element) {
    const bar = document.createElement("div");
    bar.className = "bl-widget-controls";
    element.appendChild(bar);
    return bar;
  }

  function slider(bar, label, min, max, value, format) {
    const wrapper = document.createElement("label");
    const text = document.createElement("span");
    text.textContent = label;
    const input = document.createElement("input");
    input.type = "range";
    input.min = String(min);
    input.max = String(max);
    input.value = String(value);
    const readout = document.createElement("output");
    readout.textContent = format(value);
    input.addEventListener("input", () => {
      readout.textContent = format(Number(input.value));
    });
    wrapper.append(text, input, readout);
    bar.appendChild(wrapper);
    return input;
  }

  function axis(context, width, height, lo, hi, label) {
    const left = 52;
    const right = width - 18;
    const base = height - 34;
    context.strokeStyle = "#333";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(left, base);
    context.lineTo(right, base);
    context.stroke();
    context.fillStyle = "#333";
    context.font = "11px sans-serif";
    context.textAlign = "center";
    for (let tick = 0; tick <= 4; tick += 1) {
      const value = lo + ((hi - lo) * tick) / 4;
      const x = left + ((right - left) * tick) / 4;
      context.beginPath();
      context.moveTo(x, base);
      context.lineTo(x, base + 4);
      context.stroke();
      context.fillText(value.toFixed(1), x, base + 17);
    }
    context.font = "12px sans-serif";
    context.fillText(label, (left + right) / 2, height - 6);
    return { left, right, base };
  }

  // -------------------------------------------------- widget: sampling means
  //
  // The central limit theorem, shown rather than asserted. The top strip is the
  // real data -- Old Faithful waiting times, which are strongly bimodal and
  // nothing like a bell curve. The bottom is the distribution of the mean of n
  // of them, drawn again and again. As n rises the bottom narrows and becomes
  // symmetric even though the top never does.
  //
  // That is the point a static figure struggles to make: the reader has to see
  // the parent distribution stay ugly while the sampling distribution tidies
  // itself up.

  widgets["sampling-means"] = function (element) {
    const values = readValues(element);
    if (!values) return false;

    const parentLabel = element.dataset.parentLabel || "the data";
    const unitLabel = element.dataset.unit || "value";
    const view = setupCanvas(element, 340);
    element.textContent = "";
    element.appendChild(view.canvas);

    const bar = controls(element);
    const sizeInput = slider(bar, "sample size n =", 1, 60, 5, (n) => String(n));
    const drawsInput = slider(bar, "repeats =", 100, 4000, 1000, (d) => String(d));
    const reseed = document.createElement("button");
    reseed.type = "button";
    reseed.textContent = "New samples";
    bar.appendChild(reseed);

    let seed = 20260821;

    const lo = Math.min.apply(null, values);
    const hi = Math.max.apply(null, values);

    function histogram(sample, bins, low, high) {
      const counts = new Array(bins).fill(0);
      const width = (high - low) / bins;
      for (const value of sample) {
        let index = Math.floor((value - low) / width);
        if (index < 0) index = 0;
        if (index >= bins) index = bins - 1;
        counts[index] += 1;
      }
      return counts;
    }

    function drawStrip(context, counts, geometry, top, bottom, colour) {
      const max = Math.max.apply(null, counts) || 1;
      const width = (geometry.right - geometry.left) / counts.length;
      context.fillStyle = colour;
      for (let i = 0; i < counts.length; i += 1) {
        const h = ((bottom - top) * counts[i]) / max;
        context.fillRect(geometry.left + i * width, bottom - h, Math.max(width - 1, 1), h);
      }
    }

    function render() {
      const n = Number(sizeInput.value);
      const repeats = Number(drawsInput.value);
      const random = seededRandom(seed);
      const { context, width, height } = view;

      context.clearRect(0, 0, width, height);
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);

      const geometry = axis(context, width, height, lo, hi, unitLabel);

      // The real measurements, once. This never changes as n moves.
      const parentCounts = histogram(values, 40, lo, hi);
      drawStrip(context, parentCounts, geometry, 24, 140, "#b6c7db");

      // Means of n values drawn with replacement, `repeats` times.
      const means = new Array(repeats);
      for (let draw = 0; draw < repeats; draw += 1) {
        let total = 0;
        for (let pick = 0; pick < n; pick += 1) {
          total += values[Math.floor(random() * values.length)];
        }
        means[draw] = total / n;
      }
      const meanCounts = histogram(means, 40, lo, hi);
      drawStrip(context, meanCounts, geometry, 170, geometry.base, "#4e79a7");

      context.fillStyle = "#333";
      context.font = "12px sans-serif";
      context.textAlign = "left";
      context.fillText(parentLabel + " — every measurement", geometry.left, 18);
      context.fillText(
        "means of n = " + n + ", drawn " + repeats + " times",
        geometry.left,
        164
      );

      // The spread of the sampling distribution is the number that actually
      // shrinks, so it is worth printing rather than leaving to the eye.
      const centre = mean(means);
      let variance = 0;
      for (const value of means) variance += (value - centre) * (value - centre);
      const spread = Math.sqrt(variance / (means.length - 1));
      context.textAlign = "right";
      context.fillText("spread of the means: " + spread.toFixed(2), geometry.right, 164);
    }

    sizeInput.addEventListener("input", render);
    drawsInput.addEventListener("input", render);
    reseed.addEventListener("click", () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      render();
    });
    window.addEventListener("resize", () => {
      const resized = setupCanvas(element, 340);
      view.canvas.replaceWith(resized.canvas);
      view.canvas = resized.canvas;
      view.context = resized.context;
      view.width = resized.width;
      view.height = resized.height;
      render();
    });

    render();
    return true;
  };

  // ------------------------------------------------------------------ start

  function activate() {
    const elements = document.querySelectorAll(".bl-widget[data-widget]");
    for (const element of elements) {
      const build = widgets[element.dataset.widget];
      if (!build) continue;
      // The static figure is the markup we are about to replace, so keep it
      // until the widget has actually built itself.
      const fallback = element.innerHTML;
      try {
        if (!build(element)) element.innerHTML = fallback;
      } catch (error) {
        element.innerHTML = fallback;
        if (window.console) {
          console.warn("widget '" + element.dataset.widget + "' failed; showing the static figure", error);
        }
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", activate);
  } else {
    activate();
  }
})();
