import { _$ } from "../../utils/dom.js";
import Button from "../buttons/Button.js";

/**
 * Create a reusable multi-step navigation component.
 *
 * Each step is an object:
 * { id, title, description, content, validate }
 *
 * content may be a DOM Node or a function receiving
 * { index, step, goTo, next, previous }.
 *
 * validate may return true/undefined to continue, or false to block.
 * It may also be asynchronous.
 */
export default function Stepper({
  steps = [],
  initialStep = 0,
  onChange = null,
  onFinish = null,
  labels = {},
  className = "",
  showProgress = true,
  ...props
} = {}) {
  if (!Array.isArray(steps) || steps.length === 0) {
    throw new TypeError("Stepper: steps must be a non-empty array.");
  }

  steps.forEach((step, index) => {
    if (!step || typeof step !== "object") {
      throw new TypeError(`Stepper: step at index ${index} must be an object.`);
    }
    if (step.content == null) {
      throw new TypeError(`Stepper: step at index ${index} requires content.`);
    }
  });

  const currentIndex = Math.min(
    steps.length - 1,
    Math.max(0, Number.isInteger(initialStep) ? initialStep : 0)
  );

  let activeIndex = currentIndex;
  let busy = false;

  const root = _$( "div", {
    className: ["md-stepper", className].filter(Boolean).join(" "),
    ...props
  });

  const progress = _$( "div", {
    className: "md-stepper-progress",
    role: "group",
    ariaLabel: "Step progress"
  });
  const content = _$( "div", { className: "md-stepper-content" });
  const navigation = _$( "div", {
    className: "md-stepper-navigation"
  });

  const previousButton = Button({
    className: "md-stepper-previous",
    onClick: () => previous(),
    children: labels.previous || "Previous"
  });

  const nextButton = Button({
    className: "md-stepper-next",
    onClick: () => next(),
    children: labels.next || "Next"
  });

  navigation.append(previousButton, nextButton);
  if (showProgress) root.appendChild(progress);
  root.append(content, navigation);

  function render() {
    const step = steps[activeIndex];
    content.replaceChildren();

    if (step.title) {
      content.appendChild(_$("h2", { className: "md-stepper-title" }, step.title));
    }
    if (step.description) {
      content.appendChild(_$("p", { className: "md-stepper-description" }, step.description));
    }

    const context = {
      index: activeIndex,
      step,
      goTo,
      next,
      previous
    };
    const node = typeof step.content === "function"
      ? step.content(context)
      : step.content;

    if (node instanceof Node) content.appendChild(node);
    else if (node != null) {
      throw new TypeError(`Stepper: content for step ${activeIndex} must return a DOM Node.`);
    }

    if (showProgress) {
      progress.replaceChildren(...steps.map((item, index) =>
        _$("span", {
          className: [
            "md-stepper-indicator",
            index === activeIndex ? "is-active" : "",
            index < activeIndex ? "is-complete" : ""
          ].filter(Boolean).join(" "),
          role: "listitem",
          attr: index === activeIndex ? { "aria-current": "step" } : {},
          text: item.title || `Step ${index + 1}`
        })
      ));
    }

    previousButton.disabled = activeIndex === 0 || busy;
    nextButton.disabled = busy;
    nextButton.textContent = activeIndex === steps.length - 1
      ? (labels.finish || "Finish")
      : (labels.next || "Next");

    root.dataset.currentStep = String(activeIndex);
    root.dataset.totalSteps = String(steps.length);
  }

  function goTo(index) {
    if (!Number.isInteger(index) || index < 0 || index >= steps.length || busy) {
      return false;
    }
    if (index === activeIndex) return true;

    const previousIndex = activeIndex;
    activeIndex = index;
    render();
    onChange?.(activeIndex, steps[activeIndex], previousIndex);
    return true;
  }

  async function next() {
    if (busy) return false;

    const step = steps[activeIndex];
    if (typeof step.validate === "function") {
      busy = true;
      render();
      try {
        const valid = await step.validate({
          index: activeIndex,
          step,
          goTo,
          next,
          previous
        });
        if (valid === false) return false;
      } finally {
        busy = false;
        render();
      }
    }

    if (activeIndex === steps.length - 1) {
      await onFinish?.({ index: activeIndex, step });
      return true;
    }

    return goTo(activeIndex + 1);
  }

  function previous() {
    return goTo(activeIndex - 1);
  }

  // Expose a small control API for programmatic navigation.
  root.next = next;
  root.previous = previous;
  root.goTo = goTo;
  root.getCurrentStep = () => ({
    index: activeIndex,
    step: steps[activeIndex],
    total: steps.length
  });

  render();
  return root;
}
