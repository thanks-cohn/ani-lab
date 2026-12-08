# Google Drive Disconnected — ani-lab v1

Upload the outward-looking propeller-beanie Cluddy PNG in this directory as `google-drive.png`. The preview loads it automatically on refresh. Artwork remains blank until the PNG loads; no placeholder, grid, or broken-image icon is rendered.

Matches the OneDrive lab's 253/338/422 px size options and bottom-right/center position. Artwork is static with a brief reduced-motion-aware entrance.

## Production handoff (not implemented in this lab)

- Trigger only on an attempted screenshot whose resolved destination is Google Drive and whose connection state is disconnected.
- Replace only the existing Google Drive-unavailable notification for that condition. Do not classify transient network/storage errors as disconnected.
- Route Reconnect through the exact existing Google Drive provider-card login action. Do not create an independent OAuth flow.
- Preserve configured screenshot destination; never silently reroute to Local. Preserve notification size, position and Off behavior. Leave provider card and other notifications unchanged.
- Render only the transparent PNG in the artwork area. Preload/decode it before presentation when possible; on failure omit artwork without displaying a grid, loading indicator, or placeholder. Never delay the screenshot operation for artwork.
- Do not block screenshot execution on acknowledgement or notification presentation.
- The lab Reconnect button is a simulation only; no live authorization occurs.
