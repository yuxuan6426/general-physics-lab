window.ENTRIES = [
  {
    "id": "gravity-fit",
    "title": "为什么有两个 g",
    "en": "Explain the two values of g",
    "path": "src/physicslab/experiments/pendulum.py",
    "anchor": "fit=fit_line([r['effective_length_m']",
    "tags": [
      "单摆",
      "gravity",
      "intercept",
      "截距",
      "OLS"
    ],
    "evidence": [
      "每组用有效摆长和平均周期计算，再取算术平均。另一种方法允许直线有截距，用斜率得到 g。",
      "Compare the mean of six estimates with the slope of a line fitted with a free intercept."
    ],
    "request": [
      "用单摆 CSV 复算两种 g。给出斜率、截距，并说明所有摆长同时减去 1 cm 会发生什么。",
      "Recompute both estimates from the pendulum CSV. Give slope and intercept and explain a uniform 1 cm shift in length."
    ],
    "expected": [
      "原数据约为 9.797523 和 9.735218 m/s²。平移长度轴不改变含截距拟合的斜率。",
      "The readings give about 9.797523 and 9.735218 m/s². Shifting all lengths preserves the fitted slope when the intercept is free."
    ],
    "command": "python scripts/agent_catalog.py show course-01/pendulum --json",
    "url": "https://github.com/yuxuan6426/general-physics-lab/blob/main/src/physicslab/experiments/pendulum.py#L92",
    "lookup": "python scripts/reuse.py show gravity-fit"
  },
  {
    "id": "timing",
    "title": "还原第一组周期",
    "en": "Rebuild the first period",
    "path": "experiments/course-01/pendulum/data/measurements.csv",
    "anchor": "1,1,50.50,20,28.78",
    "tags": [
      "单摆",
      "CSV",
      "周期",
      "readings"
    ],
    "evidence": [
      "第一组记录 20 次全振动的总时间，三次重复计时。",
      "Each of the three readings covers 20 complete oscillations."
    ],
    "request": [
      "列出第一组三个原始时间，核对直径表，再给出周期与有效摆长。",
      "List all three first-run times, check the diameter file and derive period and effective length."
    ],
    "expected": [
      "28.78、28.74、28.76 s。周期 1.438 s，有效摆长 0.515 m。",
      "28.78, 28.74 and 28.76 s give 1.438 s and 0.515 m."
    ],
    "url": "https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-01/pendulum/data/measurements.csv#L2",
    "lookup": "python scripts/reuse.py show timing",
    "command": "python scripts/reuse.py show timing"
  },
  {
    "id": "compare",
    "title": "对照两端结果",
    "en": "Cross-check both engines",
    "path": "experiments/course-01/pendulum/results/python.json",
    "anchor": "\"gravity_fit\":",
    "tags": [
      "Wolfram",
      "Python",
      "误差",
      "gravity_fit"
    ],
    "evidence": [
      "同目录的两份 JSON 保存未修约结果、单位和不确定度范围。",
      "Two JSON files in the same directory give precision, units and uncertainty scope."
    ],
    "request": [
      "核对 Python 和 Wolfram 的 gravity_fit 及回归标准误，说明本次实际执行的程序。",
      "Compare gravity_fit and regression error in Python and Wolfram. Say which code actually ran."
    ],
    "expected": [
      "两份存档结果在 9.735218 m/s² 一致。区分存档和重跑记录。",
      "Both archived results round to 9.735218 m/s². Label any fresh run separately."
    ],
    "url": "https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-01/pendulum/results/python.json#L64",
    "lookup": "python scripts/reuse.py show compare",
    "command": "python scripts/reuse.py show compare"
  },
  {
    "id": "amplitude",
    "title": "摆角大了会怎样",
    "en": "Change the release angle",
    "path": "simulations/pendulum/model.mjs",
    "anchor": "export function exactPeriod(",
    "tags": [
      "虚拟实验",
      "nonlinear",
      "model",
      "摆角"
    ],
    "evidence": [
      "固定长度和重力时，精确周期随摆角改变，小角度公式不含振幅。",
      "With fixed length and gravity the nonlinear period depends on amplitude. The small-angle approximation does not."
    ],
    "request": [
      "在仿真中固定 1 m 和 9.81 m/s²，对比 5° 与 30° 的周期，用模型函数解释。",
      "Compare 5° and 30° at 1 m and 9.81 m/s². Explain the simulated periods using the model."
    ],
    "expected": [
      "30° 对应更长的非线性周期。两个角度都是模型情景。",
      "The nonlinear period is longer at 30°. Both cases are simulated."
    ],
    "url": "https://github.com/yuxuan6426/general-physics-lab/blob/main/simulations/pendulum/model.mjs#L68",
    "lookup": "python scripts/reuse.py show amplitude",
    "command": "python scripts/reuse.py show amplitude"
  },
  {
    "id": "rlc",
    "title": "找谐振带宽",
    "en": "Locate RLC bandwidth",
    "path": "experiments/course-03/rlc-resonance/README.md",
    "anchor": "从谐振峰到半功率带宽",
    "tags": [
      "电路",
      "RLC",
      "bandwidth",
      "品质因数"
    ],
    "evidence": [
      "从电阻电压峰和半功率点查带宽品质因数。",
      "Use the resistor voltage peak and half-power points to find the bandwidth quality factor."
    ],
    "request": [
      "按课程 03 查 RLC，指出两个电阻设置的带宽品质因数在哪里，并保留原始条件。",
      "Find the course 03 RLC experiment and locate bandwidth quality factors for the two resistor settings. Preserve the original conditions."
    ],
    "expected": [
      "返回 course-03/rlc-resonance 和 C02_R1_Q_bandwidth、C02_R2_Q_bandwidth。",
      "Return course-03/rlc-resonance and C02_R1_Q_bandwidth, C02_R2_Q_bandwidth."
    ],
    "command": "python scripts/agent_catalog.py search \"RLC bandwidth\" --course course-03 --json",
    "url": "https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-03/rlc-resonance/README.md#L8",
    "lookup": "python scripts/reuse.py show rlc"
  },
  {
    "id": "catalog",
    "title": "追溯实验文件",
    "en": "Trace an experiment",
    "path": "scripts/agent_catalog.py",
    "anchor": "def search(catalog,",
    "tags": [
      "检索",
      "index",
      "experiments"
    ],
    "evidence": [
      "用稳定的课程编号与短名查数据表、报告、运行入口和出处。",
      "Use the stable course and experiment ID to find data, reports, code and provenance."
    ],
    "request": [
      "按中英文名称检索物质密度，再用 show 返回报告和原始数据路径。",
      "Search for density, then use show to retrieve the report and original data paths."
    ],
    "expected": [
      "先定位 course-01/density，再检查 resources 与 data_files。",
      "Find course-01/density and inspect resources and data_files."
    ],
    "command": "python scripts/agent_catalog.py search 物质密度 --json",
    "url": "https://github.com/yuxuan6426/general-physics-lab/blob/main/scripts/agent_catalog.py#L277",
    "lookup": "python scripts/reuse.py show catalog"
  }
];
