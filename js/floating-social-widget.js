(function () {
  "use strict";

  /**
   * Business Social Media Contact Configuration
   * Update these values with your actual business details:
   * - whatsapp.phoneNumber: digits only with country code (e.g., "14155552671")
   * - youtube.url: full URL to your YouTube channel
   * - google.url: full URL to your Google Business Profile or Google Review page
   */
  var SOCIAL_WIDGET_CONFIG = {
    whatsapp: {
      phoneNumber: "1234567890",
      message: "Hello! I would like to inquire about a property on Quarter Real Estate.",
      label: "WhatsApp",
      ariaLabel: "Chat with us on WhatsApp"
    },
    youtube: {
      url: "https://www.youtube.com/",
      label: "YouTube",
      ariaLabel: "Visit our YouTube channel"
    },
    google: {
      url: "https://www.google.com/maps",
      label: "Google",
      ariaLabel: "View our Google Business Profile"
    }
  };

  function buildWhatsAppUrl(phoneNumber, message) {
    var cleanDigits = String(phoneNumber || "").replace(/\D/g, "");
    var base = "https://wa.me/" + cleanDigits;
    if (message) {
      return base + "?text=" + encodeURIComponent(message);
    }
    return base;
  }

  function createSvgElement(viewBox, paths) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    for (var i = 0; i < paths.length; i++) {
      var path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", paths[i].d);
      path.setAttribute("fill", paths[i].fill);
      svg.appendChild(path);
    }
    return svg;
  }

  function createSocialButton(options) {
    var link = document.createElement("a");
    link.className = "floating-social-btn floating-social-btn--" + options.id;
    link.href = options.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", options.ariaLabel);

    var icon = createSvgElement(options.viewBox, options.paths);
    link.appendChild(icon);

    var tooltip = document.createElement("span");
    tooltip.className = "floating-social-tooltip";
    tooltip.setAttribute("role", "tooltip");
    tooltip.textContent = options.label;
    link.appendChild(tooltip);

    return link;
  }

  function initFloatingSocialWidget() {
    if (!document.body || document.querySelector(".floating-social-widget")) {
      return;
    }

    var container = document.createElement("nav");
    container.className = "floating-social-widget";
    container.setAttribute("aria-label", "Social media quick contact");

    var buttons = [
      {
        id: "whatsapp",
        href: buildWhatsAppUrl(
          SOCIAL_WIDGET_CONFIG.whatsapp.phoneNumber,
          SOCIAL_WIDGET_CONFIG.whatsapp.message
        ),
        label: SOCIAL_WIDGET_CONFIG.whatsapp.label,
        ariaLabel: SOCIAL_WIDGET_CONFIG.whatsapp.ariaLabel,
        viewBox: "0 0 24 24",
        paths: [
          {
            fill: "#FFFFFF",
            d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"
          }
        ]
      },
      {
        id: "youtube",
        href: SOCIAL_WIDGET_CONFIG.youtube.url,
        label: SOCIAL_WIDGET_CONFIG.youtube.label,
        ariaLabel: SOCIAL_WIDGET_CONFIG.youtube.ariaLabel,
        viewBox: "0 0 24 24",
        paths: [
          {
            fill: "#FFFFFF",
            d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
          }
        ]
      },
      {
        id: "google",
        href: SOCIAL_WIDGET_CONFIG.google.url,
        label: SOCIAL_WIDGET_CONFIG.google.label,
        ariaLabel: SOCIAL_WIDGET_CONFIG.google.ariaLabel,
        viewBox: "0 0 24 24",
        paths: [
          {
            fill: "#4285F4",
            d: "M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
          },
          {
            fill: "#34A853",
            d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
          },
          {
            fill: "#FBBC05",
            d: "M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
          },
          {
            fill: "#EA4335",
            d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
          }
        ]
      }
    ];

    for (var i = 0; i < buttons.length; i++) {
      container.appendChild(createSocialButton(buttons[i]));
    }

    document.body.appendChild(container);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFloatingSocialWidget);
  } else {
    initFloatingSocialWidget();
  }
})();
