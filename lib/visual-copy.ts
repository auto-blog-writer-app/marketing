/**
 * Short labels that the product screens and photographs need. They are kept
 * apart from the approved page copy and are read through the same `copy()`.
 * Screen labels follow the wording of the real app. Everything inside a screen
 * is an illustration, not customer data.
 */
export const visualCopy = {
  "visual.motion.pause": "Pause animation",
  "visual.motion.play": "Play animation",
  "visual.app.posts": "Posts",
  "visual.app.topics": "Topics",
  "visual.app.calendar": "Calendar",
  "visual.app.website": "Website",
  "visual.app.details": "Business details",
  "visual.app.checks": "Post checks",
  "visual.app.publishing": "Publishing",
  "visual.app.connected": "Connected",
  "visual.app.connect": "Connect",
  "visual.mock.heading": "What to have ready",
  "visual.mock.paragraph":
    "Clear a path to the tank, and note the age of your current unit if you know it.",
  "visual.mock.time": "Tuesday, 9:00",
  "visual.mock.days": "Mon Tue Wed Thu Fri Sat Sun",
  "visual.mock.scheduled": "Scheduled",
  "visual.mock.sent": "Sent to WordPress",
  "visual.mock.you": "You",
  "visual.topics.one": "How do I know when a water heater needs replacing?",
  "visual.topics.two": "What should I do first when a pipe leaks?",
  "visual.topics.three": "How do I find the main water shutoff in my home?",
  "visual.pricing.trial": "Trial plan",
  "visual.flow.published": "Post published",
  "visual.flow.webhook": "Webhook call",
  "visual.flow.refreshed": "Blog pages refreshed",
  "visual.alt.plumbing": "A plumber checking a water heater in a utility room",
  "visual.alt.planning": "A financial planner and a client talking at a desk with papers",
  "visual.alt.dental": "A receptionist at the front desk of a dental clinic",
  "visual.alt.legal": "A lawyer taking notes during a phone call in an office",
  "visual.alt.owner": "A small-business owner at work behind the counter of a shop",
  "visual.alt.contact": "A person writing a message on a laptop at a workshop table",
} as const;

export type VisualCopyId = keyof typeof visualCopy;
