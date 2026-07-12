/* @ds-bundle: {"format":4,"namespace":"SvitlanaSchumacherDesignSystem_9bf831","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"QuoteCard","sourcePath":"components/core/QuoteCard.jsx"},{"name":"SectionHeader","sourcePath":"components/core/SectionHeader.jsx"},{"name":"StatBlock","sourcePath":"components/core/StatBlock.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"a646742a1d2d","components/core/Button.jsx":"4ebc98a5b14e","components/core/QuoteCard.jsx":"cf8b43a344d6","components/core/SectionHeader.jsx":"c5c971efbb8c","components/core/StatBlock.jsx":"4a2b0fe14b45","ui_kits/instagram-carousel/CTASlide.jsx":"997bdadec606","ui_kits/instagram-carousel/CoverSlide.jsx":"1814ff9726a0","ui_kits/instagram-carousel/QuoteSlide.jsx":"8102481150ab","ui_kits/instagram-carousel/StatSlide.jsx":"01192b92974e","ui_kits/website/Footer.jsx":"337f83656122","ui_kits/website/Hero.jsx":"4b657cb07deb","ui_kits/website/Offer.jsx":"118d7dbb09b3","ui_kits/website/Results.jsx":"44d15bd1b5c8","ui_kits/website/Testimonial.jsx":"bffa98cb774c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SvitlanaSchumacherDesignSystem_9bf831 = window.SvitlanaSchumacherDesignSystem_9bf831 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function Badge({
  children,
  tone = 'accent'
}) {
  const tones = {
    accent: {
      background: 'var(--burgundy)',
      color: 'var(--cream)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--burgundy)',
      boxShadow: 'inset 0 0 0 1px var(--burgundy)'
    },
    inverse: {
      background: 'rgba(246,245,232,0.14)',
      color: 'var(--cream)'
    },
    neutral: {
      background: 'var(--cream-dim)',
      color: 'var(--text-primary)'
    }
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      fontFamily: 'var(--font-body)',
      font: 'var(--text-label)',
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      padding: '6px 14px',
      borderRadius: 'var(--radius-pill)',
      ...tones[tone]
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const base = {
  fontFamily: 'var(--font-body)',
  letterSpacing: 'var(--tracking-body)',
  fontWeight: 700,
  fontSize: 15,
  border: 'none',
  cursor: 'pointer',
  borderRadius: 'var(--radius-pill)',
  padding: '14px 28px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  transition: 'background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)'
};
const variants = {
  primary: {
    background: 'var(--accent)',
    color: 'var(--text-inverse)'
  },
  inverse: {
    background: 'var(--cream)',
    color: 'var(--burgundy)'
  },
  outline: {
    background: 'transparent',
    color: 'var(--text-primary)',
    boxShadow: 'inset 0 0 0 1.5px var(--border-strong)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-accent)',
    padding: '14px 8px'
  }
};
const sizes = {
  md: {
    padding: '14px 28px',
    fontSize: 15
  },
  sm: {
    padding: '10px 20px',
    fontSize: 13
  }
};
function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;
  let bg = v.background;
  if (hover && !disabled) {
    if (variant === 'primary') bg = 'var(--accent-hover)';
    if (variant === 'inverse') bg = '#ECEADA';
    if (variant === 'outline') bg = 'rgba(66,66,66,0.06)';
    if (variant === 'ghost') bg = 'rgba(127,7,19,0.06)';
  }
  return /*#__PURE__*/React.createElement("button", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: onClick,
    disabled: disabled,
    style: {
      ...base,
      ...v,
      ...s,
      background: bg,
      opacity: disabled ? 0.45 : 1,
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/QuoteCard.jsx
try { (() => {
function QuoteCard({
  quote,
  name,
  role,
  tone = 'light'
}) {
  const isDark = tone === 'dark';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      padding: 'var(--space-6)',
      borderRadius: 'var(--radius-lg)',
      background: isDark ? 'var(--surface-card-on-inverse)' : 'var(--surface-card)',
      boxShadow: isDark ? 'none' : 'var(--shadow-sm)',
      maxWidth: 480
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'italic 500 24px/1.3 var(--font-display)',
      letterSpacing: 'var(--tracking-display)',
      color: isDark ? 'var(--cream)' : 'var(--text-primary)'
    }
  }, "\u201C", quote, "\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      fontWeight: 700,
      color: isDark ? 'var(--cream)' : 'var(--text-primary)'
    }
  }, name), role && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: isDark ? 'var(--text-inverse-soft)' : 'var(--text-secondary)'
    }
  }, role)));
}
Object.assign(__ds_scope, { QuoteCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/QuoteCard.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeader.jsx
try { (() => {
function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'light'
}) {
  const isDark = tone === 'dark';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      textAlign: align,
      alignItems: align === 'center' ? 'center' : 'flex-start'
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: isDark ? 'var(--text-inverse-soft)' : 'var(--text-accent)'
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      font: 'italic 600 40px/1.1 var(--font-display)',
      letterSpacing: 'var(--tracking-display)',
      color: isDark ? 'var(--cream)' : 'var(--text-primary)',
      maxWidth: 640
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--text-body-md)',
      color: isDark ? 'var(--text-inverse-soft)' : 'var(--text-secondary)',
      maxWidth: 560
    }
  }, subtitle));
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/core/StatBlock.jsx
try { (() => {
function StatBlock({
  value,
  label,
  tone = 'light'
}) {
  const isDark = tone === 'dark';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'italic 700 40px/1.05 var(--font-display)',
      letterSpacing: 'var(--tracking-display)',
      color: isDark ? 'var(--cream)' : 'var(--burgundy)'
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: isDark ? 'var(--text-inverse-soft)' : 'var(--text-secondary)'
    }
  }, label));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StatBlock.jsx", error: String((e && e.message) || e) }); }

