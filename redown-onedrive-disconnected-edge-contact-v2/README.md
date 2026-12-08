# OneDrive — edge-contact variant (v2)

Separate experiment. The original v1 is not modified.

Maintains the 5.2-second continuous circular drift, curved approach, countersteer, and damped squash/rebound. Unlike v1, the artwork lane extends to the inner top, left and bottom notification borders; the right boundary is the artwork/text divider so the button stays unobstructed. Actual nontransparent pixel extrema are measured after rotation and squash. The curve's four contact samples are constrained to those bounds, with recoil starting only after each contact. Responsive recalculation handles all three sizes, and reduced motion, Stop and Dismiss cancel the animation. Uses Web Animations API rather than a perpetual JavaScript frame loop; CSS fallback is static.

Reconnect remains a lab simulation. No production files or authentication changes.
