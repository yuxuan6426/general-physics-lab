# general-physics-lab · 检索与复用

[English](agent.en.md) · [README](https://github.com/yuxuan6426/general-physics-lab/blob/main/README.md) · [Pages](https://yuxuan6426.github.io/general-physics-lab/guide/) · [JSON](../agent.json)

单摆数据转录自实验报告，实验编号 course-01/pendulum，版本 99e3f1a。报告记录了小于 5° 的计时条件。计算页把手动修改和原始读数分开。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Python 3.11+

```sh
python scripts/reuse.py list
python scripts/reuse.py search gravity-fit
python scripts/reuse.py show gravity-fit
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## gravity-fit · 为什么有两个 g

用单摆 CSV 复算两种 g。给出斜率、截距，并说明所有摆长同时减去 1 cm 会发生什么。

```sh
python scripts/reuse.py show gravity-fit
```

每组用有效摆长和平均周期计算，再取算术平均。另一种方法允许直线有截距，用斜率得到 g。 [`src/physicslab/experiments/pendulum.py`](https://github.com/yuxuan6426/general-physics-lab/blob/main/src/physicslab/experiments/pendulum.py#L92)

原数据约为 9.797523 和 9.735218 m/s²。平移长度轴不改变含截距拟合的斜率。

在根目录复核

```sh
python scripts/agent_catalog.py show course-01/pendulum --json
```


## timing · 还原第一组周期

列出第一组三个原始时间，核对直径表，再给出周期与有效摆长。

```sh
python scripts/reuse.py show timing
```

第一组记录 20 次全振动的总时间，三次重复计时。 [`experiments/course-01/pendulum/data/measurements.csv`](https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-01/pendulum/data/measurements.csv#L2)

28.78、28.74、28.76 s。周期 1.438 s，有效摆长 0.515 m。


## compare · 对照两端结果

核对 Python 和 Wolfram 的 gravity_fit 及回归标准误，说明本次实际执行的程序。

```sh
python scripts/reuse.py show compare
```

同目录的两份 JSON 保存未修约结果、单位和不确定度范围。 [`experiments/course-01/pendulum/results/python.json`](https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-01/pendulum/results/python.json#L64)

两份存档结果在 9.735218 m/s² 一致。区分存档和重跑记录。


## amplitude · 摆角大了会怎样

在仿真中固定 1 m 和 9.81 m/s²，对比 5° 与 30° 的周期，用模型函数解释。

```sh
python scripts/reuse.py show amplitude
```

固定长度和重力时，精确周期随摆角改变，小角度公式不含振幅。 [`simulations/pendulum/model.mjs`](https://github.com/yuxuan6426/general-physics-lab/blob/main/simulations/pendulum/model.mjs#L68)

30° 对应更长的非线性周期。两个角度都是模型情景。


## rlc · 找谐振带宽

按课程 03 查 RLC，指出两个电阻设置的带宽品质因数在哪里，并保留原始条件。

```sh
python scripts/reuse.py show rlc
```

从电阻电压峰和半功率点查带宽品质因数。 [`experiments/course-03/rlc-resonance/README.md`](https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-03/rlc-resonance/README.md#L8)

返回 course-03/rlc-resonance 和 C02_R1_Q_bandwidth、C02_R2_Q_bandwidth。

在根目录复核

```sh
python scripts/agent_catalog.py search "RLC bandwidth" --course course-03 --json
```


## catalog · 追溯实验文件

按中英文名称检索物质密度，再用 show 返回报告和原始数据路径。

```sh
python scripts/reuse.py show catalog
```

用稳定的课程编号与短名查数据表、报告、运行入口和出处。 [`scripts/agent_catalog.py`](https://github.com/yuxuan6426/general-physics-lab/blob/main/scripts/agent_catalog.py#L277)

先定位 course-01/density，再检查 resources 与 data_files。

在根目录复核

```sh
python scripts/agent_catalog.py search 物质密度 --json
```

## 使用范围与维护

引用时附实验 ID、指标键、单位、条件、路径和提交号。分清实测、模型和假设改动，保留原稿。 9.81 m/s² 是报告中的比较值。回归标准误只反映拟合残差，缺少仪器误差限，不能据此给出完整的合成不确定度。

更新目录后运行 `python scripts/agent_catalog.py build --check` 和 `python scripts/check_agent_docs.py`。发布流程见 docs/pages.md。

缪雨轩 · 代码 MIT，原创数据和图文 CC BY 4.0。改编请标来源、版本和改动。原报告 PDF、校徽和第三方资源另见许可说明。