// ui_kits/instagram-carousel/CTASlide.jsx
try { (() => {
function CTASlide({
  title,
  bullets,
  cta,
  handle
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1350,
      background: 'var(--cream)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 40,
      padding: '72px',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      font: 'italic 600 54px/1.15 var(--font-display)',
      letterSpacing: 'var(--tracking-display)',
      color: 'var(--text-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      padding: 0,
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, bullets.map((b, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'flex',
      gap: 14,
      font: 'var(--text-body-lg)',
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--burgundy)'
    }
  }, "\u2014"), b))), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'flex-start',
      marginTop: 16,
      background: 'var(--burgundy)',
      color: 'var(--cream)',
      borderRadius: 'var(--radius-pill)',
      padding: '20px 40px',
      font: '700 20px var(--font-body)',
      letterSpacing: 'var(--tracking-body)'
    }
  }, cta), handle && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)',
      marginTop: 8
    }
  }, handle));
}
window.CTASlide = CTASlide;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/instagram-carousel/CTASlide.jsx", error: String((e && e.message) || e) }); }

// ui_kits/instagram-carousel/CoverSlide.jsx
try { (() => {
function CoverSlide({
  eyebrow,
  title,
  subtitle,
  image
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1350,
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--burgundy)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      fontFamily: 'var(--font-body)'
    }
  }, image && /*#__PURE__*/React.createElement("img", {
    src: image,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      opacity: 0.28,
      filter: 'grayscale(1)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '72px',
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--text-inverse-soft)'
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      font: 'italic 700 76px/1.05 var(--font-display)',
      letterSpacing: 'var(--tracking-display)',
      color: 'var(--cream)'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--text-body-lg)',
      color: 'var(--text-inverse-soft)'
    }
  }, subtitle)));
}
window.CoverSlide = CoverSlide;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/instagram-carousel/CoverSlide.jsx", error: String((e && e.message) || e) }); }

