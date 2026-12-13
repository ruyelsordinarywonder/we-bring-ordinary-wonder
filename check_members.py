
import json
import re
import urllib.request
import urllib.error
from pathlib import Path

MEMBERS_FILE = Path("members.json")
TRACKING_FILE = Path("widget_checks.json")

WIDGET_SCRIPT = (
    "ruyelsordinarywonder.github.io/"
    "we-bring-ordinary-wonder/webring.js"
)

MISSING_LIMIT = 3
TIMEOUT = 20


def load_json(path, default):
    if not path.exists():
        return default

    with path.open("r", encoding="utf-8") as file:
        return json.load(file)


def save_json(path, data):
    with path.open("w", encoding="utf-8") as file:
        json.dump(data, file, indent=2, ensure_ascii=False)
        file.write("\n")


def check_widget(blog_url):
    request = urllib.request.Request(
        blog_url,
        headers={
            "User-Agent": "OrdinaryWonderWebringChecker/1.0"
        }
    )

    try:
        with urllib.request.urlopen(
            request, timeout=TIMEOUT
        ) as response:
            html = response.read().decode(
                "utf-8", errors="replace"
            )

        has_container = bool(
            re.search(r"data-webring(?:\s|>|=)", html, re.I)
        )

        has_script = WIDGET_SCRIPT.lower() in html.lower()

        return "installed" if (
            has_container and has_script
        ) else "missing"

    except (urllib.error.URLError, TimeoutError, OSError) as error:
        print(f"Could not verify {blog_url}: {error}")
        return "unavailable"


def main():
    data = load_json(MEMBERS_FILE, {})
    tracking = load_json(TRACKING_FILE, {})

    members = data.get("members", [])
    changes = False

    for member in members:
        member_id = member["id"]
        blog_url = member["url"]
        current_status = member.get("status", "pending")

        print(f"Checking {member['name']}...")

        result = check_widget(blog_url)

        if result == "unavailable":
            print("  Blog unavailable. No status change.")
            continue

        if result == "installed":
            tracking[member_id] = 0

            if current_status != "active":
                member["status"] = "active"
                changes = True
                print("  Widget found. Member activated.")
            else:
                print("  Widget found. Already active.")

        elif result == "missing":
            previous_count = tracking.get(member_id, 0)
            missing_count = previous_count + 1
            tracking[member_id] = missing_count

            print(
                f"  Widget missing "
                f"({missing_count}/{MISSING_LIMIT})."
            )

            if (
                missing_count >= MISSING_LIMIT
                and current_status == "active"
            ):
                member["status"] = "pending"
                changes = True
                print("  Member returned to pending.")

    save_json(TRACKING_FILE, tracking)

    if changes:
        save_json(MEMBERS_FILE, data)
        print("Membership changes saved.")
    else:
        print("No membership changes needed.")


if __name__ == "__main__":
    main()
