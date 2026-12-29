// Frozen results. See the README for datasets and model provenance.
export type Box = [number, number, number, number];

export interface ModelInfo {
  option: string;
  name: string;
  config: string;
}

export interface Candidate {
  bbox: Box;
  score: number;
  iou: number | null;
}

export interface CaseData {
  id: string;
  title: string;
  image: string;
  width: number;
  height: number;
  annotations: Box[];
  results: Record<string, Candidate[]>;
}

export const showcaseModels: Record<string, ModelInfo> = {
  "mixed": {
    "option": "混合来源 YOLO26m",
    "name": "YOLO26m · 混合来源",
    "config": "mixed_20261211 · 第 8 轮 · 阈值 0.1241"
  },
  "single": {
    "option": "单来源 YOLO26m",
    "name": "YOLO26m · 单来源",
    "config": "yolo_20261211 · 第 8 轮 · 阈值 0.0293"
  },
  "hierarchy": {
    "option": "HierarchicalDet",
    "name": "HierarchicalDet",
    "config": "PanoraDent 研究模型 · 前 2 框"
  },
  "periapical": {
    "option": "Faster R-CNN",
    "name": "Faster R-CNN ResNet-50-FPN",
    "config": "第 4 轮 · 阈值 0.6415 · CPU 离线"
  }
};
export const showcaseCases: CaseData[] = [
  {
    "id": "OPG_1293",
    "title": "两处龋损定位",
    "image": "assets/OPG_1293.jpg",
    "width": 2048,
    "height": 1016,
    "annotations": [
      [
        1380.0,
        627.5,
        87.0,
        59.7
      ],
      [
        642.5,
        630.0,
        76.5,
        65.2
      ]
    ],
    "results": {
      "mixed": [
        {
          "bbox": [
            1387.2978515625,
            628.4188842773438,
            74.6856689453125,
            57.2227783203125
          ],
          "score": 0.6729060411453247,
          "iou": 0.8228347634266858
        },
        {
          "bbox": [
            641.88720703125,
            631.9943237304688,
            78.94378662109375,
            64.2822265625
          ],
          "score": 0.4567157030105591,
          "iou": 0.9250056822745255
        }
      ]
    }
  },
  {
    "id": "OPG_0399",
    "title": "四处龋损定位",
    "image": "assets/OPG_0399.jpg",
    "width": 2048,
    "height": 1089,
    "annotations": [
      [
        665.0,
        695.0,
        90.0,
        77.18
      ],
      [
        1527.5,
        502.5,
        67.5,
        83.74
      ],
      [
        1275.0,
        562.5,
        60.0,
        49.73
      ],
      [
        752.5,
        537.5,
        88.5,
        80.73
      ]
    ],
    "results": {
      "mixed": [
        {
          "bbox": [
            1535.6279296875,
            521.6246337890625,
            62.253662109375,
            56.75262451171875
          ],
          "score": 0.7942115068435669,
          "iou": 0.5793548529434394
        },
        {
          "bbox": [
            1281.0997314453125,
            563.94873046875,
            51.141357421875,
            39.34765625
          ],
          "score": 0.5997179746627808,
          "iou": 0.6744059762699659
        },
        {
          "bbox": [
            751.8328857421875,
            551.1519165039062,
            70.4112548828125,
            56.0302734375
          ],
          "score": 0.482021689414978,
          "iou": 0.5441091891375098
        },
        {
          "bbox": [
            659.7190551757812,
            694.4028930664062,
            94.6802978515625,
            72.9974365234375
          ],
          "score": 0.20223617553710938,
          "iou": 0.8764354309406099
        }
      ]
    }
  },
  {
    "id": "OPG_0028",
    "title": "龋齿模型对照",
    "image": "assets/OPG_0028.jpg",
    "width": 4124,
    "height": 2020,
    "annotations": [
      [
        2960.0,
        1040.0,
        64.0,
        104.46
      ]
    ],
    "results": {
      "mixed": [
        {
          "bbox": [
            2958.244140625,
            1043.4189453125,
            82.46044921875,
            96.8946533203125
          ],
          "score": 0.352661669254303,
          "iou": 0.7317844684010681
        }
      ],
      "single": [
        {
          "bbox": [
            1044.49755859375,
            1179.22216796875,
            89.0704345703125,
            123.2730712890625
          ],
          "score": 0.26091766357421875,
          "iou": null
        }
      ]
    }
  },
  {
    "id": "OPG_0780",
    "title": "双侧阻生智齿",
    "image": "assets/OPG_0780.jpg",
    "width": 4124,
    "height": 2020,
    "annotations": [
      [
        975.0,
        1255.0,
        317.0,
        169.38
      ],
      [
        2760.0,
        1215.0,
        312.0,
        193.38
      ]
    ],
    "results": {
      "hierarchy": [
        {
          "bbox": [
            2741.321044921875,
            1191.4068603515625,
            304.71484375,
            238.0457763671875
          ],
          "score": 0.3278847634792328,
          "iou": 0.7131993874067943
        },
        {
          "bbox": [
            1001.397216796875,
            1203.08935546875,
            305.5975341796875,
            219.9300537109375
          ],
          "score": 0.2839322090148926,
          "iou": 0.677430466954111
        }
      ]
    }
  },
  {
    "id": "OPG_0819",
    "title": "单处阻生智齿",
    "image": "assets/OPG_0819.jpg",
    "width": 4124,
    "height": 2020,
    "annotations": [
      [
        1120.0,
        650.0,
        152.0,
        222.54
      ]
    ],
    "results": {
      "hierarchy": [
        {
          "bbox": [
            1109.3165283203125,
            618.5120849609375,
            180.2454833984375,
            262.71820068359375
          ],
          "score": 0.2652030885219574,
          "iou": 0.7143270885789365
        }
      ]
    }
  },
  {
    "id": "OPG_0826",
    "title": "根尖病变定位",
    "image": "assets/OPG_0826.jpg",
    "width": 4124,
    "height": 2020,
    "annotations": [
      [
        2400.0,
        1640.0,
        212.0,
        196.26
      ]
    ],
    "results": {
      "periapical": [
        {
          "bbox": [
            2405.147705078125,
            1698.8079833984375,
            178.516357421875,
            126.0750732421875
          ],
          "score": 0.9318346977233887,
          "iou": 0.5409281593364649
        }
      ]
    }
  }
];