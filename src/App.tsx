import { createSignal, For } from "solid-js";
import {
  showcaseCases,
  showcaseModels,
  type Box,
  type CaseData,
} from "./data/cases";
import "./style.css";

export default function App() {
  const [currentCase, setCurrentCase] = createSignal<CaseData>(showcaseCases[0]);
  const [showPredictions, setShowPredictions] = createSignal(true);
  const [showAnnotations, setShowAnnotations] = createSignal(true);
  const [zoom, setZoom] = createSignal("100");
  const [imageFailed, setImageFailed] = createSignal(false);
  const [loadedCaseId, setLoadedCaseId] = createSignal(showcaseCases[0].id);
  const [modelChoice, setModelChoice] = createSignal(Object.keys(showcaseCases[0].results)[0]);
  const [comparisonHidden, setComparisonHidden] = createSignal(
    Object.keys(showcaseCases[0].results).length < 2
  );

  const [viewportEl, setViewportEl] = createSignal<HTMLDivElement | null>(null);
  const [sheetEl, setSheetEl] = createSignal<HTMLDivElement | null>(null);
  const [pictureEl, setPictureEl] = createSignal<HTMLImageElement | null>(null);

  const candidates = () => currentCase().results[modelChoice()] ?? [];
  const hits = () => candidates().filter((box) => box.iou !== null).length;

  // Called inside JSX: the reads below are tracked, so the boxes
  // re-position when the case or its dimensions change.
  function boxStyle(bbox: Box) {
    const c = currentCase();
    const [x, y, width, height] = bbox;
    return {
      left: (100 * x) / c.width + "%",
      top: (100 * y) / c.height + "%",
      width: (100 * width) / c.width + "%",
      height: (100 * height) / c.height + "%",
    };
  }

  function focusOn(box: Box) {
    if (Number(zoom()) < 200) setZoom("200");
    setShowPredictions(true);
    requestAnimationFrame(() => {
      const vp = viewportEl();
      const sheet = sheetEl();
      if (!vp || !sheet) return;
      const [x, y, w, h] = box;
      const c = currentCase();
      vp.scrollTo(
        ((x + w / 2) / c.width) * sheet.clientWidth - vp.clientWidth / 2,
        ((y + h / 2) / c.height) * sheet.clientHeight - vp.clientHeight / 2
      );
    });
  }

  function showCase(caseData: CaseData) {
    setImageFailed(false);
    setZoom("100");
    setShowPredictions(true);
    setShowAnnotations(true);
    const keys = Object.keys(caseData.results);
    setCurrentCase(caseData);
    setModelChoice(keys[0]);
    setComparisonHidden(keys.length < 2);
    setLoadedCaseId("");
    requestAnimationFrame(() => {
      const img = pictureEl();
      if (img && img.complete) {
        setLoadedCaseId(currentCase().id);
      }
    });
    viewportEl()?.scrollTo(0, 0);
  }

  return (
    <main class="page">
      <header class="intro">
        <span class="study">研究展示</span>
        <h1>牙科全景片检测样例</h1>
        <p>选看片例，对照模型框与 PanoraDent 数据集标注。</p>
      </header>
      <section id="viewer" class="workspace" aria-label="样片查看器">
        <div class="viewer">
          <div class="toolbar">
            <div class="layers">
              <label class="prediction">
                <input
                  type="checkbox"
                  checked={showPredictions()}
                  onChange={(e) => setShowPredictions(e.currentTarget.checked)}
                />
                {" "}
                模型框
              </label>
              <label class="annotation">
                <input
                  type="checkbox"
                  checked={showAnnotations()}
                  onChange={(e) => setShowAnnotations(e.currentTarget.checked)}
                />
                {" "}
                数据集标注
              </label>
            </div>
            <label class="zoom">
              缩放
              <select value={zoom()} onChange={(e) => setZoom(e.currentTarget.value)}>
                <option value="100">100%</option>
                <option value="150">150%</option>
                <option value="200">200%</option>
                <option value="300">300%</option>
              </select>
            </label>
          </div>
          <div
            id="viewport"
            class="viewport"
            ref={setViewportEl}
            tabindex={0}
            aria-label="牙片，可滚动查看放大区域"
          >
            <div
              id="sheet"
              class="sheet"
              ref={setSheetEl}
              style={{
                width: zoom() + "%",
                visibility: loadedCaseId() === currentCase().id ? undefined : "hidden",
              }}
            >
              <img
                id="picture"
                ref={setPictureEl}
                src={currentCase().image}
                width={currentCase().width}
                height={currentCase().height}
                alt={`PanoraDent ${currentCase().id} 全景片`}
                onLoad={() => setLoadedCaseId(currentCase().id)}
                onError={() => {
                  setImageFailed(true);
                  setLoadedCaseId(currentCase().id);
                }}
              />
              <div id="annotations" class="overlay" aria-hidden="true" hidden={!showAnnotations()}>
                <For each={currentCase().annotations}>
                  {(bbox) => <div class="box annotation" style={boxStyle(bbox)} />}
                </For>
              </div>
              <div id="predictions" class="overlay" aria-hidden="true" hidden={!showPredictions()}>
                <For each={candidates()}>
                  {(box, i) => (
                    <div class="box prediction" style={boxStyle(box.bbox)}>
                      <span>{i() + 1}</span>
                    </div>
                  )}
                </For>
              </div>
            </div>
          </div>
          <div class="image-note">
            <span>{currentCase().id}</span>
            <span>
              {imageFailed()
                ? "样片载入失败"
                : `${currentCase().width} × ${currentCase().height} px`}
            </span>
          </div>
        </div>
        <aside class="details" aria-labelledby="case-title">
          <h2 id="case-title">{currentCase().title}</h2>
          <p class="model">{showcaseModels[modelChoice()].name}</p>
          <p class="model-config">{showcaseModels[modelChoice()].config}</p>
          <div id="comparison" hidden={comparisonHidden()}>
            <label for="model-choice">模型对照</label>
            <select
              id="model-choice"
              value={modelChoice()}
              onChange={(e) => setModelChoice(e.currentTarget.value)}
            >
              <For each={Object.keys(currentCase().results)}>
                {(key) => (
                  <option value={key}>{showcaseModels[key].option}</option>
                )}
              </For>
            </select>
          </div>
          <p class="summary" aria-live="polite">
            {candidates().length} 个模型框 · 匹配标注 {hits()}/{currentCase().annotations.length}
          </p>
          <div class="candidate-labels" aria-hidden="true" hidden={candidates().length === 0}>
            <span>候选框</span>
            <span>模型分</span>
            <span>匹配 IoU</span>
          </div>
          <ol id="candidate-list">
            <For each={candidates()}>
              {(box, i) => (
                <li>
                  <button
                    type="button"
                    class="candidate"
                    aria-label={`放大候选框 ${i() + 1}，模型分 ${box.score.toFixed(3)}`}
                    onClick={() => focusOn(box.bbox)}
                  >
                    <span class="rank">{i() + 1}</span>
                    <span>{box.score.toFixed(3)}</span>
                    <span>{box.iou === null ? "—" : box.iou.toFixed(2)}</span>
                  </button>
                </li>
              )}
            </For>
          </ol>
        </aside>
      </section>
      <section class="gallery" aria-labelledby="gallery-title">
        <h2 id="gallery-title">精选样片</h2>
        <div class="case-grid">
          <For each={showcaseCases}>
            {(caseData) => (
              <button
                type="button"
                class="case"
                data-case={caseData.id}
                aria-pressed={currentCase().id === caseData.id ? "true" : "false"}
                onClick={() => {
                  showCase(caseData);
                  document.getElementById("viewer")?.scrollIntoView({ block: "start" });
                }}
              >
                <img src={caseData.image} alt="" loading="lazy" />
                <span>{caseData.title}</span>
                <small>{caseData.id}</small>
              </button>
            )}
          </For>
        </div>
      </section>
      <footer class="foot">
        <p>
          样片按模型框与公开标注的重叠筛选。匹配要求 IoU ≥ 0.50，每条标注最多匹配一个模型框。页面展示预先计算的研究结果。
        </p>
        <p>
          影像与标注来源{" "}
          <a href="https://data.mendeley.com/datasets/2w8ppb94s4/1">Kohinoor 等，PanoraDent v1</a>{" "}
          · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
          。原图以发布版 JPEG 展示，框由网页叠加。
        </p>
      </footer>
    </main>
  );
}
