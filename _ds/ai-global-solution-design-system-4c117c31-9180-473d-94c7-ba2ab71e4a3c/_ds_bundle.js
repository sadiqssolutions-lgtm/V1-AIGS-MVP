/* @ds-bundle: {"format":3,"namespace":"AIGlobalSolutionDesignSystem_4c117c","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Stat","sourcePath":"components/feedback/Stat.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"d7d899d9d8a3","components/core/Button.jsx":"921275b12b39","components/core/Card.jsx":"26cde107ca2e","components/core/Tag.jsx":"8ff0877a3c6d","components/feedback/Stat.jsx":"11f072adc60f","components/feedback/Toast.jsx":"3a1ce92280ca","components/forms/Input.jsx":"87cc16147fc1","components/forms/Select.jsx":"22625bd59d1d","ui_kits/website/app.jsx":"d62209699e61","ui_kits/website/chrome.jsx":"2825f3096729","ui_kits/website/contact.jsx":"93119b5d33ab","ui_kits/website/home.jsx":"8b43b50625e8","ui_kits/website/network.jsx":"476ffb35f59e","ui_kits/website/primitives.jsx":"1ff91f7ff8c9","ui_kits/website/programs.jsx":"8f4f7a374fe7"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AIGlobalSolutionDesignSystem_4c117c = window.AIGlobalSolutionDesignSystem_4c117c || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — compact status / certification chip.
 * `soft` = tinted status pill (Active, Pipeline…); `solid` = filled chip.
 */
function Badge({
  tone = 'gold',
  variant = 'soft',
  dot = false,
  className = '',
  style = {},
  children,
  ...rest
}) {
  const palette = {
    gold: {
      solid: 'var(--gold)',
      on: 'var(--navy-deep)',
      text: 'var(--gold-bright)',
      bg: 'var(--gold-100)',
      border: 'var(--gold-200)'
    },
    teal: {
      solid: 'var(--teal)',
      on: 'var(--navy-deep)',
      text: 'var(--teal-bright)',
      bg: 'var(--teal-100)',
      border: 'var(--teal-200)'
    },
    blue: {
      solid: 'var(--blue)',
      on: '#fff',
      text: 'var(--blue-soft)',
      bg: 'var(--blue-100)',
      border: 'var(--blue-200)'
    },
    violet: {
      solid: 'var(--violet)',
      on: '#fff',
      text: 'var(--violet-soft)',
      bg: 'var(--violet-100)',
      border: 'var(--violet-200)'
    },
    emerald: {
      solid: 'var(--emerald)',
      on: '#fff',
      text: 'var(--emerald-soft)',
      bg: 'var(--emerald-100)',
      border: 'rgba(5,150,105,0.28)'
    },
    success: {
      solid: 'var(--success)',
      on: 'var(--navy-deep)',
      text: '#6EE7B7',
      bg: 'rgba(52,211,153,0.12)',
      border: 'rgba(52,211,153,0.25)'
    },
    neutral: {
      solid: 'var(--glass-3)',
      on: 'var(--ink-90)',
      text: 'var(--ink-55)',
      bg: 'var(--glass-2)',
      border: 'var(--hairline)'
    }
  };
  const p = palette[tone] || palette.gold;
  const isSolid = variant === 'solid';
  return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '4px 11px',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-display)',
      fontSize: '10px',
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: isSolid ? p.on : p.text,
      background: isSolid ? p.solid : p.bg,
      border: `1px solid ${isSolid ? 'transparent' : p.border}`,
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: isSolid ? p.on : 'currentColor',
      boxShadow: isSolid ? 'none' : '0 0 6px currentColor'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — AI Global Solution's primary action element.
 * Gold gradient is the hero call-to-action; outline/ghost recede;
 * teal/blue/violet tie an action to a program area.
 */
function Button({
  variant = 'primary',
  size = 'md',
  icon = null,
  iconRight = null,
  block = false,
  disabled = false,
  href = null,
  type = 'button',
  className = '',
  style = {},
  children,
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '8px 16px',
      fontSize: '12px',
      radius: 'var(--radius-xs)',
      gap: '6px'
    },
    md: {
      padding: '13px 26px',
      fontSize: '14px',
      radius: 'var(--radius)',
      gap: '8px'
    },
    lg: {
      padding: '16px 36px',
      fontSize: '16px',
      radius: 'var(--radius)',
      gap: '10px'
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: 'var(--grad-brand)',
      color: 'var(--navy-deep)',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-gold)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--gold)',
      border: '2px solid var(--gold)',
      boxShadow: 'none'
    },
    ghost: {
      background: 'var(--glass-2)',
      color: 'var(--ink-90)',
      border: '1px solid var(--hairline)',
      boxShadow: 'none'
    },
    teal: {
      background: 'var(--teal)',
      color: 'var(--navy-deep)',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-teal)'
    },
    blue: {
      background: 'var(--blue)',
      color: '#fff',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-blue)'
    },
    violet: {
      background: 'var(--violet)',
      color: '#fff',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-violet)'
    }
  };
  const v = variants[variant] || variants.primary;
  const styles = {
    display: block ? 'flex' : 'inline-flex',
    width: block ? '100%' : 'auto',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    fontFamily: 'var(--font-heading)',
    fontWeight: 700,
    fontSize: s.fontSize,
    lineHeight: 1,
    letterSpacing: '0.01em',
    padding: s.padding,
    borderRadius: s.radius,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    transition: 'transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out), background var(--dur)',
    ...v,
    ...style
  };
  const onEnter = e => {
    if (disabled) return;
    e.currentTarget.style.transform = 'translateY(-2px)';
    if (variant === 'primary') e.currentTarget.style.boxShadow = '0 12px 36px rgba(232,160,32,0.55)';
    if (variant === 'outline') {
      e.currentTarget.style.background = 'var(--gold)';
      e.currentTarget.style.color = 'var(--navy-deep)';
    }
    if (variant === 'ghost') e.currentTarget.style.background = 'var(--glass-3)';
  };
  const onLeave = e => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = v.boxShadow;
    if (variant === 'outline') {
      e.currentTarget.style.background = 'transparent';
      e.currentTarget.style.color = 'var(--gold)';
    }
    if (variant === 'ghost') e.currentTarget.style.background = 'var(--glass-2)';
  };
  const content = /*#__PURE__*/React.createElement(React.Fragment, null, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center'
    }
  }, icon), children, iconRight && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center'
    }
  }, iconRight));
  if (href && !disabled) {
    return /*#__PURE__*/React.createElement("a", _extends({
      href: href,
      className: className,
      style: styles,
      onMouseEnter: onEnter,
      onMouseLeave: onLeave
    }, rest), content);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: className,
    style: styles,
    disabled: disabled,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave
  }, rest), content);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the glassmorphic surface that holds most content.
 * Optional accent top-bar and hover lift bind it to a program color.
 */
