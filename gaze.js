const localAsset = (path) => new URL("./lib/" + path, import.meta.url).href;
let tracker;
let unsubscribe;
let currentTrial;
const trials = [];
const samples = [];

function dispose() {
  unsubscribe?.();
  unsubscribe = undefined;
  tracker?.dispose();
  tracker = undefined;
}

async function loadCore() {
  if (!window.Saccade) {
    await new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = localAsset("saccade-core-1.0.0.min.js");
      script.onload = resolve;
      script.onerror = () => reject(new Error("Не удалось загрузить локальную сборку SaccadeJS."));
      document.head.append(script);
    });
  }
  if (!window.Saccade) throw new Error("Браузерная сборка SaccadeJS недоступна.");
  return window.Saccade;
}

function makeLayer(text) {
  const layer = document.createElement("div");
  Object.assign(layer.style, {
    position: "fixed", inset: "0", zIndex: "2147483647", background: "#202020",
    color: "white", display: "grid", placeItems: "center", font: "20px sans-serif",
  });
  layer.textContent = text;
  document.body.append(layer);
  return layer;
}

function dotUi(layer) {
  const dot = document.createElement("div");
  Object.assign(dot.style, {
    position: "fixed", width: "16px", height: "16px", borderRadius: "50%",
    background: "white", transform: "translate(-50%, -50%)",
  });
  layer.replaceChildren(dot);
  return {
    showTarget(target) {
      dot.hidden = !target;
      if (target) {
        dot.style.left = `${100 * target.x}%`;
        dot.style.top = `${100 * target.y}%`;
      }
    },
  };
}

export async function calibrate() {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error("Откройте эксперимент через localhost в браузере.");
  }
  const layer = makeLayer("Загрузка SaccadeJS…");
  try {
    const { SaccadeTracker, defaultGrid13, runCalibration } = await loadCore();
    const labels = {
      camera: "Разрешите доступ к камере.",
      mediapipe: "Загрузка MediaPipe…",
      landmarker: "Запуск распознавания лица…",
      ort: "Загрузка ONNX Runtime…",
      model: "Загрузка модели взгляда…",
      session: "Подготовка модели. Это может занять некоторое время…",
      ready: "Камера готова. Смотрите на точки.",
    };
    tracker = new SaccadeTracker({
      smoothingFrames: 1,
      onProgress({ stage, loaded, total }) {
        const percent = stage === "model" && total && Number.isFinite(loaded)
          ? ` ${Math.round(100 * loaded / total)}%` : "";
        layer.textContent = (labels[stage] ?? stage) + percent;
      },
      assets: {
        modelUrl: localAsset("models/eye_embedding.onnx"),
        faceLandmarkerUrl: localAsset("models/face_landmarker.task"),
        ortModuleUrl: localAsset("ort/ort.bundle.min.mjs"),
        ortWasmUrl: localAsset("ort/"),
        mediapipeModuleUrl: localAsset("vision/vision_bundle.mjs"),
        mediapipeWasmUrl: localAsset("vision/wasm"),
      },
    });
    await tracker.init();
    tracker.start();
    await runCalibration(
      tracker, defaultGrid13(), { settleMs: 1000, captureMs: 500 }, dotUi(layer),
    );
    const fit = tracker.fitCalibration();
    if (!fit || fit.nPoints < 13) {
      throw new Error(`Получено ${fit?.nPoints ?? 0} из 13 точек. Проверьте освещение и перезагрузите страницу.`);
    }
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") dispose();
    });
    window.addEventListener("pagehide", dispose, { once: true });
    unsubscribe = tracker.onFrame(({ gaze, time }) => {
      if (!gaze || !Number.isFinite(time.capture) ||
          !Number.isFinite(gaze.x) || !Number.isFinite(gaze.y)) return;
      samples.push({
        capture: time.capture, source: time.source, x: gaze.x, y: gaze.y,
        width: window.innerWidth, height: window.innerHeight,
      });
    });
  } catch (error) {
    dispose();
    throw error;
  } finally {
    layer.remove();
  }
}

export async function validate() {
  const { runValidation, validationGrid9 } = await loadCore();
  const layer = makeLayer("Проверка точности…");
  try {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const result = await runValidation(tracker, validationGrid9(), {
      settleMs: 1000,
      captureMs: 2000,
      roiRadiusPx: 200,
      viewport: { width, height },
    }, dotUi(layer));

    const errors = result.points.map((point) => point.errorPx)
      .filter(Number.isFinite).sort((a, b) => a - b);
    const middle = Math.floor(errors.length / 2);
    const medianErrorPx = errors.length
      ? (errors[middle] + errors[Math.floor((errors.length - 1) / 2)]) / 2
      : null;

    return {
      validPoints: errors.length,
      medianErrorPx,
      medianErrorDiagonalPct: medianErrorPx === null
        ? null : 100 * medianErrorPx / Math.hypot(width, height),
      points: result.points.map(({ target, samples, meanGaze, errorPx }) => {
        const valid = Number.isFinite(errorPx);
        return {
          target_x_fraction: target.x,
          target_y_fraction: target.y,
          samples: samples.length,
          dx_css_px: valid ? (meanGaze.x - target.x) * width : null,
          dy_css_px: valid ? (meanGaze.y - target.y) * height : null,
          error_css_px: valid ? errorPx : null,
        };
      }),
    };
  } catch (error) {
    dispose();
    throw error;
  } finally {
    layer.remove();
  }
}

export function beginTrial(id) {
  currentTrial = { id, start: performance.now() };
}

export function endTrial() {
  if (!currentTrial) return;
  trials.push({ ...currentTrial, end: performance.now() });
  currentTrial = undefined;
}

export function makeCsv() {
  const lines = [
    "gaze_trial,screen_half,capture_ms,ms_from_first_flip_callback,capture_source,x_fraction,y_fraction,x_css_px,y_css_px,viewport_width,viewport_height",
  ];
  let i = 0;
  for (const s of samples.sort((a, b) => a.capture - b.capture)) {
    while (i < trials.length && s.capture >= trials[i].end) i++;
    const trial = trials[i];
    if (!trial) break;
    if (s.capture < trial.start) continue;
    lines.push([
      trial.id, s.x < 0 || s.x > 1 || s.y < 0 || s.y > 1 ? "outside" : s.x < 0.5 ? "left" : "right", s.capture, s.capture - trial.start, s.source,
      s.x, s.y, s.x * s.width, s.y * s.height, s.width, s.height,
    ].join(","));
  }
  return { csv: lines.join("\r\n") + "\r\n", count: lines.length - 1 };
}

export function downloadCsv(participant) {
  dispose();
  const { csv, count } = makeCsv();
  const id = String(participant || "pilot").replace(/[^\w-]/g, "_") || "pilot";
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `gaze_${id}_${Date.now()}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return count;
}