// ui_kits/instagram-carousel/QuoteSlide.jsx
try { (() => {
function QuoteSlide({
  quote,
  name,
  role,
  image
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1350,
      background: 'var(--burgundy)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--text-inverse-soft)'
    }
  }, "\u0414\u0456\u043B\u0438\u0441\u044C \u0432 \u043A\u043E\u043C\u0435\u043D\u0442\u0430\u0440\u044F\u0445"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'italic 500 46px/1.3 var(--font-display)',
      letterSpacing: 'var(--tracking-display)',
      color: 'var(--cream)'
    }
  }, "\u201C", quote, "\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, image && /*#__PURE__*/React.createElement("img", {
    src: image,
    style: {
      width: 64,
      height: 64,
      borderRadius: '50%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-md)',
      fontWeight: 700,
      color: 'var(--cream)'
    }
  }, name), role && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-inverse-soft)'
    }
  }, role))));
}
window.QuoteSlide = QuoteSlide;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/instagram-carousel/QuoteSlide.jsx", error: String((e && e.message) || e) }); }

// ui_kits/instagram-carousel/StatSlide.jsx
try { (() => {
function StatSlide({
  title,
  stats
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1350,
      background: 'var(--cream)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 56,
      padding: '72px',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--text-accent)'
    }
  }, "\u0429\u043E \u0437\u043C\u0456\u043D\u0438\u043B\u043E\u0441\u044C \u0437\u0430 8 \u0442\u0438\u0436\u043D\u0456\u0432"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      font: 'italic 600 52px/1.15 var(--font-display)',
      letterSpacing: 'var(--tracking-display)',
      color: 'var(--text-primary)',
      maxWidth: 780
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 32,
      marginTop: 24
    }
  }, stats.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 20,
      borderTop: i ? '1px solid var(--border-subtle)' : 'none',
      paddingTop: i ? 24 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'italic 700 56px/1 var(--font-display)',
      color: 'var(--burgundy)',
      minWidth: 220
    }
  }, s.value), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-md)',
      color: 'var(--text-secondary)'
    }
  }, s.label)))));
}
window.StatSlide = StatSlide;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/instagram-carousel/StatSlide.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--charcoal)',
      padding: '48px 80px',
      boxSizing: 'border-box',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'italic 600 22px var(--font-display)',
      letterSpacing: 'var(--tracking-display)',
      color: 'var(--cream)'
    }
  }, "Svitlana Schumacher"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'rgba(246,245,232,0.6)'
    }
  }, "@svitlanka_schumacher"));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
const {
  Button
} = window.SvitlanaSchumacherDesignSystem_9bf831;
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--burgundy)',
      padding: '120px 80px 100px',
      display: 'flex',
      gap: 60,
      alignItems: 'center',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label)',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--text-inverse-soft)'
    }
  }, "Media Buyer Level Up 4.0"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      font: 'italic 700 68px/1.08 var(--font-display)',
      letterSpacing: 'var(--tracking-display)',
      color: 'var(--cream)',
      maxWidth: 640
    }
  }, "\u041C\u0430\u0441\u0448\u0442\u0430\u0431 \u0434\u043B\u044F \u0442\u0430\u0440\u0433\u0435\u0442\u043E\u043B\u043E\u0433\u0430"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--text-body-lg)',
      color: 'var(--text-inverse-soft)',
      maxWidth: 480
    }
  }, "\u0414\u0432\u043E\u0434\u0435\u043D\u043D\u0438\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u0447\u043D\u0438\u0439 \u0456\u043D\u0442\u0435\u043D\u0441\u0438\u0432: \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432\u0430 \u043B\u0456\u043D\u0456\u0439\u043A\u0430, \u043A\u043B\u0456\u0454\u043D\u0442\u0438 \u0437 \u0447\u0435\u043A\u043E\u043C $350\u20132500, \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0456 \u0434\u0435\u043B\u0435\u0433\u0443\u0432\u0430\u043D\u043D\u044F."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "inverse"
  }, "\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u0438\u0441\u044C \u043D\u0430 \u0434\u0437\u0432\u0456\u043D\u043E\u043A"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    style: {
      color: 'var(--cream)'
    }
  }, "\u0414\u0438\u0432\u0438\u0442\u0438\u0441\u044C \u043A\u0435\u0439\u0441\u0438 \u2192"))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/portrait-editorial-bw.jpg",
    style: {
      flex: '0 0 340px',
      height: 440,
      objectFit: 'cover',
      borderRadius: 'var(--radius-lg)'
    }
  }));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Offer.jsx
