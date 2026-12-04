/**
 * @file Ripple component: starts the wave of every `.ripple` element as soon
 * as the finger touches it. It uses pointerdown and not :active, because on
 * phones the browser applies :active late and the wave showed after the
 * action (e.g. after the menu panel opened).
 */

/** Latest press of each element, so an old press does not fade a new one. */
const currentPress = new WeakMap();

/**
 * Listens for presses on the whole page and runs the wave on the pressed
 * `.ripple` element. One listener on `document` covers every ripple, even the
 * ones drawn later by the router, so no screen has to set it up.
 */
export function listenRipples() {
  document.addEventListener('pointerdown', (event) => {
    const target = event.target;
    if (target instanceof Element) {
      const rippleElement = target.closest('.ripple');

      if (rippleElement instanceof HTMLElement) {
        startRipple(rippleElement, event);
      }
    }
  });
}

/**
 * Grows a circle from the touch point until it covers the element, and fades
 * it once it has finished growing and the finger has been lifted.
 * @param {HTMLElement} element The pressed `.ripple` element.
 * @param {PointerEvent} event The press.
 */
function startRipple(element, event) {
  const rect = element.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  // Radius that reaches the farthest corner from the touch point
  const radius = Math.hypot(
    Math.max(x, rect.width - x),
    Math.max(y, rect.height - y),
  );

  element.style.setProperty('--ripple-x', `${x}px`);
  element.style.setProperty('--ripple-y', `${y}px`);
  element.style.setProperty('--ripple-size', `${radius * 2}px`);

  // Restarts the animation when the element is pressed again quickly
  element.classList.remove('ripple_active', 'ripple_fading');
  void element.offsetWidth;
  element.classList.add('ripple_active');

  const press = {};
  currentPress.set(element, press);

  const grown = new Promise((resolve) => {
    const onEnd = (/** @type {AnimationEvent} */ end) => {
      if (end.target === element) {
        element.removeEventListener('animationend', onEnd);
        resolve(undefined);
      }
    };
    element.addEventListener('animationend', onEnd);
  });
  const released = new Promise((resolve) => {
    const release = () => {
      document.removeEventListener('pointerup', release);
      document.removeEventListener('pointercancel', release);
      resolve(undefined);
    };
    document.addEventListener('pointerup', release);
    document.addEventListener('pointercancel', release);
  });

  Promise.all([grown, released]).then(() => {
    if (currentPress.get(element) === press) {
      element.classList.replace('ripple_active', 'ripple_fading');
      const onEnd = (/** @type {TransitionEvent} */ end) => {
        if (end.target === element) {
          element.removeEventListener('transitionend', onEnd);
          if (currentPress.get(element) === press) {
            element.classList.remove('ripple_fading');
          }
        }
      };
      element.addEventListener('transitionend', onEnd);
    }
  });
}
