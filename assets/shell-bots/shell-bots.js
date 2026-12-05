// Load once, including on pages where the host framework mounts the sprites later.
(() => {
  if (customElements.get("shell-sprite")) return;
  const reactions = {
    pulse: ["scale(1)", "scale(1.15,.77)", "translateY(-14%) scale(.9,1.12)", "scale(1)"],
    tuck: ["scale(1)", "translateY(8%) scale(.75,.62)", "translateY(8%) scale(.75,.62)", "scale(1)"],
    tip: ["rotate(0)", "rotate(-16deg)", "rotate(8deg)", "rotate(0)"]
  };
  const durations = { pulse: 820, tuck: 720, tip: 580 };

  class ShellSprite extends HTMLElement {
    connectedCallback() {
      // A parser or framework can connect the host before it adds the inline drawing.
      this.mountFrame = requestAnimationFrame(() => this.mount());
    }
    mount() {
      const svg = this.querySelector("svg");
      const body = svg?.querySelector("[data-body]");
      const gaze = svg?.querySelector("[data-gaze]");
      const eyes = svg?.querySelector("[data-eyes]");
      if (!body || !gaze || !eyes) return;
      let button = this.querySelector("button");
      if (!button) {
        button = document.createElement("button");
        button.type = "button";
        button.setAttribute("aria-label", this.getAttribute("label") || "Greet the shell bot");
        svg.before(button);
        button.append(svg);
      }
      const controller = new AbortController();
      this.controller = controller;
      const options = { signal: controller.signal };
      const motion = matchMedia("(prefers-reduced-motion: reduce)");
      const species = this.getAttribute("species");
      const crew = this.closest("[data-crew]");
      let visible = false;
      let attendingUntil = 0;
      const center = () => gaze.removeAttribute("transform");
      const stopPose = () => {
        this.pose?.cancel();
        clearTimeout(this.faceTimer);
        this.removeAttribute("data-happy");
      };
      const react = (frames, duration) => {
        stopPose();
        if (motion.matches) {
          this.setAttribute("data-happy", "");
          this.faceTimer = setTimeout(() => this.removeAttribute("data-happy"), 650);
        } else {
          this.pose = body.animate(frames.map(transform => ({ transform })), {
            duration, easing: "ease-in-out"
          });
        }
      };
      const scheduleBlink = () => {
        clearTimeout(this.blinkTimer);
        if (!visible || motion.matches) return;
        this.blinkTimer = setTimeout(() => {
          this.blink = eyes.animate([
            { transform: "scaleY(1)" }, { transform: "scaleY(.25)" },
            { transform: "scaleY(.25)" }, { transform: "scaleY(1)" }
          ], 170);
          scheduleBlink();
        }, 4000 + Math.random() * 4000);
      };
      const watch = event => {
        if (!visible || motion.matches || event.pointerType === "touch" || performance.now() < attendingUntil) return;
        const rect = button.getBoundingClientRect();
        const dx = event.clientX - rect.left - rect.width / 2;
        const dy = event.clientY - rect.top - rect.height / 2;
        clearTimeout(this.gazeTimer);
        if (Math.hypot(dx, dy) > 320) return center();
        const x = Math.abs(dx) > 24 ? Math.sign(dx) : 0;
        const y = Math.abs(dy) > 60 ? Math.sign(dy) : 0;
        gaze.setAttribute("transform", `translate(${x} ${y})`);
        this.gazeTimer = setTimeout(center, 3000);
      };
      document.addEventListener("pointermove", watch, options);
      document.documentElement.addEventListener("pointerleave", center, options);
      const stopGlance = () => {
        clearTimeout(this.glanceTimer);
        clearTimeout(this.gazeTimer);
        attendingUntil = 0;
        center();
      };
      crew?.addEventListener("shell-greet", event => {
        const friend = event.target;
        if (friend === this || !visible || motion.matches) return;
        const here = this.getBoundingClientRect();
        const there = friend.getBoundingClientRect();
        const dx = there.left + there.width / 2 - here.left - here.width / 2;
        const dy = there.top + there.height / 2 - here.top - here.height / 2;
        const distance = Math.hypot(dx, dy);
        if (distance > 260) return;
        stopGlance();
        const delay = 120 + 1.6 * distance;
        attendingUntil = performance.now() + delay + 900;
        this.glanceTimer = setTimeout(() => {
          gaze.setAttribute("transform", `translate(${Math.sign(dx)} ${Math.abs(dy) > 30 ? Math.sign(dy) : 0})`);
          this.gazeTimer = setTimeout(center, 900);
        }, delay);
      }, options);
      button.addEventListener("click", () => {
        stopGlance();
        react(reactions[species] || reactions.pulse, durations[species] || 820);
        this.dispatchEvent(new Event("shell-greet", { bubbles: true }));
      }, options);
      let lastHover = -Infinity;
      let greeted = false;
      const heading = this.closest("h1,h2");
      if (heading) heading.addEventListener("pointerenter", event => {
        if (event.pointerType === "touch" || motion.matches || performance.now() - lastHover < 2600) return;
        lastHover = performance.now();
        react(reactions.tip, 550);
      }, options);
      this.observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        clearTimeout(this.helloTimer);
        if (heading && !greeted && visible && !motion.matches) {
          this.helloTimer = setTimeout(() => {
            greeted = true;
            if (!this.pose || this.pose.playState !== "running") react(reactions.pulse, 820);
          }, 900);
        }
        if (!visible) stopGlance();
        scheduleBlink();
      });
      this.observer.observe(this);
      motion.addEventListener("change", () => {
        clearTimeout(this.helloTimer);
        stopPose();
        this.blink?.cancel();
        stopGlance();
        scheduleBlink();
      }, options);
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.mountFrame);
      this.controller?.abort();
      this.observer?.disconnect();
      this.pose?.cancel();
      this.blink?.cancel();
      for (const timer of [this.blinkTimer, this.faceTimer, this.gazeTimer, this.glanceTimer, this.helloTimer]) clearTimeout(timer);
      this.querySelector("[data-gaze]")?.removeAttribute("transform");
      this.removeAttribute("data-happy");
    }
  }
  customElements.define("shell-sprite", ShellSprite);
})();
