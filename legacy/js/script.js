/* ==========================================================================
   SCRIPT.JS — core site interactions
   ========================================================================== */
(function(){
  "use strict";

  document.addEventListener("DOMContentLoaded", function(){

    /* ---------- Page loader ---------- */
    var loader = document.querySelector(".page-loader");
    if(loader){
      window.addEventListener("load", function(){
        setTimeout(function(){ loader.classList.add("is-hidden"); }, 260);
      });
      // fallback in case load event already fired
      setTimeout(function(){ loader.classList.add("is-hidden"); }, 1800);
    }

    /* ---------- Sticky / blurred nav ---------- */
    var header = document.querySelector(".site-header");
    function onScrollHeader(){
      if(!header) return;
      if(window.scrollY > 40){ header.classList.add("is-scrolled"); }
      else { header.classList.remove("is-scrolled"); }
    }
    onScrollHeader();
    window.addEventListener("scroll", onScrollHeader, { passive:true });

    /* ---------- Mobile nav ---------- */
    var hamburger = document.querySelector(".hamburger");
    var mobileNav = document.querySelector(".mobile-nav");
    if(hamburger && mobileNav){
      hamburger.addEventListener("click", function(){
        var isOpen = mobileNav.classList.toggle("is-open");
        hamburger.classList.toggle("is-open", isOpen);
        hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
        document.body.style.overflow = isOpen ? "hidden" : "";
      });
      mobileNav.querySelectorAll("a").forEach(function(a){
        a.addEventListener("click", function(){
          mobileNav.classList.remove("is-open");
          hamburger.classList.remove("is-open");
          hamburger.setAttribute("aria-expanded","false");
          document.body.style.overflow = "";
        });
      });
      document.addEventListener("keydown", function(e){
        if(e.key === "Escape" && mobileNav.classList.contains("is-open")){
          mobileNav.classList.remove("is-open");
          hamburger.classList.remove("is-open");
          document.body.style.overflow = "";
        }
      });
    }

    /* ---------- Active nav highlighting ---------- */
    var here = window.location.pathname.replace(/\/index\.html$/, "/");
    document.querySelectorAll(".nav-list a, .mobile-nav a").forEach(function(a){
      var href = a.getAttribute("href");
      if(!href) return;
      var normalized = href.replace(/\/index\.html$/, "/");
      if(normalized === here || (here === "/" && normalized === "/") || (href !== "/" && here.endsWith(href))){
        a.classList.add("active");
      }
    });

    /* ---------- Scroll progress bar ---------- */
    var progress = document.querySelector(".scroll-progress");
    function onScrollProgress(){
      if(!progress) return;
      var h = document.documentElement;
      var scrollTop = h.scrollTop || document.body.scrollTop;
      var scrollHeight = (h.scrollHeight || document.body.scrollHeight) - h.clientHeight;
      var pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      progress.style.width = pct + "%";
    }
    onScrollProgress();
    window.addEventListener("scroll", onScrollProgress, { passive:true });

    /* ---------- Scroll to top ---------- */
    var scrollTopBtn = document.querySelector(".scroll-top");
    if(scrollTopBtn){
      window.addEventListener("scroll", function(){
        scrollTopBtn.classList.toggle("is-visible", window.scrollY > 500);
      }, { passive:true });
      scrollTopBtn.addEventListener("click", function(){
        window.scrollTo({ top:0, behavior:"smooth" });
      });
    }

    /* ---------- Ripple buttons ---------- */
    document.querySelectorAll(".btn").forEach(function(btn){
      btn.addEventListener("click", function(e){
        var rect = btn.getBoundingClientRect();
        var ripple = document.createElement("span");
        ripple.className = "ripple";
        var size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + "px";
        ripple.style.left = (e.clientX - rect.left - size/2) + "px";
        ripple.style.top = (e.clientY - rect.top - size/2) + "px";
        btn.appendChild(ripple);
        setTimeout(function(){ ripple.remove(); }, 650);
      });
    });

    /* ---------- Magnetic buttons ---------- */
    document.querySelectorAll(".magnetic").forEach(function(el){
      var strength = 18;
      el.addEventListener("mousemove", function(e){
        var rect = el.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width/2;
        var y = e.clientY - rect.top - rect.height/2;
        el.style.transform = "translate(" + (x/rect.width*strength) + "px," + (y/rect.height*strength) + "px)";
      });
      el.addEventListener("mouseleave", function(){
        el.style.transform = "translate(0,0)";
      });
    });

    /* ---------- Counters ---------- */
    function animateCounter(el){
      var target = parseFloat(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      var duration = 1600;
      var start = null;
      function step(ts){
        if(!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = Math.floor(eased * target);
        el.textContent = value + suffix;
        if(progress < 1){ requestAnimationFrame(step); }
        else { el.textContent = target + suffix; }
      }
      requestAnimationFrame(step);
    }

    /* ---------- Intersection Observer: reveals, counters, progress bars ---------- */
    var revealEls = document.querySelectorAll(".reveal, .text-reveal, .progress-track, [data-count]");
    if("IntersectionObserver" in window){
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){
            entry.target.classList.add("in-view");
            if(entry.target.hasAttribute("data-count") && !entry.target.dataset.counted){
              entry.target.dataset.counted = "true";
              animateCounter(entry.target);
            }
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(function(el){ io.observe(el); });
    } else {
      revealEls.forEach(function(el){ el.classList.add("in-view"); });
    }

    /* stagger reveal delay for groups */
    document.querySelectorAll("[data-stagger]").forEach(function(group){
      Array.prototype.forEach.call(group.children, function(child, i){
        child.style.setProperty("--reveal-delay", (i * 0.1) + "s");
      });
    });

    /* ---------- Accordion (objectives / vision-mission on mobile, FAQ-style panels) ---------- */
    document.querySelectorAll(".accordion-trigger").forEach(function(trigger){
      trigger.addEventListener("click", function(){
        var panel = document.getElementById(trigger.getAttribute("aria-controls"));
        var expanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", String(!expanded));
        if(panel){
          panel.style.maxHeight = expanded ? null : panel.scrollHeight + "px";
        }
      });
    });

    /* ---------- Lightbox gallery ---------- */
    var lightbox = document.querySelector(".lightbox");
    if(lightbox){
      var lbImg = lightbox.querySelector("img");
      var items = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
      var current = 0;
      function openLightbox(i){
        current = i;
        lbImg.src = items[current].getAttribute("data-lightbox");
        lbImg.alt = items[current].querySelector("img") ? items[current].querySelector("img").alt : "";
        lightbox.classList.add("is-open");
        document.body.style.overflow = "hidden";
      }
      function closeLightbox(){
        lightbox.classList.remove("is-open");
        document.body.style.overflow = "";
      }
      items.forEach(function(item, i){
        item.addEventListener("click", function(){ openLightbox(i); });
      });
      var closeBtn = lightbox.querySelector(".lightbox-close");
      var prevBtn = lightbox.querySelector(".lightbox-prev");
      var nextBtn = lightbox.querySelector(".lightbox-next");
      if(closeBtn) closeBtn.addEventListener("click", closeLightbox);
      if(prevBtn) prevBtn.addEventListener("click", function(){ openLightbox((current - 1 + items.length) % items.length); });
      if(nextBtn) nextBtn.addEventListener("click", function(){ openLightbox((current + 1) % items.length); });
      lightbox.addEventListener("click", function(e){ if(e.target === lightbox){ closeLightbox(); } });
      document.addEventListener("keydown", function(e){
        if(!lightbox.classList.contains("is-open")) return;
        if(e.key === "Escape") closeLightbox();
        if(e.key === "ArrowRight" && nextBtn) nextBtn.click();
        if(e.key === "ArrowLeft" && prevBtn) prevBtn.click();
      });
    }

    /* ---------- Video lightbox (About Us) ---------- */
    document.querySelectorAll("[data-video]").forEach(function(trigger){
      trigger.addEventListener("click", function(e){
        e.preventDefault();
        var videoId = trigger.getAttribute("data-video");
        var overlay = document.createElement("div");
        overlay.className = "lightbox is-open";
        overlay.innerHTML = '<button class="lightbox-close" aria-label="Close video">&times;</button>' +
          '<div style="width:min(920px,90vw);aspect-ratio:16/9;">' +
          '<iframe src="https://www.youtube.com/embed/' + videoId + '?autoplay=1" style="width:100%;height:100%;border:0;border-radius:14px;" allow="autoplay; encrypted-media" allowfullscreen title="Nuvia Haven video"></iframe>' +
          '</div>';
        document.body.appendChild(overlay);
        document.body.style.overflow = "hidden";
        overlay.querySelector(".lightbox-close").addEventListener("click", function(){
          overlay.remove();
          document.body.style.overflow = "";
        });
        overlay.addEventListener("click", function(ev){
          if(ev.target === overlay){ overlay.remove(); document.body.style.overflow = ""; }
        });
      });
    });

    /* ---------- Contact form validation ---------- */
    var contactForm = document.querySelector("#contact-form");
    if(contactForm){
      contactForm.addEventListener("submit", function(e){
        e.preventDefault();
        var valid = true;
        contactForm.querySelectorAll("[data-required]").forEach(function(field){
          var wrap = field.closest(".field");
          var value = field.value.trim();
          var ok = value.length > 0;
          if(field.type === "email" || field.getAttribute("data-type") === "email"){
            ok = ok && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
          }
          wrap.classList.toggle("has-error", !ok);
          if(!ok) valid = false;
        });
        if(!valid) return;
        var success = document.querySelector(".form-success");
        contactForm.reset();
        if(success){
          success.classList.add("is-visible");
          setTimeout(function(){ success.classList.remove("is-visible"); }, 5000);
        }
      });
    }

    /* ---------- Newsletter form (footer) ---------- */
    document.querySelectorAll(".newsletter-form").forEach(function(form){
      form.addEventListener("submit", function(e){
        e.preventDefault();
        var input = form.querySelector("input");
        var btn = form.querySelector("button");
        if(input && input.value.trim()){
          var original = btn.innerHTML;
          btn.innerHTML = "&#10003;";
          input.value = "";
          setTimeout(function(){ btn.innerHTML = original; }, 2200);
        }
      });
    });

  });
})();
