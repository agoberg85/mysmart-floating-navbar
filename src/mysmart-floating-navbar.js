import { LitElement, html, css } from 'lit';
import { tokens, fontInherit } from 'mysmart-shared';
import { MySmartFloatingNavbarEditor } from './mysmart-floating-navbar-editor.js';

class FloatingNavbar extends LitElement {
  static get properties() {
    return {
      hass: {},
      _config: {},
      _navItems: { state: true },
      _openMenu: { state: true },
      _currentHash: { state: true },
      _currentPath: { state: true },
      _badgeStates: { state: true },
    };
  }

  constructor() {
    super();
    this._openMenu = null;
    this._currentHash = window.location.hash;
    this._currentPath = window.location.pathname;
    this._badgeStates = {};
    this._badgeRuleResults = {};
    this._badgeTemplateUnsubscribers = [];
    this._badgeSubscriptionKey = '';
    this._badgeSubscriptionToken = 0;
    this._boundEventHandlers = this._handleBrowserEvents.bind(this);
    this._boundClickOutside = this._handleClickOutside.bind(this);
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('hashchange', this._boundEventHandlers);
    window.addEventListener('location-changed', this._boundEventHandlers);
    window.addEventListener('popstate', this._boundEventHandlers);
    document.addEventListener('click', this._boundClickOutside);
    this.updateComplete.then(() => this._observeSpace());
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('hashchange', this._boundEventHandlers);
    window.removeEventListener('location-changed', this._boundEventHandlers);
    window.removeEventListener('popstate', this._boundEventHandlers);
    document.removeEventListener('click', this._boundClickOutside);
    this._unsubscribeBadgeTemplates();
    this._spaceObserver?.disconnect();
    this._spaceObserver = null;
    document.documentElement.style.removeProperty('--mysmart-navbar-space');
  }

  // Publish how much of the bottom of the screen the bar covers, so scroll
  // areas (mysmart-wrapper-card `scroll`) can end above it instead of under it.
  _observeSpace() {
    const layer = this.shadowRoot?.querySelector('.floating-layer');
    if (!layer || layer.classList.contains('preview-mode') || this._spaceObserver?.target === layer) return;
    this._spaceObserver?.disconnect();
    const publish = () => {
      const height = layer.getBoundingClientRect().height;
      const bottom = parseFloat(getComputedStyle(layer).bottom) || 0;
      const gap = parseFloat(this._config?.styles?.space_gap ?? 12) || 0;
      const root = document.documentElement.style;
      if (height > 0) root.setProperty('--mysmart-navbar-space', `${Math.ceil(height + bottom + gap)}px`);
      else root.removeProperty('--mysmart-navbar-space');
    };
    this._spaceObserver = new ResizeObserver(publish);
    this._spaceObserver.target = layer;
    this._spaceObserver.observe(layer);
    publish();
  }

  willUpdate(changedProperties) {
    if (this._currentPath !== window.location.pathname) {
      this._currentPath = window.location.pathname;
    }

    if (this._currentHash !== window.location.hash) {
      this._currentHash = window.location.hash;
    }

    if (changedProperties.has('_config')) {
      const styles = this._config.styles || {};
      if (styles.z_index) this.style.setProperty('--z-index', styles.z_index);
      if (styles.margin_left) this.style.setProperty('--margin-left', styles.margin_left);
      this.style.setProperty('--spacer-height', styles.spacer_height || '80px');
      this._initializeBadgeStateCache();
    }
  }

  updated(changedProperties) {
    this._observeSpace();
    if (!this._navItems || !this.hass?.connection) return;

    const nextSubscriptionKey = this._getBadgeSubscriptionKey();
    if (!nextSubscriptionKey) {
      if (this._badgeSubscriptionKey) {
        this._unsubscribeBadgeTemplates();
      }
      return;
    }

    if (this._badgeSubscriptionKey !== nextSubscriptionKey) {
      this._subscribeToBadgeTemplates(nextSubscriptionKey);
    }
  }

  _handleBrowserEvents() {
    this._openMenu = null;

    setTimeout(() => {
      this._currentPath = window.location.pathname;
      this._currentHash = window.location.hash;
      this.requestUpdate();
    }, 50);
  }

  _handleClickOutside(e) {
    if (!this._openMenu) return;
    const path = e.composedPath();
    if (!path.includes(this)) {
      this._openMenu = null;
    }
  }

