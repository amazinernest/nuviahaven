/* ==========================================================================
   ANIMATIONS.JS — parallax hero, smooth anchor scroll, tilt shapes
   ========================================================================== */
(function(){
  "use strict";

  document.addEventListener("DOMContentLoaded", function(){

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- Parallax hero visual ---------- */
    var heroVisual = document.querySelector(".hero-photo-frame");
    var heroShapes = document.querySelectorAll(".hero-shape");
    if(heroVisual && !reduceMotion){
      window.addEventListener("scroll", function(){
        var y = window.scrollY;
        if(y < window.innerHeight * 1.2){
          heroVisual.style.transform = "translateY(" + (y * 0.08) + "px) rotate(1.4deg)";
          heroShapes.forEach(function(shape, i){
            shape.style.transform = "translateY(" + (y * (0.06 + i*0.03)) + "px)";
          });
        }
      }, { passive:true });
    }

    /* ---------- Smooth scroll for on-page anchors ---------- */
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(function(anchor){
      anchor.addEventListener("click", function(e){
        var targetId = anchor.getAttribute("href");
        var target = document.querySelector(targetId);
        if(target){
          e.preventDefault();
          var headerOffset = 90;
          var pos = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
          window.scrollTo({ top: pos, behavior: reduceMotion ? "auto" : "smooth" });
        }
      });
    });

    /* ---------- Split text reveal: wrap headline words for staggered entrance ---------- */
    document.querySelectorAll("[data-split-reveal]").forEach(function(el){
      var text = el.textContent;
      var words = text.split(" ");
      el.innerHTML = words.map(function(w, i){
        return '<span class="text-reveal" style="--reveal-delay:' + (i * 0.05) + 's"><span class="text-reveal-inner">' + w + '&nbsp;</span></span>';
      }).join("");
    });

    /* ---------- Card tilt on pointer (subtle, desktop only) ---------- */
    if(window.matchMedia("(pointer: fine)").matches && !reduceMotion){
      document.querySelectorAll(".program-card, .vm-card").forEach(function(card){
        card.addEventListener("mousemove", function(e){
          var rect = card.getBoundingClientRect();
          var x = (e.clientX - rect.left) / rect.width - 0.5;
          var y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = "perspective(700px) rotateX(" + (y * -4) + "deg) rotateY(" + (x * 4) + "deg) translateY(-6px)";
        });
        card.addEventListener("mouseleave", function(){
          card.style.transform = "";
        });
      });
    }

  });
})();
