
(async function () {
  "use strict";

  const script = document.currentScript;
  const directoryURL = new URL("members.json", script.src);
  const widgets = document.querySelectorAll("[data-webring]");

  if (!widgets.length) return;

  // Vintage visual styling
  if (!document.getElementById("ordinary-wonder-ring-style")) {
    const style = document.createElement("style");

    style.id = "ordinary-wonder-ring-style";

    style.textContent = `
      .ow-webring {
        font-family: Georgia, "Times New Roman", serif;
        color: #49463e;
        background: #f8f6f0;
        border: 1px dashed #bdb6a6;
        padding: 13px 15px;
        max-width: 340px;
        width: 100%;
        text-align: center;
        margin: 12px auto;
        box-sizing: border-box;
      }

      .ow-webring-title {
        font-size: 16px;
        font-weight: normal;
        letter-spacing: .04em;
        margin-bottom: 5px;
      }

      .ow-webring-subtitle {
        font-size: 11px;
        font-style: italic;
        line-height: 1.5;
        margin-bottom: 13px;
        color: #817a6c;
      }

      .ow-webring-nav {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 9px;
        flex-wrap: wrap;
        font-size: 11px;
      }

      .ow-webring a,
      .ow-webring button {
        color: #625e50;
        text-decoration: underline;
        text-decoration-style: dotted;
        text-underline-offset: 3px;
        font: inherit;
        cursor: pointer;
      }

      .ow-webring a:hover,
      .ow-webring button:hover {
        color: #8b785c;
        text-decoration-style: solid;
      }

      .ow-webring button {
        background: none;
        border: none;
        padding: 0;
      }

      .ow-webring-footer {
        font-size: 9px;
        letter-spacing: .03em;
        margin-top: 13px;
        color: #999180;
      }

      .ow-webring-status {
        font-size: 11px;
        font-style: italic;
        color: #817a6c;
      }
    `;

    document.head.appendChild(style);
  }

  function makeLink(label, url) {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = url;
    return link;
  }

  function makeButton(label, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", action);
    return button;
  }

  function render(widget, members, ringName) {
    widget.classList.add("ow-webring");
    widget.replaceChildren();

    const title = document.createElement("div");
    title.className = "ow-webring-title";
    title.textContent = ringName;

    const subtitle = document.createElement("div");
    subtitle.className = "ow-webring-subtitle";
    subtitle.textContent =
      "A little circle of independent places on the internet.";

    widget.append(title, subtitle);

    const currentHost = window.location.hostname
      .replace(/^www\./, "");

    const index = members.findIndex(member => {
      return new URL(member.url).hostname
        .replace(/^www\./, "") === currentHost;
    });

    const nav = document.createElement("nav");
    nav.className = "ow-webring-nav";
    nav.setAttribute("aria-label", "Webring navigation");

    if (index === -1) {
      const message = document.createElement("span");
      message.className = "ow-webring-status";
      message.textContent =
        "Welcome! This blog is not yet in the ring.";
      nav.append(message);

    } else if (members.length < 2) {
      const message = document.createElement("span");
      message.className = "ow-webring-status";
      message.textContent =
        "The circle is taking shape. More blogs coming soon.";
      nav.append(message);

    } else {
      const previous = members[
        (index - 1 + members.length) % members.length
      ];

      const next = members[
        (index + 1) % members.length
      ];

      const random = () => {
        const choices = members.filter((_, i) => i !== index);
        const selected = choices[
          Math.floor(Math.random() * choices.length)
        ];

        window.location.assign(selected.url);
      };

      nav.append(
        makeLink("← Previous", previous.url),
        document.createTextNode(" · "),
        makeButton("Random", random),
        document.createTextNode(" · "),
        makeLink("Next →", next.url)
      );
    }

    widget.append(nav);

    const footer = document.createElement("div");
    footer.className = "ow-webring-footer";
    footer.textContent =
      "An independent web project by Ordinary Wonder Co.";

    widget.append(footer);
  }

  // Load approved members
  try {
    const response = await fetch(directoryURL.href, {
      cache: "no-cache"
    });

    if (!response.ok) {
      throw new Error("Could not load member directory.");
    }

    const directory = await response.json();

    const members = directory.members
      .filter(member => {
        if (member.status !== "active") return false;

        try {
          const url = new URL(member.url);

          return url.protocol === "https:" ||
                 url.protocol === "http:";
        } catch {
          return false;
        }
      })
      .map(member => {
        const url = new URL(member.url);

        return {
          ...member,
          url: url.origin + "/"
        };
      });

    const ringName =
      directory.name || "We-bring Ordinary Wonder";

    widgets.forEach(widget => {
      render(widget, members, ringName);
    });

  } catch (error) {
    widgets.forEach(widget => {
      widget.textContent =
        "The webring is temporarily unavailable. Please visit again soon.";
    });

    console.error("Ordinary Wonder Webring:", error);
  }

})();