function Card({
  accent = null,
  // 'gold' | 'teal' | 'blue' | 'violet' | 'emerald'
  glow = false,
  // soft radial glow from the top
  hover = true,
  // lift + brand ring on hover
  padding = 32,
  className = '',
  style = {},
  children,
  ...rest
}) {
  const accentColors = {
    gold: 'linear-gradient(90deg, var(--gold), var(--gold-bright))',
    teal: 'linear-gradient(90deg, var(--teal), var(--teal-bright))',
    blue: 'linear-gradient(90deg, var(--blue), var(--blue-bright))',
    violet: 'linear-gradient(90deg, var(--violet), var(--violet-bright))',
    emerald: 'linear-gradient(90deg, var(--emerald), var(--emerald-bright))'
  };
  const ringColor = {
    gold: 'rgba(232,160,32,0.12)',
    teal: 'rgba(0,201,167,0.15)',
    blue: 'rgba(27,110,243,0.15)',
    violet: 'rgba(124,58,237,0.15)',
    emerald: 'rgba(5,150,105,0.15)'
  };
  const a = accent && accentColors[accent];
  const onEnter = e => {
    if (!hover) return;
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.borderColor = a ? 'transparent' : 'var(--gold-200)';
    e.currentTarget.style.boxShadow = `0 20px 56px rgba(0,0,0,0.42), 0 0 0 1px ${accent ? ringColor[accent] : 'rgba(232,160,32,0.12)'}`;
  };
  const onLeave = e => {
    if (!hover) return;
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.borderColor = 'var(--border-card)';
    e.currentTarget.style.boxShadow = 'none';
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave,
    style: {
      position: 'relative',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-card)',
      borderRadius: 'var(--radius-lg)',
      padding: typeof padding === 'number' ? `${padding}px` : padding,
      overflow: 'hidden',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      transition: 'transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out), border-color var(--dur)',
      ...style
    }
  }, rest), accent && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '3px',
      background: a,
      borderTopLeftRadius: 'var(--radius-lg)',
      borderTopRightRadius: 'var(--radius-lg)'
    }
  }), glow && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: 'radial-gradient(circle at 50% 0%, rgba(27,110,243,0.07), transparent 60%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag — the uppercase Orbitron eyebrow/category pill used above headings
 * and on cards. Optional pulsing dot signals "live".
 */
function Tag({
  tone = 'gold',
  dot = true,
  icon = null,
  className = '',
  style = {},
  children,
  ...rest
}) {
  const tones = {
    gold: {
      color: 'var(--gold-bright)',
      bg: 'var(--gold-100)',
      border: 'var(--gold-200)'
    },
    teal: {
      color: 'var(--teal-bright)',
      bg: 'var(--teal-100)',
      border: 'var(--teal-200)'
    },
    blue: {
      color: 'var(--blue-soft)',
      bg: 'var(--blue-100)',
      border: 'var(--blue-200)'
    },
    violet: {
      color: 'var(--violet-soft)',
      bg: 'var(--violet-100)',
      border: 'var(--violet-200)'
    },
    emerald: {
      color: 'var(--emerald-soft)',
      bg: 'var(--emerald-100)',
      border: 'rgba(5,150,105,0.28)'
    },
    neutral: {
      color: 'var(--ink-55)',
      bg: 'var(--glass-2)',
      border: 'var(--hairline)'
    }
  };
  const t = tones[tone] || tones.gold;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '7px',
      padding: '5px 14px',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-display)',
      fontSize: '10.5px',
      fontWeight: 700,
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: t.color,
      background: t.bg,
      border: `1px solid ${t.border}`,
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: 'currentColor',
      boxShadow: '0 0 6px currentColor',
      animation: 'aigsPulse 2s ease infinite',
      flexShrink: 0
    }
  }), icon, children, /*#__PURE__*/React.createElement("style", null, `@keyframes aigsPulse{0%,100%{opacity:1}50%{opacity:.35}}`));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stat — an Orbitron KPI/hero metric. Big numeral, small uppercase label.
 * The accent tints the unit/suffix so a row of stats reads with rhythm.
 */
function Stat({
  value,
  unit = null,
  // e.g. '+', '%', 'k' — tinted with the accent
  label,
  accent = 'gold',
  align = 'left',
  className = '',
  style = {},
  ...rest
}) {
  const accents = {
    gold: 'var(--gold-bright)',
    teal: 'var(--teal-bright)',
    blue: 'var(--blue-bright)',
    violet: 'var(--violet-bright)',
    emerald: 'var(--emerald-bright)',
    white: 'var(--ink-100)'
  };
  const c = accents[accent] || accents.gold;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className,
    style: {
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 'clamp(28px, 4vw, 40px)',
      lineHeight: 1,
      color: 'var(--ink-100)',
      letterSpacing: '-0.02em'
    }
  }, value, unit && /*#__PURE__*/React.createElement("span", {
    style: {
      color: c
    }
  }, unit)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '8px',
      fontFamily: 'var(--font-display)',
      fontSize: '11px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--text-faint)'
    }
  }, label));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Stat.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Toast — a glass notification card. Use standalone or driven by your own
 * stack. The left border + icon tint carry the status meaning.
 */
function Toast({
  status = 'gold',
  // 'success' | 'error' | 'info' | 'gold'
  title,
  message = null,
  icon = null,
  onClose = null,
  className = '',
  style = {},
  ...rest
}) {
  const borders = {
    success: 'rgba(52,211,153,0.45)',
    error: 'rgba(239,68,68,0.45)',
    info: 'rgba(74,146,255,0.45)',
    gold: 'rgba(232,160,32,0.55)'
  };
  const iconColors = {
    success: 'var(--success)',
    error: 'var(--error)',
    info: 'var(--info)',
    gold: 'var(--gold-bright)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className,
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      padding: '16px 18px',
      minWidth: '300px',
      maxWidth: '380px',
      borderRadius: '14px',
      background: 'rgba(4,15,35,0.97)',
      border: `1.5px solid ${borders[status] || borders.gold}`,
      boxShadow: 'var(--shadow-lg)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: iconColors[status],
      display: 'inline-flex',
      marginTop: '1px',
      flexShrink: 0
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontWeight: 700,
      fontSize: '14px',
      color: 'var(--ink-100)',
      marginBottom: message ? '4px' : 0
    }
  }, title), message && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '13px',
      color: 'var(--text-muted)',
      lineHeight: 1.5
    }
  }, message)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Dismiss",
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: 'var(--text-faint)',
      fontSize: '18px',
      lineHeight: 1,
      padding: 0,
      marginLeft: '4px',
      flexShrink: 0
    }
  }, "\xD7"));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — dark glass text field. Renders a single-line input or a textarea.
 * Focus lights an electric-blue ring (the platform/tech accent).
 */
