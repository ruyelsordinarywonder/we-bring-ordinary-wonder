
(async function () {
  "use strict";

  const script = document.currentScript;
  const directoryURL = new URL("members.json", script.src);
  const widgets = document.querySelectorAll("[data-webring]");

  if (!widgets.length) return;

  /* =====================================
     ORDINARY WONDER BOOKPLATE DESIGN
  ===================================== */

  if (!document.getElementById("ordinary-wonder-ring-style")) {
    const style = document.createElement("style");

    style.id = "ordinary-wonder-ring-style";

    style.textContent = `
      .ow-webring {
        font-family: Georgia, "Times New Roman", serif !important;
        color: #493d31 !important;
        background:
          radial-gradient(ellipse at center, #fbf8f0 0%, #f1eadb 100%) !important;
        border: 3px double #8d795c !important;
        outline: 1px solid #c9b99d !important;
        outline-offset: -8px !important;
        padding: 21px 19px 17px !important;
        max-width: 360px !important;
        width: 100% !important;
        text-align: center !important;
        margin: 18px auto !important;
        box-sizing: border-box !important;
        box-shadow: 0 3px 12px rgba(73, 61, 49, 0.10) !important;
        position: relative !important;
        line-height: 1.5 !important;
      }

      .ow-webring-engraving {
        display: block !important;
        width: 100% !important;
        max-width: 190px !important;
        height: 58px !important;
        margin: 0 auto 9px !important;
        color: #788064 !important;
      }

      .ow-webring-engraving svg {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        overflow: visible !important;
      }

      .ow-webring-title {
        font-family: Georgia, "Times New Roman", serif !important;
        color: #493d31 !important;
        font-size: 19px !important;
        font-weight: normal !important;
        letter-spacing: .015em !important;
        line-height: 1.25 !important;
        margin: 0 0 7px !important;
      }

      .ow-webring-subtitle {
        font-family: Georgia, "Times New Roman", serif !important;
        color: #788064 !important;
        font-size: 9px !important;
        font-style: normal !important;
        letter-spacing: 1.5px !important;
        line-height: 1.7 !important;
        text-transform: uppercase !important;
        margin: 0 0 14px !important;
      }

      .ow-webring-divider {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 10px !important;
        color: #a58a5e !important;
        margin: 10px 0 14px !important;
        font-size: 13px !important;
      }

      .ow-webring-divider::before,
      .ow-webring-divider::after {
        content: "" !important;
        display: block !important;
        width: 43px !important;
        border-top: 1px solid #c9b99d !important;
      }

      .ow-webring-nav {
        display: flex !important;
        justify-content: center !important;
        align-items: center !important;
        gap: 7px !important;
        flex-wrap: wrap !important;
        font-family: Arial, sans-serif !important;
        font-size: 9px !important;
        letter-spacing: .8px !important;
        text-transform: uppercase !important;
      }

      .ow-webring a,
      .ow-webring button {
        display: inline-block !important;
        color: #596247 !important;
        background: #e9e3d5 !important;
        border: 1px solid #c9b99d !important;
        border-radius: 2px !important;
        padding: 7px 9px !important;
        font-family: Arial, sans-serif !important;
        font-size: 9px !important;
        font-weight: normal !important;
        letter-spacing: .5px !important;
        text-decoration: none !important;
        text-transform: uppercase !important;
        cursor: pointer !important;
        line-height: 1.3 !important;
        box-shadow: none !important;
      }

      .ow-webring a:hover,
      .ow-webring button:hover {
        color: #fff !important;
        background: #788064 !important;
        border-color: #788064 !important;
        text-decoration: none !important;
      }

      .ow-webring button {
        appearance: none !important;
        -webkit-appearance: none !important;
      }

      .ow-webring-status {
        display: block !important;
        max-width: 250px !important;
        margin: 0 auto !important;
        color: #817667 !important;
        font-family: Georgia, "Times New Roman", serif !important;
        font-size: 12px !important;
        font-style: italic !important;
        line-height: 1.6 !important;
      }

      .ow-webring-footer {
        color: #817667 !important;
        font-family: Georgia, "Times New Roman", serif !important;
        font-size: 10px !important;
        font-style: italic !important;
        letter-spacing: .2px !important;
        margin-top: 15px !important;
      }

      @media (max-width: 400px) {
        .ow-webring {
          padding: 19px 15px 15px !important;
        }

        .ow-webring-title {
          font-size: 17px !important;
        }

        .ow-webring-nav {
          gap: 5px !important;
        }

        .ow-webring a,
        .ow-webring button {
          padding: 7px 7px !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* =====================================
     BOTANICAL BOOKPLATE ILLUSTRATION
  ===================================== */

  function makeIllustration() {
    const illustration = document.createElement("div");
    illustration.className = "ow-webring-engraving";
    illustration.setAttribute("aria-hidden", "true");

    illustration.innerHTML = `
      <svg viewBox="0 0 240 74"
           xmlns="http://www.w3.org/2000/svg"
           fill="none"
           stroke="currentColor"
           stroke-width="1.15"
           stroke-linecap="round"
           stroke-linejoin="round">

        <!-- Central flowering stem -->
        <path d="M120 65 C119 48 120 31 120 12"/>

        <!-- Central flower -->
        <path d="M120 23
          C113 17 108 21 112 27
          C105 29 108 36 115 34
          C115 41 123 41 124 34
          C132 36 135 29 128 27
          C132 21 126 17 120 23Z"/>

        <circle cx="120" cy="29" r="2.2"/>

        <!-- Left branch -->
        <path d="M119 59 C102 51 83 43 64 23"/>
        <path d="M99 48 C92 39 83 39 81 43 C84 51 93 53 99 48Z"/>
        <path d="M85 39 C82 29 73 27 69 31 C73 39 78 42 85 39Z"/>
        <path d="M70 27 C62 20 55 22 54 28 C60 34 66 34 70 27Z"/>
        <path d="M102 51 C104 41 112 39 116 44 C113 51 108 54 102 51Z"/>

        <!-- Right branch -->
        <path d="M121 59 C138 51 157 43 176 23"/>
        <path d="M141 48 C148 39 157 39 159 43 C156 51 147 53 141 48Z"/>
        <path d="M155 39 C158 29 167 27 171 31 C167 39 162 42 155 39Z"/>
        <path d="M170 27 C178 20 185 22 186 28 C180 34 174 34 170 27Z"/>
        <path d="M138 51 C136 41 128 39 124 44 C127 51 132 54 138 51Z"/>

        <!-- Lower leaves -->
        <path d="M119 63 C109 57 103 59 103 65 C110 68 116 67 119 63Z"/>
        <path d="M121 63 C131 57 137 59 137 65 C130 68 124 67 121 63Z"/>

        <!-- Decorative side flourishes -->
        <path d="M42 58 C53 58 59 54 64 47"/>
        <path d="M198 58 C187 58 181 54 176 47"/>
        <path d="M48 58 C44 52 39 52 37 56 C40 60 44 61 48 58Z"/>
        <path d="M192 58 C196 52 201 52 203 56 C200 60 196 61 192 58Z"/>

        <!-- Small botanical dots -->
        <circle cx="28" cy="61" r="1.2"/>
        <circle cx="212" cy="61" r="1.2"/>
        <circle cx="120" cy="8" r="1.4"/>

      </svg>
    `;

    return illustration;
  }

  /* =====================================
     NAVIGATION HELPERS
  ===================================== */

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

  /* =====================================
     RENDER THE WIDGET
  ===================================== */

  function render(widget, members, ringName) {
    widget.classList.add("ow-webring");
    widget.replaceChildren();

    const illustration = makeIllustration();

    const title = document.createElement("div");
    title.className = "ow-webring-title";
    title.textContent = ringName;

    const subtitle = document.createElement("div");
    subtitle.className = "ow-webring-subtitle";
    subtitle.textContent =
      "A little circle of independent websites";

    const divider = document.createElement("div");
    divider.className = "ow-webring-divider";
    divider.textContent = "✳";

    widget.append(
      illustration,
      title,
      subtitle,
      divider
    );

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
        makeButton("✳ Random", random),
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

  /* =====================================
     LOAD APPROVED MEMBERS
  ===================================== */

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
