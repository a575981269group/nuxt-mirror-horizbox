/* 站点联系方式配置 —— 由管理后台自动生成。修改后页面内 WhatsApp / 邮箱的链接与展示文字都会自动跟随。 */
window.SITE_CONFIG = {
  "company": "Guangzhou Hongjing Printing Co., Ltd.",
  "wa": "8618675845888",
  "email": "zzw842217445@outlook.com",
  "phone": "+86 186 7584 5888",
  "address": "Guangzhou, China",
  "whatsappCta": "Chat on WhatsApp"
};

window.hzApplySiteContact = function applySiteContact(){
  var cfg = window.SITE_CONFIG || {};
  function setText(sel, val){
    document.querySelectorAll(sel).forEach(function(e){ e.textContent = val; });
  }
  function run(){
    // WhatsApp：链接号码 + 展示号码
    if (cfg.wa){
      document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){
        a.href = a.href.replace(/wa\.me\/\d+/, 'wa.me/' + cfg.wa);
      });
      setText('[data-site-wa]', '+' + String(cfg.wa).replace(/^\+/, ''));
    }
    // 邮箱：mailto 链接 + 展示文字（旧版本只改 href 不改文字，导致"后台改了前台不变"）
    if (cfg.email){
      document.querySelectorAll('a[href^="mailto:"]').forEach(function(a){ a.href = 'mailto:' + cfg.email; });
      setText('[data-site-email]', cfg.email);
    }
    // 电话展示号码
    if (cfg.phone){ setText('[data-site-phone]', cfg.phone); }
    // 公司名 / 地址（仅在页面放了对应标记时生效，不影响双语硬编码文案）
    if (cfg.company){ setText('[data-site-company]', cfg.company); }
    if (cfg.address){ setText('[data-site-address]', cfg.address); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
};
window.hzApplySiteContact();