function Input({
  label = null,
  type = 'text',
  textarea = false,
  rows = 4,
  icon = null,
  hint = null,
  error = null,
  id,
  className = '',
  style = {},
  ...rest
}) {
  const inputId = id || (label ? `f-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const [focused, setFocused] = React.useState(false);
  const fieldStyle = {
    width: '100%',
    padding: icon ? '13px 16px 13px 42px' : '13px 16px',
    background: 'var(--glass-2)',
    border: `1.5px solid ${error ? 'var(--error)' : focused ? 'var(--blue)' : 'var(--hairline)'}`,
    borderRadius: 'var(--radius-sm)',
    fontFamily: 'var(--font-body)',
    fontSize: '15px',
    color: 'var(--ink-100)',
    outline: 'none',
    boxShadow: focused && !error ? '0 0 0 3px rgba(27,110,243,0.12)' : 'none',
    transition: 'border-color var(--dur), box-shadow var(--dur)',
    resize: textarea ? 'vertical' : undefined,
    minHeight: textarea ? `${rows * 26}px` : undefined,
    ...style
  };
  const common = {
    id: inputId,
    style: fieldStyle,
    onFocus: e => {
      setFocused(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocused(false);
      rest.onBlur && rest.onBlur(e);
    },
    ...rest
  };
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: '100%'
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      display: 'block',
      marginBottom: '7px',
      fontFamily: 'var(--font-heading)',
      fontSize: '12px',
      fontWeight: 700,
      letterSpacing: '0.04em',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: '14px',
      top: '14px',
      color: 'var(--text-faint)',
      display: 'inline-flex',
      pointerEvents: 'none'
    }
  }, icon), textarea ? /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows
  }, common)) : /*#__PURE__*/React.createElement("input", _extends({
    type: type
  }, common))), (hint || error) && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '7px 0 0',
      fontSize: '12px',
      color: error ? 'var(--error)' : 'var(--text-faint)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Select — dark glass dropdown with a custom chevron, matched to Input.
 */
function Select({
  label = null,
  options = [],
  placeholder = null,
  id,
  className = '',
  style = {},
  ...rest
}) {
  const selectId = id || (label ? `s-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const [focused, setFocused] = React.useState(false);
  const chevron = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23ffffff66' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")";
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: '100%'
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selectId,
    style: {
      display: 'block',
      marginBottom: '7px',
      fontFamily: 'var(--font-heading)',
      fontSize: '12px',
      fontWeight: 700,
      letterSpacing: '0.04em',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("select", _extends({
    id: selectId,
    onFocus: e => {
      setFocused(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocused(false);
      rest.onBlur && rest.onBlur(e);
    },
    style: {
      width: '100%',
      padding: '13px 44px 13px 16px',
      background: 'var(--glass-2)',
      backgroundImage: chevron,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 14px center',
      border: `1.5px solid ${focused ? 'var(--blue)' : 'var(--hairline)'}`,
      borderRadius: 'var(--radius-sm)',
      fontFamily: 'var(--font-body)',
      fontSize: '15px',
      color: 'var(--ink-100)',
      outline: 'none',
      appearance: 'none',
      WebkitAppearance: 'none',
      cursor: 'pointer',
      boxShadow: focused ? '0 0 0 3px rgba(27,110,243,0.12)' : 'none',
      transition: 'border-color var(--dur), box-shadow var(--dur)',
      ...style
    }
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), options.map(o => {
    const value = typeof o === 'string' ? o : o.value;
    const text = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: value,
      value: value,
      style: {
        background: 'var(--navy)',
        color: '#fff'
      }
    }, text);
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/app.jsx
try { (() => {
// ============================================================
// AI GLOBAL SOLUTION — UI KIT APP (router + toast host)
// ============================================================
function App() {
  const [page, setPage] = React.useState('home');
  const [toasts, setToasts] = React.useState([]);
  const scrollRef = React.useRef(null);
  const pushToast = t => {
    const id = Date.now();
    setToasts(ts => [...ts, {
      ...t,
      id
    }]);
    setTimeout(() => setToasts(ts => ts.filter(x => x.id !== id)), 4500);
  };

  // Re-render Lucide icons + scroll to top on page change
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
    if (scrollRef.current) scrollRef.current.scrollTo({
      top: 0,
      behavior: 'auto'
    });
  }, [page]);
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  const go = p => setPage(p);
  return /*#__PURE__*/React.createElement("div", {
    id: "kit-scroll",
    ref: scrollRef,
    style: {
      height: '100vh',
      overflowY: 'auto',
      overflowX: 'hidden',
      background: 'var(--bg-page)'
    }
  }, /*#__PURE__*/React.createElement(Nav, {
    page: page,
    setPage: go
  }), page === 'home' && /*#__PURE__*/React.createElement(Home, {
    setPage: go
  }), page === 'programs' && /*#__PURE__*/React.createElement(Programs, {
    setPage: go
  }), page === 'network' && /*#__PURE__*/React.createElement(Network, {
    setPage: go
  }), page === 'contact' && /*#__PURE__*/React.createElement(Contact, {
    pushToast: pushToast
  }), /*#__PURE__*/React.createElement(Footer, {
    setPage: go
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 24,
      right: 24,
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, toasts.map(t => {
    const border = {
      success: 'rgba(52,211,153,0.45)',
      error: 'rgba(239,68,68,0.45)',
      info: 'rgba(74,146,255,0.45)',
      gold: 'rgba(232,160,32,0.55)'
    }[t.status || 'gold'];
    const iconColor = {
      success: 'var(--success)',
      error: 'var(--error)',
      info: 'var(--info)',
      gold: 'var(--gold-bright)'
    }[t.status || 'gold'];
    const iconName = {
      success: 'check-circle',
      error: 'alert-circle',
      info: 'info',
      gold: 'sparkles'
    }[t.status || 'gold'];
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        padding: '16px 18px',
        minWidth: 300,
        maxWidth: 380,
        borderRadius: 14,
        background: 'rgba(4,15,35,0.97)',
        border: `1.5px solid ${border}`,
        boxShadow: 'var(--shadow-lg)',
        backdropFilter: 'blur(12px)',
        animation: 'aigsToastIn .3s ease'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: iconName,
      size: 20,
      color: iconColor,
      style: {
        marginTop: 1,
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontWeight: 700,
        fontSize: 14,
        color: '#fff',
        marginBottom: t.message ? 4 : 0
      }
    }, t.title), t.message && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'var(--text-muted)',
        lineHeight: 1.5
      }
    }, t.message)), /*#__PURE__*/React.createElement("button", {
      onClick: () => setToasts(ts => ts.filter(x => x.id !== t.id)),
      style: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: 'var(--text-faint)',
        fontSize: 18,
        lineHeight: 1,
        padding: 0,
        flexShrink: 0
      }
    }, "\xD7"));
  })));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/chrome.jsx
try { (() => {
// ============================================================
// AI GLOBAL SOLUTION — UI KIT CHROME (Nav + Footer)
// ============================================================
function BrandMark({
  size = 42
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: 11,
      overflow: 'hidden',
      flexShrink: 0,
      boxShadow: '0 4px 16px rgba(27,110,243,0.35)',
      border: '1px solid rgba(255,255,255,0.12)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/aigs-header-logo.jpeg",
    alt: "AI Global Solution",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }));
}
function Nav({
  page,
  setPage
}) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const el = document.querySelector('#kit-scroll');
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > 40);
    el.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);
  const links = [['home', 'Home'], ['programs', 'Programs'], ['network', 'Our Network'], ['contact', 'Contact']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 500
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(90deg, rgba(10,22,44,0.98), rgba(14,28,54,0.98))',
      borderBottom: '1px solid rgba(201,149,26,0.28)',
      padding: '9px 0',
      textAlign: 'center',
      maxHeight: scrolled ? 0 : 40,
      overflow: 'hidden',
      transition: 'max-height var(--dur-slow) var(--ease-soft), padding var(--dur-slow)',
      paddingTop: scrolled ? 0 : 9,
      paddingBottom: scrolled ? 0 : 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12.5,
      color: 'var(--ink-55)'
    }
  }, "Powered by ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      color: 'var(--gold-bright)',
      letterSpacing: '0.02em'
    }
  }, "edureka!"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: scrolled ? 'rgba(6,15,30,0.92)' : 'rgba(6,15,30,0.75)',
      backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      borderBottom: '1px solid var(--hairline)',
      transition: 'background var(--dur-slow)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      height: 68,
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => setPage('home'),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      cursor: 'pointer',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(BrandMark, null), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.15
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 13,
      fontWeight: 700,
      color: '#fff',
      letterSpacing: '0.03em'
    }
  }, "AI GLOBAL SOLUTION"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 9,
      letterSpacing: '0.14em',
      color: 'var(--gold-bright)',
      textTransform: 'uppercase'
    }
  }, "Economic Empowerment \xB7 AI"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      flex: 1,
      justifyContent: 'center'
    },
    className: "kit-navlinks"
  }, links.map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    onClick: () => setPage(id),
    style: {
      padding: '8px 16px',
      borderRadius: 999,
      background: page === id ? 'var(--gold-100)' : 'transparent',
      border: `1px solid ${page === id ? 'var(--gold-200)' : 'transparent'}`,
      cursor: 'pointer',
      fontFamily: 'var(--font-heading)',
      fontSize: 13,
      fontWeight: 600,
      color: page === id ? 'var(--gold-bright)' : 'var(--ink-75)',
      transition: 'all var(--dur)',
      whiteSpace: 'nowrap'
    }
  }, label))), /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "primary",
    icon: "rocket",
    onClick: () => setPage('contact')
  }, "Enroll Now")))));
}
function Footer({
  setPage
}) {
  const cols = [['Explore', ['About Us', 'Programs', 'Certification', 'Our Network', 'Impact']], ['Initiatives', ['YARI · Youth', 'AARI · Adults', '16-Week Bootcamp', 'Corporate Training']]];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--navy-abyss)',
      borderTop: '1px solid var(--hairline)',
      padding: '56px 0 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1.3fr',
      gap: 40,
      marginBottom: 48
    },
    className: "kit-footgrid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(BrandMark, {
    size: 44
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'var(--ink-40)',
      maxWidth: 280,
      margin: '16px 0 18px',
      lineHeight: 1.7
    }
  }, "Advancing economic empowerment through AI workforce development \u2014 across five states, powered by Edureka."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, ['facebook', 'linkedin', 'twitter', 'instagram'].map(s => /*#__PURE__*/React.createElement("span", {
    key: s,
    style: {
      width: 34,
      height: 34,
      borderRadius: 9,
      background: 'var(--glass-2)',
      border: '1px solid var(--hairline)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s,
    size: 15,
    color: "var(--ink-55)"
  }))))), cols.map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("h5", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 11,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      color: 'var(--ink-40)',
      margin: '0 0 18px'
    }
  }, h), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, items.map(i => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      fontSize: 13.5,
      color: 'var(--ink-55)',
      cursor: 'pointer'
    }
  }, i))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 11,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      color: 'var(--ink-40)',
      margin: '0 0 18px'
    }
  }, "Contact"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 9,
      alignItems: 'center',
      fontSize: 13.5,
      color: 'var(--ink-55)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 14,
    color: "var(--gold-bright)"
  }), "214-557-4982"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 9,
      alignItems: 'center',
      fontSize: 13.5,
      color: 'var(--ink-55)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mail",
    size: 14,
    color: "var(--gold-bright)"
  }), "info@aiglobalsolution.org"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 9,
      alignItems: 'center',
      fontSize: 13.5,
      color: 'var(--ink-55)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 14,
    color: "var(--gold-bright)"
  }), "TX \xB7 VA \xB7 MI \xB7 GA \xB7 CA")), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "outline",
    block: true,
    onClick: () => setPage('contact')
  }, "Book a Discovery Call"))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--hairline-soft)',
      paddingTop: 24,
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--ink-25)'
    }
  }, "\xA9 2026 AI Global Solution, LLC \xB7 In partnership with Edureka"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--ink-25)',
      cursor: 'pointer'
    }
  }, "Privacy Policy"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--ink-25)',
      cursor: 'pointer'
    }
  }, "Terms of Service")))));
}
Object.assign(window, {
  Nav,
  Footer,
  BrandMark
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/contact.jsx
try { (() => {
// ============================================================
// AI GLOBAL SOLUTION — CONTACT SCREEN
// ============================================================
function Contact({
  pushToast
}) {
  const [role, setRole] = React.useState('Participant — enroll in a cohort');
  const options = [['message-circle', 'gold', 'General Inquiry', 'Questions about programs, schedule or eligibility.'], ['handshake', 'teal', 'Partner With Us', 'Workforce boards, employers and community orgs.'], ['graduation-cap', 'violet', 'Enroll a Participant', 'YARI, AARI or the 16-week bootcamp.'], ['award', 'blue', 'Individual Certification', 'Stand-alone Edureka certification tracks.']];
  const colorVar = {
    gold: 'var(--gold-bright)',
    teal: 'var(--teal-bright)',
    violet: 'var(--violet-bright)',
    blue: 'var(--blue-soft)'
  };
  const submit = e => {
    e.preventDefault();
    pushToast({
      status: 'success',
      title: 'Inquiry received',
      message: "Thanks — our team will reach out within 2 business days."
    });
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(PageHero, {
    tone: "gold",
    tag: "Contact",
    title: "Let's build a",
    highlight: "pathway together",
    sub: "Tell us who you are and what you're trying to do \u2014 we'll route you to the right person on the team."
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 0 var(--section-y)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 16,
      marginBottom: 40
    },
    className: "kit-contactopts"
  }, options.map(([icon, tone, title, desc]) => /*#__PURE__*/React.createElement(Card, {
    key: title,
    padding: 26,
    hover: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      background: 'var(--glass-3)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 22,
    color: colorVar[tone]
  })), /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: '0 0 6px',
      fontSize: 16
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 13,
      color: 'var(--text-muted)',
      lineHeight: 1.6
    }
  }, desc)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 28,
      alignItems: 'start'
    },
    className: "kit-contactgrid"
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 36,
    hover: false
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: '0 0 6px',
      fontSize: 22
    }
  }, "Send us a message"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 26px',
      fontSize: 14,
      color: 'var(--text-muted)'
    }
  }, "We respond within two business days."), /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Full name",
    placeholder: "Jane Doe"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Work email",
    type: "email",
    placeholder: "you@org.com"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "I am a\u2026",
    options: ['Participant — enroll in a cohort', 'Workforce Partner', 'Employer / Hiring Partner', 'Nonprofit / Faith-based', 'Press / Other'],
    value: role,
    onChange: e => setRole(e.target.value)
  }), /*#__PURE__*/React.createElement(Field, {
    label: "How can we help?",
    textarea: true,
    rows: 4,
    placeholder: "Tell us about your cohort, organization or goals\u2026"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    iconRight: "send"
  }, "Send Inquiry")))), /*#__PURE__*/React.createElement(Card, {
    padding: 36,
    hover: false,
    style: {
      background: 'var(--navy)'
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: '0 0 20px',
      fontSize: 16
    }
  }, "Reach the team directly"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, [['phone', 'Call us', '214-557-4982'], ['mail', 'General', 'info@aiglobalsolution.org'], ['handshake', 'Partnerships', 'krahmaan@aiglobalsolution.org'], ['map-pin', 'Operating in', 'TX · VA · MI · GA · CA']].map(([icon, label, val]) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 10,
      background: 'var(--gold-100)',
      border: '1px solid var(--gold-200)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 17,
    color: "var(--gold-bright)"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 10,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--ink-40)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      color: 'var(--ink-90)',
      marginTop: 2
    }
  }, val))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 26,
      paddingTop: 22,
      borderTop: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    block: true,
    icon: "calendar"
  }, "Book a Discovery Call")))))));
}
Object.assign(window, {
  Contact
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/home.jsx
try { (() => {
// ============================================================
// AI GLOBAL SOLUTION — HOME SCREEN
// ============================================================
function HoloPanel() {
  const certs = [['ci-ibm', 'IBM', 'IBM AI Engineering', 'Professional Certificate', 'var(--blue)'], ['ci-gg', 'G', 'Google Data Analytics', 'Career Certificate', 'var(--emerald)'], ['ci-gen', 'AI', 'Generative AI Mastery', 'Edureka-powered', 'var(--violet)'], ['ci-agt', 'AG', 'Agentic AI Systems', 'Advanced track', 'var(--gold)']];
  return /*#__PURE__*/React.createElement("div", {
    className: "grad-border",
    style: {
      background: 'var(--glass-2)',
      border: '1px solid var(--hairline)',
      borderRadius: 'var(--radius-xl)',
      padding: 32,
      position: 'relative',
      overflow: 'hidden',
      backdropFilter: 'blur(8px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--ink-55)',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      paddingBottom: 16,
      marginBottom: 8,
      borderBottom: '1px solid var(--hairline)'
    }
  }, "Stackable Certifications"), certs.map(([cls, abbr, name, sub, color]) => /*#__PURE__*/React.createElement("div", {
    key: name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '14px 0',
      borderBottom: '1px solid var(--hairline-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 11,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-display)',
      fontSize: 13,
      fontWeight: 800,
      color: '#fff',
      background: color,
      boxShadow: `0 6px 18px ${color}55`
    }
  }, abbr), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 700,
      color: '#fff',
      fontFamily: 'var(--font-heading)'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--ink-40)'
    }
  }, sub)), /*#__PURE__*/React.createElement(Icon, {
    name: "check-circle",
    size: 18,
    color: color
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '14px 16px',
      borderRadius: 12,
      background: 'var(--gold-100)',
      border: '1px solid var(--gold-200)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield-check",
    size: 18,
    color: "var(--gold-bright)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--ink-90)'
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--gold-bright)'
    }
  }, "WIOA-eligible"), " \xB7 90-day employment follow-up included")));
}
function Services() {
  const services = [['graduation-cap', 'gold', 'AI Workforce Training', 'Cohort-based, instructor-led AI training for youth, adults and professionals — with Edureka certifications and wraparound services.', '01'], ['code-2', 'blue', 'Web Development', 'From landing pages to production platforms — HTML/CSS/JS through Next.js, TypeScript, Supabase and Stripe.', '02'], ['smartphone', 'violet', 'App Development', 'End-to-end product delivery with AI-integrated tooling, dashboards, portals and intelligent intake systems.', '03'], ['megaphone', 'emerald', 'Digital Marketing', 'Content strategy, brand and growth campaigns that move workforce partners and learners to action.', '04']];
  const colorVar = {
    gold: 'var(--gold-bright)',
    blue: 'var(--blue-soft)',
    violet: 'var(--violet-soft)',
    emerald: 'var(--emerald-soft)'
  };
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: 'var(--section-y) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "gold",
    style: {
      marginBottom: 16
    }
  }, "What We Do"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0
    }
  }, "Four services. ", /*#__PURE__*/React.createElement("span", {
    className: "t-grad-gold"
  }, "One mission.")), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 620,
      margin: '14px auto 0',
      color: 'var(--text-muted)'
    }
  }, "A vertically integrated platform \u2014 we train the talent and build the technology that moves communities forward.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 20
    },
    className: "kit-services"
  }, services.map(([icon, accent, title, desc, num]) => /*#__PURE__*/React.createElement(Card, {
    key: title,
    accent: accent,
    padding: 28
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 14,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--glass-3)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 26,
    color: colorVar[accent]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 20
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 22,
      color: 'var(--hairline)'
    }
  }, num)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '8px 0 0',
      fontSize: 14,
      color: 'var(--text-muted)',
      lineHeight: 1.7
    }
  }, desc))))))));
}
function Initiatives({
  setPage
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: 'var(--section-y) 0',
      background: 'var(--navy-2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "teal",
    style: {
      marginBottom: 16
    }
  }, "Our Initiatives"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0
    }
  }, "Two pathways into the AI economy")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 24
    },
    className: "kit-inits"
  }, [{
    tone: 'teal',
    tag: 'YARI',
    logo: '../../assets/yari-logo.jpeg',
    title: 'Youth Advancement',
    sub: 'Ages 14–21 · Reinvestment Initiative',
    glow: 'rgba(0,201,167,0.14)',
    pts: ['School & community cohorts', 'Mentorship + paid project work', 'Stackable Edureka certifications']
  }, {
    tone: 'violet',
    tag: 'AARI',
    logo: '../../assets/aari-logo.jpeg',
    white: true,
    title: 'Adult Reinvestment',
    sub: 'Adults 18+ · Career re-entry',
    glow: 'rgba(124,58,237,0.16)',
    pts: ['Career-change & upskilling tracks', 'WIOA-funded cohort options', 'Employer placement partnerships']
  }].map(it => /*#__PURE__*/React.createElement(Card, {
    key: it.tag,
    accent: it.tone,
    padding: 0,
    hover: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 36,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      width: 280,
      height: 280,
      borderRadius: '50%',
      filter: 'blur(80px)',
      background: it.glow,
      right: -90,
      top: -90,
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 14,
      overflow: 'hidden',
      flexShrink: 0,
      background: it.white ? '#fff' : 'transparent',
      padding: it.white ? 6 : 0,
      border: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: it.logo,
    alt: it.tag,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Tag, {
    tone: it.tone,
    dot: false,
    style: {
      marginBottom: 6
    }
  }, it.tag), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 24
    }
  }, it.title))), /*#__PURE__*/React.createElement("p", {
    style: {
      position: 'relative',
      margin: '0 0 20px',
      color: 'var(--text-muted)',
      fontSize: 14.5
    }
  }, it.sub), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      marginBottom: 24
    }
  }, it.pts.map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16,
    color: it.tone === 'teal' ? 'var(--teal-bright)' : 'var(--violet-bright)',
    style: {
      marginTop: 2
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--ink-75)'
    }
  }, p)))), /*#__PURE__*/React.createElement(Button, {
    variant: it.tone,
    size: "sm",
    iconRight: "arrow-right",
    onClick: () => setPage('programs')
  }, "Explore ", it.tag)))))));
}
function Home({
  setPage
}) {
  const stats = [['5', '', 'States Served', 'gold'], ['2,400', '+', 'Learners Trained', 'teal'], ['92', '%', 'Completion Rate', 'emerald'], ['16', 'wk', 'Bootcamp', 'blue']];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--wash-hero)',
      padding: 'clamp(48px,7vw,84px) 0 clamp(56px,8vw,88px)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.05fr 0.95fr',
      gap: 56,
      alignItems: 'center'
    },
    className: "kit-hero"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Tag, {
    tone: "teal",
    style: {
      marginBottom: 22
    }
  }, "Economic Empowerment Through AI"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '0 0 18px',
      fontSize: 'clamp(36px,5vw,60px)'
    }
  }, "Build the AI workforce ", /*#__PURE__*/React.createElement("span", {
    className: "t-grad-gold"
  }, "of tomorrow")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      color: 'var(--ink-75)',
      lineHeight: 1.7,
      maxWidth: 520,
      margin: '0 0 28px'
    }
  }, "AI Global Solution trains youth, adults and professionals \u2014 and builds the technology that puts them to work. Certified by Edureka. Delivered across five states."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap',
      marginBottom: 44
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    icon: "rocket",
    onClick: () => setPage('contact')
  }, "Enroll Now"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "lg",
    icon: "handshake",
    onClick: () => setPage('network')
  }, "Become a Partner")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 1,
      border: '1px solid var(--hairline)',
      borderRadius: 16,
      overflow: 'hidden',
      background: 'var(--glass-2)'
    }
  }, stats.map(([v, u, l, a]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: 'var(--glass-1)',
      padding: '18px 14px'
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: v,
    unit: u,
    label: l,
    accent: a
  }))))), /*#__PURE__*/React.createElement(HoloPanel, null)))), /*#__PURE__*/React.createElement(Services, null), /*#__PURE__*/React.createElement(Initiatives, {
    setPage: setPage
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '88px 0',
      background: 'radial-gradient(ellipse 100% 100% at 50% 50%, rgba(27,110,243,0.16), transparent 60%), var(--navy-deep)',
      textAlign: 'center',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 720,
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '0 0 16px'
    }
  }, "Ready to transform ", /*#__PURE__*/React.createElement("span", {
    className: "t-grad-gold"
  }, "workforce development?")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: 'var(--text-muted)',
      margin: '0 auto 36px',
      maxWidth: 540
    }
  }, "Whether you're a workforce partner, nonprofit, or an aspiring AI professional \u2014 we have a pathway for you."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      justifyContent: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: () => setPage('network')
  }, "Partner With Us"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "lg",
    onClick: () => setPage('contact')
  }, "Enroll in a Cohort")))));
}
Object.assign(window, {
  Home
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/network.jsx
try { (() => {
// ============================================================
// AI GLOBAL SOLUTION — OUR NETWORK SCREEN
// ============================================================
function Network({
  setPage
}) {
  const partners = [{
    name: 'North Texas Workforce Board',
    type: 'Workforce Partner',
    status: 'Active',
    tone: 'success',
    pts: ['Funds cohorts across the DFW metro', 'WIOA participant referrals']
  }, {
    name: 'Edureka',
    type: 'Certification Partner',
    status: 'Active',
    tone: 'success',
    pts: ['Industry-recognized AI certifications', 'Curriculum & instructor platform']
  }, {
    name: 'Faith & Community Coalition',
    type: 'Community Partner',
    status: 'Pipeline',
    tone: 'gold',
    pts: ['Youth recruitment for YARI cohorts', 'Local outreach across 3 states']
  }, {
    name: 'Regional Employer Alliance',
    type: 'Hiring Partner',
    status: 'Applied',
    tone: 'violet',
    pts: ['Apprenticeship & placement pipeline', 'Capstone project sponsorship']
  }];
  const statusTone = {
    Active: 'success',
    Pipeline: 'gold',
    Applied: 'violet'
  };
  const states = [['Texas', 'TX'], ['Virginia', 'VA'], ['Michigan', 'MI'], ['Georgia', 'GA'], ['California', 'CA']];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(PageHero, {
    tone: "teal",
    tag: "Our Network",
    title: "One ecosystem.",
    highlight: "Infinite impact.",
    sub: "Workforce boards, employers, community organizations and certification partners \u2014 connected through a single mission to build the AI workforce of tomorrow."
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 0 var(--section-y)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5,1fr)',
      gap: 16
    },
    className: "kit-states"
  }, states.map(([name, abbr]) => /*#__PURE__*/React.createElement("div", {
    key: abbr,
    style: {
      borderRadius: 16,
      padding: '22px 16px',
      background: 'var(--glass-1)',
      border: '1px solid var(--hairline)',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 3,
      background: 'var(--grad-brand)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 30,
      color: '#fff',
      letterSpacing: '0.02em'
    }
  }, abbr), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--ink-40)',
      marginTop: 4
    }
  }, name)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: 'var(--section-y) 0',
      background: 'var(--navy-2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 44
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "violet",
    style: {
      marginBottom: 16
    }
  }, "Partners & Participants"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0
    }
  }, "Who we build with")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,1fr)',
      gap: 20
    },
    className: "kit-partners"
  }, partners.map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.name,
    padding: 30,
    hover: true
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 3,
      background: p.tone === 'success' ? 'linear-gradient(90deg,var(--gold),var(--emerald-bright))' : p.tone === 'gold' ? 'linear-gradient(90deg,var(--gold),#FF8C28)' : 'linear-gradient(90deg,var(--violet),var(--violet-bright))'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 800,
      color: '#fff',
      fontFamily: 'var(--font-heading)',
      marginBottom: 4
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 10.5,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      color: 'var(--gold-bright)'
    }
  }, p.type)), /*#__PURE__*/React.createElement(Badge, {
    tone: statusTone[p.status],
    variant: "soft",
    dot: true
  }, p.status)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginTop: 14
    }
  }, p.pts.map(pt => /*#__PURE__*/React.createElement("div", {
    key: pt,
    style: {
      display: 'flex',
      gap: 9,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "diamond",
    size: 9,
    color: "var(--gold-bright)",
    style: {
      marginTop: 5,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      color: 'var(--ink-75)'
    }
  }, pt))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    icon: "handshake",
    onClick: () => setPage('contact')
  }, "Become a Workforce Partner")))));
}
Object.assign(window, {
  Network
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/network.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/primitives.jsx
try { (() => {
// ============================================================
// AI GLOBAL SOLUTION — UI KIT PRIMITIVES
// Cosmetic, self-contained recreations of the design-system
// components, wired with Lucide icons. Exported to window so
// the screen scripts can share them.
// ============================================================
const {
  useState
} = React;
function Icon({
  name,
  size = 18,
  color,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("i", {
    "data-lucide": name,
    style: {
      width: size,
      height: size,
      color,
      display: 'inline-flex',
      ...style
    }
  });
}
function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  block,
  disabled,
  href,
  onClick,
  style = {},
  children
}) {
  const sizes = {
    sm: {
      padding: '8px 16px',
      fontSize: 12,
      radius: 'var(--radius-xs)',
      gap: 6
    },
    md: {
      padding: '13px 26px',
      fontSize: 14,
      radius: 'var(--radius)',
      gap: 8
    },
    lg: {
      padding: '16px 34px',
      fontSize: 16,
      radius: 'var(--radius)',
      gap: 10
    }
  }[size];
  const variants = {
    primary: {
      background: 'var(--grad-brand)',
      color: 'var(--navy-deep)',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-gold)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--gold)',
      border: '2px solid var(--gold)'
    },
    ghost: {
      background: 'var(--glass-2)',
      color: 'var(--ink-90)',
      border: '1px solid var(--hairline)'
    },
    teal: {
      background: 'var(--teal)',
      color: 'var(--navy-deep)',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-teal)'
    },
    blue: {
      background: 'var(--blue)',
      color: '#fff',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-blue)'
    },
    violet: {
      background: 'var(--violet)',
      color: '#fff',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-violet)'
    }
  }[variant];
  const base = {
    display: block ? 'flex' : 'inline-flex',
    width: block ? '100%' : 'auto',
    alignItems: 'center',
    justifyContent: 'center',
    gap: sizes.gap,
    fontFamily: 'var(--font-heading)',
    fontWeight: 700,
    fontSize: sizes.fontSize,
    lineHeight: 1,
    padding: sizes.padding,
    borderRadius: sizes.radius,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    transition: 'transform var(--dur) var(--ease-out), box-shadow var(--dur)',
    ...variants,
    ...style
  };
  const enter = e => {
    if (disabled) return;
    e.currentTarget.style.transform = 'translateY(-2px)';
    if (variant === 'outline') {
      e.currentTarget.style.background = 'var(--gold)';
      e.currentTarget.style.color = 'var(--navy-deep)';
    }
  };
  const leave = e => {
    e.currentTarget.style.transform = 'translateY(0)';
    if (variant === 'outline') {
      e.currentTarget.style.background = 'transparent';
      e.currentTarget.style.color = 'var(--gold)';
    }
  };
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: sizes.fontSize + 2
  }), children, iconRight && /*#__PURE__*/React.createElement(Icon, {
    name: iconRight,
    size: sizes.fontSize + 2
  }));
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, {
    href: href,
    onClick: onClick,
    disabled: disabled,
    style: base,
    onMouseEnter: enter,
    onMouseLeave: leave
  }, inner);
}
function Tag({
  tone = 'gold',
  dot = true,
  icon,
  style = {},
  children
}) {
  const tones = {
    gold: ['var(--gold-bright)', 'var(--gold-100)', 'var(--gold-200)'],
    teal: ['var(--teal-bright)', 'var(--teal-100)', 'var(--teal-200)'],
    blue: ['var(--blue-soft)', 'var(--blue-100)', 'var(--blue-200)'],
    violet: ['var(--violet-soft)', 'var(--violet-100)', 'var(--violet-200)'],
    emerald: ['var(--emerald-soft)', 'var(--emerald-100)', 'rgba(5,150,105,0.28)'],
    neutral: ['var(--ink-55)', 'var(--glass-2)', 'var(--hairline)']
  }[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      padding: '5px 14px',
      borderRadius: 999,
      fontFamily: 'var(--font-display)',
      fontSize: 10.5,
      fontWeight: 700,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: tones[0],
      background: tones[1],
      border: `1px solid ${tones[2]}`,
      whiteSpace: 'nowrap',
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor',
      boxShadow: '0 0 6px currentColor',
      animation: 'aigsPulse 2s ease infinite'
    }
  }), icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 12
  }), children);
}
function Badge({
  tone = 'gold',
  variant = 'soft',
  dot,
  style = {},
  children
}) {
  const pal = {
    gold: ['var(--gold)', 'var(--navy-deep)', 'var(--gold-bright)', 'var(--gold-100)', 'var(--gold-200)'],
    teal: ['var(--teal)', 'var(--navy-deep)', 'var(--teal-bright)', 'var(--teal-100)', 'var(--teal-200)'],
    blue: ['var(--blue)', '#fff', 'var(--blue-soft)', 'var(--blue-100)', 'var(--blue-200)'],
    violet: ['var(--violet)', '#fff', 'var(--violet-soft)', 'var(--violet-100)', 'var(--violet-200)'],
    emerald: ['var(--emerald)', '#fff', 'var(--emerald-soft)', 'var(--emerald-100)', 'rgba(5,150,105,0.28)'],
    success: ['var(--success)', 'var(--navy-deep)', '#6EE7B7', 'rgba(52,211,153,0.12)', 'rgba(52,211,153,0.25)'],
    neutral: ['var(--glass-3)', 'var(--ink-90)', 'var(--ink-55)', 'var(--glass-2)', 'var(--hairline)']
  }[tone];
  const solid = variant === 'solid';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 11px',
      borderRadius: 999,
      fontFamily: 'var(--font-display)',
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: solid ? pal[1] : pal[2],
      background: solid ? pal[0] : pal[3],
      border: `1px solid ${solid ? 'transparent' : pal[4]}`,
      whiteSpace: 'nowrap',
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: solid ? pal[1] : 'currentColor',
      boxShadow: solid ? 'none' : '0 0 6px currentColor'
    }
  }), children);
}
function Card({
  accent,
  glow,
  hover = true,
  padding = 32,
  style = {},
  className = '',
  onClick,
  children
}) {
  const accents = {
    gold: 'linear-gradient(90deg,var(--gold),var(--gold-bright))',
    teal: 'linear-gradient(90deg,var(--teal),var(--teal-bright))',
    blue: 'linear-gradient(90deg,var(--blue),var(--blue-bright))',
    violet: 'linear-gradient(90deg,var(--violet),var(--violet-bright))',
    emerald: 'linear-gradient(90deg,var(--emerald),var(--emerald-bright))'
  };
  const ring = {
    gold: 'rgba(232,160,32,0.12)',
    teal: 'rgba(0,201,167,0.15)',
    blue: 'rgba(27,110,243,0.15)',
    violet: 'rgba(124,58,237,0.15)',
    emerald: 'rgba(5,150,105,0.15)'
  };
  const enter = e => {
    if (!hover) return;
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.boxShadow = `0 20px 56px rgba(0,0,0,0.42), 0 0 0 1px ${accent ? ring[accent] : 'rgba(232,160,32,0.12)'}`;
    if (!accent) e.currentTarget.style.borderColor = 'var(--gold-200)';
  };
  const leave = e => {
    if (!hover) return;
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = 'none';
    e.currentTarget.style.borderColor = 'var(--border-card)';
  };
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    onClick: onClick,
    onMouseEnter: enter,
    onMouseLeave: leave,
    style: {
      position: 'relative',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-card)',
      borderRadius: 'var(--radius-lg)',
      padding,
      overflow: 'hidden',
      backdropFilter: 'blur(8px)',
      transition: 'transform var(--dur) var(--ease-out), box-shadow var(--dur), border-color var(--dur)',
      ...style
    }
  }, accent && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 3,
      background: accents[accent]
    }
  }), glow && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: 'radial-gradient(circle at 50% 0%, rgba(27,110,243,0.07), transparent 60%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, children));
}
function Stat({
  value,
  unit,
  label,
  accent = 'gold',
  align = 'left',
  style = {}
}) {
  const c = {
    gold: 'var(--gold-bright)',
    teal: 'var(--teal-bright)',
    blue: 'var(--blue-bright)',
    violet: 'var(--violet-bright)',
    emerald: 'var(--emerald-bright)',
    white: 'var(--ink-100)'
  }[accent];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: align,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 'clamp(28px,4vw,40px)',
      lineHeight: 1,
      color: 'var(--ink-100)',
      letterSpacing: '-0.02em'
    }
  }, value, unit && /*#__PURE__*/React.createElement("span", {
    style: {
      color: c
    }
  }, unit)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontFamily: 'var(--font-display)',
      fontSize: 11,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--text-faint)'
    }
  }, label));
}
function Field({
  label,
  type = 'text',
  textarea,
  rows = 4,
  placeholder,
  options,
  value,
  onChange,
  style = {}
}) {
  const [focused, setFocused] = useState(false);
  const fieldStyle = {
    width: '100%',
    padding: '13px 16px',
    background: 'var(--glass-2)',
    border: `1.5px solid ${focused ? 'var(--blue)' : 'var(--hairline)'}`,
    borderRadius: 'var(--radius-sm)',
    fontFamily: 'var(--font-body)',
    fontSize: 15,
    color: 'var(--ink-100)',
    outline: 'none',
    boxShadow: focused ? '0 0 0 3px rgba(27,110,243,0.12)' : 'none',
    transition: 'border-color var(--dur), box-shadow var(--dur)',
    ...style
  };
  const chev = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23ffffff66' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%'
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      marginBottom: 7,
      fontFamily: 'var(--font-heading)',
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '0.04em',
      color: 'var(--text-muted)'
    }
  }, label), options ? /*#__PURE__*/React.createElement("select", {
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      ...fieldStyle,
      appearance: 'none',
      cursor: 'pointer',
      backgroundImage: chev,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 14px center',
      paddingRight: 44
    }
  }, options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o,
    style: {
      background: 'var(--navy)',
      color: '#fff'
    }
  }, o))) : textarea ? /*#__PURE__*/React.createElement("textarea", {
    rows: rows,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      ...fieldStyle,
      resize: 'vertical'
    }
  }) : /*#__PURE__*/React.createElement("input", {
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: fieldStyle
  }));
}
Object.assign(window, {
  Icon,
  Button,
  Tag,
  Badge,
  Card,
  Stat,
  Field
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/primitives.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/programs.jsx
try { (() => {
// ============================================================
// AI GLOBAL SOLUTION — PROGRAMS SCREEN
// ============================================================
function PageHero({
  tone,
  tag,
  title,
  highlight,
  sub
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--wash-hero)',
      padding: 'clamp(56px,7vw,84px) 0 clamp(40px,5vw,60px)',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: tone,
    style: {
      marginBottom: 18
    }
  }, tag), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '0 0 16px'
    }
  }, title, " ", /*#__PURE__*/React.createElement("span", {
    className: `t-grad-${tone === 'teal' ? 'teal' : 'gold'}`
  }, highlight)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: 'var(--text-muted)',
      margin: 0,
      maxWidth: 620,
      marginLeft: 'auto',
      marginRight: 'auto'
    }
  }, sub)));
}
function Programs({
  setPage
}) {
  const phases = [['Weeks 1–4', 'Foundations', 'AI literacy, Python, data fundamentals and the prompt-to-build workflow.', 'blue'], ['Weeks 5–8', 'Applied AI', 'Machine learning, generative AI and hands-on tooling with real datasets.', 'teal'], ['Weeks 9–12', 'Specialization', 'Agentic systems, web/app delivery, or data — choose your track.', 'violet'], ['Weeks 13–16', 'Career Launch', 'Capstone, certification exams, portfolio and 90-day placement support.', 'gold']];
  const tiers = [{
    tag: 'Foundation',
    price: '1,495',
    per: 'per learner · cohort',
    pts: ['8-week part-time track', 'IBM + Google certificates', 'Community mentorship', 'Career-readiness toolkit'],
    accent: 'teal'
  }, {
    tag: '16-Week Bootcamp',
    price: '3,900',
    per: 'per learner · cohort',
    pts: ['Full workforce-readiness program', 'All foundation benefits', 'Specialization track', 'Capstone + 90-day placement', 'WIOA-eligible'],
    accent: 'gold',
    featured: true
  }, {
    tag: "Master's Pathway",
    price: '6,400',
    per: 'cohort + university credit',
    pts: ['Bootcamp + advanced certs', 'Agentic AI systems track', 'University credit pathway', 'Employer-sponsored options'],
    accent: 'violet'
  }];
  const accentColor = a => ({
    teal: 'var(--teal-bright)',
    gold: 'var(--gold-bright)',
    violet: 'var(--violet-bright)',
    blue: 'var(--blue-bright)'
  })[a];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(PageHero, {
    tone: "gold",
    tag: "Programs & Curriculum",
    title: "A 16-week path to a",
    highlight: "certified AI career",
    sub: "Instructor-led cohorts that take learners from AI-curious to job-ready \u2014 with stackable, employer-recognized certifications at every step."
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: 'var(--section-y) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 20
    },
    className: "kit-phases"
  }, phases.map(([weeks, title, desc, accent], i) => /*#__PURE__*/React.createElement(Card, {
    key: title,
    accent: accent,
    padding: 26
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: 'var(--glass-3)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 18,
      color: accentColor(accent),
      marginBottom: 16
    }
  }, i + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 10.5,
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: accentColor(accent),
      marginBottom: 6
    }
  }, weeks), /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: '0 0 8px',
      fontSize: 17
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 13.5,
      color: 'var(--text-muted)',
      lineHeight: 1.65
    }
  }, desc)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 0 var(--section-y)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 44
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "gold",
    style: {
      marginBottom: 16
    }
  }, "Investment"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0
    }
  }, "Cohort pricing"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)',
      margin: '12px auto 0',
      maxWidth: 540
    }
  }, "Many learners attend at no out-of-pocket cost through WIOA and workforce-partner funding.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24,
      alignItems: 'start'
    },
    className: "kit-pricing"
  }, tiers.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.tag,
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-xl)',
      padding: 36,
      background: 'var(--glass-2)',
      border: t.featured ? '1.5px solid var(--gold-200)' : '1px solid var(--hairline)',
      boxShadow: t.featured ? '0 0 0 4px rgba(232,160,32,0.06)' : 'none',
      marginTop: t.featured ? -8 : 0
    }
  }, t.featured && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -13,
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'var(--grad-brand)',
      color: 'var(--navy-deep)',
      fontFamily: 'var(--font-display)',
      fontSize: 10,
      fontWeight: 800,
      padding: '5px 16px',
      borderRadius: 999,
      letterSpacing: '0.06em',
      whiteSpace: 'nowrap'
    }
  }, "MOST POPULAR"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 10.5,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--ink-40)',
      marginBottom: 14
    }
  }, t.tag), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 46,
      fontWeight: 900,
      color: '#fff',
      letterSpacing: '-0.03em',
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      verticalAlign: 'super',
      color: accentColor(t.accent)
    }
  }, "$"), t.price), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--ink-40)',
      margin: '6px 0 26px'
    }
  }, t.per), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 11,
      marginBottom: 30
    }
  }, t.pts.map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16,
    color: accentColor(t.accent),
    style: {
      marginTop: 2,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--ink-75)'
    }
  }, p)))), /*#__PURE__*/React.createElement(Button, {
    variant: t.featured ? 'primary' : 'ghost',
    block: true,
    onClick: () => setPage('contact')
  }, "Apply for this track")))))));
}
Object.assign(window, {
  Programs,
  PageHero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/programs.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

})();
