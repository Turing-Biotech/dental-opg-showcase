# Dental OPG Detection Showcase

A static showcase of dental panoramic (OPG) detection. Six PanoraDent test images with model predictions and public dataset annotations drawn over the originals. Switch models, zoom, and compare. All results are precomputed; the page calls no inference service.

Live: <https://Turing-Biotech.github.io/dental-opg-frontend/>

## Run

```bash
npm install
npm run dev      # dev server http://localhost:5173/dental-opg-frontend/
npm run build    # tsc --noEmit + vite build, output to dist/
npm run preview  # preview the production build
```

Builds with Vite; `base` is pinned to `/dental-opg-frontend/`, so dev, preview, and the deployed site all serve under that path.

## Sample images and prediction provenance

All six images are the original JPEGs from the official PanoraDent v1 test split. Annotations come from the same release's `coco/test.json`; caries, impacted wisdom teeth, and periapical lesions map to class IDs 2, 4, and 7. Boxes are stored in original pixel coordinates and overlaid by the page.

- Mixed-source YOLO26m: round-8 archive of `cross_source/runs/mixed_20261211/test_panora.json`, filtered at the shared threshold `0.12406525760889053`.
- Single-source control: round-8 archive of `optimization/runs/selected/test_predictions.json`, locked at threshold `0.029298124834895134`.
- Impacted wisdom teeth: `round3_20261127/results/panoradent/hierarchy.json`, top two boxes of the HierarchicalDet impacted-tooth class per image.
- Periapical lesions: CPU offline inference with frozen round-4 PerioXrays Faster R-CNN ResNet-50-FPN weights over the 12 test images containing class 7, keeping the top five boxes at threshold `0.641534686088562`. Weights SHA-256: `6ee1183ab129411cdc96394b33b65d5b973dab7f98229cc57e9317cb5112321d`.

Candidates are matched to unmatched annotations greedily in descending score order, requiring IoU ≥ 0.50. On the comparison image `OPG_0028` the mixed model reaches IoU 0.73; the single-source box does not overlap any public annotation.

Image and annotation source: [Kohinoor et al., PanoraDent v1 (DOI 10.17632/2w8ppb94s4.1)](https://data.mendeley.com/datasets/2w8ppb94s4/1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

---

# 牙科全景片检测样例

牙科全景片（OPG）检测的静态展示页面。六张 PanoraDent 测试片，模型预测框与公开数据集标注叠加在原图上，可切换、缩放、对照。页面只展示预先计算的结果，不调用任何推理服务。

线上访问：<https://Turing-Biotech.github.io/dental-opg-frontend/>

## 运行

```bash
npm install
npm run dev      # 开发服务器 http://localhost:5173/dental-opg-frontend/
npm run build    # tsc --noEmit + vite build，输出到 dist/
npm run preview  # 本地预览构建产物
```

用 Vite 构建，`base` 固定为 `/dental-opg-frontend/`，开发、本地预览与线上站点都挂在这个路径下。

## 样片与预测来源

六张图均为 PanoraDent v1 官方测试集的原始 JPEG。标注取同一发布版的 `coco/test.json`，龋齿、阻生智齿、根尖病变分别对应类别 ID 2、4、7。模型框和标注以原图像素坐标保存，由网页叠加。

- 混合来源 YOLO26m：`cross_source/runs/mixed_20261211/test_panora.json` 第 8 轮存档，按共用阈值 `0.12406525760889053` 筛选。
- 单来源对照：`optimization/runs/selected/test_predictions.json` 第 8 轮存档，按锁定阈值 `0.029298124834895134` 筛选。
- 阻生智齿：`round3_20261127/results/panoradent/hierarchy.json`，每片显示 HierarchicalDet 阻生牙类别的前两框。
- 根尖病变：在测试集中含类别 7 的 12 张片上，用冻结的 PerioXrays Faster R-CNN ResNet-50-FPN 第 4 轮权重做 CPU 离线推理，沿用前五框和阈值 `0.641534686088562`。权重 SHA-256 为 `6ee1183ab129411cdc96394b33b65d5b973dab7f98229cc57e9317cb5112321d`。

按模型分降序将候选框与尚未匹配的标注做贪心匹配，要求 IoU ≥ 0.50。对照样片 `OPG_0028` 上混合模型 IoU 为 0.73，单来源返回的框与公开标注无重叠。

影像与标注来源：[Kohinoor 等，PanoraDent v1（DOI 10.17632/2w8ppb94s4.1）](https://data.mendeley.com/datasets/2w8ppb94s4/1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
