[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/general-physics-lab/guide/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="From timing to fit · T²  =  aL′ + b">
</picture>

# One pendulum, two estimates of gravity

Turn 18 timing readings into periods. Compare the mean of six gravity estimates with a fitted slope, then open reports, notebooks and simulations for 45 experiments.

1. In the [pendulum worksheet](https://yuxuan6426.github.io/general-physics-lab/guide/?lang=en#bench), toggle the correction for the bob radius. Which estimate changes?
2. Compare the [two methods in the report](experiments/course-01/pendulum/report/report.md) with the [timing CSV](experiments/course-01/pendulum/data/measurements.csv).
3. [Find an experiment](https://yuxuan6426.github.io/general-physics-lab/guide/?lang=en#catalog) and open its report, notebook or simulation. The [full catalog](docs/agent-guide.md) also works offline. Original course materials are in Chinese.

When using a standalone Wolfram Paclet, open the [repository notices](THIRD_PARTY_NOTICES.md) for material inventories and component licenses. Each package includes an identical copy. Five source paths are relative to the repository root.

## Ask an agent

> Use a checkout of https://github.com/yuxuan6426/general-physics-lab. Read AGENTS.md, preserve local changes and run `python scripts/reuse.py show gravity-fit` at the root. Recompute both estimates from the pendulum CSV. Give slope and intercept and explain a uniform 1 cm shift in length. Cite the command and source lines. Identify anything unverified. Cite the experiment ID, metric key, units, conditions, path and commit. Separate observations, models and edited trials. Preserve the manuscripts.

Local lookup requires Python 3.11+ and works offline.

```sh
python scripts/reuse.py list
python scripts/reuse.py show gravity-fit
python scripts/agent_catalog.py show course-01/pendulum --json
```

The readings give about 9.797523 and 9.735218 m/s². Shifting all lengths preserves the fitted slope when the intercept is free. [Inspect source](https://github.com/yuxuan6426/general-physics-lab/blob/main/src/physicslab/experiments/pendulum.py#L92)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

## Where to start

### Explain the two values of g

Compare the mean of six estimates with the slope of a line fitted with a free intercept. [`src/physicslab/experiments/pendulum.py`](https://github.com/yuxuan6426/general-physics-lab/blob/main/src/physicslab/experiments/pendulum.py#L92)

### Rebuild the first period

Each of the three readings covers 20 complete oscillations. [`experiments/course-01/pendulum/data/measurements.csv`](https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-01/pendulum/data/measurements.csv#L2)

### Cross-check both engines

Two JSON files in the same directory give precision, units and uncertainty scope. [`experiments/course-01/pendulum/results/python.json`](https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-01/pendulum/results/python.json#L64)

### Change the release angle

With fixed length and gravity the nonlinear period depends on amplitude. The small-angle approximation does not. [`simulations/pendulum/model.mjs`](https://github.com/yuxuan6426/general-physics-lab/blob/main/simulations/pendulum/model.mjs#L68)

### Locate RLC bandwidth

Use the resistor voltage peak and half-power points to find the bandwidth quality factor. [`experiments/course-03/rlc-resonance/README.md`](https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-03/rlc-resonance/README.md#L8)

### Trace an experiment

Use the stable course and experiment ID to find data, reports, code and provenance. [`scripts/agent_catalog.py`](https://github.com/yuxuan6426/general-physics-lab/blob/main/scripts/agent_catalog.py#L277)

The readings come from the report for course-01/pendulum at 99e3f1a, with an amplitude below 5°. The worksheet distinguishes your edits from the recorded observations.

The report uses 9.81 m/s² as a comparison value. Regression error measures fit scatter. A full uncertainty budget requires instrument limits that were not recorded.

缪雨轩 · Code under MIT. Original data and text under CC BY 4.0. Credit the source, version and edits. Separate terms apply to PDFs, emblems and third-party assets.
