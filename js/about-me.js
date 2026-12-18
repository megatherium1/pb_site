/* About Me letter. Animation matches the selected letter:
   aboutGlint 2.6s once, aboutPen 2.1s draw inside a 6s loop at 0.55s / 0.98s / 1.36s.
   Questions stay still until they are actually on screen. */
(function () {
  "use strict";

  var header = document.querySelector(".pb-header");

  function syncHeaderHeight() {
    if (!header) return;
    var height = Math.ceil(header.getBoundingClientRect().height);
    if (height > 0) {
      document.documentElement.style.setProperty("--about-header-h", height + "px");
    }
  }

  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight);
  if (window.ResizeObserver && header) {
    var headerObserver = new ResizeObserver(syncHeaderHeight);
    headerObserver.observe(header);
  }

  if (!("IntersectionObserver" in window)) return;
  if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

  var letter = document.querySelector(".about-letter");
  if (!letter) return;
  var questions = letter.querySelector(".questions");
  if (!questions) return;

  var once = function (target, threshold, fn) {
    var watcher = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          watcher.disconnect();
          fn();
          break;
        }
      }
    }, { threshold: threshold });
    watcher.observe(target);
  };

  var start = function () {
    var height = letter.getBoundingClientRect().height;
    var visible = height > 0 ? window.innerHeight / height : 1;
    once(letter, Math.min(0.32, visible * 0.85), function () {
      letter.classList.add("title-on");
      var rect = questions.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        letter.classList.add("pen-on");
      } else {
        once(questions, 0.32, function () {
          letter.classList.add("pen-on");
        });
      }
    });
  };

  if (document.fonts) document.fonts.ready.then(start);
  else start();
})();
