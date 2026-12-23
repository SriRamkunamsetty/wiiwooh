# Grip angle report - SriRamKunamsetty

## Device
- **Phone:** vivo V30 (`V2318`, product `V2318T`)
- **OS:** Android 16
- **Browser:** Google Chrome `159.0.8154.107`
- **Camera side in landscape:** left (`screenAngle: 90`)
- **Auto-rotate:** on
- **Connection:** USB port-forward (`adb reverse tcp:5173 tcp:5173`) to `https://localhost:5173/motion-test.html`
- **Sensor health:** `secureContext: true`, `orientation: "granted"`, `motion: "granted"`, `absolute: false`, `gapsOver200ms: 0`, `eventsWithNull: 0`, `interval: 16 ms`

---

## Readings (landscape, camera on left)

### 1. Flat (screen facing up)

| Position | alpha | beta | gamma | Notes |
|---|---|---|---|---|
| Neutral | 72.4 | 1.9 | -3.8 | `screenAngle: 90`, `orientation: 480` events, no gaps/nulls |
| Left | 86.2 | -24.1 | -24.3 | `beta` went negative (`-24.1`), `gamma` also shifted to `-24.3` |
| Right | 113.8 | 25.8 | -29.7 | `beta` flipped sign cleanly vs. Left (`-24.1` → `+25.8`) |
| Up | 98.2 | -3.2 | 29.6 | `gamma` swung positive (`+29.6`) while `beta` stayed near `0` |
| Down | 178.6 | 178.7 | 35.5 | **Flip:** `beta` jumped near `+180°` and `alpha` shifted to `178.6` |

### 2. Tilted about 45°

| Position | alpha | beta | gamma | Notes |
|---|---|---|---|---|
| Neutral | 357.2 | 18.2 | -27.4 | `alpha` wrapped just below `360°`; `screenAngle: 90` |
| Left | 324.5 | -5.7 | -28.4 | `beta` shifted negative (`-5.7`), `gamma` stayed steady (`-28.4`) |
| Right | 340.3 | 17.3 | -9.5 | `beta` positive (`+17.3`), `gamma` moved closer to `0` (`-9.5`) |
| Up | 326.9 | 9.3 | 25.7 | `gamma` flipped sign cleanly from negative to positive (`+25.7`) |
| Down | 174.9 | 178.1 | 60.0 | **Flip:** `beta` jumped near `+180°` and `alpha` shifted near `180°` |

### 3. Upright (facing me)

| Position | alpha | beta | gamma | Notes |
|---|---|---|---|---|
| Neutral | 53.6 | -9.3 | -69.7 | `screenAngle: 90`; `accg_x: 9.0, accg_z: 3.4` |
| Left | 95.5 | 20.3 | -53.1 | `beta` shifted positive (`+20.3`), `gamma` stayed negative (`-53.1`) |
| Right | 99.4 | 27.7 | -50.0 | `beta` moved further positive (`+27.7`), `gamma` `-50.0` |
| Up | 124.3 | 45.3 | -72.5 | **Auto-rotate trigger:** `screenAngle` momentarily flipped `90` → `0` |
| Down | 258.9 | 169.9 | 61.5 | **Flip:** `beta` jumped to `+169.9°` and `gamma` flipped `-72.5` → `+61.5` |

---

## Jumps, sign flips, and missing values

- **Repeatable `beta ≈ 180°` flip on every Down tilt:** In all three grips, tilting Down pushed the phone past the Euler discontinuity, causing `beta` to jump near `+170°..+179°` (`178.7`, `178.1`, `169.9`) and `alpha` to jump significantly (`178.6`, `174.9`, `258.9`). The motion engine should use continuous quaternion/vector mapping or wrap-aware delta filtering rather than raw Euler subtraction.
- **`alpha` wrap near `360°`:** Confirmed `alpha` wraps smoothly around `0°/360°` (`360` in initial portrait resting snapshot, `357.2` in 45° neutral).
- **Auto-rotate flip near Upright Up:** While holding Upright and tilting Up, Android auto-rotate briefly switched `screenAngle` from `90` (landscape) back to `0` (portrait).
- **Sign behavior in landscape (camera left, `screenAngle: 90`):** Left/Right tilting primarily changes `beta`, while Up/Down tilting primarily changes `gamma` (and triggers the `beta ≈ 180°` discontinuity when tilting far Down).
- **No missing values or dropouts:** Across 16,000+ orientation events and 59,000+ motion events, `gapsOver200ms` remained `0` and `eventsWithNull` remained `0`.

## Certificate and permission steps

- Generated local dev HTTPS certificates using `mkcert` (`certs/dev.pem` and `certs/dev-key.pem`, git-ignored).
- Forwarded port `5173` over USB via `adb reverse tcp:5173 tcp:5173` and opened `https://localhost:5173/motion-test.html` in Chrome on Android.
- Chrome showed a `NET::ERR_CERT_AUTHORITY_INVALID` warning because `rootCA.pem` was not installed in the phone trust store; tapped **Advanced → Proceed to localhost (unsafe)**.
- Even with the crossed-out `https` badge, `window.isSecureContext` reported `true`.
- Tapped **1. Enable sensors** — both `orientation` and `motion` reported `"granted"` immediately without a separate OS permission dialog.
