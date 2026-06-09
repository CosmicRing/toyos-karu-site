# Karu Video Background Site

This is the second independent prototype direction for Karu's Kickstarter website.

## Concept

- Whole-page video background as the primary scene, not a static hero image.
- Scroll changes the background animation: concept film, hover render, emotion videos, Christmas special, memory mood.
- Visual mix: aerospace white technology, soft moon-town charm, collectible seasonal imagery.
- ToyOS and Karu logo slots are kept visible and easy to replace.

## Interaction Notes

- `data-video`, `data-tone`, and `data-gif` on each `.scene` control background transitions.
- Mood buttons and holiday cards can switch the live background video inside a section.
- Subject images use hover/click outline rings for replaceable asset focus.
- GSAP ScrollTrigger drives scene activation and reveal timing.
