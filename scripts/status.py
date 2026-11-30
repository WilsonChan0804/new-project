"""Where am I? One command that shows the state of everything.

    python scripts\\status.py

Prints the engine version, your settings (key names only, never values), the
latest whole-market screen, the forward-test log, the weekly schedule and its
last log, then says what to do next.
"""
import glob
import os
import subprocess
import sys
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
os.chdir(ROOT)

from app.config import VERSION, settings  # noqa: E402
from app.screener import store            # noqa: E402
from app.storage import db                # noqa: E402


def line(label, value):
    print(f"  {label:<30}{value}")


def git_state():
    try:
        branch = subprocess.run(["git", "rev-parse", "--abbrev-ref", "HEAD"],
                                capture_output=True, text=True, timeout=10).stdout.strip()
        commit = subprocess.run(["git", "log", "-1", "--format=%h %ad %s", "--date=short"],
                                capture_output=True, text=True, timeout=10).stdout.strip()
        return branch or "?", commit or "?"
    except Exception:
        return "?", "git not available"


def schedule_state():
    if os.name != "nt":
        return "only checked on Windows"
    try:
        out = subprocess.run(["schtasks", "/Query", "/TN", "InvestmentEngineWeekly",
                              "/FO", "LIST"], capture_output=True, text=True, timeout=15)
        if out.returncode != 0:
            return "NOT installed"
        keep = [l.strip() for l in out.stdout.splitlines()
                if l.split(":")[0].strip() in ("Next Run Time", "Status",
                                               "下次執行時間", "狀態")]
        return "installed  " + "  ".join(keep)
    except Exception as exc:
        return f"could not check ({exc})"


def main():
    todo = []
    print("\nENGINE")
    branch, commit = git_state()
    line("version", VERSION)
    line("git branch", branch)
    line("latest commit", commit)
    if tuple(int(x) for x in VERSION.split(".")) < (3, 10, 1):
        todo.append("Update the code:  git pull")

    print("\nSETTINGS  (.env)")
    has_env = os.path.exists(".env")
    line(".env file", "found" if has_env else "MISSING")
    if not has_env:
        todo.append("Create .env:  copy .env.example .env  then fill in the keys")
    line("Alpha Vantage key", "set" if settings.alpha_vantage_api_key and
         settings.alpha_vantage_api_key != "your_key_here" else "not set")
    line("FRED key", "set" if getattr(settings, "fred_api_key", "") else "not set")
    ua = settings.sec_user_agent or ""
    ua_ok = "@" in ua and "example.com" not in ua
    line("SEC e-mail (user agent)", "set" if ua_ok else "NOT set (SEC may refuse)")
    if not ua_ok:
        todo.append("Put your real e-mail in SEC_USER_AGENT in .env")
    line("price sources", settings.price_sources)
    if settings.price_sources.replace(" ", "") != "yahoo":
        todo.append("Add  PRICE_SOURCES=yahoo  to .env (stops Stooq / Alpha Vantage "
                    "fallbacks wasting time and quota)")
    line("database", f"{settings.db_path} ({'found' if os.path.exists(settings.db_path) else 'new'})")

    print("\nWHOLE-MARKET SCREEN")
    p = store.progress()
    if p["status"] == "never_run":
        line("status", "never run")
        todo.append("Run the first screen:  python scripts\\screen_universe.py --all --log-forward")
    else:
        line("latest run", f"#{p['run_id']}  as of {p['as_of_date']}")
        line("status", "finished" if p["status"] == "finished" else "NOT finished")
        line("checked", f"{p['attempted']:,} of {p['universe_size'] or '?':,}"
             if isinstance(p["universe_size"], int) else f"{p['attempted']:,}")
        line("scored / illiquid / no data", f"{p['scored']:,} / {p['illiquid']:,} / {p['no_data']:,}")
        if p["status"] != "finished":
            started = datetime.fromisoformat(p["started_at"])
            age = (datetime.now(timezone.utc) - started).days
            if age <= 3:
                todo.append("Finish the screen:  python scripts\\screen_universe.py "
                            "--all --log-forward --resume")
            else:
                todo.append(f"The unfinished screen is {age} days old, too old to resume. "
                            "Start a fresh one:  python scripts\\screen_universe.py "
                            "--all --log-forward")

    print("\nFORWARD TEST")
    with db.connect() as conn:
        by_src = {r["s"]: r["c"] for r in conn.execute(
            "SELECT COALESCE(source,'watchlist') s, COUNT(*) c FROM decisions GROUP BY s")}
        resolved = conn.execute("SELECT COUNT(*) c FROM outcomes").fetchone()["c"]
        nxt = conn.execute(
            "SELECT MIN(d.due_at) m FROM decisions d LEFT JOIN outcomes o "
            "ON o.decision_id = d.id WHERE o.decision_id IS NULL").fetchone()["m"]
        last = conn.execute("SELECT MAX(created_at) m FROM decisions").fetchone()["m"]
    due = len(db.due_decisions())
    line("decisions logged", f"{sum(by_src.values()):,}  " +
         "  ".join(f"{k} {v:,}" for k, v in sorted(by_src.items())))
    line("resolved", f"{resolved:,}")
    line("due to resolve now", f"{due:,}")
    line("next due", (nxt or "—")[:10])
    line("last logged", (last or "—")[:10])
    if due:
        todo.append("Score the ones that are due:  python scripts\\calibration.py resolve  "
                    "then  python scripts\\calibration.py report")
    if last:
        gap = (datetime.now(timezone.utc) - datetime.fromisoformat(last)).days
        if gap > 8:
            todo.append(f"Nothing logged for {gap} days. Run the week now:  "
                        "python scripts\\weekly.py")

    print("\nWEEKLY SCHEDULE")
    sched = schedule_state()
    line("Windows task", sched)
    if sched.startswith("NOT"):
        todo.append("Install the schedule: right-click scripts\\windows\\"
                    "install_weekly_task.bat > Run as administrator")
    logs = sorted(glob.glob(os.path.join("logs", "weekly-*.log")))
    line("last weekly log", os.path.basename(logs[-1]) if logs else "none yet")

    print("\nNEXT STEPS")
    if not todo:
        print("  Nothing to do. Open the dashboard:  uvicorn app.main:app  "
              "then http://127.0.0.1:8000")
    for i, t in enumerate(todo, 1):
        print(f"  {i}. {t}")
    print()
    return 0


if __name__ == "__main__":
    sys.exit(main())
