"""The reading site is built from source. Publication includes a separate guide."""
import sys
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from build_pages import Builder, DEFAULT_URL


def test_reading_site_keeps_guide_links_and_task_data(tmp_path):
    builder = Builder(ROOT, tmp_path, DEFAULT_URL)
    guide = DEFAULT_URL + "/guide/"
    source = ROOT / "README.md"
    assert builder.reference(guide + "?lang=en#bench", source) == guide + "?lang=en#bench"
    assert builder.reference(DEFAULT_URL + "/simulations/", source) == "/general-physics-lab/simulations/"
    assert builder.reference("agent.json", source) == "/general-physics-lab/agent.json"
    assert (tmp_path / "agent.json").read_bytes() == (ROOT / "agent.json").read_bytes()
    nav, _ = builder.chrome("index.html")
    links = BeautifulSoup(nav, "html.parser").select("nav a")
    assert [link["href"] for link in links].count(guide) == 1


def test_publishing_branch_has_its_own_deployment():
    workflow = (ROOT / ".github/workflows/pages.yml").read_text(encoding="utf-8")
    assert "scripts/check_pages.py" in workflow
    assert "pages: write" not in workflow
    assert "deploy-pages" not in workflow


def test_online_markdown_links_source_files_and_keeps_local_paths(tmp_path):
    builder = Builder(ROOT, tmp_path, DEFAULT_URL)
    builder.copy(ROOT / "docs/agent-guide.md")
    builder.copy(ROOT / "docs/experiments.json")
    changes = builder.link_published_markdown()
    item = changes["docs/agent-guide.md"]
    assert item["source_sha256"] != item["site_sha256"]
    public_text = (tmp_path / "docs/agent-guide.md").read_text(encoding="utf-8")
    assert "https://github.com/yuxuan6426/general-physics-lab/blob/main/README.md" in public_text
    assert "](experiments.json)" in public_text
    assert "docs/agent-guide.md" not in builder.copied
    assert "docs/experiments.json" in builder.copied
