/*
 * Adapted from React Bits TrueFocus.
 * Copyright (c) 2026 David Haz.
 * Licensed under the MIT + Commons Clause license.
 * Source: https://reactbits.dev/r/TrueFocus-JS-CSS.json
 */

(function initializeTrueFocusComponents() {
  const containers = document.querySelectorAll("[data-true-focus]");
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  containers.forEach((container) => {
    const sentence = container.dataset.sentence || container.textContent.trim() || "True Focus";
    const separator = container.dataset.separator || " ";
    const words = sentence.split(separator).filter(Boolean);
    const manualMode = container.dataset.manualMode === "true";
    const blurAmount = Number(container.dataset.blurAmount || 5);
    const borderColor = container.dataset.borderColor || "green";
    const animationDuration = Number(container.dataset.animationDuration || 0.5);
    const pauseBetweenAnimations = Number(container.dataset.pauseBetweenAnimations || 1);
    let currentIndex = 0;
    let lastActiveIndex = null;
    let intervalId = null;
    let resizeFrameId = null;

    container.style.setProperty("--border-color", borderColor);
    container.style.setProperty("--focus-animation-duration", `${animationDuration}s`);
    container.textContent = "";

    const wordElements = words.map((word, index) => {
      const element = document.createElement("span");
      element.className = "focus-word";
      element.textContent = word;
      element.setAttribute("aria-hidden", "true");
      element.dataset.focusIndex = String(index);
      container.appendChild(element);
      return element;
    });

    const frame = document.createElement("span");
    frame.className = "focus-frame";
    frame.setAttribute("aria-hidden", "true");
    ["top-left", "top-right", "bottom-left", "bottom-right"].forEach((position) => {
      const corner = document.createElement("span");
      corner.className = `corner ${position}`;
      frame.appendChild(corner);
    });
    container.appendChild(frame);

    function updateWords() {
      wordElements.forEach((word, index) => {
        const isActive = index === currentIndex;
        word.classList.toggle("active", isActive);
        word.style.filter = reduceMotionQuery.matches || isActive ? "blur(0px)" : `blur(${blurAmount}px)`;
      });
    }

    function updateFrame() {
      if (reduceMotionQuery.matches || currentIndex < 0 || !wordElements[currentIndex]) {
        frame.style.opacity = "0";
        return;
      }

      const parentRect = container.getBoundingClientRect();
      const activeRect = wordElements[currentIndex].getBoundingClientRect();
      frame.style.width = `${activeRect.width}px`;
      frame.style.height = `${activeRect.height}px`;
      frame.style.transform = `translate3d(${activeRect.left - parentRect.left}px, ${activeRect.top - parentRect.top}px, 0)`;
      frame.style.opacity = "1";
    }

    function setCurrentIndex(nextIndex) {
      currentIndex = nextIndex;
      updateWords();
      window.requestAnimationFrame(updateFrame);
    }

    function stopAutomaticFocus() {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    }

    function startAutomaticFocus() {
      stopAutomaticFocus();
      if (manualMode || reduceMotionQuery.matches || words.length < 2) return;
      intervalId = window.setInterval(() => {
        setCurrentIndex((currentIndex + 1) % words.length);
      }, (animationDuration + pauseBetweenAnimations) * 1000);
    }

    if (manualMode) {
      wordElements.forEach((word, index) => {
        word.classList.add("manual");
        word.addEventListener("mouseenter", () => {
          lastActiveIndex = index;
          setCurrentIndex(index);
        });
        word.addEventListener("mouseleave", () => setCurrentIndex(lastActiveIndex));
        word.addEventListener("focus", () => setCurrentIndex(index));
      });
    }

    function queueFrameUpdate() {
      window.cancelAnimationFrame(resizeFrameId);
      resizeFrameId = window.requestAnimationFrame(updateFrame);
    }

    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(queueFrameUpdate) : null;
    if (resizeObserver) resizeObserver.observe(container);
    window.addEventListener("resize", queueFrameUpdate, { passive: true });
    reduceMotionQuery.addEventListener?.("change", () => {
      updateWords();
      updateFrame();
      startAutomaticFocus();
    });

    updateWords();
    window.requestAnimationFrame(updateFrame);
    document.fonts?.ready.then(queueFrameUpdate);
    startAutomaticFocus();
  });
})();