  _consumeEvent(e) {
    e.stopPropagation();
  }

  static getConfigElement() {
    return document.createElement('mysmart-floating-navbar-editor');
  }

  static getStubConfig() {
    return { items: [{ name: 'Home', icon: 'mdi:home', tap_action: { action: 'navigate', navigation_path: '/' } }] };
  }

  setConfig(config) {
    if (!config.items) throw new Error('You need to define a list of items');
    this._config = config;
    this._navItems = this._normalizeItems(config.items);
  }

  _normalizeItems(items, parentId = 'item') {
    return items.map((item, index) => {
      const normalizedId = item.id || `${parentId}-${index}`;
      return {
        ...item,
        id: normalizedId,
        sub_items: Array.isArray(item.sub_items)
          ? this._normalizeItems(item.sub_items, `${normalizedId}-sub`)
          : undefined,
      };
    });
  }

  _getAllItems(items = this._navItems || []) {
    return items.flatMap((item) => [
      item,
      ...(Array.isArray(item.sub_items) ? this._getAllItems(item.sub_items) : []),
    ]);
  }

  _isTemplate(value) {
    return typeof value === 'string' && (value.includes('{{') || value.includes('{%'));
  }

  _getBadgeTemplates(item) {
    if (Array.isArray(item.badge_templates) && item.badge_templates.length > 0) {
      return item.badge_templates.filter((template) => typeof template === 'string');
    }

    if (typeof item.badge === 'string' && item.badge) {
      return [item.badge];
    }

    return [];
  }

  _getBadgeDisplay(item) {
    return item.badge_display || 'dot';
  }

  _isTruthyTemplateResult(result) {
    if (result === true) return true;
    if (typeof result === 'number') return result > 0;
    if (typeof result === 'string') {
      const normalized = result.trim().toLowerCase();
      return normalized === 'true' || normalized === 'on' || (normalized !== '' && normalized !== 'false' && normalized !== 'off' && normalized !== '0');
    }
    return false;
  }

  _getBadgeContent(item, trueCount) {
    switch (this._getBadgeDisplay(item)) {
      case 'count':
        return String(trueCount);
      case 'exclamation':
        return '!';
      case 'dot':
      default:
        return '';
    }
  }

  _getDefaultBadgeState() {
    return { visible: false, content: '' };
  }

  _getBadgeState(item) {
    const templateBadges = this._getBadgeTemplates(item);
    if (templateBadges.length > 0) {
      return this._badgeStates[item.id] || this._getDefaultBadgeState();
    }

    const legacyVisible = this._evaluateLegacyBadge(item);
    if (!legacyVisible) {
      return this._getDefaultBadgeState();
    }

    return {
      visible: true,
      content: this._getBadgeContent(item, 1),
    };
  }

  _evaluateLegacyBadge(item) {
    if (!this.hass) return false;

    if (item.badge_template) {
      try {
        const func = new Function('states', 'user', 'hass', `return ${item.badge_template}`);
        return this._isTruthyTemplateResult(func(this.hass.states, this.hass.user, this.hass));
      } catch (e) {
        return false;
      }
    }

    if (item.badge_entity) {
      const stateObj = this.hass.states[item.badge_entity];
      if (!stateObj) return false;
      return stateObj.state === 'on' || Number(stateObj.state) > 0;
    }

    return false;
  }

  _initializeBadgeStateCache() {
    const nextStates = {};
    this._badgeRuleResults = {};

    this._getAllItems().forEach((item) => {
      if (this._getBadgeTemplates(item).length > 0) {
        nextStates[item.id] = this._badgeStates[item.id] || this._getDefaultBadgeState();
        this._badgeRuleResults[item.id] = new Array(this._getBadgeTemplates(item).length).fill(false);
      }
    });

    this._badgeStates = nextStates;
    this._badgeSubscriptionKey = '';
  }

  _getBadgeSubscriptionKey() {
    const templateItems = this._getAllItems()
      .map((item) => ({ id: item.id, templates: this._getBadgeTemplates(item) }))
      .filter((item) => item.templates.length > 0);

    return templateItems.length ? JSON.stringify(templateItems) : '';
  }

  _unsubscribeBadgeTemplates() {
    this._badgeTemplateUnsubscribers.forEach((unsubscribe) => unsubscribe());
    this._badgeTemplateUnsubscribers = [];
    this._badgeSubscriptionToken += 1;
    this._badgeSubscriptionKey = '';
  }

