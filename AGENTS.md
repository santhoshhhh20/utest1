# AGENTS.md — UI/UX working rules

## Design principles
- Aim for a premium, clean experience with strong visual hierarchy and generous whitespace.
- Design mobile-first, then refine tablet and desktop layouts.

## Design tokens
- Keep colors, type scale, spacing, and corner radius in one design-tokens file.
- Do not hardcode design values in components; reference the shared tokens.

## Stack
- Use Next.js, TypeScript, Tailwind CSS, shadcn/ui, Motion, GSAP with ScrollTrigger, and Lenis.

## Motion
- Keep transitions between 150ms and 600ms.
- Animate only transform and opacity.
- Respect `prefers-reduced-motion` and provide an equivalent reduced-motion experience.

## Quality bar
- After every UI change, capture and inspect Playwright screenshots at 375px, 768px, and 1440px.
- Fix visual and responsive issues before considering the change finished.

## Accessibility
- Maintain WCAG AA contrast.
- Provide visible keyboard focus states and use semantic HTML.

## Memory
- Whenever the user corrects a design decision, add that correction here as a lasting rule.

- Keep the landing page limited to a centered UDHAYAM hero and navbar, with the crimson ink background. Remove MARVEL × branding; frame the title with realistic Spider-Man and Gwen themed hands. Use bold condensed typography and navbar hover feedback.

- Desktop: keep title lettering completely separated from both hands, place Gwen lower with her palm up in a receiving pose, and position CTAs lower in the hero. Apply these refinements only above 850px.
- Desktop title must be large and bold, centered in the gap between the hands; Gwen should reach toward Spider-Man with lifted fingers and a natural wrist, rather than an open serving-palm gesture.

- Do not add a decorative corner spiderweb.


- Show KIT - Kalaignarkarunanidhi Institute of Technology and Coimbatore centered below the desktop navbar in simple white sans-serif text.

- Show the full hero immediately, with no opening animation or skip and replay controls. Keep the title wave on hover only.
- Use the custom angular silver UDHAYAM lettering with crimson depth and a hover wave. Keep the hands clear at every size.

- Use the latest user-supplied red textured UDHAYAM PNG as the exact center title artwork. Preserve its color, lettering, and black extrusion.

- Use the supplied grayscale Spider-Man comic collage as the hero background and the red-blue UDHAYAM / BRAND NEW DAY title composition, including the small MARVEL STUDIOS mark.

- Keep only the red-blue UDHAYAM title artwork; remove the MARVEL STUDIOS mark and BRAND NEW DAY subtitle. Do not show the hero footer.

- Use the user-supplied dark transparent navbar reference: white U. logo, white navigation labels in a translucent outlined pill, a separate outlined pass button, and a thin divider underneath. Keep the existing hover animation.

- Treat the red face, blue extrusion, and letter shapes of the UDHAYAM wordmark shown in the supplied screenshots as the title reference. Keep a standalone transparent PNG of that wordmark available in assets/udhayam-font.png.

- The center UDHAYAM PNG should be slightly wider and follow the user's inward-curving sketch: its top edge dips gently at the center and its lower edge rises gently there, while the outer letters stay taller. Keep the red faces and blue extrusion, with a transparent background and clear separation from the hands.

- Latest homepage direction: supplied red-blue city/web background, navbar and centered UDHAYAM only. Omit hands, institute text, hero CTAs and footer.

- Show KIT - Kalaignarkarunanidhi Institute of Technology and Coimbatore centered beneath the navbar at all viewport sizes.

- Show the supplied circular KIT logo in the navbar and two bottom hero buttons: red Explore events and dark Registrations opening soon, styled after the supplied reference.
- Keep the supplied hero background dimmed with a dark overlay so the title, college name, and CTAs stay visually dominant.

- Use the latest user-supplied wide red UDHAYAM lettering reference as the exact center title artwork.
- Keep the UDHAYAM title artwork on transparency; remove checkerboard preview backgrounds before using supplied lettering assets.

- Cut out the latest supplied red UDHAYAM wordmark cleanly, including its letter counters; preserve its red face, metallic edges and blue depth when replacing the center hero title.

- Give UDHAYAM lettering a restrained satin finish: soften bright chrome highlights and glossy blue reflections while preserving the red texture, letter shapes and dimensional blue extrusion.

- Match the latest supplied screenshot's UDHAYAM title: tall condensed red textured letters, dark metallic bevels, blue-black extrusion, slight upward outer-letter curve, and a centered desktop size that leaves generous space on both sides. Keep the title as a transparent PNG.

- Use the user's directly supplied transparent UDHAYAM PNG for the center title without recreating or altering its lettering.

- Restore the crimson animated ink background and Spider-Man/Gwen reaching hands from https://udhayamtest1.vercel.app/ behind the directly supplied UDHAYAM PNG. Keep the title centered and clear of both hands.

- Make the center UDHAYAM title slightly larger while keeping both hands clear. Keep the navbar pass action.

- Add the two bottom CTAs shown in the user's reference: a red Get your pass button with a right arrow and an underlined Explore events action with an up-right arrow. Keep them below the title and responsive on mobile.

- Keep the bottom CTA pair compact and a little lower in the hero, as corrected by the user.

- At desktop widths, make the center UDHAYAM PNG a little larger within the space framed by the reaching hands, moving the hands outward enough to keep the lettering clear.

- Build navigation, buttons, arrows and background effects with HTML, CSS or SVG where possible. Keep supplied photographic hands, textured title and emblem visually exact; favor lightweight rendering and responsive layouts for low and high capability devices.

- Restore the original supplied KIT PNG logo. Keep the crimson background moving on capable mobile, tablet, and desktop devices; use a moving CSS fallback on limited devices and honor reduced motion. Keep navigation and title clear at phone and tablet widths.
- On mobile and tablet, separate the hands: place Spider-Man above the title on the right, pointing down toward it, and Gwen below the title on the left, pointing up toward it. Keep both hands clear of the letters and retain the desktop composition above 850px.
- Hide both hands on mobile. On tablet, place Spider-Man above the left side of the title and Gwen below the right side, clear of the letters and CTAs. Keep the desktop composition above 850px.
