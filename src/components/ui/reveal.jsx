import { motion, useReducedMotion } from "motion/react";

/**
 * Slides a single piece of content up, un-blurs and fades it in as it scrolls
 * into view.
 * Use it on individual content blocks (a heading, a paragraph, a card, a list
 * item) rather than on whole sections, so each piece animates on its own as
 * the reader reaches it.
 *
 * `as` picks the rendered element (defaults to "div"), so a heading stays an
 * <h2> and a paragraph stays a <p>. Extra props (id, aria-*, etc.) and
 * `className` are forwarded to that element.
 *
 * `once` defaults to true: content slides up the first time it appears and
 * then stays put, so scrolling back up doesn't replay the animation.
 *
 * `amount = "some"` fires as soon as a single pixel is visible, so tall items
 * (e.g. a project card stacked on mobile) still reveal right as they enter;
 * `margin` shifts the trigger line slightly up from the bottom of the viewport
 * so items don't start animating while barely on screen.
 *
 * Don't put this on an element that relies on its own CSS `transform` (e.g. a
 * Tailwind `hover:translate-*`): motion writes an inline transform that would
 * override it. Wrap that element instead and let this component be the outer
 * layer.
 *
 * <Reveal as="h2" delay={0.1}>Selected Work</Reveal>
 */
export function Reveal({
  children,
  as = "div",
  className,
  y = 32,
  blur = 12,
  delay = 0,
  duration = 0.6,
  once = true,
  amount = "some",
  margin = "0px 0px -8% 0px",
  ...props
}) {
  const reduceMotion = useReducedMotion();

  // Respect the OS "reduce motion" setting: render the content as-is.
  if (reduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} {...props}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount, margin }}
      transition={{ duration, ease: [0.22, 1, 0.36, 1], delay }}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