  async _subscribeToBadgeTemplates(subscriptionKey) {
    this._unsubscribeBadgeTemplates();
    if (!this.hass?.connection) return;

    this._badgeSubscriptionKey = subscriptionKey;
    const token = this._badgeSubscriptionToken;
    const templateItems = this._getAllItems().filter((item) => this._getBadgeTemplates(item).length > 0);
    const subscriptions = [];

    templateItems.forEach((item) => {
      const badgeTemplates = this._getBadgeTemplates(item);
      this._badgeRuleResults[item.id] = new Array(badgeTemplates.length).fill(false);
      this._updateBadgeState(item.id, item);

      badgeTemplates.forEach((badgeTemplate, badgeIndex) => {
        if (this._isTemplate(badgeTemplate)) {
          subscriptions.push(
            this.hass.connection.subscribeMessage(
              (message) => {
                if (token !== this._badgeSubscriptionToken) return;
                this._setBadgeRuleResult(item.id, badgeIndex, this._isTruthyTemplateResult(message.result), item);
              },
              { type: 'render_template', template: badgeTemplate }
            ).then((unsubscribe) => {
              if (token !== this._badgeSubscriptionToken) {
                unsubscribe();
                return;
              }
              this._badgeTemplateUnsubscribers.push(unsubscribe);
            }).catch((error) => {
              console.error('[MySmart Floating Navbar] Badge template error:', error);
            })
          );
        } else {
          this._setBadgeRuleResult(item.id, badgeIndex, this._isTruthyTemplateResult(badgeTemplate), item);
        }
      });
    });

    await Promise.all(subscriptions);
  }

  _setBadgeRuleResult(itemId, ruleIndex, value, item) {
    const currentResults = this._badgeRuleResults[itemId] || [];
    if (currentResults[ruleIndex] === value) return;

    const nextResults = [...currentResults];
    nextResults[ruleIndex] = value;
    this._badgeRuleResults[itemId] = nextResults;
    this._updateBadgeState(itemId, item);
  }

  _updateBadgeState(itemId, item) {
    const trueCount = (this._badgeRuleResults[itemId] || []).filter(Boolean).length;
    const isVisible = trueCount > 0;
    const content = isVisible ? this._getBadgeContent(item, trueCount) : '';
    const currentState = this._badgeStates[itemId] || this._getDefaultBadgeState();

    if (currentState.visible === isVisible && currentState.content === content) {
      return;
    }

    this._badgeStates = {
      ...this._badgeStates,
      [itemId]: { visible: isVisible, content },
    };
  }

  _checkUserVisibility(item) {
    if (!item.users) return true;
    if (!this.hass || !this.hass.user) return true;
    return item.users.some((u) => u.toLowerCase() === this.hass.user.name.toLowerCase());
  }

  _handleAction(item) {
    if (item.sub_items) {
      this._openMenu = this._openMenu === item.id ? null : item.id;
      return;
    }

    this._openMenu = null;

    if (!item.tap_action) return;
    const action = item.tap_action;

    if (action.action === 'navigate') {
      const path = action.navigation_path;
      if (path) {
        if (path.includes('#')) {
          const targetHash = path.substring(path.indexOf('#'));
          if (this._currentHash === targetHash) {
            window.history.pushState(null, '', window.location.pathname);
            this._currentHash = '';
          } else {
            window.history.pushState(null, '', path);
            this._currentHash = targetHash;
          }
          window.dispatchEvent(new Event('hashchange'));
        } else {
          window.history.pushState(null, '', path);
        }
        window.dispatchEvent(new Event('location-changed', { bubbles: true, composed: true }));
      }
    } else if (action.action === 'call-service') {
      const [domain, service] = action.service.split('.');
      this.hass.callService(domain, service, action.service_data || action.data);
    } else if (action.action === 'fire-dom-event') {
      const event = new Event('ll-custom', { bubbles: true, composed: true });
      event.detail = action;
      this.dispatchEvent(event);
    } else if (action.action === 'toggle-menu') {
      this.dispatchEvent(new Event('hass-toggle-menu', { bubbles: true, composed: true }));
    } else if (action.action === 'url') {
      window.open(action.url_path);
    }
  }

