# OneDrive Disconnected — ani-lab v1

Visual prototype only. No changes to Click2Cloud or ReDown.

- Uses the latest nervous blue-car mascot, downsampled to a transparent 128 px WebP for the compact notification.
- Matches the existing ani-lab success-notice reference widths (253 / 338 / 422 px) and placement (bottom 12 px, right 8 px, or centered). Height is content-driven, with a centered Reconnect button at the bottom.
- CSS-only intermittent skid animation, with Stop and reduced-motion support. The card stays actionable until dismissed or reconnect selected.
- Reconnect invokes a simulated OneDrive Connect action. No OAuth, provider calls, redirects, or extension integration in this lab.
- Future production handoff: when an attempted screenshot save fails specifically because the selected OneDrive destination is disconnected, replace “OneDrive is unavailable. Check Remotes” with this notice and call the exact existing OneDrive login action. Respect the existing notification size, position and disabled settings; do not treat transient network or storage errors as logout. Never introduce an independent OAuth flow.
