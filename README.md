# MySmart Floating Navbar

A floating navigation bar card for Home Assistant dashboards.

## Installation

### HACS

1. Open **HACS**.
2. Add `https://github.com/agoberg85/mysmart-floating-navbar` as a custom dashboard repository.
3. Install **MySmart Floating Navbar**.
4. Refresh your browser.

### Manual

1. Copy `mysmart-floating-navbar.js` into your Home Assistant `www` folder.
2. Add it as a dashboard resource:

```yaml
resources:
  - url: /local/mysmart-floating-navbar.js
    type: module
```

## Badge Rules

The navbar now supports the `simple-tabs` style badge config on both top-level items and `sub_items`.

```yaml
items:
  - name: Alerts
    icon: mdi:bell
    badge_display: count
    badge_templates:
      - "{{ is_state('binary_sensor.front_door', 'on') }}"
      - "{{ is_state('binary_sensor.garage_door', 'on') }}"
```

Supported badge fields:

- `badge_templates`: array of badge rules. If any rule is truthy, the badge is shown.
- `badge_display`: `dot`, `count`, or `exclamation`.
- `badge`: legacy single-rule alias from `simple-tabs`.
- `badge_template`: existing JavaScript expression support remains available.
- `badge_entity`: existing entity-based dot badge support remains available.

## Development

```bash
npm install
npm run build
```