try { (() => {
const {
  Button
} = window.SvitlanaSchumacherDesignSystem_9bf831;
function Offer() {
  const items = ['Розробимо продуктову лінійку і план на місяць', 'Навчимось знаходити клієнтів з чеком $350–1000–2500', 'Піднімемо чек — новим і старим клієнтам', 'Побудуємо команду і делегування', 'Вийдемо з операційки', 'Упакуємо блог і особистий бренд'];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-page)',
      padding: '96px 80px',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      font: 'italic 600 40px/1.15 var(--font-display)',
      letterSpacing: 'var(--tracking-display)',
      color: 'var(--text-primary)'
    }
  }, "\u041D\u0430 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0456 \u043C\u0438:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px 48px'
    }
  }, items.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 14,
      font: 'var(--text-body-md)',
      color: 'var(--text-primary)',
      borderBottom: '1px solid var(--border-subtle)',
      paddingBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--burgundy)'
    }
  }, "\u2014"), t))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    style: {
      alignSelf: 'flex-start',
      marginTop: 16
    }
  }, "\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u0438\u0441\u044C \u043D\u0430 \u0434\u0437\u0432\u0456\u043D\u043E\u043A"));
}
window.Offer = Offer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Offer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Results.jsx
try { (() => {
const {
  StatBlock,
  SectionHeader
} = window.SvitlanaSchumacherDesignSystem_9bf831;
function Results() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-page)',
      padding: '96px 80px',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: 56
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "\u0422\u043E\u0447\u043A\u0430 \u0411",
    title: "\u0429\u043E \u0437\u043C\u0456\u043D\u0438\u043B\u043E\u0441\u044C \u0437\u0430 8 \u0442\u0438\u0436\u043D\u0456\u0432",
    subtitle: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0438 \u0443\u0447\u0430\u0441\u043D\u0438\u0446\u0456 Level Up 4.0"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: "10",
    label: "\u043F\u0440\u043E\u0454\u043A\u0442\u0456\u0432, \u0434\u043E\u0445\u0456\u0434 $3000+/\u043C\u0456\u0441"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "$450",
    label: "\u0441\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u0447\u0435\u043A (\u0431\u0443\u0432 $300)"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "2",
    label: "\u043B\u044E\u0434\u0438\u043D\u0438 \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0456: \u043F\u043E\u043C\u0456\u0447\u043D\u0438\u0446\u044F + \u0434\u0438\u0437\u0430\u0439\u043D\u0435\u0440"
  })));
}
window.Results = Results;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Results.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Testimonial.jsx
try { (() => {
const {
  QuoteCard,
  Badge
} = window.SvitlanaSchumacherDesignSystem_9bf831;
function Testimonial() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-inverse)',
      padding: '96px 80px',
      boxSizing: 'border-box',
      display: 'flex',
      gap: 60,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/portrait-studio-tie.jpg",
    style: {
      width: 280,
      height: 340,
      objectFit: 'cover',
      borderRadius: 'var(--radius-lg)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "inverse"
  }, "\u0412\u0456\u0434\u0433\u0443\u043A \u0443\u0447\u0430\u0441\u043D\u0438\u0446\u0456"), /*#__PURE__*/React.createElement(QuoteCard, {
    tone: "dark",
    quote: "\u0422\u0435\u043F\u0435\u0440 \u043D\u0435 \u043A\u043B\u0456\u0454\u043D\u0442 \u043E\u0431\u0438\u0440\u0430\u0454 \u043C\u0435\u043D\u0435, \u0430 \u044F \u043E\u0431\u0438\u0440\u0430\u044E \u043A\u043B\u0456\u0454\u043D\u0442\u0430",
    name: "\u0414\u0456\u0430\u043D\u0430",
    role: "\u0422\u0430\u0440\u0433\u0435\u0442\u043E\u043B\u043E\u0433, \u0443\u0447\u0430\u0441\u043D\u0438\u0446\u044F Level Up 4.0"
  })));
}
window.Testimonial = Testimonial;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Testimonial.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.QuoteCard = __ds_scope.QuoteCard;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.StatBlock = __ds_scope.StatBlock;

})();
