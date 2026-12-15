/* ============================================================================
   Bharat Properties - Frontend Search, Dynamic Property Details & Validation
   Runs purely client-side using static data in window.BHARAT_PROPERTIES.
   ============================================================================ */

(function (window, document) {
  "use strict";

  function getQueryParams() {
    var params = {};
    var qs = window.location.search;
    if (!qs || qs.length < 2) return params;
    var pairs = qs.substring(1).split("&");
    for (var i = 0; i < pairs.length; i++) {
      var idx = pairs[i].indexOf("=");
      if (idx === -1) continue;
      var k = decodeURIComponent(pairs[i].slice(0, idx).replace(/\+/g, " "));
      var v = decodeURIComponent(pairs[i].slice(idx + 1).replace(/\+/g, " "));
      params[k] = v;
    }
    return params;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function findById(list, id) {
    if (!list || !list.length) return null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function filterProperties(filters) {
    var list = window.BHARAT_PROPERTIES || [];
    var city = (filters.city || "").trim();
    var status = (filters.status || "").trim();
    var type = (filters.type || "").trim();
    var minPrice = filters.minPrice !== "" && filters.minPrice != null ? parseFloat(filters.minPrice) : null;
    var maxPrice = filters.maxPrice !== "" && filters.maxPrice != null ? parseFloat(filters.maxPrice) : null;
    var q = (filters.q || "").trim().toLowerCase();

    var results = list.filter(function (p) {
      if (city && p.city.toLowerCase() !== city.toLowerCase()) return false;
      if (status && p.status.toLowerCase() !== status.toLowerCase()) return false;
      if (type && p.category.toLowerCase() !== type.toLowerCase()) return false;
      if (minPrice !== null && !isNaN(minPrice) && p.priceLakhs < minPrice) return false;
      if (maxPrice !== null && !isNaN(maxPrice) && p.priceLakhs > maxPrice) return false;
      if (q) {
        var haystack = [
          p.name,
          p.location,
          p.city,
          p.category,
          p.bhk,
          p.status,
          p.priceDisplay,
          p.shortDesc
        ]
          .join(" ")
          .toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });

    var sort = filters.sort || "default";
    if (sort === "price-asc") {
      results.sort(function (a, b) { return a.priceLakhs - b.priceLakhs; });
    } else if (sort === "price-desc") {
      results.sort(function (a, b) { return b.priceLakhs - a.priceLakhs; });
    } else if (sort === "area-desc") {
      results.sort(function (a, b) { return b.areaSqFt - a.areaSqFt; });
    }

    return results;
  }

  function renderGridCard(p) {
    var agent = findById(window.BHARAT_AGENTS, p.agentId);
    var badgeClass = p.status === "For Rent" ? "sale-badg bg-green" : "sale-badg";
    var detailUrl = "product-details.html?id=" + encodeURIComponent(p.id);
    var agentUrl = agent ? "team-details.html?agent=" + encodeURIComponent(agent.id) : "team.html";
    var bedLabel = p.bedrooms > 0 ? p.bedrooms + " Bed" : p.bhk;
    var bathLabel = p.bathrooms > 0 ? p.bathrooms + " Bath" : "Layout";

    return (
      '<div class="col-xl-6 col-sm-6 col-12">' +
        '<div class="ltn__product-item ltn__product-item-4 ltn__product-item-5 text-center---">' +
          '<div class="product-img">' +
            '<a href="' + detailUrl + '"><img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + '"></a>' +
            '<div class="real-estate-agent">' +
              '<div class="agent-img">' +
                '<a href="' + agentUrl + '" title="' + escapeHtml(agent ? agent.name : "Advisor") + '">' +
                  '<img src="' + escapeHtml(agent ? agent.image : "img/indian/team-1.jpg") + '" alt="' + escapeHtml(agent ? agent.name : "Advisor") + '">' +
                "</a>" +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="product-info">' +
            '<div class="product-badge">' +
              "<ul>" +
                '<li class="' + badgeClass + '">' + escapeHtml(p.status) + "</li>" +
                '<li class="bp-type-pill">' + escapeHtml(p.category) + " \u2022 " + escapeHtml(p.bhk) + "</li>" +
              "</ul>" +
            "</div>" +
            '<h2 class="product-title"><a href="' + detailUrl + '">' + escapeHtml(p.name) + "</a></h2>" +
            '<div class="product-img-location">' +
              "<ul>" +
                '<li><a href="locations.html"><i class="flaticon-pin"></i> ' + escapeHtml(p.location + ", " + p.city) + "</a></li>" +
              "</ul>" +
            "</div>" +
            '<ul class="ltn__list-item-2--- ltn__list-item-2-before--- ltn__plot-brief">' +
              "<li><span>" + escapeHtml(bedLabel) + "</span></li>" +
              "<li><span>" + escapeHtml(bathLabel) + "</span></li>" +
              "<li><span>" + escapeHtml(p.areaSqFt) + " Sq. Ft.</span></li>" +
              "<li><span>Parking: " + escapeHtml(p.parking) + "</span></li>" +
            "</ul>" +
            '<div class="product-hover-action">' +
              "<ul>" +
                '<li><a href="#" class="bp-quick-view-trigger" data-prop-id="' + escapeHtml(p.id) + '" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal"><i class="flaticon-expand"></i></a></li>' +
                '<li><a href="' + detailUrl + '" title="View Details"><i class="flaticon-add"></i></a></li>' +
              "</ul>" +
            "</div>" +
          "</div>" +
          '<div class="product-info-bottom">' +
            '<div class="product-price">' +
              "<span>" + escapeHtml(p.priceDisplay) + (p.priceSuffix ? "<label>" + escapeHtml(p.priceSuffix) + "</label>" : "") + "</span>" +
            "</div>" +
            '<div class="bp-card-cta">' +
              '<a href="' + detailUrl + '" class="bp-view-details-link">View Details <i class="fas fa-arrow-right"></i></a>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function renderListCard(p) {
    var agent = findById(window.BHARAT_AGENTS, p.agentId);
    var detailUrl = "product-details.html?id=" + encodeURIComponent(p.id);
    var agentUrl = agent ? "team-details.html?agent=" + encodeURIComponent(agent.id) : "team.html";
    var badgeClass = p.status === "For Rent" ? "sale-badg bg-green" : "sale-badg";
    var bedLabel = p.bedrooms > 0 ? p.bedrooms + " Bed" : p.bhk;
    var bathLabel = p.bathrooms > 0 ? p.bathrooms + " Bath" : "Layout";

    return (
      '<div class="col-lg-12">' +
        '<div class="ltn__product-item ltn__product-item-4 ltn__product-item-5">' +
          '<div class="product-img">' +
            '<a href="' + detailUrl + '"><img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + '"></a>' +
            '<div class="real-estate-agent">' +
              '<div class="agent-img">' +
                '<a href="' + agentUrl + '"><img src="' + escapeHtml(agent ? agent.image : "img/indian/team-1.jpg") + '" alt="' + escapeHtml(agent ? agent.name : "Advisor") + '"></a>' +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="product-info">' +
            '<div class="product-badge-price">' +
              '<div class="product-badge">' +
                "<ul>" +
                  '<li class="' + badgeClass + '">' + escapeHtml(p.status) + "</li>" +
                  '<li class="bp-type-pill">' + escapeHtml(p.category) + " \u2022 " + escapeHtml(p.bhk) + "</li>" +
                "</ul>" +
              "</div>" +
              '<div class="product-price">' +
                "<span>" + escapeHtml(p.priceDisplay) + (p.priceSuffix ? "<label>" + escapeHtml(p.priceSuffix) + "</label>" : "") + "</span>" +
              "</div>" +
            "</div>" +
            '<h2 class="product-title"><a href="' + detailUrl + '">' + escapeHtml(p.name) + "</a></h2>" +
            '<div class="product-img-location">' +
              "<ul>" +
                '<li><a href="locations.html"><i class="flaticon-pin"></i> ' + escapeHtml(p.location + ", " + p.city) + "</a></li>" +
              "</ul>" +
            "</div>" +
            '<p class="mb-10">' + escapeHtml(p.shortDesc) + "</p>" +
            '<ul class="ltn__list-item-2--- ltn__list-item-2-before--- ltn__plot-brief">' +
              "<li><span>" + escapeHtml(bedLabel) + "</span></li>" +
              "<li><span>" + escapeHtml(bathLabel) + "</span></li>" +
              "<li><span>" + escapeHtml(p.areaSqFt) + " Sq. Ft.</span></li>" +
              "<li><span>Parking: " + escapeHtml(p.parking) + "</span></li>" +
            "</ul>" +
          "</div>" +
          '<div class="product-info-bottom">' +
            '<div class="product-hover-action">' +
              "<ul>" +
                '<li><a href="#" class="bp-quick-view-trigger" data-prop-id="' + escapeHtml(p.id) + '" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal"><i class="flaticon-expand"></i></a></li>' +
                '<li><a href="' + detailUrl + '" title="View Details"><i class="flaticon-add"></i></a></li>' +
              "</ul>" +
            "</div>" +
            '<div class="bp-card-cta">' +
              '<a href="' + detailUrl + '" class="btn theme-btn-1 btn-effect-1 bp-btn-sm">View Details</a>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function populateQuickView(propId) {
    var modal = document.getElementById("quick_view_modal");
    if (!modal) return;
    var p = findById(window.BHARAT_PROPERTIES, propId);
    if (!p) return;

    var img = modal.querySelector(".modal-product-img img");
    var title = modal.querySelector(".modal-product-info h3 a") || modal.querySelector(".modal-product-info h3");
    var price = modal.querySelector(".modal-product-info .product-price span");
    var meta = modal.querySelector(".modal-product-meta");
    var desc = modal.querySelector(".bp-qv-desc");
    var cta = modal.querySelector(".bp-qv-details-btn");

    if (img) {
      img.src = p.image;
      img.alt = p.name;
    }
    if (title) {
      title.textContent = p.name;
      if (title.tagName === "A") {
        title.href = "product-details.html?id=" + encodeURIComponent(p.id);
      }
    }
    if (price) {
      price.innerHTML = escapeHtml(p.priceDisplay) + (p.priceSuffix ? "<small>" + escapeHtml(p.priceSuffix) + "</small>" : "");
    }
    if (meta) {
      meta.innerHTML =
        "<ul>" +
          "<li><strong>Location:</strong> <span>" + escapeHtml(p.location + ", " + p.city) + "</span></li>" +
          "<li><strong>Category:</strong> <span>" + escapeHtml(p.category) + " (" + escapeHtml(p.bhk) + ")</span></li>" +
          "<li><strong>Built-Up Area:</strong> <span>" + escapeHtml(p.areaSqFt) + " Sq. Ft. | " + escapeHtml(p.parking) + "</span></li>" +
        "</ul>";
    }
    if (desc) {
      desc.textContent = p.shortDesc;
    }
    if (cta) {
      cta.href = "product-details.html?id=" + encodeURIComponent(p.id);
    }
  }

  function bindQuickViewEvents() {
    document.addEventListener("click", function (e) {
      var trigger = e.target.closest ? e.target.closest(".bp-quick-view-trigger") : null;
      if (trigger) {
        var pid = trigger.getAttribute("data-prop-id");
        if (pid) populateQuickView(pid);
      }
    });
  }

  /* ------------------------------------------------------------------------
     1. Homepage Search Form Handler (index.html)
     ------------------------------------------------------------------------ */
  function initHomeSearch() {
    var form = document.getElementById("bp-home-search-form");
    if (!form) return;

    function navigateWithFilters(e) {
      if (e) e.preventDefault();
      var city = (form.querySelector('[name="city"]') || {}).value || "";
      var status = (form.querySelector('[name="status"]') || {}).value || "";
      var type = (form.querySelector('[name="type"]') || {}).value || "";
      var minPrice = (form.querySelector('[name="minPrice"]') || {}).value || "";
      var maxPrice = (form.querySelector('[name="maxPrice"]') || {}).value || "";

      var parts = [];
      if (city) parts.push("city=" + encodeURIComponent(city));
      if (status) parts.push("status=" + encodeURIComponent(status));
      if (type) parts.push("type=" + encodeURIComponent(type));
      if (minPrice) parts.push("minPrice=" + encodeURIComponent(minPrice));
      if (maxPrice) parts.push("maxPrice=" + encodeURIComponent(maxPrice));

      window.location.href = "shop.html" + (parts.length ? "?" + parts.join("&") : "");
    }

    form.addEventListener("submit", navigateWithFilters);
    var findBtn = form.querySelector(".bp-find-now-btn");
    if (findBtn) {
      findBtn.addEventListener("click", navigateWithFilters);
    }
  }

  /* ------------------------------------------------------------------------
     2. Properties Listing & Interactive Filter Page (shop*.html)
     ------------------------------------------------------------------------ */
  function initListingPage() {
    var gridWrap = document.getElementById("bp-properties-grid");
    var listWrap = document.getElementById("bp-properties-list");
    if (!gridWrap && !listWrap) return;

    var qp = getQueryParams();
    var cityEl = document.getElementById("bp-filter-city");
    var statusEl = document.getElementById("bp-filter-status");
    var typeEl = document.getElementById("bp-filter-type");
    var minEl = document.getElementById("bp-filter-min");
    var maxEl = document.getElementById("bp-filter-max");
    var qEl = document.getElementById("bp-keyword-input");
    var sortEl = document.getElementById("bp-sort-select");
    var countEl = document.getElementById("bp-results-count");
    var activeBar = document.getElementById("bp-active-filters");
    var resetBtn = document.getElementById("bp-reset-filters");
    var sidebarForm = document.getElementById("bp-sidebar-filter-form");
    var keywordForm = document.getElementById("bp-keyword-form");

    if (cityEl && qp.city) cityEl.value = qp.city;
    if (statusEl && qp.status) statusEl.value = qp.status;
    if (typeEl && qp.type) typeEl.value = qp.type;
    if (minEl && qp.minPrice) minEl.value = qp.minPrice;
    if (maxEl && qp.maxPrice) maxEl.value = qp.maxPrice;
    if (qEl && qp.q) qEl.value = qp.q;
    if (sortEl && qp.sort) sortEl.value = qp.sort;

    function getCurrentFilters() {
      return {
        city: cityEl ? cityEl.value : "",
        status: statusEl ? statusEl.value : "",
        type: typeEl ? typeEl.value : "",
        minPrice: minEl ? minEl.value : "",
        maxPrice: maxEl ? maxEl.value : "",
        q: qEl ? qEl.value : "",
        sort: sortEl ? sortEl.value : "default"
      };
    }

    function renderListings() {
      var f = getCurrentFilters();
      var items = filterProperties(f);

      if (countEl) {
        countEl.textContent =
          "Showing " + items.length + " of " + (window.BHARAT_PROPERTIES || []).length + " Indian properties";
      }

      if (activeBar) {
        var tags = [];
        if (f.city) tags.push("City: " + f.city);
        if (f.status) tags.push("Status: " + f.status);
        if (f.type) tags.push("Type: " + f.type);
        if (f.minPrice) tags.push("Min: \u20B9" + f.minPrice + "L");
        if (f.maxPrice) tags.push("Max: \u20B9" + f.maxPrice + "L");
        if (f.q) tags.push('Search: "' + f.q + '"');
        if (tags.length) {
          activeBar.style.display = "flex";
          var tagsSpan = activeBar.querySelector(".bp-active-tags");
          if (tagsSpan) tagsSpan.textContent = tags.join("  |  ");
        } else {
          activeBar.style.display = "none";
        }
      }

      var emptyHtml =
        '<div class="col-12"><div class="bp-empty-state">' +
          "<h4>No matching properties found</h4>" +
          "<p>Try broadening your city, property type, or budget range to view more Indian real estate listings.</p>" +
          '<button type="button" class="btn theme-btn-1 btn-effect-1 bp-inline-reset">Show All Properties</button>' +
        "</div></div>";

      if (gridWrap) {
        gridWrap.innerHTML = items.length ? items.map(renderGridCard).join("") : emptyHtml;
      }
      if (listWrap) {
        listWrap.innerHTML = items.length ? items.map(renderListCard).join("") : emptyHtml;
      }
    }

    function resetAllFilters() {
      if (cityEl) cityEl.value = "";
      if (statusEl) statusEl.value = "";
      if (typeEl) typeEl.value = "";
      if (minEl) minEl.value = "";
      if (maxEl) maxEl.value = "";
      if (qEl) qEl.value = "";
      if (sortEl) sortEl.value = "default";
      if (window.jQuery && window.jQuery.fn.niceSelect) {
        window.jQuery("select.nice-select").niceSelect("update");
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, "", window.location.pathname);
      }
      renderListings();
    }

    if (sidebarForm) {
      sidebarForm.addEventListener("submit", function (e) {
        e.preventDefault();
        renderListings();
      });
    }
    if (keywordForm) {
      keywordForm.addEventListener("submit", function (e) {
        e.preventDefault();
        renderListings();
      });
    }
    if (qEl) {
      qEl.addEventListener("input", renderListings);
    }

    [cityEl, statusEl, typeEl, minEl, maxEl, sortEl].forEach(function (el) {
      if (!el) return;
      el.addEventListener("change", renderListings);
      if (window.jQuery) {
        window.jQuery(el).on("change", renderListings);
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", resetAllFilters);
    }
    document.addEventListener("click", function (e) {
      if (e.target && e.target.classList && e.target.classList.contains("bp-inline-reset")) {
        resetAllFilters();
      }
    });

    renderListings();
  }

  /* ------------------------------------------------------------------------
     3. Property Details Page Hydration (product-details.html)
     ------------------------------------------------------------------------ */
  function initPropertyDetailPage() {
    var root = document.getElementById("bp-property-detail-root");
    if (!root) return;

    var qp = getQueryParams();
    var p = findById(window.BHARAT_PROPERTIES, qp.id || "bp-101");
    if (!p) return;

    var agent = findById(window.BHARAT_AGENTS, p.agentId);

    document.title = p.name + " | Bharat Properties";

    var sliderEl = document.getElementById("bp-detail-slider");
    if (sliderEl && p.gallery && p.gallery.length) {
      sliderEl.innerHTML = p.gallery
        .map(function (imgSrc) {
          return (
            '<div class="col-lg-12">' +
              '<div class="ltn__img-slide-item-4">' +
                '<a href="' + escapeHtml(imgSrc) + '" data-rel="lightcase:myCollection">' +
                  '<img src="' + escapeHtml(imgSrc) + '" alt="' + escapeHtml(p.name) + '">' +
                "</a>" +
              "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    var titleEl = document.getElementById("bp-detail-title");
    var locEl = document.getElementById("bp-detail-location");
    var statusEl = document.getElementById("bp-detail-status");
    var catEl = document.getElementById("bp-detail-category");
    var priceEl = document.getElementById("bp-detail-price");
    var descEl = document.getElementById("bp-detail-description");
    var specsEl = document.getElementById("bp-detail-specs");
    var amenitiesEl = document.getElementById("bp-detail-amenities");
    var galleryEl = document.getElementById("bp-detail-gallery");
    var mapEl = document.getElementById("bp-detail-map");
    var agentBox = document.getElementById("bp-detail-agent");
    var similarEl = document.getElementById("bp-similar-properties");

    if (titleEl) titleEl.textContent = p.name;
    if (locEl) locEl.innerHTML = '<span class="ltn__secondary-color"><i class="flaticon-pin"></i></span> ' + escapeHtml(p.location + ", " + p.city);
    if (statusEl) statusEl.textContent = p.status;
    if (catEl) catEl.textContent = p.category + " (" + p.bhk + ")";
    if (priceEl) priceEl.textContent = p.priceDisplay + (p.priceSuffix || "");
    if (descEl) {
      descEl.innerHTML =
        "<p>" + escapeHtml(p.description) + "</p>" +
        "<p>This fictional demonstration listing in " + escapeHtml(p.city) + " includes RERA reference <strong>" + escapeHtml(p.reraId) + "</strong>, " + escapeHtml(p.facing) + " orientation, and " + escapeHtml(p.possession.toLowerCase()) + " availability.</p>";
    }

    if (specsEl) {
      var bedDisplay = p.bedrooms > 0 ? p.bedrooms : "N/A";
      var bathDisplay = p.bathrooms > 0 ? p.bathrooms : "N/A";
      specsEl.innerHTML =
        "<ul>" +
          "<li><label>Property ID:</label> <span>" + escapeHtml(p.id.toUpperCase()) + "</span></li>" +
          "<li><label>Property Type:</label> <span>" + escapeHtml(p.category) + "</span></li>" +
          "<li><label>Configuration:</label> <span>" + escapeHtml(p.bhk) + "</span></li>" +
          "<li><label>Built-up Area:</label> <span>" + escapeHtml(p.areaSqFt) + " Sq. Ft.</span></li>" +
          "<li><label>Bedrooms:</label> <span>" + escapeHtml(bedDisplay) + "</span></li>" +
          "<li><label>Bathrooms:</label> <span>" + escapeHtml(bathDisplay) + "</span></li>" +
        "</ul>" +
        "<ul>" +
          "<li><label>Parking:</label> <span>" + escapeHtml(p.parking) + "</span></li>" +
          "<li><label>Status:</label> <span>" + escapeHtml(p.status) + "</span></li>" +
          "<li><label>Price:</label> <span>" + escapeHtml(p.priceDisplay + (p.priceSuffix || "")) + "</span></li>" +
          "<li><label>Facing:</label> <span>" + escapeHtml(p.facing) + "</span></li>" +
          "<li><label>Possession:</label> <span>" + escapeHtml(p.possession) + "</span></li>" +
          "<li><label>RERA Ref:</label> <span>" + escapeHtml(p.reraId) + "</span></li>" +
        "</ul>";
    }

    if (amenitiesEl && p.amenities) {
      var cols = 3;
      var perCol = Math.ceil(p.amenities.length / cols);
      var colHtml = "";
      for (var c = 0; c < cols; c++) {
        var slice = p.amenities.slice(c * perCol, (c + 1) * perCol);
        colHtml += '<div class="col-lg-4 col-md-6"><div class="ltn__menu-widget"><ul>' +
          slice.map(function (am) {
            return '<li><label class="checkbox-item">' + escapeHtml(am) + '<input type="checkbox" checked="checked" disabled><span class="checkmark"></span></label></li>';
          }).join("") +
          "</ul></div></div>";
      }
      amenitiesEl.innerHTML = '<div class="row">' + colHtml + "</div>";
    }

    if (galleryEl && p.gallery) {
      var imgs = p.gallery.slice(0, 3);
      galleryEl.innerHTML =
        '<div class="row">' +
          imgs.map(function (src) {
            return '<div class="col-md-4 col-sm-6"><a href="' + escapeHtml(src) + '" data-rel="lightcase:myCollection"><img class="mb-30" src="' + escapeHtml(src) + '" alt="' + escapeHtml(p.name) + '"></a></div>';
          }).join("") +
        "</div>";
    }

    if (mapEl) {
      mapEl.innerHTML =
        '<iframe title="Property Location Map" src="https://www.google.com/maps?q=' +
        encodeURIComponent(p.mapQuery || p.city) +
        '&output=embed" width="100%" height="100%" frameborder="0" allowfullscreen="" loading="lazy"></iframe>';
    }

    if (agentBox && agent) {
      var agentUrl = "team-details.html?agent=" + encodeURIComponent(agent.id);
      agentBox.innerHTML =
        '<div class="author-img"><img src="' + escapeHtml(agent.image) + '" alt="' + escapeHtml(agent.name) + '"></div>' +
        '<h6 class="author-name">' + escapeHtml(agent.name) + "</h6>" +
        "<small>" + escapeHtml(agent.designation) + " \u2022 " + escapeHtml(agent.city) + "</small>" +
        '<p class="mt-10 mb-15">' + escapeHtml(agent.bio) + "</p>" +
        '<div class="btn-wrapper mt-0 d-flex flex-column gap-2">' +
          '<a href="tel:' + escapeHtml(agent.phone.replace(/\s+/g, "")) + '" class="btn theme-btn-1 btn-effect-1">Call ' + escapeHtml(agent.phone) + "</a>" +
          '<a href="' + agentUrl + '" class="btn theme-btn-2 btn-effect-2">Contact Agent</a>' +
        "</div>";
    }

    if (similarEl) {
      var all = window.BHARAT_PROPERTIES || [];
      var related = all
        .filter(function (item) { return item.id !== p.id; })
        .sort(function (a, b) {
          var scoreA = (a.city === p.city ? 2 : 0) + (a.category === p.category ? 1 : 0);
          var scoreB = (b.city === p.city ? 2 : 0) + (b.category === p.category ? 1 : 0);
          return scoreB - scoreA;
        })
        .slice(0, 2);
      similarEl.innerHTML = related.map(renderGridCard).join("");
    }
  }

  /* ------------------------------------------------------------------------
     4. Agent Detail & Blog Detail Hydration
     ------------------------------------------------------------------------ */
  function initTeamDetailPage() {
    var root = document.getElementById("bp-team-detail-root");
    if (!root) return;
    var qp = getQueryParams();
    var agent = findById(window.BHARAT_AGENTS, qp.agent || "arjun-nair");
    if (!agent) return;

    document.title = agent.name + " | Bharat Properties";
    var img = document.getElementById("bp-agent-img");
    var nameEl = document.getElementById("bp-agent-name");
    var roleEl = document.getElementById("bp-agent-role");
    var bioEl = document.getElementById("bp-agent-bio");
    var meta1 = document.getElementById("bp-agent-meta-1");
    var meta2 = document.getElementById("bp-agent-meta-2");

    if (img) { img.src = agent.image; img.alt = agent.name; }
    if (nameEl) nameEl.textContent = agent.name;
    if (roleEl) roleEl.textContent = agent.designation;
    if (bioEl) bioEl.textContent = agent.bio;
    if (meta1) {
      meta1.innerHTML =
        "<li><strong>Designation:</strong> " + escapeHtml(agent.designation) + "</li>" +
        "<li><strong>Experience:</strong> " + escapeHtml(agent.experience) + "</li>" +
        "<li><strong>Primary City:</strong> " + escapeHtml(agent.city) + "</li>" +
        "<li><strong>Specialization:</strong> " + escapeHtml(agent.specialization) + "</li>";
    }
    if (meta2) {
      meta2.innerHTML =
        "<li><strong>Email:</strong> " + escapeHtml(agent.email) + "</li>" +
        "<li><strong>Phone:</strong> " + escapeHtml(agent.phone) + "</li>" +
        "<li><strong>Office:</strong> Hitech City, Hyderabad</li>" +
        "<li><strong>Hours:</strong> Mon \u2013 Sat, 9:30 AM \u2013 6:30 PM</li>";
    }
  }

  function initBlogDetailPage() {
    var root = document.getElementById("bp-blog-detail-root");
    if (!root) return;
    var qp = getQueryParams();
    var post = findById(window.BHARAT_BLOGS, qp.post || "best-places-hyderabad");
    if (!post) return;

    document.title = post.title + " | Bharat Properties";
    var catEl = document.getElementById("bp-blog-category");
    var titleEl = document.getElementById("bp-blog-title");
    var authorEl = document.getElementById("bp-blog-author");
    var dateEl = document.getElementById("bp-blog-date");
    var imgEl = document.getElementById("bp-blog-hero-img");
    var bodyEl = document.getElementById("bp-blog-body");

    if (catEl) catEl.textContent = post.category;
    if (titleEl) titleEl.textContent = post.title;
    if (authorEl) authorEl.textContent = "By: " + post.author;
    if (dateEl) dateEl.innerHTML = '<i class="far fa-calendar-alt"></i> ' + escapeHtml(post.date);
    if (imgEl) { imgEl.src = post.image; imgEl.alt = post.title; }
    if (bodyEl) {
      var paras = post.paragraphs.map(function (t) { return "<p>" + escapeHtml(t) + "</p>"; }).join("");
      var listItems = post.highlights.map(function (h) { return "<li>" + escapeHtml(h) + "</li>"; }).join("");
      bodyEl.innerHTML =
        paras +
        '<h2>Key Takeaways for Homebuyers</h2>' +
        '<div class="list-item-with-icon-2"><ul>' + listItems + "</ul></div>" +
        '<blockquote><h6 class="ltn__secondary-color mt-0">' + escapeHtml(post.author.toUpperCase()) + "</h6>" + escapeHtml(post.quote) + "</blockquote>";
    }
  }

  /* ------------------------------------------------------------------------
     5. Locations Page City Filter (locations.html)
     ------------------------------------------------------------------------ */
  function initLocationsPage() {
    var selectEl = document.getElementById("bp-location-city-filter");
    var groups = document.querySelectorAll(".bp-city-group");
    if (!selectEl || !groups.length) return;

    function filterLocations() {
      var val = selectEl.value;
      groups.forEach(function (grp) {
        var city = grp.getAttribute("data-city") || "";
        grp.style.display = !val || val === city ? "" : "none";
      });
    }

    selectEl.addEventListener("change", filterLocations);
    if (window.jQuery) {
      window.jQuery(selectEl).on("change", filterLocations);
    }
  }

  /* ------------------------------------------------------------------------
     6. Static Frontend Form Validation & Demo Notice
     ------------------------------------------------------------------------ */
  function initDemoForms() {
    document.addEventListener("submit", function (e) {
      var form = e.target;
      if (!form) return;

      // Skip forms handled specifically by home search or listing filters
      if (form.id === "bp-home-search-form" || form.id === "bp-sidebar-filter-form" || form.id === "bp-keyword-form") {
        return;
      }

      // Handle demo enquiry, contact, newsletter, add-listing, and header search forms
      if (form.classList.contains("bp-demo-form") || form.id === "contact-form") {
        e.preventDefault();
        var requiredInputs = form.querySelectorAll("input[required], textarea[required]");
        for (var i = 0; i < requiredInputs.length; i++) {
          if (!requiredInputs[i].value.trim()) {
            requiredInputs[i].focus();
            showFormMessage(form, "Please fill in all required fields before submitting.", true);
            return;
          }
        }
        var emailInput = form.querySelector('input[type="email"]');
        if (emailInput && emailInput.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
          emailInput.focus();
          showFormMessage(form, "Please enter a valid email address.", true);
          return;
        }
        showFormMessage(
          form,
          "Demonstration notice: Form validated on the client side. Because Bharat Properties is a static frontend website with no backend server, this enquiry was not stored or transmitted. For real enquiries, please call +91 98765 43210 or email info@bharatproperties.in.",
          false
        );
        form.reset();
      } else if (form.classList.contains("bp-header-search-form")) {
        e.preventDefault();
        var inp = form.querySelector('input[name="search"]');
        var term = inp ? inp.value.trim() : "";
        window.location.href = "shop.html" + (term ? "?q=" + encodeURIComponent(term) : "");
      }
    });
  }

  function showFormMessage(form, msg, isError) {
    var box = form.querySelector(".form-messege, .bp-form-feedback");
    if (!box) {
      box = document.createElement("p");
      box.className = "bp-form-feedback mt-15 mb-0";
      form.appendChild(box);
    }
    box.textContent = msg;
    box.style.color = isError ? "#c0392b" : "#157347";
    box.style.fontWeight = "600";
  }

  /* ------------------------------------------------------------------------
     Bootstrap all initializers before jQuery $(document).ready plugins run
     ------------------------------------------------------------------------ */
  function initAll() {
    initPropertyDetailPage();
    initTeamDetailPage();
    initBlogDetailPage();
    initListingPage();
    initHomeSearch();
    initLocationsPage();
    bindQuickViewEvents();
    initDemoForms();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})(window, document);
