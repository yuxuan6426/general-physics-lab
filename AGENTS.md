# Agent 工作指南

本项目整理淮南师范学院四门普通物理实验课程，共 45 个实验。每个实验提供独立 Markdown 报告、Jupyter Notebook、Wolfram Notebook、共同输入和双端计算结果。

## 首次接手

1. 阅读 `llms.txt` 与 `docs/agent-guide.md`，按任务选择实验。
2. 用 `python scripts/agent_catalog.py search "关键词" --json` 检索中英文名称、别名、物理主题和方法。稳定标识形式为 `course-NN/slug`。
3. 用 `python scripts/agent_catalog.py show course-03/rlc-resonance --json` 获取文件路径、指标、数据来源、入口函数与复现命令。
4. 修改前读取目标实验的 `README.md`、`experiment.json`、`data/provenance.json`、计算模块和适用的 `authoring.json`。完整流程见 `docs/agent-reproduction.md`。

## 内容与计算约定

- Markdown 沿主报告 DOCX 的章节顺序和记录表结构组织。Jupyter 与 Wolfram 沿对应章节展开计算物理内容；三稿各自包含理解本实验必需的参数、说明和结论。
- 主输入是实验目录内的 CSV 与 `experiment.json`。数据身份、单位换算、更正和来源定位记录在 `data/`；模型情景与观测读数分别描述。
- 修改物理计算时同时维护 `src/physicslab/experiments/<module>.py` 与对应 Paclet 的计算实现。使用未修约值比较结果，按本实验声明的单位、容差和不确定度定义判断。
- 结果引用附实验标识、指标键、单位、适用条件、文件路径和 Git 提交。完整精度来自 `results/python.json`、`results/wolfram.json`，展示修约来自报告。
- 已有图文 README 单独维护；重建保留其内容，入口图由 `scripts/build_readme_assets.py` 更新。

## 排版

- 默认中文；中文宋体（SimSun），西文与数字 Times New Roman。
- Markdown/Jupyter 使用标准 LaTeX；Wolfram 使用等价原生 BoxData/StandardForm。以 VS Code、Jupyter 和 Wolfram 前端检查数学显示。
- 图表白底黑线、空心观测点、浅灰辅助线，图例和说明避开数据。图题在图下、表题在表上；Wolfram 图表及题注居中。
- 每个交互对应明确的物理模型、参数、单位和范围，保留代表性静态输出。

## 运行与检查

在仓库根目录安装 `python -m pip install -e ".[test]"`；运行 Notebook 另装 JupyterLab。Python 要求 3.11 及以上；正式图表需要 SimSun 和 Times New Roman。完整双端构建还需 WolframScript 与 Wolfram 前端。

```text
python scripts/execute_notebooks.py --experiment course-03/rlc-resonance
python scripts/check_delivery.py --experiment course-03/rlc-resonance
python -m pytest
python scripts/agent_catalog.py build --check
python scripts/check_agent_docs.py
```

完整重建使用 `python scripts/pipeline.py all --experiment course-03/rlc-resonance`。单摆使用 `python scripts/pipeline.py all`，其 Python 结果结构和 Wolfram `PL*` 接口单独定义。`pipeline.py all --all` 构建其余 44 项；`execute_notebooks.py --all` 与 `check_delivery.py --all` 覆盖全部 45 项。

## 虚拟实验与学术资料

- 浏览器仿真代码位于 `simulations/`，物理模型、参数来源、适用范围及验证见 `docs/pendulum-model-evidence.md`。接手前阅读 `docs/virtual-lab-agent-guide.md`。
- 学术检索延续维护者在 Chrome 中打开的两校 WebVPN 会话，交叉检索各库；均未取得全文时使用读秀学术搜索文献传递，记录申请与接收状态。全文归档于本地 `archive/literature/`，公开书目使用稳定 DOI 与正文定位。
- 数值内核与原报告观测、自动模型记录、手动交互记录分别核验。网页迭代保留正式三稿哈希基线。

## 文档与索引维护

- 新增或变更实验时同步 `experiments/registry.json`、`docs/experiment-topics.json` 和实验文稿，再运行 `python scripts/agent_catalog.py build` 更新生成入口。
- `docs/experiments.json`、`docs/experiment-index.md`、`llms.txt`、`llm.txt`、`llms-full.txt` 由脚本生成；生成依据及检索字段见 `docs/discovery.md`。
- 代码、报告和数据之间的技术信息放入数据与验证文件；读者文稿直接说明实验内容和物理结论。
- 检查记录区分已有成果的审计、新内核执行、双端数值比较与前端呈现检查。完成后报告实际运行的检查和产物路径。

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/general-physics-lab/guide/)

把 18 次计时换成周期，比较逐组平均与直线拟合。再从 45 个实验里查找报告、计算笔记和虚拟实验。 引用时附实验 ID、指标键、单位、条件、路径和提交号。分清实测、模型和假设改动，保留原稿。

- Work from the repository root. Use `python scripts/reuse.py list` or `python scripts/reuse.py search gravity-fit`. Lookup requires Python 3.11+ only.
- Run `python scripts/reuse.py show gravity-fit` for the task “Explain the two values of g”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Cite the experiment ID, metric key, units, conditions, path and commit. Separate observations, models and edited trials. Preserve the manuscripts. The report uses 9.81 m/s² as a comparison value. Regression error measures fit scatter. A full uncertainty budget requires instrument limits that were not recorded.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Run `python scripts/agent_catalog.py build --check` and `python scripts/check_agent_docs.py` after updating catalog data. See docs/pages.md for publication.

缪雨轩 · Code under MIT. Original data and text under CC BY 4.0. Credit the source, version and edits. Separate terms apply to PDFs, emblems and third-party assets.

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/general-physics-lab/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.

Use `scripts/agent_catalog.py` for all 45 experiments. The small task guide complements the experiment catalog. Keep the generated catalog and llms files under the catalog builder. Verify with `python scripts/agent_catalog.py build --check` and `python scripts/check_agent_docs.py`. The reading site and its dedicated guide have separate build inputs. Follow [the publication instructions](docs/pages.md) to validate both before a release.
