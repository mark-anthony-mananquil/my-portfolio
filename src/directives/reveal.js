const revealObservers = new WeakMap();

const motionPreference = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const normalizeBinding = (binding) => {
  if (typeof binding.value === "string") {
    return { variant: binding.value };
  }

  return binding.value || {};
};

const reveal = (element) => {
  requestAnimationFrame(() => {
    element.classList.add("is-visible");
  });
};

export default {
  mounted(element, binding) {
    const {
      variant = "up",
      delay = 0,
      stagger = 70,
      maxDelay = 560,
      children,
      immediate = false,
      once = true,
      threshold = 0.08,
    } = normalizeBinding(binding);

    element.classList.add("motion-reveal", `motion-from-${variant}`);
    element.style.setProperty("--motion-delay", `${delay}ms`);

    if (children) {
      element.classList.add("motion-children");

      element.querySelectorAll(children).forEach((child, index) => {
        child.classList.add("motion-item");
        child.style.setProperty(
          "--motion-item-delay",
          `${delay + Math.min(index * stagger, maxDelay)}ms`,
        );
      });
    }

    if (
      immediate ||
      motionPreference() ||
      typeof IntersectionObserver === "undefined"
    ) {
      reveal(element);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(element);

            if (once) {
              observer.unobserve(element);
            }
          } else if (!once) {
            element.classList.remove("is-visible");
          }
        });
      },
      {
        threshold,
        rootMargin: "0px 0px -3% 0px",
      },
    );

    observer.observe(element);
    revealObservers.set(element, observer);
  },

  unmounted(element) {
    revealObservers.get(element)?.disconnect();
    revealObservers.delete(element);
  },
};
