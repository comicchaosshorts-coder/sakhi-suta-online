# Add contact icons to the floating launcher

Extend the existing bottom-left social launcher with WhatsApp, Call, and Email while preserving Instagram's destination, icon, styling, and behavior.

## Scope
- Add the supplied WhatsApp, telephone, and email destinations to the existing validated launcher settings, including backwards-compatible defaults for saved settings that predate these fields.
- Expose the new destinations through the existing branding settings control and update only the current launcher configuration; preserve Instagram and Facebook values.
- Render the four requested icons in the existing animated stack with accessible labels and appropriate link behavior. Keep the existing button, dimensions, spacing, colors, and other site sections unchanged.
- Verify all links, repeated open/close behavior, and mobile stack visibility at narrow phone sizes.

## Technical details
- Reuse the current site-settings query and settings validator; add no packages, tables, or new settings system.
- Change only the existing social settings and launcher files plus the corresponding animation timing rules.
