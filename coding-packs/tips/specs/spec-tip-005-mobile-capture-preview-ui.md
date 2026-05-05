# SPEC: TIP-005 Mobile Capture + Preview UI

[CORE] Source TIP: `TIP-005-mobile-capture-preview-ui.md`
[DECISION] Tier: STANDARD — mobile UI stateful feature with file validation, object URL lifecycle, responsive visual verification, and regression requirements.

## AC-001: Mobile camera and upload inputs are available
- Given: the app renders on a mobile browser
- When: the user opens the capture panel
- Then: the UI exposes a camera input with `type="file"`, `accept="image/*"`, and `capture="environment"`, plus a separate upload input with `type="file"` and `accept="image/*"`

## AC-002: Capture guidance is visible
- Given: the user is preparing to photograph a carton label or invoice
- When: the capture panel is displayed
- Then: the UI shows clear tips to fill the frame with the white label, avoid glare, keep the phone parallel, and make barcode/table text readable

## AC-003: Selected image preview and ready state are represented
- Given: an image file has been selected
- When: the preview renders
- Then: the UI can show a preview image, file name, file size, MIME type, and a ready status with scan button enabled

## AC-004: Remove/change clears preview and disables scanning
- Given: an image is selected
- When: the user removes or changes the image
- Then: the app clears preview state and returns to a non-ready state with scan disabled

## AC-005: Unsupported or oversized files produce guidance
- Given: the user selects a non-image or an image larger than 8 MB
- When: validation runs
- Then: unsupported files are rejected with an error and oversized files produce warning/compression guidance

## AC-006: Object URLs are cleaned up
- Given: the selected image changes or the page unmounts
- When: a preview URL is replaced or discarded
- Then: the old object URL is revoked to avoid leaks

## AC-007: TIP constraints are respected
- Given: TIP-005 scope only covers capture/upload/preview UI
- When: implementation is complete
- Then: no final OCR result tabs/export UI are implemented, no Gemini key is exposed, and no database/auth is added
