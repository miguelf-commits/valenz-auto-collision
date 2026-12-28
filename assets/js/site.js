(function(){
  window.dataLayer = window.dataLayer || [];

  var eventAliases = {
    click_to_call: ["call_click"],
    form_start: ["estimate_form_start"],
    form_submit_click: ["estimate_form_submit_click"],
    form_submit_success: ["estimate_form_success"]
  };

  function sendEvent(event, params){
    var eventParams = params || {};
    window.dataLayer.push(Object.assign({ event: event }, eventParams));
    if(typeof window.gtag === "function"){
      window.gtag("event", event, eventParams);
    }
  }

  function track(event, params){
    var eventParams = params || {};
    sendEvent(event, eventParams);
    (eventAliases[event] || []).forEach(function(alias){
      sendEvent(alias, eventParams);
    });
  }

  window.valenzTrack = track;

  function qs(name){
    return new URLSearchParams(window.location.search).get(name) || "";
  }

  function setHidden(name, value){
    document.querySelectorAll('[name="' + name + '"]').forEach(function(el){
      el.value = value;
    });
  }

  function setFormValue(form, name, value){
    var field = form.querySelector('[name="' + name + '"]');
    if(!field){
      field = document.createElement("input");
      field.type = "hidden";
      field.name = name;
      form.appendChild(field);
    }
    field.value = value;
  }

  function encodedFormData(form){
    return new URLSearchParams(new FormData(form)).toString();
  }

  function currentLanguage(){
    return (document.documentElement.lang || "en").slice(0, 2);
  }

  function assetPrefix(){
    return document.body.getAttribute("data-asset-prefix") || "";
  }

  function basename(path){
    return String(path || "").split("/").pop().split("?")[0];
  }

  ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"].forEach(function(field){
    setHidden(field, qs(field));
  });
  setHidden("landing_page", window.location.href);
  setHidden("page_source", document.body.getAttribute("data-page") || window.location.pathname);
  setHidden("_url", window.location.href);

  track("page_context", {
    business_name: "Valenz Autobody",
    language: currentLanguage(),
    market: "Riverside, CA"
  });

  if(document.body.hasAttribute("data-service-page")){
    track("service_page_view", {
      service_id: document.body.getAttribute("data-service-page") || "",
      service_name: document.body.getAttribute("data-service-name") || "",
      language: currentLanguage()
    });
  }

  var menuButton = document.querySelector("[data-mobile-menu]");
  if(menuButton){
    menuButton.addEventListener("click", function(){
      var open = document.body.classList.toggle("menu-open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll(".nav-links a").forEach(function(link){
    link.addEventListener("click", function(){
      document.body.classList.remove("menu-open");
      if(menuButton) menuButton.setAttribute("aria-expanded", "false");
      document.querySelectorAll(".nav-dropdown[open]").forEach(function(dropdown){
        dropdown.removeAttribute("open");
      });
    });
  });

  document.querySelectorAll("[data-track-event]").forEach(function(el){
    el.addEventListener("click", function(){
      track(el.getAttribute("data-track-event"), {
        label: el.getAttribute("data-track-label") || el.textContent.trim(),
        href: el.getAttribute("href") || ""
      });
    });
  });

  function renderBusinessHours(){
    var config = window.valenzBusinessHours;
    if(!config) return;

    var lang = currentLanguage() === "es" ? "es" : "en";
    var copy = config[lang] || config.en;

    document.querySelectorAll("[data-business-hours]").forEach(function(block){
      var title = block.querySelector("[data-hours-title]");
      var note = block.querySelector("[data-hours-note]");
      var list = block.querySelector("[data-hours-list]");

      if(title) title.textContent = copy.title;
      if(note) note.textContent = copy.note;
      if(list){
        list.innerHTML = "";
        copy.rows.forEach(function(row){
          var wrapper = document.createElement("div");
          var dt = document.createElement("dt");
          var dd = document.createElement("dd");
          dt.textContent = row[0];
          dd.textContent = row[1];
          wrapper.append(dt, dd);
          list.appendChild(wrapper);
        });
      }
      block.setAttribute("data-hours-status", config.status || "configured");
    });
  }

  function createPlateMasks(wrap){
    if(!wrap || wrap.getAttribute("data-mask-ready") === "true") return;
    var gallery = window.valenzBeforeAfterGallery || {};
    var masks = gallery.masks || {};
    var key = basename(wrap.getAttribute("data-mask-key") || "");
    (masks[key] || []).forEach(function(mask){
      var el = document.createElement("span");
      el.className = "plate-mask";
      el.style.left = mask.x + "%";
      el.style.top = mask.y + "%";
      el.style.width = mask.w + "%";
      el.style.height = mask.h + "%";
      wrap.appendChild(el);
    });
    wrap.setAttribute("data-mask-ready", "true");
  }

  function applyPlateMasks(root){
    (root || document).querySelectorAll("[data-mask-key]").forEach(createPlateMasks);
  }

  function makeImageWrap(file, alt, badge, options){
    options = options || {};
    var gallery = window.valenzBeforeAfterGallery || {};
    var imageSizes = gallery.imageSizes || {};
    var size = imageSizes[file] || null;
    var figure = document.createElement("figure");
    figure.className = "ba-frame";

    var wrap = document.createElement("div");
    wrap.className = "image-mask-wrap";
    wrap.setAttribute("data-mask-key", file);
    if(options.zoomable){
      wrap.classList.add("zoomable-image");
      wrap.setAttribute("tabindex", "0");
      wrap.setAttribute("role", "button");
      wrap.setAttribute("aria-label", (options.zoomLabel || "Zoom image") + ": " + alt);
    }

    var img = document.createElement("img");
    img.src = assetPrefix() + "assets/gallery/" + file;
    img.alt = alt;
    img.loading = "lazy";
    if(size){
      img.width = size.w;
      img.height = size.h;
    }

    var label = document.createElement("span");
    label.className = "ba-badge";
    label.textContent = badge;

    wrap.append(img, label);
    if(options.zoomable){
      var scale = 1, x = 0, y = 0, pointers = new Map(), moved = false, lastTap = 0, pointerType = "mouse";
      img.draggable = false;
      function renderZoom(){
        var fit = Math.min(wrap.clientWidth / img.naturalWidth, wrap.clientHeight / img.naturalHeight);
        var limitX = Math.max(0, (img.naturalWidth * fit * scale - wrap.clientWidth) / 2) || 0;
        var limitY = Math.max(0, (img.naturalHeight * fit * scale - wrap.clientHeight) / 2) || 0;
        x = Math.max(-limitX, Math.min(limitX, x)); y = Math.max(-limitY, Math.min(limitY, y));
        img.style.transform = "translate(" + x + "px," + y + "px) scale(" + scale + ")";
        wrap.setAttribute("aria-pressed", String(scale > 1));
        wrap.classList.toggle("is-zoomed", scale > 1);
        zoomStatus.textContent = Math.round(scale * 100) + "%";
      }
      function zoom(next, cx, cy){
        var old = scale; scale = Math.max(1, Math.min(5, next));
        x = (x - (cx || 0)) * scale / old + (cx || 0);
        y = (y - (cy || 0)) * scale / old + (cy || 0);
        renderZoom();
      }
      function toggleZoom(){ zoom(scale === 1 ? 2 : 1); track("gallery_zoom", {image:file, zoom:scale}); }
      var controls = document.createElement("div"); controls.className = "gallery-zoom-controls";
      var zoomStatus = document.createElement("output"); zoomStatus.textContent = "100%";
      [["−", function(){zoom(scale / 1.3);}], ["+", function(){zoom(scale * 1.3);}], [currentLanguage() === "es" ? "Restablecer" : "Reset", function(){zoom(1);}]].forEach(function(item, i){
        var button = document.createElement("button"); button.type = "button"; button.textContent = item[0];
        button.setAttribute("aria-label", i === 0 ? (currentLanguage() === "es" ? "Alejar imagen" : "Zoom out") : i === 1 ? (currentLanguage() === "es" ? "Acercar imagen" : "Zoom in") : item[0]);
        button.addEventListener("click", item[1]); controls.appendChild(button);
      }); controls.appendChild(zoomStatus);
      wrap.addEventListener("wheel", function(e){e.preventDefault();var r=wrap.getBoundingClientRect();zoom(scale*Math.exp(-e.deltaY*.002),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);}, {passive:false});
      function metrics(){var p=Array.from(pointers.values());return p.length>1 ? {x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2,d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)} : {x:p[0].x,y:p[0].y,d:0};}
      wrap.addEventListener("pointerdown", function(e){if(e.button && e.pointerType === "mouse")return;pointerType=e.pointerType;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});wrap.setPointerCapture(e.pointerId);if(pointers.size===1)moved=false;else moved=true;});
      wrap.addEventListener("pointermove", function(e){if(!pointers.has(e.pointerId))return;var a=metrics(),p=pointers.get(e.pointerId);if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>2)moved=true;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});var b=metrics();if(a.d&&b.d){var r=wrap.getBoundingClientRect();zoom(scale*b.d/a.d,a.x-r.left-r.width/2,a.y-r.top-r.height/2);}x+=b.x-a.x;y+=b.y-a.y;renderZoom();});
      wrap.addEventListener("pointerup", function(e){pointers.delete(e.pointerId);if(!moved && !pointers.size){if(e.pointerType==='mouse')toggleZoom();else {var now=Date.now();if(now-lastTap<320){toggleZoom();lastTap=0;}else lastTap=now;}}});
      wrap.addEventListener("pointercancel",function(e){pointers.delete(e.pointerId);moved=true;});
      wrap.addEventListener("dblclick",function(e){e.preventDefault();if(pointerType === "mouse")zoom(scale < 5 ? scale * 2 : 1);});
      img.addEventListener("load", renderZoom);
      wrap.addEventListener("keydown", function(event){
        if(event.key === "Enter" || event.key === " "){
          event.preventDefault();
          toggleZoom();
        }
        if(event.key === "+" || event.key === "="){event.preventDefault();zoom(scale*1.3);}
        if(event.key === "-"){event.preventDefault();zoom(scale/1.3);}
        if(event.key === "0"){event.preventDefault();zoom(1);}
        if(event.key.indexOf("Arrow")===0){event.preventDefault();x+=event.key==='ArrowLeft'?40:event.key==='ArrowRight'?-40:0;y+=event.key==='ArrowUp'?40:event.key==='ArrowDown'?-40:0;renderZoom();}
      });

      var viewLarge = document.createElement("a");
      viewLarge.className = "view-larger-link";
      viewLarge.href = img.src;
      viewLarge.target = "_blank";
      viewLarge.rel = "noopener noreferrer";
      viewLarge.textContent = options.viewText || "View larger";
      viewLarge.setAttribute("aria-label", (options.viewLabel || "View larger image") + ": " + alt);
      viewLarge.addEventListener("click", function(event){
        event.preventDefault();
        event.stopPropagation();
        var expanded = figure.classList.toggle("gallery-expanded");
        viewLarge.textContent = expanded ? (currentLanguage()==="es" ? "Volver a comparación" : "Back to comparison") : options.viewText || "View larger";
        zoom(1);
        track("gallery_view_larger", {
          label: options.pairId || "",
          image: file,
          href: viewLarge.href
        });
      });
      figure.append(wrap, controls, viewLarge);
    } else {
      if(options.openImage){
        wrap.classList.add("gallery-image-trigger");
        wrap.setAttribute("role", "button");
        wrap.setAttribute("tabindex", "0");
        wrap.setAttribute("aria-label", (currentLanguage() === "es" ? "Ampliar imagen: " : "Enlarge image: ") + alt);
        wrap.addEventListener("click", function(event){event.stopPropagation();options.openImage();});
        wrap.addEventListener("keydown", function(event){
          if(event.key === "Enter" || event.key === " "){event.preventDefault();event.stopPropagation();options.openImage();}
        });
      }
      figure.appendChild(wrap);
    }
    return figure;
  }

  function galleryItems(pair, lang, beforeLabel, afterLabel){
    if(Array.isArray(pair.images)){
      return pair.images.map(function(item){
        var stage = item.stage === "after" ? "after" : "before";
        return {
          file: item.file,
          alt: item.alt && item.alt[lang] || "",
          badge: stage === "after" ? afterLabel : beforeLabel
        };
      });
    }

    return [
      { file: pair.before, alt: pair.alt[lang + "Before"], badge: beforeLabel },
      { file: pair.after, alt: pair.alt[lang + "After"], badge: afterLabel }
    ];
  }

  function isMultiPhotoPair(pair){
    return pair && (pair.layout === "multi" || pair.layout === "two-before-one-after" || pair.layout === "one-before-two-after") && Array.isArray(pair.images) && pair.images.length > 2;
  }

  function renderBeforeAfterGallery(){
    var config = window.valenzBeforeAfterGallery;
    var gallery = document.querySelector("[data-before-after-gallery]");
    if(!config || !gallery) return;

    var lang = currentLanguage() === "es" ? "es" : "en";
    var beforeLabel = lang === "es" ? "ANTES" : "BEFORE";
    var afterLabel = lang === "es" ? "DESPUÉS" : "AFTER";

    var pairs = config.pairs || [];
    if(gallery.hasAttribute("data-featured-gallery")){
      var pairById = {};
      pairs.forEach(function(pair){
        pairById[pair.id] = pair;
      });
      pairs = (config.featuredPairIds || []).map(function(id){
        return pairById[id];
      }).filter(Boolean);
    }

    gallery.innerHTML = "";
    pairs.forEach(function(pair){
      var isFeaturedGallery = gallery.hasAttribute("data-featured-gallery");
      var isMulti = isMultiPhotoPair(pair);
      var oneBefore = pair.layout === "one-before-two-after";
      var asymmetric = oneBefore || pair.layout === "two-before-one-after";
      var button = document.createElement(asymmetric ? "article" : "button");
      if(!asymmetric) button.type = "button";
      button.className = "ba-card" + (isMulti ? " ba-card-multi" : "") + (asymmetric ? " ba-card-asymmetric" : "");
      if(isFeaturedGallery && pair.featuredWide){
        button.classList.add("ba-card-featured-wide");
      }
      button.setAttribute("data-pair-id", pair.id);
      button.id = pair.id;

      var comparison = document.createElement("div");
      comparison.className = "ba-comparison" + (isMulti ? " ba-comparison-multi" : "") + (asymmetric ? " ba-comparison-asymmetric" : "") + (oneBefore ? " ba-comparison-one-before" : "");
      galleryItems(pair, lang, beforeLabel, afterLabel).forEach(function(item){
        comparison.appendChild(makeImageWrap(item.file, item.alt, item.badge, asymmetric ? {
          openImage: function(){openBeforeAfterModal(pair, item.file);}
        } : {}));
      });

      var caption = document.createElement("p");
      caption.className = "ba-caption";
      caption.textContent = pair.caption[lang];

      if(pair.label && pair.label[lang]){
        var caseLabel = document.createElement("span");
        caseLabel.className = "ba-case-label";
        caseLabel.textContent = pair.label[lang];
        button.appendChild(caseLabel);
      }

      button.append(comparison, caption);
      if(!asymmetric) button.addEventListener("click", function(){
        openBeforeAfterModal(pair);
      });
      gallery.appendChild(button);
    });

    applyPlateMasks(gallery);
    var requested = pairs.find(function(pair){return '#' + pair.id === window.location.hash;});
    if(requested) openBeforeAfterModal(requested);
  }

  var beforeAfterModal = document.querySelector("[data-before-after-modal]");
  var modalTitle = beforeAfterModal && beforeAfterModal.querySelector("[data-modal-title]");
  var modalImages = beforeAfterModal && beforeAfterModal.querySelector("[data-modal-images]");
  var modalCaption = beforeAfterModal && beforeAfterModal.querySelector("[data-modal-caption]");
  var modalClose = beforeAfterModal && beforeAfterModal.querySelector("[data-modal-close]");
  var galleryReturnFocus;

  function openBeforeAfterModal(pair, selectedFile){
    if(!beforeAfterModal || !modalImages) return;
    galleryReturnFocus = document.activeElement;

    var lang = currentLanguage() === "es" ? "es" : "en";
    var beforeLabel = lang === "es" ? "ANTES" : "BEFORE";
    var afterLabel = lang === "es" ? "DESPUÉS" : "AFTER";
    var title = lang === "es" ? "Antes y despues" : "Before and after";
    var zoomLabel = lang === "es" ? "Activar zoom" : "Zoom image";
    var viewText = lang === "es" ? "Ver imagen grande" : "View larger";
    var viewLabel = lang === "es" ? "Abrir imagen grande" : "View larger image";
    var isMulti = isMultiPhotoPair(pair);

    modalTitle.textContent = pair.label && pair.label[lang] ? pair.label[lang] : title;
    modalImages.innerHTML = "";
    modalImages.classList.toggle("modal-ba-grid-multi", isMulti);
    var oneBefore = pair.layout === "one-before-two-after";
    modalImages.classList.toggle("modal-ba-grid-asymmetric", oneBefore || pair.layout === "two-before-one-after");
    modalImages.classList.toggle("modal-ba-grid-one-before", oneBefore);
    galleryItems(pair, lang, beforeLabel, afterLabel).forEach(function(item){
      modalImages.appendChild(makeImageWrap(item.file, item.alt, item.badge, {
        zoomable: true,
        zoomLabel: zoomLabel,
        viewText: viewText,
        viewLabel: viewLabel,
        pairId: pair.id
      }));
    });
    modalCaption.textContent = pair.caption[lang];
    var proofService = {
      'example-11-toyota-prius-greenish': ['bumper-repair','reparacion-de-parachoques','Bumper repair','Reparación de parachoques'],
      'example-9-nissan-white': ['collision-repair','reparacion-de-colisiones','Collision repair','Reparación de colisiones'],
      'example-10-bronco-roof': ['auto-paint','pintura-automotriz','Auto paint and refinishing','Pintura automotriz'],
      'example-18-white-truck-front-repair': ['auto-body-repair','reparacion-de-carroceria','Fender and body repair','Reparación de salpicaderas y carrocería']
    }[pair.id];
    if(proofService){var serviceLink=document.createElement('a');serviceLink.href=assetPrefix()+(lang==='es'?'es/servicios/'+proofService[1]:'services/'+proofService[0])+'/';serviceLink.textContent=proofService[lang==='es'?3:2];modalCaption.append(' ',serviceLink);}
    applyPlateMasks(modalImages);

    beforeAfterModal.classList.add("open");
    beforeAfterModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if(modalClose) modalClose.focus();
    if(selectedFile){
      var selectedImage = Array.from(modalImages.querySelectorAll("[data-mask-key]")).find(function(el){return el.getAttribute("data-mask-key") === selectedFile;});
      if(selectedImage){
        selectedImage.parentElement.querySelector(".view-larger-link").click();
        selectedImage.focus({preventScroll:true});
        selectedImage.scrollIntoView({block:"nearest",behavior:"instant"});
      }
    }
    track("gallery_open", { label: pair.id });
    track("before_after_open", { label: pair.id });
  }

  function closeBeforeAfterModal(){
    if(!beforeAfterModal || !beforeAfterModal.classList.contains("open")) return;
    beforeAfterModal.classList.remove("open");
    beforeAfterModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    modalImages.innerHTML = "";
    if(galleryReturnFocus) galleryReturnFocus.focus();
  }

  if(beforeAfterModal){
    beforeAfterModal.addEventListener("click", function(event){
      if(event.target === beforeAfterModal || event.target.hasAttribute("data-modal-close")){
        closeBeforeAfterModal();
      }
    });
    document.addEventListener("keydown", function(event){
      if(event.key === "Escape") closeBeforeAfterModal();
      if(event.key === "Tab" && beforeAfterModal.classList.contains("open")){
        var focusables = Array.from(beforeAfterModal.querySelectorAll('button,a[href],[tabindex="0"]')).filter(function(el){return el.getClientRects().length;});
        var first=focusables[0],last=focusables[focusables.length-1];
        if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
        else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
      }
    });
  }

  document.querySelectorAll("form[data-lead-form]").forEach(function(form){
    var started = false;
    var submitting = false;
    var status = form.querySelector("[data-form-status]");
    var submitButtons = Array.prototype.slice.call(form.querySelectorAll('[type="submit"]'));

    function setSubmitting(isSubmitting){
      submitting = isSubmitting;
      submitButtons.forEach(function(button){
        button.disabled = isSubmitting;
        button.setAttribute("aria-busy", String(isSubmitting));
      });
    }

    form.addEventListener("input", function(){
      if(!started){
        started = true;
        track("form_start", { language: form.getAttribute("data-language") || "en" });
      }
    });

    form.addEventListener("submit", function(event){
      event.preventDefault();
      if(submitting) return;
      track("form_submit_click", { language: form.getAttribute("data-language") || "en" });

      var required = Array.prototype.slice.call(form.querySelectorAll("input,select,textarea"));
      var invalid = required.filter(function(field){ return !field.checkValidity(); });
      if(invalid.length){
        invalid[0].focus();
        if(status){
          status.textContent = form.getAttribute("data-error-message") || "Please complete the required fields.";
          status.classList.add("error");
        }
        track("form_validation_error", { reason: "validation", language: form.getAttribute("data-language") || "en" });
        return;
      }

      var endpoint = form.getAttribute("data-form-endpoint") || "";
      var redirect = form.getAttribute("data-thank-you") || form.getAttribute("action") || "thank-you.html";
      setFormValue(form, "_url", window.location.href);
      setFormValue(form, "lead_summary", [
        "Name: " + (form.elements.full_name && form.elements.full_name.value || ""),
        "Phone: " + (form.elements.phone && form.elements.phone.value || ""),
        "Email: " + (form.elements.email && form.elements.email.value || ""),
        "Preferred contact: " + (form.elements.preferred_contact && form.elements.preferred_contact.value || ""),
        "Vehicle: " + [form.elements.vehicle_year && form.elements.vehicle_year.value, form.elements.vehicle_make && form.elements.vehicle_make.value, form.elements.vehicle_model && form.elements.vehicle_model.value].filter(Boolean).join(" "),
        "Service needed: " + (form.elements.service_needed && form.elements.service_needed.value || ""),
        "Insurance status: " + (form.elements.insurance_status && form.elements.insurance_status.value || ""),
        "Message: " + (form.elements.message && form.elements.message.value || ""),
        "Page: " + window.location.href
      ].join("\n"));

      if(status){
        status.textContent = form.getAttribute("data-sending-message") || "Sending...";
        status.classList.remove("error");
      }
      setSubmitting(true);

      function success(details){
        details = details || {};
        track("form_submit_success", {
          language: form.getAttribute("data-language") || "en",
          endpoint_configured: Boolean(endpoint && endpoint.indexOf("[") === -1),
          netlify_capture: Boolean(details.netlifyCapture),
          email_delivery_requested: Boolean(details.emailDeliveryRequested)
        });
        track("form_submit", {
          form_name: form.getAttribute("name") || "",
          language: form.getAttribute("data-language") || "en",
          lead_type: "estimate_request"
        });
        track("estimate_submit", {
          form_name: form.getAttribute("name") || "",
          language: form.getAttribute("data-language") || "en"
        });
        track("generate_lead", {
          form_name: form.getAttribute("name") || "",
          language: form.getAttribute("data-language") || "en",
          lead_type: "estimate_request"
        });
        window.location.href = redirect;
      }

      if(!endpoint || endpoint.indexOf("[") !== -1){
        track("form_submit_error", {reason:"configuration", language:currentLanguage()});
        if(status){status.textContent=form.getAttribute("data-failure-message");status.classList.add("error");}
        setSubmitting(false);
        return;
      }

      var netlifyCapture = form.hasAttribute("data-netlify")
        ? fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encodedFormData(form)
        })
          .then(function(response){
            if(!response.ok){
              return { ok: false, attempted: true, reason: "status_" + response.status };
            }
            track("form_netlify_capture_success", { language: form.getAttribute("data-language") || "en" });
            return { ok: true, attempted: true };
          })
          .catch(function(error){
            return {
              ok: false,
              attempted: true,
              reason: error && error.name ? error.name : "network"
            };
          })
        : Promise.resolve({ ok: false, attempted: false });

      var emailDelivery = fetch(endpoint, { method: "POST", body: new FormData(form), headers: { "Accept": "application/json" } })
        .then(function(response){
          if(!response.ok){
            return { ok: false, attempted: true, reason: "status_" + response.status };
          }
          return response.json().then(function(body){return {ok:body.success === true || body.success === "true", attempted:true, reason:"provider_rejected"};});
        })
        .catch(function(error){
          return {
            ok: false,
            attempted: true,
            reason: error && error.name ? error.name : "network"
          };
        });

      Promise.all([netlifyCapture, emailDelivery])
        .then(function(results){
          var netlifyResult = results[0];
          var emailResult = results[1];
          if(netlifyResult.attempted && !netlifyResult.ok){
            track("form_netlify_capture_error", {reason:netlifyResult.reason || "unknown", language:currentLanguage()});
          }
          if(!emailResult.ok){track("form_email_delivery_error", {reason:emailResult.reason || "unknown", language:currentLanguage()});}
          if(netlifyResult.ok || emailResult.ok){
            success({ netlifyCapture: netlifyResult.ok, emailDeliveryRequested: emailResult.ok });
            return;
          }
          track("form_submit_error", {reason:"delivery_failed", language:currentLanguage()});
          track("form_submit_fallback", {
            provider: form.getAttribute("data-form-provider") || "unknown",
            language: form.getAttribute("data-language") || "en",
            email_delivery_requested: Boolean(emailResult.attempted)
          });
          form.submit();
        });
    });
  });

  renderBusinessHours();
  renderBeforeAfterGallery();
})();