  _isActive(item) {
    if (this._openMenu) {
      if (item.id === this._openMenu) return true;
      if (item.sub_items && item.sub_items.some((sub) => this._isActive(sub))) return true;
      return false;
    }

    if (item.active === true) return true;
    if (item.active_template) {
      try {
        const func = new Function('states', 'user', 'hass', 'path', 'hash', `return ${item.active_template}`);
        return func(this.hass.states, this.hass.user, this.hass, this._currentPath, this._currentHash);
      } catch (e) {
        return false;
      }
    }

    if (item.sub_items) {
      return item.sub_items.some((sub) => this._isActive(sub));
    }

    if (item.tap_action && item.tap_action.navigation_path) {
      const path = item.tap_action.navigation_path;
      if (path.includes('#')) {
        return path.endsWith(this._currentHash) && this._currentHash !== '';
      }

      const current = this._currentPath.replace(/\/$/, '');
      const target = path.replace(/\/$/, '');
      return current === target;
    }

    return false;
  }

  _renderBadge(item, badgeState, extraClass = '') {
    if (!badgeState.visible) return html``;

    const classes = [
      'badge',
      badgeState.content ? 'badge--with-content' : 'badge--dot',
      extraClass,
    ].filter(Boolean).join(' ');

    return html`<span class="${classes}">${badgeState.content}</span>`;
  }

  render() {
    if (!this._navItems) return html``;
    const styles = this._config.styles || {};
    const isPreview = this.closest('hui-card-preview') !== null;

    return html`
      <div class="floating-layer ${isPreview ? 'preview-mode' : ''}" style="
        --navbar-bg: ${styles.background || 'color-mix(in srgb, var(--mysmart-surface) 88%, transparent)'};
        --navbar-blur: ${styles.blur || '10px'};
        --navbar-color: ${styles.color || 'var(--mysmart-on-surface-variant)'};
        --navbar-active-color: ${styles.active_color || 'var(--mysmart-on-surface)'};
        --navbar-width: ${styles.width || '100%'};
        --icon-size: ${styles.icon_size || '24px'};
        --button-padding: ${styles.button_padding || '6px'};
      ">
        <div class="navbar-container">
          ${this._navItems.map((item) => {
      if (!this._checkUserVisibility(item)) return html``;

      const isActive = this._isActive(item);
      const badgeState = this._getBadgeState(item);
      const isMenuOpen = this._openMenu === item.id;

      return html`
              <div class="nav-item-wrapper">
                ${item.sub_items && isMenuOpen ? html`
                  <div class="sub-menu">
                    ${item.sub_items.map((sub) => {
        if (!this._checkUserVisibility(sub)) return html``;

        let isSubActive = false;
        if (sub.tap_action && sub.tap_action.navigation_path) {
          const current = this._currentPath.replace(/\/$/, '');
          const target = sub.tap_action.navigation_path.replace(/\/$/, '');
          isSubActive = current === target;
        }

        const subBadgeState = this._getBadgeState(sub);

        return html`
                            <div class="sub-menu-item ${!sub.name ? 'icon-only' : ''} ${isSubActive ? 'active' : ''}"
                                 @pointerdown=${this._consumeEvent}
                                 @click=${(e) => { e.stopPropagation(); this._handleAction(sub); }}>
                              <div class="sub-menu-item-main">
                                <ha-icon icon="${sub.icon}"></ha-icon>
                                ${sub.name ? html`<span>${sub.name}</span>` : ''}
                              </div>
                              ${this._renderBadge(sub, subBadgeState, 'badge--submenu')}
                            </div>
                        `;
      })}
                  </div>
                ` : ''}

                <div
                  class="nav-item ${isActive ? 'active' : ''}"
                  @pointerdown=${this._consumeEvent}
                  @click=${() => this._handleAction(item)}
                >
                  <div class="icon-container">
                    <ha-icon icon="${item.icon}"></ha-icon>
                    ${this._renderBadge(item, badgeState)}
                  </div>
                  ${item.name && !item.hide_name ? html`<span class="title">${item.name}</span>` : ''}
                </div>
              </div>
            `;
    })}
        </div>
      </div>
    `;
  }

