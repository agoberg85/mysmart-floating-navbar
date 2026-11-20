import { section, grid, field, listSection, createFormEditor } from 'mysmart-shared';

const LABELS = {
  name: 'Name',
  icon: 'Icon',
  hide_name: 'Hide name',
  tap_action: 'Tap action',
  users: 'Only show for users',
  active_template: 'Active when (JavaScript)',
  badge_display: 'Badge style',
  badge_templates: 'Badge rules (Jinja)',
  badge_entity: 'Badge entity',
  sub_items: 'Sub-items (YAML)',
  background: 'Background',
  color: 'Icon and text color',
  active_color: 'Active color',
  blur: 'Background blur',
  width: 'Width',
  icon_size: 'Icon size',
  button_padding: 'Button padding',
  spacer_height: 'Space reserved below content',
  z_index: 'Stacking order (z-index)',
  margin_left: 'Left margin',
  section_items: 'Items',
};

const HELPERS = {
  users: 'Leave empty to show the item to everyone.',
  active_template: 'Optional. E.g. path.startsWith("/lovelace/kitchen"). Leave empty to match the tap action path.',
  badge_templates: 'The badge shows when any rule is true.',
  badge_entity: 'Shows a dot while this entity is on.',
  sub_items: 'Optional list of items that open in a small menu, same fields as an item.',
  background: 'Leave empty for the default.',
  blur: 'e.g. 10px.',
  width: 'e.g. 100% or 480px.',
  spacer_height: 'Keeps the last cards from hiding behind the bar, e.g. 80px.',
};

const itemSchema = () => [
  grid([field.text('name'), field.icon('icon')]),
  field.action('tap_action', 'navigate'),
  grid([field.boolean('hide_name'), field.select('badge_display', [
    { value: 'dot', label: 'Dot' },
    { value: 'count', label: 'Count true rules' },
    { value: 'exclamation', label: 'Exclamation mark' },
  ])]),
  { name: 'badge_templates', selector: { text: { multiple: true } } },
  field.entity('badge_entity'),
  { name: 'users', selector: { text: { multiple: true } } },
  field.text('active_template'),
  { name: 'sub_items', selector: { object: {} } },
];

const schema = () => [
  listSection('items', {
    icon: 'mdi:dock-bottom',
    expanded: true,
    hint: 'Buttons in the bar, left to right.',
    itemSchema,
    itemTitle: (item, i) => item.name || item.tap_action?.navigation_path || `Item ${i + 1}`,
    itemIcon: (item) => item.icon,
    newItem: () => ({ name: 'New item', icon: 'mdi:home', tap_action: { action: 'navigate', navigation_path: '/' } }),
    addLabel: 'Add item',
  }),

  section('colors', [
    {
      type: 'grid',
      name: 'styles',
      schema: [field.color('background'), field.color('color'), field.color('active_color')],
    },
  ]),

  section('appearance', [
    {
      type: 'grid',
      name: 'styles',
      schema: [
        field.text('width'),
        field.text('blur'),
        field.text('icon_size'),
        field.text('button_padding'),
        field.text('spacer_height'),
        field.text('margin_left'),
        field.text('z_index'),
      ],
    },
  ]),
];

export const MySmartFloatingNavbarEditor = createFormEditor({
  defaults: { items: [], styles: {} },
  schema,
  labels: LABELS,
  helpers: HELPERS,
  normalize: (config) => {
    const out = { ...config };
    if (out.styles) {
      const styles = Object.fromEntries(Object.entries(out.styles).filter(([, v]) => v !== '' && v != null));
      if (Object.keys(styles).length) out.styles = styles;
      else delete out.styles;
    }
    return out;
  },
});