  static get styles() {
    return [tokens, fontInherit, css`
      :host {
        display: block;
        width: 100%;
        height: var(--spacer-height, 80px);
        background: transparent;
        margin-left: var(--margin-left, 0px);
        transition: margin-left 0.3s ease;
      }
      @media (max-width: 870px) {
        :host { margin-left: 0px !important; }
      }
      .floating-layer {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        width: auto;
        max-width: 600px;
        z-index: var(--z-index, 9999);
      }
      .navbar-container {
        display: flex;
        align-items: center;
        background: var(--navbar-bg);
        backdrop-filter: blur(var(--navbar-blur));
        -webkit-backdrop-filter: blur(var(--navbar-blur));
        border-radius: var(--mysmart-radius-card);
        padding: 10px 16px;
        width: var(--navbar-width);
        box-shadow: var(--mysmart-elevation-overlay);
        border: 1px solid color-mix(in srgb, var(--mysmart-on-surface) 10%, transparent);
        box-sizing: border-box;
      }
      .floating-layer.preview-mode {
        position: absolute;
        bottom: 0;
        left: 0;
        transform: none;
        width: 100%;
        max-width: 100%;
      }
      :host-context(hui-card-preview) {
        z-index: 1 !important;
        margin-left: 0 !important;
        height: auto;
        display: block;
        position: relative;
      }
      .nav-item-wrapper {
        position: relative;
        display: flex;
        justify-content: center;
        flex: 1;
      }
      .nav-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: var(--navbar-color);
        transition: all 0.2s ease;
        padding: var(--button-padding);
        border-radius: var(--mysmart-radius-m);
      }
      .nav-item:hover { opacity: 1; background-color: var(--mysmart-surface-container-high); }
      .nav-item.active {
        color: var(--navbar-active-color);
        opacity: 1;
        transform: scale(1.05);
      }
      .nav-item.active::after {
        content: '';
        position: absolute;
        bottom: 2px;
        width: 4px;
        height: 4px;
        background: var(--navbar-active-color);
        border-radius: 50%;
      }
      ha-icon { --mdc-icon-size: var(--icon-size); }
      .title { font-size: var(--mysmart-text-label-s); margin-top: 4px; font-weight: var(--mysmart-weight-medium); }
      .icon-container {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .badge {
        position: absolute;
        top: -3px;
        right: -5px;
        min-width: 18px;
        height: 18px;
        padding: 0;
        border-radius: var(--mysmart-radius-pill);
        background-color: var(--mysmart-error);
        color: var(--mysmart-on-primary);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: var(--mysmart-text-label-s);
        font-weight: var(--mysmart-weight-bold);
        line-height: 1;
        pointer-events: none;
        box-sizing: border-box;
      }
      .badge--with-content {
        padding: 0 5px;
      }
      .badge--dot {
        min-width: 12px;
        height: 12px;
        padding: 0;
      }
      .badge--submenu {
        position: static;
        margin-left: 10px;
        flex-shrink: 0;
        border-color: transparent;
      }
      .sub-menu {
        position: absolute;
        bottom: 75px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--navbar-bg);
        border-radius: var(--mysmart-radius-l);
        padding: 8px;
        box-shadow: var(--mysmart-elevation-overlay);
        display: flex;
        flex-direction: column;
        gap: 6px;
        animation: fadeUp 0.2s ease-out;
        z-index: calc(var(--z-index, 9999) + 1);
        border: 1px solid color-mix(in srgb, var(--mysmart-on-surface) 10%, transparent);
        backdrop-filter: blur(var(--navbar-blur));
        -webkit-backdrop-filter: blur(var(--navbar-blur));
      }
      .sub-menu-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 12px;
        border-radius: var(--mysmart-radius-s);
        cursor: pointer;
        white-space: nowrap;
        color: var(--navbar-color);
      }
      .sub-menu-item-main {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .sub-menu-item.icon-only {
        justify-content: center;
      }
      .sub-menu-item:hover { background: var(--mysmart-surface-container); color: var(--navbar-active-color); }
      .sub-menu-item span { font-size: var(--mysmart-text-body); font-weight: var(--mysmart-weight-medium); }
      .sub-menu-item.active {
        color: var(--navbar-active-color);
        background: var(--mysmart-surface-container);
        font-weight: var(--mysmart-weight-bold);
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translate(-50%, 10px); }
        to { opacity: 1; transform: translate(-50%, 0); }
      }
    `];
  }
}
customElements.define('mysmart-floating-navbar', FloatingNavbar);
if (!customElements.get('mysmart-floating-navbar-editor')) {
  customElements.define('mysmart-floating-navbar-editor', MySmartFloatingNavbarEditor);
}
window.customCards = window.customCards || [];
window.customCards.push({ type: 'mysmart-floating-navbar', name: 'MySmart Floating Navbar', description: 'A floating bottom navigation bar.' });
