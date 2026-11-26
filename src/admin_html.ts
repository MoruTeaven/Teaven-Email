// Teaven Email - 全新橙色主题 超级管理员后台 HTML
// 设计风格：现代高端、橙色主题、超大字体层次、卡片式布局

export function getAdminHTML(): string {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Teaven Email - 超级管理员</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%23f97316'/><text x='16' y='23' text-anchor='middle' font-size='20' font-weight='bold' fill='white'>T</text></svg>">
  <style>
:root {
  --orange-50:#fff7ed; --orange-100:#ffedd5; --orange-200:#fed7aa; --orange-300:#fdba74;
  --orange-400:#fb923c; --orange-500:#f97316; --orange-600:#ea580c; --orange-700:#c2410c;
  --primary:#f97316; --primary-hover:#ea580c; --primary-rgb:249,115,22;
  --radius-sm:6px; --radius-md:10px; --radius-lg:16px; --radius-xl:24px;
  --ease:cubic-bezier(0.25,1,0.5,1);
  --font-sans:"PingFang SC","Microsoft YaHei",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  --font-mono:"JetBrains Mono","Fira Code","Cascadia Code",Consolas,monospace;
}
[data-theme="light"] {
  --bg-base:#fafafa; --bg-elevated:#ffffff; --bg-card:#ffffff; --bg-card-hover:#f8f9fa;
  --bg-input:#f3f4f6; --border:#e5e7eb; --border-light:#f3f4f6;
  --text-primary:#111827; --text-secondary:#4b5563; --text-muted:#9ca3af;
  --success:#059669; --warning:#d97706; --danger:#dc2626; --info:#2563eb;
  --shadow-sm:0 1px 2px rgba(0,0,0,.05); --shadow-md:0 4px 12px rgba(0,0,0,.08);
  --overlay:rgba(0,0,0,.4); --bg-tooltip:#1f2937;
}
[data-theme="dark"] {
  --bg-base:#0c0c0d; --bg-elevated:#141415; --bg-card:#1a1a1c; --bg-card-hover:#222225;
  --bg-input:#1a1a1c; --border:#2a2a2e; --border-light:#222225;
  --text-primary:#f9fafb; --text-secondary:#9ca3af; --text-muted:#6b7280;
  --success:#34d399; --warning:#fbbf24; --danger:#f87171; --info:#60a5fa;
  --shadow-sm:0 1px 2px rgba(0,0,0,.3); --shadow-md:0 4px 12px rgba(0,0,0,.5);
  --overlay:rgba(0,0,0,.65); --bg-tooltip:#374151;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{font-size:16px;scroll-behavior:smooth}
body{font-family:var(--font-sans);background:var(--bg-base);color:var(--text-primary);min-height:100vh;line-height:1.6;-webkit-font-smoothing:antialiased;transition:background .3s,color .3s}

/* App Layout */
.app{display:flex;min-height:100vh}

/* Sidebar */
.sidebar{width:260px;background:var(--bg-elevated);border-right:1px solid var(--border);position:fixed;top:0;left:0;bottom:0;display:flex;flex-direction:column;z-index:100;transition:transform .3s,width .3s}
.sidebar.collapsed{width:72px}
.sidebar.collapsed .nav-text,.sidebar.collapsed .nav-arrow,.sidebar.collapsed .sidebar-section-title{display:none}
.sidebar.collapsed .nav-item{justify-content:center;padding:12px}
.sidebar.collapsed .sidebar-header{padding:20px 12px;text-align:center;justify-content:center}
.sidebar.collapsed .logo-text,.sidebar.collapsed .logo-sub{display:none}
.sidebar.collapsed .sidebar-footer .user-detail{display:none}
.sidebar.collapsed .sidebar-footer{justify-content:center}

.sidebar-header{padding:24px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.logo-wrap{display:flex;align-items:center;gap:10px}
.logo-icon{width:34px;height:34px;background:var(--primary);border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:1.05rem;flex-shrink:0}
.logo-text{font-size:1.2rem;font-weight:700;color:var(--text-primary)}
.logo-sub{font-size:.62rem;font-weight:600;color:var(--primary);letter-spacing:.1em;text-transform:uppercase}
.sidebar-collapse-btn{width:28px;height:28px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-card);color:var(--text-muted);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .15s;flex-shrink:0}
.sidebar-collapse-btn:hover{color:var(--primary);border-color:var(--primary)}
.sidebar-nav{flex:1;padding:12px 10px;display:flex;flex-direction:column;gap:2px;overflow-y:auto}
.sidebar-section-title{padding:14px 16px 6px;font-size:.6rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.1em}
.nav-item{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:var(--radius-md);color:var(--text-secondary);font-size:.85rem;font-weight:500;cursor:pointer;transition:all .15s;border:none;background:transparent;width:100%;text-align:left;position:relative}
a.nav-item{text-decoration:none}
.nav-icon{width:20px;height:20px;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--text-muted)}
.nav-item:hover{background:var(--bg-card-hover);color:var(--text-primary)}
.nav-item:hover .nav-icon{color:var(--text-secondary)}
.nav-item.active{background:rgba(var(--primary-rgb),.1);color:var(--primary);font-weight:600}
.nav-item.active .nav-icon{color:var(--primary)}
.nav-item.active::before{content:'';position:absolute;left:0;top:8px;bottom:8px;width:3px;background:var(--primary);border-radius:0 3px 3px 0}
.nav-badge{font-size:.6rem;padding:2px 8px;border-radius:100px;background:var(--primary);color:#fff;font-weight:600;margin-left:auto}
.sidebar-footer{padding:14px 18px;border-top:1px solid var(--border);display:flex;align-items:center;gap:10px}
.user-avatar{width:34px;height:34px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.8rem;color:#fff;flex-shrink:0}
.user-name{font-size:.82rem;font-weight:600;color:var(--text-primary)}
.user-email{font-size:.68rem;color:var(--text-muted)}
.admin-badge{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;background:rgba(var(--primary-rgb),.12);border:1px solid rgba(var(--primary-rgb),.25);border-radius:100px;font-size:.6rem;font-weight:600;color:var(--primary);text-transform:uppercase}

/* Top Header */
.top-header{position:sticky;top:0;z-index:50;background:var(--bg-elevated);border-bottom:1px solid var(--border);padding:0 28px;height:52px;display:flex;align-items:center;justify-content:space-between;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.breadcrumb{display:flex;align-items:center;gap:8px;font-size:.78rem;color:var(--text-muted)}
.breadcrumb-sep{color:var(--text-muted)}
.breadcrumb-current{color:var(--text-primary);font-weight:500}
.header-actions{display:flex;align-items:center;gap:10px}
.header-btn{width:34px;height:34px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-card);color:var(--text-secondary);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .15s}
.header-btn:hover{color:var(--primary);border-color:var(--primary)}
.header-btn svg{width:17px;height:17px}
.auto-refresh-btn{display:flex;align-items:center;gap:6px;height:34px;padding:0 12px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-card);color:var(--text-secondary);cursor:pointer;font-size:.74rem;font-weight:500;transition:all .15s;white-space:nowrap}
.auto-refresh-btn:hover{color:var(--primary);border-color:var(--primary)}
.auto-refresh-btn.active{color:var(--primary);border-color:rgba(var(--primary-rgb),.4);background:rgba(var(--primary-rgb),.08)}
.auto-refresh-dot{width:7px;height:7px;border-radius:50%;background:var(--text-muted);transition:all .3s;flex-shrink:0}
.auto-refresh-btn.active .auto-refresh-dot{background:var(--success);box-shadow:0 0 0 0 rgba(60,170,90,.6);animation:arfPulse 1.8s infinite}
@keyframes arfPulse{0%{box-shadow:0 0 0 0 rgba(60,170,90,.55)}70%{box-shadow:0 0 0 6px rgba(60,170,90,0)}100%{box-shadow:0 0 0 0 rgba(60,170,90,0)}}
.mobile-toggle{display:none;width:34px;height:34px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-card);color:var(--text-secondary);cursor:pointer;align-items:center;justify-content:center;flex-shrink:0}

/* Main */
.main{flex:1;margin-left:260px;transition:margin-left .3s}
.main.expanded{margin-left:72px}
.main-inner{padding:28px;max-width:1400px}
.page-section{display:none}
.page-section.active{display:block;animation:fadeIn .12s ease-out}
.page-header{margin-bottom:28px}
.page-title{font-size:1.6rem;font-weight:700;color:var(--text-primary)}
.page-subtitle{font-size:.72rem;color:var(--text-muted);margin-top:2px;font-family:var(--font-mono);letter-spacing:.04em}

/* Stats */
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-bottom:28px}
.stat-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:22px;position:relative;overflow:hidden;transition:all .2s}
.stat-card:hover{box-shadow:var(--shadow-md);transform:translateY(-2px)}
.stat-card::after{content:'';position:absolute;top:0;left:0;right:0;height:3px}
.stat-card.purple::after{background:linear-gradient(90deg,var(--primary),transparent)}
.stat-card.green::after{background:linear-gradient(90deg,var(--success),transparent)}
.stat-card.blue::after{background:linear-gradient(90deg,var(--info),transparent)}
.stat-card.amber::after{background:linear-gradient(90deg,var(--warning),transparent)}
.stat-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px}
.stat-icon-box{width:38px;height:38px;border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center}
.stat-icon-box.orange{background:rgba(var(--primary-rgb),.12);color:var(--primary)}
.stat-icon-box.green{background:rgba(5,150,105,.12);color:var(--success)}
.stat-icon-box.blue{background:rgba(37,99,235,.12);color:var(--info)}
.stat-icon-box.amber{background:rgba(217,119,6,.12);color:var(--warning)}
.stat-icon-box.red{background:rgba(220,38,38,.12);color:var(--danger)}
.stat-icon-box svg{width:18px;height:18px}
.stat-change{font-size:.68rem;font-weight:600;padding:3px 8px;border-radius:100px;display:inline-flex;align-items:center;gap:3px}
.stat-change.up{background:rgba(5,150,105,.1);color:var(--success)}
.stat-change.down{background:rgba(220,38,38,.1);color:var(--danger)}
.stat-value{font-size:1.8rem;font-weight:800;color:var(--text-primary);line-height:1;margin-bottom:2px}
.stat-label{font-size:.68rem;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em}

/* Cards */
.card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);transition:all .2s;overflow:hidden}
.card-padded{padding:28px}
.auth-card{padding:36px}
.card-header{display:flex;justify-content:space-between;align-items:center;padding:24px 28px;border-bottom:1px solid var(--border-light)}
.card-title{font-size:.9rem;font-weight:600;color:var(--text-primary)}
.card-body{padding:28px}
.card-footer{padding:20px 28px;border-top:1px solid var(--border-light);display:flex;justify-content:flex-end;gap:8px}

/* Provider Grid & Cards */
.provider-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px}
.provider-card{padding:24px;border:1px solid var(--border-light);border-radius:var(--radius-sm);background:var(--bg-base);transition:all .15s}
.provider-card:hover{border-color:var(--primary);box-shadow:0 2px 8px rgba(var(--primary-rgb),.08)}
.provider-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.provider-name{font-size:.95rem;font-weight:600;color:var(--text-primary)}
.provider-config{font-size:.78rem;color:var(--text-muted);font-family:var(--font-mono);margin-bottom:16px;word-break:break-all}
.provider-footer{display:flex;justify-content:space-between;align-items:center}

/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 16px;border-radius:var(--radius-sm);font-size:.8rem;font-weight:600;cursor:pointer;border:none;transition:all .15s;white-space:nowrap;font-family:var(--font-sans)}
.btn svg{width:15px;height:15px}
.btn-primary{background:var(--primary);color:#fff;box-shadow:0 2px 8px rgba(var(--primary-rgb),.25)}
.btn-primary:hover{background:var(--primary-hover);transform:translateY(-1px)}
.btn-secondary{background:var(--bg-card);color:var(--text-primary);border:1px solid var(--border)}
.btn-secondary:hover{background:var(--bg-card-hover);border-color:var(--text-muted)}
.btn-danger{background:transparent;color:var(--danger);border:1px solid var(--danger)}
.btn-danger:hover{background:var(--danger);color:#fff}
.btn-ghost{background:transparent;color:var(--text-secondary);border:1px solid transparent}
.btn-ghost:hover{background:var(--bg-card-hover);color:var(--text-primary)}
.btn-sm{padding:4px 10px;font-size:.7rem}
.btn-sm svg{width:13px;height:13px}
.btn-lg{padding:12px 28px;font-size:.9rem}
.btn-group{display:flex;gap:6px}

/* Form */
.form-group{margin-bottom:16px}
.form-label{display:block;font-size:.78rem;font-weight:600;color:var(--text-secondary);margin-bottom:6px}
.form-label .required{color:var(--danger);margin-left:2px}
.form-input,.form-select,.form-textarea{width:100%;padding:10px 14px;background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text-primary);font-size:.85rem;outline:none;transition:all .15s;font-family:var(--font-sans)}
.form-input:focus,.form-select:focus,.form-textarea:focus{border-color:var(--primary);box-shadow:0 0 0 3px rgba(var(--primary-rgb),.12)}
.form-input::placeholder{color:var(--text-muted)}
.form-textarea{min-height:160px;resize:vertical;font-family:var(--font-mono);font-size:.78rem}
.form-select{cursor:pointer;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;padding-right:36px}
.form-hint{font-size:.7rem;color:var(--text-muted);margin-top:4px}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}

/* Toggle */
.toggle{position:relative;display:inline-block;width:40px;height:22px;cursor:pointer}
.toggle input{display:none}
.toggle-slider{position:absolute;inset:0;background:var(--border);border-radius:22px;transition:all .2s}
.toggle-slider::before{content:'';position:absolute;width:16px;height:16px;left:3px;bottom:3px;background:#fff;border-radius:50%;transition:all .2s}
.toggle input:checked+.toggle-slider{background:var(--primary)}
.toggle input:checked+.toggle-slider::before{transform:translateX(18px)}

/* Badges */
.badge{display:inline-flex;align-items:center;padding:3px 10px;border-radius:100px;font-size:.66rem;font-weight:600;white-space:nowrap}
.badge-success{background:rgba(5,150,105,.1);color:var(--success);border:1px solid rgba(5,150,105,.2)}
.badge-warning{background:rgba(217,119,6,.1);color:var(--warning);border:1px solid rgba(217,119,6,.2)}
.badge-danger{background:rgba(220,38,38,.1);color:var(--danger);border:1px solid rgba(220,38,38,.2)}
.badge-info{background:rgba(var(--primary-rgb),.1);color:var(--primary);border:1px solid rgba(var(--primary-rgb),.2)}
.badge-muted{background:var(--bg-card-hover);color:var(--text-muted);border:1px solid var(--border)}
.badge-primary{background:rgba(var(--primary-rgb),.1);color:var(--primary);border:1px solid rgba(var(--primary-rgb),.2)}
.badge-super{background:rgba(var(--primary-rgb),.15);color:var(--primary);font-size:.6rem;padding:2px 6px;margin-left:6px}

/* Table */
.table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}
.table{width:100%;border-collapse:collapse;font-size:.8rem}
.table th{text-align:left;padding:10px 14px;font-weight:600;font-size:.68rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.04em;border-bottom:1px solid var(--border);white-space:nowrap;cursor:pointer;user-select:none}
.table th:hover{color:var(--text-secondary)}
.table th .sort-icon{margin-left:4px;font-size:.6rem;opacity:.4}
.table th.sorted .sort-icon{opacity:1;color:var(--primary)}
.table td{padding:10px 14px;border-bottom:1px solid var(--border-light);color:var(--text-secondary);font-size:.8rem}
.table tr:hover td{background:var(--bg-card-hover)}
.table tr:last-child td{border-bottom:none}

/* Toolbar */
.toolbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;flex-wrap:wrap;gap:10px}
.toolbar-left{display:flex;align-items:center;gap:10px;flex:1}
.toolbar-right{display:flex;align-items:center;gap:8px}
.search-input{width:220px;padding:8px 12px 8px 34px;background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text-primary);font-size:.8rem;outline:none;transition:all .15s;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.3-4.3'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:10px center}
.search-input:focus{border-color:var(--primary);width:280px}
.filter-select{padding:8px 32px 8px 12px;background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text-primary);font-size:.8rem;outline:none;cursor:pointer;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center}

/* Pagination */
.pagination{display:flex;align-items:center;justify-content:space-between;padding:14px 0;font-size:.78rem;color:var(--text-muted)}
.pagination-pages{display:flex;gap:3px}
.pagination-btn{width:30px;height:30px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-card);color:var(--text-secondary);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:.75rem;transition:all .15s}
.pagination-btn:hover:not(:disabled){border-color:var(--primary);color:var(--primary)}
.pagination-btn.active{background:var(--primary);border-color:var(--primary);color:#fff}
.pagination-btn:disabled{opacity:.3;cursor:not-allowed}

/* Tabs */
.tabs{display:flex;border-bottom:1px solid var(--border);margin-bottom:22px}
.tab{padding:10px 18px;border:none;background:transparent;color:var(--text-muted);cursor:pointer;font-size:.82rem;font-weight:500;border-bottom:2px solid transparent;transition:all .15s;margin-bottom:-1px;font-family:var(--font-sans)}
.tab:hover{color:var(--text-primary)}
.tab.active{color:var(--primary);border-bottom-color:var(--primary)}

/* Modal */
.modal-overlay{position:fixed;inset:0;background:var(--overlay);display:flex;align-items:center;justify-content:center;z-index:1000;padding:24px;animation:fadeIn .2s}
.modal{background:var(--bg-elevated);border:1px solid var(--border);border-radius:var(--radius-lg);width:100%;max-width:560px;max-height:85vh;overflow-y:auto;animation:slideUp .25s;padding:28px}
.modal-lg{max-width:720px}
.modal>.modal-title{margin:-28px -28px 0;padding:24px 28px;border-bottom:1px solid var(--border);font-size:1rem;font-weight:600}
.modal-header{padding:24px 28px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center}
.modal-title{font-size:1rem;font-weight:600}
.modal-close{width:28px;height:28px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-card);color:var(--text-muted);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .15s}
.modal-close:hover{color:var(--danger);border-color:var(--danger)}
.modal-body{padding:28px}
.modal-footer{margin:0 -28px -28px;padding:20px 28px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;gap:8px}

/* Toast */
.toast-container{position:fixed;top:20px;right:20px;z-index:2000;display:flex;flex-direction:column;gap:8px}
.toast{padding:12px 20px;border-radius:var(--radius-md);color:#fff;font-size:.8rem;font-weight:500;box-shadow:var(--shadow-md);animation:toastIn .35s;display:flex;align-items:center;gap:8px;min-width:260px}
.toast-success{background:#059669}
.toast-error{background:#dc2626}
.toast-warning{background:#d97706}
.toast-info{background:#2563eb}
.toast svg{width:16px;height:16px;flex-shrink:0}

/* Empty State */
.empty-state{text-align:center;padding:48px 24px}
.empty-icon{width:56px;height:56px;margin:0 auto 16px;background:var(--bg-card-hover);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--text-muted)}
.empty-icon svg{width:24px;height:24px}
.empty-title{font-size:.95rem;font-weight:600;margin-bottom:6px;color:var(--text-primary)}
.empty-desc{font-size:.78rem;color:var(--text-muted);max-width:340px;margin:0 auto}

/* Code */
.code-block{background:var(--bg-base);border:1px solid var(--border);border-radius:var(--radius-sm);padding:14px;font-family:var(--font-mono);font-size:.76rem;overflow-x:auto;white-space:pre-wrap;word-break:break-all;color:var(--text-secondary)}
.key-highlight{background:rgba(var(--primary-rgb),.15);color:var(--primary);padding:2px 8px;border-radius:3px;font-weight:600}

/* List */
.list-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden}
.list-item{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border-light);transition:all .15s}
.list-item:last-child{border-bottom:none}
.list-item:hover{background:var(--bg-card-hover)}
.list-item-info{flex:1}
.list-item-title{font-size:.92rem;font-weight:600;color:var(--text-primary);margin-bottom:2px}
.list-item-subtitle{font-size:.76rem;color:var(--text-muted)}
.list-item-actions{display:flex;gap:6px;align-items:center}

/* Impersonation */
.imp-banner{position:fixed;top:0;left:260px;right:0;z-index:60;background:rgba(var(--primary-rgb),.1);border-bottom:1px solid rgba(var(--primary-rgb),.2);padding:8px 20px;display:flex;align-items:center;justify-content:space-between;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-size:.76rem;color:var(--primary);transition:left .3s}
.imp-banner.hidden{display:none}
.main.expanded .imp-banner{left:72px}
.imp-banner-btn{padding:4px 10px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text-primary);cursor:pointer;font-size:.7rem;font-weight:500;transition:all .15s;text-decoration:none}
.imp-banner-btn:hover{border-color:var(--primary)}

/* Sidebar overlay */
.sidebar-overlay{display:none;position:fixed;inset:0;background:var(--overlay);z-index:99;opacity:0;transition:opacity .3s;pointer-events:none}
.sidebar-overlay.active{opacity:1;pointer-events:auto}

/* Grid */
.grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}

/* Timeline */
.timeline{position:relative;padding-left:22px}
.timeline::before{content:'';position:absolute;left:7px;top:0;bottom:0;width:1px;background:var(--border)}
.timeline-item{position:relative;padding-bottom:20px}
.timeline-item:last-child{padding-bottom:0}
.timeline-dot{position:absolute;left:-19px;top:4px;width:9px;height:9px;border-radius:50%;border:2px solid var(--primary);background:var(--bg-card)}
.timeline-dot.green{border-color:var(--success)}
.timeline-dot.red{border-color:var(--danger)}
.timeline-dot.amber{border-color:var(--warning)}
.timeline-time{font-size:.68rem;color:var(--text-muted);margin-bottom:2px}
.timeline-content{font-size:.8rem;color:var(--text-secondary)}
.timeline-title{font-weight:600;color:var(--text-primary);margin-bottom:2px;font-size:.82rem}

/* Charts */
.simple-chart{display:flex;align-items:flex-end;gap:6px;height:150px;padding-top:22px}
.chart-bar{flex:1;border-radius:3px 3px 0 0;transition:all .2s;position:relative;min-width:14px;cursor:pointer}
.chart-bar:hover{opacity:.8;filter:brightness(1.15)}
.chart-bar.orange{background:linear-gradient(to top,var(--primary),rgba(var(--primary-rgb),.3))}
.chart-bar.green{background:linear-gradient(to top,var(--success),rgba(5,150,105,.3))}
.chart-bar.blue{background:linear-gradient(to top,var(--info),rgba(37,99,235,.3))}
.chart-label{text-align:center;font-size:.62rem;color:var(--text-muted);margin-top:6px}
.chart-value{position:absolute;top:-20px;left:50%;transform:translateX(-50%);font-size:.62rem;font-weight:600;color:var(--text-secondary);white-space:nowrap}
.donut-wrap{display:flex;align-items:center;gap:28px;padding:14px}
.donut-svg{flex-shrink:0}
.donut-legend{display:flex;flex-direction:column;gap:10px}
.donut-legend-item{display:flex;align-items:center;gap:8px;font-size:.76rem;color:var(--text-secondary)}
.donut-legend-dot{width:10px;height:10px;border-radius:3px;flex-shrink:0}
.donut-legend-value{font-weight:700;color:var(--text-primary);margin-left:auto}

/* Animations */
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{opacity:0;transform:translateY(20px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes toastIn{from{opacity:0;transform:translateX(100%)}to{opacity:1;transform:translateX(0)}}
.spinner{animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* Responsive */
@media(max-width:1200px){.stats-grid{grid-template-columns:repeat(2,1fr)}.grid-2,.grid-3{grid-template-columns:1fr}.form-row{grid-template-columns:1fr}}
@media(max-width:768px){
  .sidebar{transform:translateX(-100%);width:260px}
  .sidebar.mobile-open{transform:translateX(0)}
  .sidebar-overlay{display:block}
  .main{margin-left:0!important}
  .main-inner{padding:16px 12px}
  .top-header{padding:0 14px}
  .mobile-toggle{display:flex}
  .stats-grid{grid-template-columns:1fr}
  .page-title{font-size:1.3rem}
  .imp-banner{left:0!important}
  .toolbar-left{flex-direction:column;align-items:stretch}
  .search-input{width:100%}
  .search-input:focus{width:100%}
  .auth-card{padding:28px}
}

/* 骨架屏 */
.sk{display:inline-block;border-radius:4px;background:var(--bg-input);position:relative;overflow:hidden}
.sk-line{display:block;height:10px}
.sk::after{content:'';position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent);animation:skShimmer 1.2s infinite}
[data-theme="dark"] .sk::after{background:linear-gradient(90deg,transparent,rgba(255,255,255,.06),transparent)}
@keyframes skShimmer{100%{transform:translateX(100%)}}
  </style>
</head>

<body>
  <div class="app" id="app">
    <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeMobileSidebar()"></div>
    
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <div class="logo-wrap">
          <div class="logo-icon">T</div>
          <div>
            <div class="logo-text">Teaven Email</div>
            <div class="logo-sub">Admin Panel</div>
          </div>
        </div>
        <button class="sidebar-collapse-btn" onclick="toggleSidebar()" title="折叠侧边栏">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>
        </button>
      </div>
      <nav class="sidebar-nav">
        <div class="sidebar-section-title">概览</div>
        <a href="#dashboard" class="nav-item active" data-page="dashboard">
          <span class="nav-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg></span>
          <span class="nav-text">仪表盘</span>
        </a>
        <div class="sidebar-section-title">管理</div>
        <a href="#users" class="nav-item" data-page="users">
          <span class="nav-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>
          <span class="nav-text">用户管理</span>
        </a>
        <a href="#providers" class="nav-item" data-page="providers">
          <span class="nav-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6.87 6.87a8 8 0 1 0 10.26 0"/><circle cx="12" cy="12" r="2"/></svg></span>
          <span class="nav-text">发送通道</span>
        </a>
        <a href="#accounts" class="nav-item" data-page="accounts">
          <span class="nav-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></span>
          <span class="nav-text">发件账号</span>
        </a>
        <div class="sidebar-section-title">监控</div>
        <a href="#logs" class="nav-item" data-page="logs">
          <span class="nav-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></span>
          <span class="nav-text">发送日志</span>
        </a>
        <a href="#analytics" class="nav-item" data-page="analytics">
          <span class="nav-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg></span>
          <span class="nav-text">数据分析</span>
        </a>
        <div class="sidebar-section-title">系统</div>
        <a href="#settings" class="nav-item" data-page="settings">
          <span class="nav-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg></span>
          <span class="nav-text">系统设置</span>
        </a>
      </nav>
      <div class="sidebar-footer">
        <div class="user-avatar">A</div>
        <div class="user-detail">
          <div class="user-name">Admin</div>
          <div><span class="admin-badge">SUPER ADMIN</span></div>
        </div>
      </div>
    </aside>

    <div class="main" id="mainWrap">
      <div class="imp-banner hidden" id="impersonation-banner">
        <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:middle;margin-right:6px"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>正在以管理员身份模拟登录此用户 · 令牌24小时后自动过期</span>
        <button class="imp-banner-btn" onclick="exitImpersonation()">← 返回管理员后台</button>
      </div>

      <header class="top-header">
        <div style="display:flex;align-items:center;gap:10px">
          <button class="mobile-toggle" onclick="toggleMobileSidebar()" title="菜单">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
          </button>
          <div class="breadcrumb">
            <span>管理后台</span>
            <span class="breadcrumb-sep">/</span>
            <span class="breadcrumb-current" id="breadcrumbPageAdm">仪表盘</span>
          </div>
        </div>
        <div class="header-actions">
          <button class="auto-refresh-btn" id="autoRefreshBtn" onclick="toggleAutoRefresh()" title="自动刷新当前页数据">
            <span class="auto-refresh-dot"></span><span id="autoRefreshLabel">自动刷新</span>
          </button>
          <button class="header-btn" onclick="refreshCurrentPage()" title="刷新">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>
          </button>
          <button class="header-btn" id="themeToggle" onclick="toggleTheme()" title="切换主题">
            <svg id="themeIconLight" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            <svg id="themeIconDark" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </button>
          <div class="user-avatar" style="width:28px;height:28px;font-size:.7rem">A</div>
        </div>
      </header>

      <div class="main-inner" id="main-content">
        <section class="page-section active" id="page-dashboard" data-page="dashboard"></section>
        <section class="page-section" id="page-users" data-page="users"></section>
        <section class="page-section" id="page-providers" data-page="providers"></section>
        <section class="page-section" id="page-accounts" data-page="accounts"></section>
        <section class="page-section" id="page-logs" data-page="logs"></section>
        <section class="page-section" id="page-analytics" data-page="analytics"></section>
        <section class="page-section" id="page-settings" data-page="settings"></section>
      </div>
    </div>
  </div>
  <div class="toast-container" id="toast-container"></div>
  <script>

    // Theme
    (function initTheme() {
      var saved = localStorage.getItem('teaven_theme');
      if (saved) { document.documentElement.setAttribute('data-theme', saved); }
      else if (window.matchMedia('(prefers-color-scheme: dark)').matches) { document.documentElement.setAttribute('data-theme', 'dark'); }
      else { document.documentElement.setAttribute('data-theme', 'light'); }
      updateThemeIcon();
    })();
    function toggleTheme() {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('teaven_theme', next);
      updateThemeIcon();
    }
    function updateThemeIcon() {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var l = document.getElementById('themeIconLight');
      var d = document.getElementById('themeIconDark');
      if (l) l.style.display = isDark ? 'none' : '';
      if (d) d.style.display = isDark ? '' : 'none';
    }
    // Sidebar
    function toggleSidebar() {
      var sb = document.getElementById('sidebar');
      var m = document.getElementById('mainWrap');
      sb.classList.toggle('collapsed');
      m.classList.toggle('expanded');
      localStorage.setItem('teaven_sidebar_collapsed', sb.classList.contains('collapsed') ? '1' : '0');
    }
    function toggleMobileSidebar() {
      document.getElementById('sidebar').classList.toggle('mobile-open');
      document.getElementById('sidebarOverlay').classList.toggle('active');
    }
    function closeMobileSidebar() {
      document.getElementById('sidebar').classList.remove('mobile-open');
      document.getElementById('sidebarOverlay').classList.remove('active');
    }
    if (localStorage.getItem('teaven_sidebar_collapsed') === '1') {
      document.getElementById('sidebar').classList.add('collapsed');
      document.getElementById('mainWrap').classList.add('expanded');
    }
    function refreshCurrentPage() {
      var section = (location.hash || '#dashboard').slice(1);
      renderPage(section, true);
    }

    // ===== 自动刷新 =====
    var ARF_INTERVAL = 15000; // 15 秒
    var ARF_KEY = 'teaven_admin_autorefresh';
    var _arfTimer = null;
    var _arfEnabled = localStorage.getItem(ARF_KEY) !== '0'; // 默认开启

    // 仅这些页面有动态数据，值得自动刷新
    var ARF_PAGES = { dashboard: 1, logs: 1, users: 1, providers: 1, accounts: 1, analytics: 1 };

    function syncAutoRefreshUI() {
      var btn = document.getElementById('autoRefreshBtn');
      var lbl = document.getElementById('autoRefreshLabel');
      if (!btn || !lbl) return;
      if (_arfEnabled) { btn.classList.add('active'); lbl.textContent = '自动刷新'; }
      else { btn.classList.remove('active'); lbl.textContent = '已暂停'; }
    }

    function toggleAutoRefresh() {
      _arfEnabled = !_arfEnabled;
      localStorage.setItem(ARF_KEY, _arfEnabled ? '1' : '0');
      syncAutoRefreshUI();
      restartAutoRefresh();
      toast(_arfEnabled ? '已开启自动刷新' : '已暂停自动刷新', 'info');
    }

    // 是否可以安全刷新（不打断用户操作）
    function canAutoRefreshNow() {
      // 模态框打开时不刷新
      if (document.querySelector('.modal-overlay')) return false;
      // 有输入元素聚焦时不刷新（避免输入丢失）
      var ae = document.activeElement;
      if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'SELECT' || ae.tagName === 'TEXTAREA')) return false;
      // 页面类型判断
      var navEl = document.querySelector('.nav-item.active');
      var page = navEl && navEl.dataset.page;
      if (!page || !ARF_PAGES[page]) return false;
      return true;
    }

    var lastAutoRefreshAt = Date.now();

    function refreshCurrentSection() {
      var section = (location.hash || '#dashboard').slice(1);
      if (!ARF_PAGES[section]) return;
      if (!_arfEnabled) return;
      if (!canAutoRefreshNow()) return;
      try {
        refreshPageInBackground(section);
      } catch (e) {
        console.warn('[autorefresh] render failed', e);
      }
    }

    function onPageVisible() {
      if (document.visibilityState !== 'visible') return;
      var now = Date.now();
      if (now - lastAutoRefreshAt < 1000) return; // 1s debounce
      lastAutoRefreshAt = now;
      refreshCurrentSection();
    }

    // Replace timer-based with visibility-based
    document.removeEventListener('visibilitychange', onPageVisible); // prevent duplicates
    window.removeEventListener('focus', onPageVisible);
    document.addEventListener('visibilitychange', onPageVisible);
    window.addEventListener('focus', onPageVisible);

    // Visibility/focus based refresh only; avoids background polling while the user is away.
    function restartAutoRefresh() {
      if (_arfTimer) { clearInterval(_arfTimer); _arfTimer = null; }
    }

    var API_BASE = '/v1';
    var legacyAdminKey = localStorage.getItem('teaven_admin_key') || '';
    if (legacyAdminKey) {
      sessionStorage.setItem('teaven_admin_key', legacyAdminKey);
      localStorage.removeItem('teaven_admin_key');
    }
    var API_KEY = sessionStorage.getItem('teaven_admin_key') || '';
    function hasAuth() {
      return !!API_KEY || localStorage.getItem('teaven_has_session') === '1';
    }

    // 清除后台会话（不重载页面，供身份校验流程调用）
    function clearAdminSession() {
      sessionStorage.removeItem('teaven_admin_key');
      localStorage.removeItem('teaven_admin_key');
      localStorage.removeItem('teaven_has_session');
      localStorage.removeItem('teaven_admin_name');
      localStorage.removeItem('teaven_admin_email');
    }

    // 校验当前会话是否真的属于超级管理员。
    // 背景：dashboard 与 admin 共用 teaven_has_session，普通用户会话也能满足 hasAuth()，
    // 进入后台后所有 /admin/* 接口都会被 superAdminMiddleware 以 403 拒绝并刷满错误栈。
    // 这里用 /dashboard/profile（普通 auth 中间件，读同一份凭据）取当前用户真实身份，
    // 在渲染任何后台页面之前先拦截，避免误入与满屏 403。
    async function resolveAdminIdentity() {
      var headers = { 'Content-Type': 'application/json' };
      // 实时读取，避免使用页面加载时的旧快照（如会话被清除后仍带旧 Key）
      var currentKey = sessionStorage.getItem('teaven_admin_key') || API_KEY;
      if (currentKey) headers.Authorization = 'Bearer ' + currentKey;
      try {
        var res = await fetch(API_BASE + '/dashboard/profile', {
          headers: headers,
          credentials: 'same-origin'
        });
        if (res.status === 401) return { authenticated: false };
        var data = await res.json();
        if (!res.ok || !data.success || !data.data) return { authenticated: false };
        return { authenticated: true, superAdmin: !!data.data.is_super_admin, user: data.data };
      } catch (e) {
        // 网络异常时保守处理：按未认证走登录页，不误入后台
        return { authenticated: false };
      }
    }

    // 无权限页：已登录但不是超管时展示，阻止继续加载后台数据
    function renderNoPermission(user) {
      var sidebar = document.getElementById('sidebar');
      var mainWrap = document.getElementById('mainWrap');
      var topHeader = document.querySelector('.top-header');
      if (sidebar) sidebar.style.display = 'none';
      if (mainWrap) mainWrap.style.marginLeft = '0';
      if (topHeader) topHeader.style.display = 'none';
      var who = (user && (user.name || user.email)) ? ('（当前账号：' + esc(user.name || user.email) + '）') : '';
      var main = document.getElementById('main-content');
      if (main) {
        main.innerHTML = '<div style="max-width: 520px; margin: 100px auto; text-align: center;">' +
          '<div style="font-size: 3rem; margin-bottom: 20px;"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--warning);"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div>' +
          '<div style="font-size: 1.4rem; font-weight: 700; margin-bottom: 12px;">需要超级管理员权限</div>' +
          '<div style="color: var(--text-muted); margin-bottom: 28px; line-height: 1.7;">当前账号' + who + '不是超级管理员，无法访问管理后台。<br>请使用超级管理员账号登录。</div>' +
          '<div style="display: flex; gap: 12px; justify-content: center;">' +
            '<a class="btn btn-ghost" href="/dashboard">返回用户后台</a>' +
            '<button class="btn btn-primary" onclick="adminLogout()">切换账号</button>' +
          '</div>' +
        '</div>';
      }
    }

    // 供无权限页"切换账号"按钮调用
    function adminLogout() {
      clearAdminSession();
      fetch(API_BASE + '/setup/logout', { method: 'POST', credentials: 'same-origin' }).finally(function() { location.href = '/admin'; });
    }

    var _accountsById = {};
    var _providersData = [];
    var _usersData = [];
    var _adminLogPage = 0;
    var _adminLogLimit = 50;
    var _adminLogFilters = { status: '', category: '', q: '' };
    var _analyticsDays = parseInt(localStorage.getItem('teaven_admin_analytics_days') || '30', 10) || 30;

    // 更新侧栏用户头像和昵称
    function updateSidebarUser() {
      var name = localStorage.getItem('teaven_admin_name');
      var email = localStorage.getItem('teaven_admin_email');
      var avatarEl = document.querySelector('.sidebar-footer .user-avatar');
      var nameEl = document.querySelector('.sidebar-footer .user-name');
      var headerAvatar = document.querySelector('.header-actions .user-avatar');
      if (name) {
        var initial = name.charAt(0).toUpperCase();
        if (avatarEl) avatarEl.textContent = initial;
        if (nameEl) nameEl.textContent = name;
        if (headerAvatar) headerAvatar.textContent = initial;
      }
    }

    function esc(s) {
      if (!s) return '';
      return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    // 登出函数：清除 localStorage 并跳转到登录页
    function logout() {
      sessionStorage.removeItem('teaven_admin_key');
      localStorage.removeItem('teaven_admin_key');
      localStorage.removeItem('teaven_has_session');
      localStorage.removeItem('teaven_admin_name');
      localStorage.removeItem('teaven_admin_email');
      fetch(API_BASE + '/setup/logout', { method: 'POST', credentials: 'same-origin' }).finally(function() { location.reload(); });
    }

    async function api(path, opts) {
      opts = opts || {};
      var headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
      if (API_KEY) headers.Authorization = 'Bearer ' + API_KEY;
      var res = await fetch(API_BASE + path, {
        ...opts,
        headers: headers,
        credentials: 'same-origin'
      });

      var text = await res.text();
      var data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        // 服务端返回非 JSON（如 Cloudflare 错误页 / HTML）
        console.error('[api] Invalid JSON response for', path, 'status', res.status);
        toast('服务器返回了无效数据（状态码 ' + res.status + '），请稍后重试', 'error');
        throw new Error('Invalid JSON response: ' + text.substring(0, 200));
      }

      // 处理 401 错误：认证失败或 Key 过期
      if (res.status === 401) {
        console.warn('[api] Authentication failed for', path, ':', data && data.error);
        toast('登录已过期，请重新登录', 'warning');
        // 延迟 1 秒后登出，给用户看到提示的时间
        setTimeout(logout, 1000);
        throw new Error('Authentication expired');
      }

      if (!res.ok) {
        var errMsg = (data && data.error) || ('HTTP ' + res.status);
        toast(errMsg, 'error');
        throw new Error(errMsg);
      }
      return data;
    }

    // ===== 数据缓存层（两级 SWR：fresh -> stale+后台刷新 -> miss）=====
    // 仅缓存 GET 请求。写操作（POST/PUT/DELETE）成功后自动失效相关缓存。
    var _apiCache = {};
    var _pageRendered = {};
    var _pageDirty = {};
    var _preloadStarted = false;

    // 路由 -> 所属页面 section
    var _CACHE_SECTION_MAP = {
      '/admin/stats': 'dashboard',
      '/admin/tenants': 'users',
      '/admin/providers': 'providers',
      '/admin/accounts': 'accounts',
      '/admin/logs': 'logs',
      '/admin/analytics': 'analytics',
      '/admin/settings': 'settings'
    };
    // 写操作路由 -> 需要失效的缓存前缀列表
    var _CACHE_INVALIDATE_MAP = {
      '/admin/tenants': ['/admin/tenants', '/admin/stats', '/admin/analytics'],
      '/admin/providers': ['/admin/providers', '/admin/stats', '/admin/analytics'],
      '/admin/accounts': ['/admin/accounts', '/admin/stats', '/admin/analytics'],
      '/admin/settings': ['/admin/settings']
    };
    // 路由 -> 两级 TTL（毫秒）：fresh 内直接返回，stale 内返回旧数据+后台刷新
    var _ROUTE_TTL = {
      '/admin/stats':      { fresh: 15000, stale: 120000 },  // 统计：15s 鲜, 2s 旧
      '/admin/analytics':  { fresh: 60000, stale: 300000 },  // 分析：60s 鲜, 5m 旧（10 查询很重）
      '/admin/logs':       { fresh: 10000, stale: 60000 },   // 日志：10s 鲜, 1m 旧
      '/admin/tenants':    { fresh: 30000, stale: 120000 },  // 用户：30s 鲜, 2m 旧
      '/admin/providers':  { fresh: 30000, stale: 120000 },  // 通道：30s 鲜, 2m 旧
      '/admin/accounts':   { fresh: 30000, stale: 120000 },  // 账号：30s 鲜, 2m 旧
      '/admin/settings':   { fresh: 60000, stale: 300000 },  // 设置：60s 鲜, 5m 旧（很少变）
    };
    var _DEFAULT_TTL = { fresh: 30000, stale: 120000 };

    function _getRouteTTL(key) {
      var matched = '';
      Object.keys(_ROUTE_TTL).forEach(function(prefix) {
        if (key.indexOf(prefix) === 0 && prefix.length > matched.length) matched = prefix;
      });
      return matched ? _ROUTE_TTL[matched] : _DEFAULT_TTL;
    }

    function sectionForCacheKey(key) {
      var matched = '';
      Object.keys(_CACHE_SECTION_MAP).forEach(function(prefix) {
        if (key.indexOf(prefix) === 0 && prefix.length > matched.length) matched = prefix;
      });
      return matched ? _CACHE_SECTION_MAP[matched] : '';
    }

    function markPagesDirtyForCache(prefix) {
      Object.keys(_CACHE_SECTION_MAP).forEach(function(cachePrefix) {
        if (!prefix || cachePrefix.indexOf(prefix) === 0 || prefix.indexOf(cachePrefix) === 0) {
          _pageDirty[_CACHE_SECTION_MAP[cachePrefix]] = true;
        }
      });
    }

    // 后台 SWR 刷新（带 inflight 去重，避免并发重复请求）
    function _revalidate(key, path, opts) {
      var entry = _apiCache[key];
      if (entry && entry.inflight) return; // 已有刷新在进行
      var p = api(path, opts).then(function(data) {
        _apiCache[key] = { t: Date.now(), data: data, inflight: null };
        var section = sectionForCacheKey(key);
        var currentSection = (location.hash || '#dashboard').slice(1);
        if (section && section === currentSection) {
          _pageDirty[section] = true;
          renderPage(section);
        }
      }).catch(function() {
        if (_apiCache[key]) _apiCache[key].inflight = null;
      });
      if (_apiCache[key]) _apiCache[key].inflight = p;
    }

    async function apiCache(path, opts) {
      opts = opts || {};
      var method = (opts.method || 'GET').toUpperCase();
      if (method !== 'GET') return api(path, opts);
      var key = path;
      var now = Date.now();
      var entry = _apiCache[key];
      var ttl = _getRouteTTL(key);
      var age = entry ? now - entry.t : Infinity;

      // Fresh：直接返回
      if (entry && entry.data && age < ttl.fresh) {
        return entry.data;
      }
      // Stale：返回旧数据，后台刷新
      if (entry && entry.data && age < ttl.stale) {
        _revalidate(key, path, opts);
        return entry.data;
      }
      // Miss：inflight 去重，否则发起新请求
      if (entry && entry.inflight) return entry.inflight;
      var p = api(path, opts).then(function(data) {
        _apiCache[key] = { t: Date.now(), data: data, inflight: null };
        return data;
      }).catch(function(e) {
        if (_apiCache[key]) _apiCache[key].inflight = null;
        throw e;
      });
      _apiCache[key] = { t: entry ? entry.t : 0, data: entry ? entry.data : null, inflight: p };
      return p;
    }

    function invalidateCache(prefix) {
      Object.keys(_apiCache).forEach(function(k) {
        if (!prefix || k.indexOf(prefix) === 0) {
          delete _apiCache[k];
        }
      });
      markPagesDirtyForCache(prefix);
    }

    // 写操作成功后才失效缓存（失败不失效，避免无谓刷新）
    async function apiMutate(path, opts) {
      var result = await api(path, opts);
      Object.keys(_CACHE_INVALIDATE_MAP).forEach(function(route) {
        if (path.indexOf(route) === 0) {
          _CACHE_INVALIDATE_MAP[route].forEach(function(p) { invalidateCache(p); });
        }
      });
      return result;
    }

    // ===== 骨架屏（切换瞬间立刻渲染页面骨架，避免白屏等待）=====
    function skeleton(opts) {
      opts = opts || {};
      var title = opts.title || '';
      var subtitle = opts.subtitle || '';
      var lines = opts.lines || 5;
      var cards = opts.cards || 0;
      var html = '';
      if (title) {
        html += '<div class="page-header"><h1 class="page-title">' + esc(title) + '</h1>';
        if (subtitle) html += '<p class="page-subtitle">' + esc(subtitle) + '</p>';
        html += '</div>';
      }
      if (cards > 0) {
        html += '<div class="stats-grid" style="grid-template-columns:repeat(' + Math.min(cards, 4) + ',1fr);margin-bottom:28px">';
        for (var i = 0; i < cards; i++) {
          html += '<div class="stat-card"><div class="sk sk-line" style="width:40%;height:12px;margin-bottom:12px"></div><div class="sk sk-line" style="width:60%;height:28px"></div></div>';
        }
        html += '</div>';
      }
      html += '<div class="card"><div class="card-header"><div class="sk sk-line" style="width:140px;height:16px"></div></div>';
      for (var j = 0; j < lines; j++) {
        html += '<div class="list-item"><div class="list-item-info"><div class="sk sk-line" style="width:' + (40 + (j * 7) % 40) + '%;height:14px;margin-bottom:8px"></div><div class="sk sk-line" style="width:' + (60 + (j * 5) % 30) + '%;height:12px"></div></div></div>';
      }
      html += '</div>';
      return html;
    }

    function toast(msg, type) {
      type = type || 'success';
      var c = document.getElementById('toast-container');
      var icons = {
        success:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        error:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
        warning:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        info:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
      };
      var el = document.createElement('div');
      el.className = 'toast toast-' + type;
      el.innerHTML = (icons[type] || icons.info);
      var text = document.createElement('span');
      text.textContent = msg || '';
      el.appendChild(text);
      c.appendChild(el);
      setTimeout(function(){el.style.opacity='0';el.style.transform='translateX(100%)';el.style.transition='all .3s';setTimeout(function(){el.remove()},300)},3500);
    }

    // ===== Hash 路由 (SPA Navigation) =====
    var PAGE_TITLES = {dashboard:'仪表盘',users:'用户管理',providers:'发送通道',accounts:'发件账号',logs:'发送日志',analytics:'数据分析',settings:'系统设置'};
    var PRELOAD_PAGES = ['dashboard', 'users', 'providers', 'accounts', 'settings'];
    var DYNAMIC_PAGES = { dashboard: 1, logs: 1, analytics: 1 };

    function normalizePage(page) {
      return PAGE_TITLES[page] ? page : 'dashboard';
    }

    function pageSectionHtml() {
      return Object.keys(PAGE_TITLES).map(function(page) {
        return '<section class="page-section" id="page-' + page + '" data-page="' + page + '"></section>';
      }).join('');
    }

    function ensurePageSections() {
      var root = document.getElementById('main-content');
      if (!root.querySelector('.page-section')) {
        root.innerHTML = pageSectionHtml();
      }
      return root;
    }

    function getPageContainer(page) {
      ensurePageSections();
      return document.getElementById('page-' + page);
    }

    function setActivePageSection(page) {
      ensurePageSections();
      document.querySelectorAll('.page-section').forEach(function(el) {
        el.classList.toggle('active', el.getAttribute('data-page') === page);
      });
    }

    function cachePrefixesForPage(page) {
      var prefixes = [];
      Object.keys(_CACHE_SECTION_MAP).forEach(function(prefix) {
        if (_CACHE_SECTION_MAP[prefix] === page) prefixes.push(prefix);
      });
      return prefixes;
    }

    function invalidatePageCache(page) {
      cachePrefixesForPage(page).forEach(function(prefix) { invalidateCache(prefix); });
    }

    function setPageSkeleton(page, main) {
      if (page === 'dashboard') main.innerHTML = skeleton({title:'全局总览',subtitle:'PLATFORM OVERVIEW',cards:4,lines:4});
      else if (page === 'users') main.innerHTML = skeleton({title:'用户管理',subtitle:'USER MANAGEMENT',lines:5});
      else if (page === 'providers') main.innerHTML = skeleton({title:'发送通道',subtitle:'PROVIDERS',lines:4});
      else if (page === 'accounts') main.innerHTML = skeleton({title:'发件账号',subtitle:'SENDER ACCOUNTS MANAGEMENT',lines:5});
      else if (page === 'logs') main.innerHTML = skeleton({title:'发送日志',subtitle:'GLOBAL MAIL DELIVERY LOGS',lines:8});
      else if (page === 'analytics') main.innerHTML = skeleton({title:'数据分析',subtitle:'ANALYTICS',cards:4,lines:6});
      else if (page === 'settings') main.innerHTML = skeleton({title:'系统设置',subtitle:'SYSTEM SETTINGS',lines:4});
    }

    function refreshPageInBackground(page) {
      // 不失效缓存，让 apiCache 的两级 SWR 自行决定：fresh 直返，stale 后台刷新
      _pageDirty[page] = true;
      renderPage(page);
    }

    function preloadCorePages(activePage) {
      if (_preloadStarted) return;
      _preloadStarted = true;
      PRELOAD_PAGES.forEach(function(page) {
        if (page === activePage) return;
        setTimeout(function() { renderPage(page); }, 0);
      });
    }

    function showSection(section) {
      section = normalizePage(section);
      // Update hash without triggering event if needed
      if (location.hash !== '#' + section) {
        history.replaceState(null, '', '#' + section);
      }
      setActivePageSection(section);
      // Switch active nav
      document.querySelectorAll('.nav-item').forEach(function(el) {
        el.classList.toggle('active', el.getAttribute('data-page') === section);
      });
      // Update breadcrumb
      var bp = document.getElementById('breadcrumbPageAdm');
      if (bp) bp.textContent = PAGE_TITLES[section] || section;
      // Render page content
      if (!_pageRendered[section] || _pageDirty[section]) {
        renderPage(section);
      } else {
        // 已渲染页面：SWR 刷新（apiCache 自动决定 fresh 直返 / stale 后台刷新 / miss 拉取）
        refreshPageInBackground(section);
      }
    }

    // Nav click -> change hash
    document.querySelector('.sidebar-nav').addEventListener('click', function(e) {
      var link = e.target.closest('[data-page]');
      if (!link) return;
      e.preventDefault();
      var page = link.getAttribute('data-page');
      location.hash = '#' + page;
    });

    // Hash change -> show section
    window.addEventListener('hashchange', function() {
      showSection((location.hash || '#dashboard').slice(1));
    });

    function renderPage(page, forceFresh) {
      page = normalizePage(page);
      var bp = document.getElementById('breadcrumbPageAdm');
      var names = {dashboard:'仪表盘',users:'用户管理',providers:'发送通道',accounts:'发件账号',logs:'发送日志',analytics:'数据分析',settings:'系统设置'};
      if (bp) bp.textContent = names[page] || page;
      var main = getPageContainer(page);
      if (!forceFresh && _pageRendered[page] && !_pageDirty[page] && !DYNAMIC_PAGES[page]) return Promise.resolve();
      // 首次进入显示骨架；已有内容的自动/后台刷新不闪屏。
      if ((!_pageRendered[page] || !main.innerHTML) && !forceFresh) setPageSkeleton(page, main);
      if (forceFresh) {
        invalidatePageCache(page);
        if (!_pageRendered[page] && !main.innerHTML) setPageSkeleton(page, main);
      }
      var rendered;
      switch(page) {
        case 'dashboard': rendered = renderOverview(main); break;
        case 'users': rendered = renderUsers(main); break;
        case 'providers': rendered = renderProviders(main); break;
        case 'accounts': rendered = renderAllAccounts(main); break;
        case 'logs': rendered = renderLogs(main); break;
        case 'analytics': rendered = renderAnalytics(main); break;
        case 'settings': rendered = renderSettings(main); break;
      }
      return Promise.resolve(rendered).then(function() {
        _pageRendered[page] = true;
        _pageDirty[page] = false;
      }).catch(function(e) {
        _pageDirty[page] = true;
        if (!main.innerHTML) {
          main.innerHTML = '<div style="max-width:480px;margin:100px auto;text-align:center"><div style="color:var(--danger);font-size:1.2rem;margin-bottom:16px">加载失败</div><div style="color:var(--text-muted);margin-bottom:24px">' + esc(e.message || String(e)) + '</div><button class="btn btn-primary" onclick="renderPage(\\'' + page + '\\', true)">重试</button></div>';
        }
      });
    }

    // 发送日志
    async function renderLogs(main) {
      var offset = _adminLogPage * _adminLogLimit;
      var params = new URLSearchParams({ limit: String(_adminLogLimit), offset: String(offset) });
      if (_adminLogFilters.status) params.set('status', _adminLogFilters.status);
      if (_adminLogFilters.category) params.set('category', _adminLogFilters.category);
      if (_adminLogFilters.q) params.set('q', _adminLogFilters.q);

      var resp = await apiCache('/admin/logs?' + params.toString());
      var logs = resp.data || [];
      var meta = resp.meta || { total: logs.length, limit: _adminLogLimit, offset: offset };
      var totalPages = Math.max(Math.ceil((meta.total || 0) / _adminLogLimit), 1);

      main.innerHTML = \`
        <div class="page-header">
          <h1 class="page-title">发送日志</h1>
          <p class="page-subtitle">GLOBAL MAIL DELIVERY LOGS</p>
        </div>

        <div class="toolbar">
          <div class="toolbar-left">
            <input class="search-input" id="admin-log-q" value="\${esc(_adminLogFilters.q)}" placeholder="搜索收件人、主题、用户">
            <select class="filter-select" id="admin-log-status">
              <option value="">全部状态</option>
              <option value="pending"\${_adminLogFilters.status === 'pending' ? ' selected' : ''}>等待中</option>
              <option value="sent"\${_adminLogFilters.status === 'sent' ? ' selected' : ''}>已发送</option>
              <option value="delivered"\${_adminLogFilters.status === 'delivered' ? ' selected' : ''}>已送达</option>
              <option value="failed"\${_adminLogFilters.status === 'failed' ? ' selected' : ''}>失败</option>
              <option value="bounced"\${_adminLogFilters.status === 'bounced' ? ' selected' : ''}>退信</option>
              <option value="spam"\${_adminLogFilters.status === 'spam' ? ' selected' : ''}>垃圾邮件</option>
            </select>
            <select class="filter-select" id="admin-log-category">
              <option value="">全部分类</option>
              <option value="VERIFY"\${_adminLogFilters.category === 'VERIFY' ? ' selected' : ''}>验证邮件</option>
              <option value="NOTIFY"\${_adminLogFilters.category === 'NOTIFY' ? ' selected' : ''}>通知邮件</option>
              <option value="MARKETING"\${_adminLogFilters.category === 'MARKETING' ? ' selected' : ''}>营销邮件</option>
              <option value="SYSTEM"\${_adminLogFilters.category === 'SYSTEM' ? ' selected' : ''}>系统邮件</option>
              <option value="SECURITY_ALERT"\${_adminLogFilters.category === 'SECURITY_ALERT' ? ' selected' : ''}>安全警报</option>
            </select>
          </div>
          <div class="toolbar-right">
            <button class="btn btn-secondary" onclick="resetAdminLogFilters()">重置</button>
            <button class="btn btn-primary" onclick="applyAdminLogFilters()">筛选</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">日志列表</div>
              <div class="card-subtitle">共 \${meta.total || 0} 条记录</div>
            </div>
          </div>
          \${logs.length === 0 ? \`
            <div class="empty-state">
              <div class="empty-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
              <div class="empty-title">暂无日志</div>
              <div class="empty-desc">发信后可在这里查看全局投递记录和失败原因。</div>
            </div>
          \` : \`
            <div class="list-card" style="border:0;border-radius:0;">
              \${logs.map(function(l) {
                return '<div class="list-item">' +
                  '<div class="list-item-info">' +
                    '<div class="list-item-title">' + esc(l.to_email) + '</div>' +
                    '<div class="list-item-subtitle">' + formatLogTime(l.created_at) + ' · ' + esc(l.subject) + '</div>' +
                    '<div class="list-item-subtitle">用户: ' + esc(l.user_email || l.user_name || '-') + ' · 通道: ' + esc(l.provider_name || '-') + ' · 账号: ' + esc(l.account_email || l.account_name || '-') + '</div>' +
                  '</div>' +
                  '<div class="list-item-actions">' +
                    '<span class="badge badge-info">' + esc(categoryLabel(l.category)) + '</span>' +
                    '<span class="badge ' + logStatusBadge(l.status) + '">' + esc(statusLabel(l.status)) + '</span>' +
                    '<span style="color: var(--text-muted); font-size: 0.8rem;">重试: ' + (l.retry_count || 0) + '</span>' +
                    '<button class="btn btn-sm btn-ghost" data-logid="' + esc(l.id) + '" onclick="showAdminLogDetail(this.dataset.logid)">详情</button>' +
                  '</div>' +
                '</div>';
              }).join('')}
            </div>
          \`}
        </div>

        <div class="pagination">
          <div>第 \${_adminLogPage + 1} / \${totalPages} 页，当前 \${logs.length} 条</div>
          <div class="pagination-pages">
            <button class="pagination-btn" onclick="prevAdminLogPage()" \${_adminLogPage <= 0 ? 'disabled' : ''}>&lt;</button>
            <button class="pagination-btn active">\${_adminLogPage + 1}</button>
            <button class="pagination-btn" onclick="nextAdminLogPage()" \${_adminLogPage + 1 >= totalPages ? 'disabled' : ''}>&gt;</button>
          </div>
        </div>
      \`;

      var qInput = document.getElementById('admin-log-q');
      if (qInput) {
        qInput.addEventListener('keydown', function(e) {
          if (e.key === 'Enter') applyAdminLogFilters();
        });
      }
      prefetchLogPage(_adminLogPage - 1);
      prefetchLogPage(_adminLogPage + 1);
    }

    // 预取相邻日志页（apiCache 自带 inflight 去重，无需额外缓存层）
    function prefetchLogPage(page) {
      if (page < 0) return;
      var offset = page * _adminLogLimit;
      var params = new URLSearchParams({ limit: String(_adminLogLimit), offset: String(offset) });
      if (_adminLogFilters.status) params.set('status', _adminLogFilters.status);
      if (_adminLogFilters.category) params.set('category', _adminLogFilters.category);
      if (_adminLogFilters.q) params.set('q', _adminLogFilters.q);
      apiCache('/admin/logs?' + params.toString()).catch(function() {});
    }

    function applyAdminLogFilters() {
      _adminLogFilters = {
        status: document.getElementById('admin-log-status').value,
        category: document.getElementById('admin-log-category').value,
        q: document.getElementById('admin-log-q').value.trim()
      };
      _adminLogPage = 0;
      invalidateCache('/admin/logs'); // 筛选条件变更，清空旧日志缓存
      renderPage('logs');
    }

    function resetAdminLogFilters() {
      _adminLogFilters = { status: '', category: '', q: '' };
      _adminLogPage = 0;
      invalidateCache('/admin/logs');
      renderPage('logs');
    }

    function prevAdminLogPage() {
      if (_adminLogPage > 0) {
        _adminLogPage--;
        renderPage('logs');
        prefetchLogPage(_adminLogPage - 1);
        prefetchLogPage(_adminLogPage + 1);
      }
    }

    function nextAdminLogPage() {
      _adminLogPage++;
      renderPage('logs');
      prefetchLogPage(_adminLogPage - 1);
      prefetchLogPage(_adminLogPage + 1);
    }

    function logStatusBadge(status) {
      return status === 'sent' || status === 'delivered' ? 'badge-success' : status === 'failed' || status === 'bounced' || status === 'spam' ? 'badge-danger' : status === 'pending' ? 'badge-warning' : 'badge-muted';
    }

    function statusLabel(status) {
      var labels = { pending:'等待中', sent:'已发送', delivered:'已送达', failed:'失败', bounced:'退信', spam:'垃圾邮件' };
      return labels[status] || status || '-';
    }

    function categoryLabel(category) {
      var labels = { VERIFY:'验证邮件', NOTIFY:'通知邮件', MARKETING:'营销邮件', SYSTEM:'系统邮件', SECURITY_ALERT:'安全警报' };
      return labels[category] || category || '-';
    }

    function formatLogTime(value) {
      if (!value) return '-';
      var d = new Date(value);
      var Y = d.getFullYear();
      var M = String(d.getMonth() + 1).padStart(2, '0');
      var D = String(d.getDate()).padStart(2, '0');
      var h = String(d.getHours()).padStart(2, '0');
      var m = String(d.getMinutes()).padStart(2, '0');
      var s = String(d.getSeconds()).padStart(2, '0');
      return Y + '-' + M + '-' + D + ' ' + h + ':' + m + ':' + s;
    }

    async function showAdminLogDetail(id) {
      var resp = await api('/admin/logs/' + id);
      var l = resp.data;
      var overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.innerHTML = '<div class="modal modal-lg">' +
        '<div class="modal-title">发送日志详情</div>' +
        '<div class="grid-2" style="margin: 20px 0;">' +
          logDetailItem('状态', '<span class="badge ' + logStatusBadge(l.status) + '">' + esc(statusLabel(l.status)) + '</span>') +
          logDetailItem('分类', esc(categoryLabel(l.category))) +
          logDetailItem('收件人', esc(l.to_email)) +
          logDetailItem('发送时间', esc(formatLogTime(l.created_at))) +
          logDetailItem('用户', esc((l.user_name || '-') + ' / ' + (l.user_email || '-'))) +
          logDetailItem('API Key', esc((l.api_key_name || '-') + (l.api_key_prefix ? ' / ' + l.api_key_prefix : ''))) +
          logDetailItem('发送通道', esc((l.provider_name || '-') + (l.provider_type ? ' / ' + l.provider_type : ''))) +
          logDetailItem('发件账号', esc((l.account_name || '-') + (l.account_email ? ' / ' + l.account_email : ''))) +
          logDetailItem('模板', esc((l.template_code || '-') + (l.template_name ? ' / ' + l.template_name : ''))) +
          logDetailItem('重试次数', String(l.retry_count || 0)) +
        '</div>' +
        '<div class="form-group"><label class="form-label">主题</label><div class="code-block">' + esc(l.subject || '-') + '</div></div>' +
        // [H-2] 不再展示 request_params 原始 JSON：管理端只回白名单元数据，且历史行可能残留变量明文。
        (l.error_message ? '<div class="form-group"><label class="form-label">错误信息</label><div class="code-block" style="color: var(--danger);">' + esc(l.error_message) + '</div></div>' : '') +
        (l.provider_response ? '<div class="form-group"><label class="form-label">Provider 响应</label><div class="code-block">' + esc(l.provider_response) + '</div></div>' : '') +
        '<div class="modal-footer"><button class="btn btn-primary" onclick="this.closest(&#39;.modal-overlay&#39;).remove()">关闭</button></div>' +
      '</div>';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    }

    function logDetailItem(label, valueHtml) {
      return '<div style="padding: 12px 14px; background: var(--bg-base); border: 1px solid var(--border-light); border-radius: var(--radius-sm);">' +
        '<div style="font-size: .68rem; color: var(--text-muted); margin-bottom: 4px;">' + esc(label) + '</div>' +
        '<div style="font-size: .82rem; color: var(--text-primary); word-break: break-all;">' + valueHtml + '</div>' +
      '</div>';
    }
    async function renderAnalytics(main) {
      var days = _analyticsDays;
      var resp = await apiCache('/admin/analytics?days=' + days);
      if (!resp.success) {
        main.innerHTML = '<div style="max-width:480px;margin:100px auto;text-align:center"><div style="color:var(--danger);font-size:1.2rem;margin-bottom:16px">\u52a0\u8f7d\u5931\u8d25</div><div style="color:var(--text-muted);margin-bottom:24px">' + esc(resp.error || '') + '</div><button class="btn btn-primary" onclick="renderPage(\\'analytics\\')">\u91cd\u8bd5</button></div>';
        return;
      }
      var d = resp.data;
      var s = d.summary;
      var r = d.range;
      var daysOpts = [7, 30, 90, 365];

      main.innerHTML = \`
        <div class="page-header">
          <h1 class="page-title">\u6570\u636e\u5206\u6790</h1>
          <p class="page-subtitle">ANALYTICS</p>
        </div>

        <div class="toolbar">
          <div class="toolbar-left" style="display:flex;align-items:center;gap:8px">
            <span style="font-size:.82rem;color:var(--text-muted);font-weight:500">\u65f6\u95f4\u8303\u56f4\uff1a</span>
            \${daysOpts.map(function(opt) {
              return '<button class="btn ' + (opt === days ? 'btn-primary' : 'btn-secondary') + ' btn-sm" onclick="setAnalyticsDays(' + opt + ')">\u8fd1 ' + opt + ' \u5929</button>';
            }).join('')}
          </div>
          <div class="toolbar-right">
            <span style="font-size:.72rem;color:var(--text-muted);font-family:var(--font-mono)">\${esc(r.start_date)} ~ \${esc(r.end_date)}</span>
          </div>
        </div>

        <div class="stats-grid" style="grid-template-columns:repeat(5,1fr)">
          <div class="stat-card">
            <div class="stat-label">\u603b\u53d1\u9001</div>
            <div class="stat-value orange">\${fmtNum(s.total)}</div>
            <div class="stat-change">\u5c01\u90ae\u4ef6</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">\u6210\u529f\u7387</div>
            <div class="stat-value green">\${s.success_rate}%</div>
            <div class="stat-change">\${fmtNum(s.success)}/\${fmtNum(s.total - s.pending)} \u5df2\u5b8c\u6210</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">\u6d3b\u8dc3\u7528\u6237</div>
            <div class="stat-value blue">\${fmtNum(s.active_users)}</div>
            <div class="stat-change">\${fmtNum(r.days)}\u5929\u5185\u53d1\u4fe1\u7528\u6237</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">\u65e5\u5747\u53d1\u9001</div>
            <div class="stat-value purple">\${fmtNum(s.avg_per_day)}</div>
            <div class="stat-change">\u5c01/\u5929</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">\u5f85\u5904\u7406</div>
            <div class="stat-value amber">\${fmtNum(s.queue_queued)}</div>
            <div class="stat-change">\u961f\u5217\u4e2d \u00b7 \u5904\u7406\u4e2d: \${fmtNum(s.queue_processing)} \u00b7 \u5931\u8d25: \${fmtNum(s.queue_failed)}</div>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:20px">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">\u6bcf\u65e5\u8d8b\u52bf</div>
                <div class="card-subtitle">DAILY TREND</div>
              </div>
            </div>
            <div class="card-body">
              \${renderDailyChart(d.daily)}
            </div>
          </div>
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">\u72b6\u6001\u5206\u5e03</div>
                <div class="card-subtitle">STATUS BREAKDOWN</div>
              </div>
            </div>
            <div class="card-body">
              \${renderDonut(d.status_breakdown)}
            </div>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:20px">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">\u5206\u7c7b\u7edf\u8ba1</div>
                <div class="card-subtitle">CATEGORY BREAKDOWN</div>
              </div>
            </div>
            <div class="card-body" style="padding:16px 20px">
              \${renderRankTable(d.category_breakdown, 'category', '\u5206\u7c7b')}
            </div>
          </div>
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">\u6700\u8fd1\u5931\u8d25</div>
                <div class="card-subtitle">RECENT ERRORS</div>
              </div>
            </div>
            <div class="card-body" style="padding:16px 20px">
              \${d.recent_errors.length === 0 ? '<div style="text-align:center;padding:32px;color:var(--text-muted);font-size:.82rem">\u6682\u65e0\u5931\u8d25\u8bb0\u5f55</div>' : renderErrorList(d.recent_errors)}
            </div>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:20px">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">\u7528\u6237\u6392\u884c</div>
                <div class="card-subtitle">TOP USERS</div>
              </div>
            </div>
            <div class="card-body" style="padding:16px 20px">
              \${renderRankTable(d.top_users, 'name', '\u7528\u6237')}
            </div>
          </div>
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">\u901a\u9053\u6392\u884c</div>
                <div class="card-subtitle">TOP PROVIDERS</div>
              </div>
            </div>
            <div class="card-body" style="padding:16px 20px">
              \${renderRankTable(d.top_providers, 'name', '\u901a\u9053')}
            </div>
          </div>
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">\u8d26\u53f7\u6392\u884c</div>
                <div class="card-subtitle">TOP ACCOUNTS</div>
              </div>
            </div>
            <div class="card-body" style="padding:16px 20px">
              \${renderRankTable(d.top_accounts, 'name', '\u8d26\u53f7')}
            </div>
          </div>
        </div>
      \`;
    }

    function setAnalyticsDays(days) {
      _analyticsDays = days;
      localStorage.setItem('teaven_admin_analytics_days', String(days));
      renderPage('analytics', true);
    }

    function fmtNum(n) {
      if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
      if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
      return String(n);
    }

    function renderDailyChart(daily) {
      if (!daily || daily.length === 0) return '<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:.82rem">\u6682\u65e0\u6570\u636e</div>';
      var maxTotal = 1;
      daily.forEach(function(r) { if (r.total > maxTotal) maxTotal = r.total; });
      var html = '<div class="simple-chart" style="height:160px">';
      // \u663e\u793a\u4e2d\u95f4\u7684\u90e8\u5206\u8282\u70b9\uff0c\u9650\u5236\u6700\u591a 60 \u6746
      var step = Math.max(1, Math.floor(daily.length / 55));
      for (var i = 0; i < daily.length; i += step) {
        var r = daily[i];
        var pct = Math.max(3, (r.total / maxTotal) * 100);
        var label = r.date ? r.date.substring(5) : '';
        html += '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:10px">' +
          '<div class="chart-value" style="position:static;transform:none;font-size:.58rem">' + r.total + '</div>' +
          '<div class="chart-bar orange" style="height:' + pct.toFixed(0) + '%;width:100%"></div>' +
          (daily.length <= 31 ? '<div class="chart-label" style="font-size:.55rem">' + esc(label) + '</div>' : '') +
        '</div>';
      }
      html += '</div>';
      html += '<div style="display:flex;gap:20px;justify-content:center;margin-top:8px;font-size:.7rem;color:var(--text-muted)">' +
        '<span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--primary);vertical-align:middle;margin-right:4px"></span>\u6210\u529f: ' + fmtNum(daily.map(function(r){return r.success;}).reduce(function(a,b){return a+b;},0)) + '</span>' +
        '<span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--danger);vertical-align:middle;margin-right:4px"></span>\u5931\u8d25: ' + fmtNum(daily.map(function(r){return r.failed;}).reduce(function(a,b){return a+b;},0)) + '</span>' +
      '</div>';
      return html;
    }

    function renderDonut(breakdown) {
      if (!breakdown || breakdown.length === 0) return '<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:.82rem">\u6682\u65e0\u6570\u636e</div>';
      var colors = { sent:'#f97316', delivered:'#059669', pending:'#d97706', failed:'#dc2626', bounced:'#7c3aed', spam:'#6b7280' };
      var labels = { sent:'\u5df2\u53d1\u9001', delivered:'\u5df2\u9001\u8fbe', pending:'\u7b49\u5f85\u4e2d', failed:'\u5931\u8d25', bounced:'\u9000\u4fe1', spam:'\u5783\u573e\u90ae\u4ef6' };
      var total = breakdown.reduce(function(acc, r){return acc + r.count;}, 0);
      if (total === 0) return '<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:.82rem">\u6682\u65e0\u6570\u636e</div>';
      var svgSize = 140;
      var cx = svgSize / 2, cy = svgSize / 2, r2 = 56;
      var circumference = 2 * Math.PI * r2;
      var offset = 0;
      var slices = '';
      var legend = '<div class="donut-legend">';
      breakdown.forEach(function(item) {
        var pct = (item.count / total) * 100;
        var len = (pct / 100) * circumference;
        var color = colors[item.status] || '#9ca3af';
        slices += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r2 + '" fill="none" stroke="' + color + '" stroke-width="20" stroke-dasharray="' + len + ' ' + (circumference - len) + '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')" style="transition:all .3s"/>';
        offset += len;
        legend += '<div class="donut-legend-item"><span class="donut-legend-dot" style="background:' + color + '"></span>' + esc(labels[item.status] || item.status) + '<span class="donut-legend-value">' + fmtNum(item.count) + '</span></div>';
      });
      legend += '</div>';
      return '<div class="donut-wrap"><div class="donut-svg"><svg width="' + svgSize + '" height="' + svgSize + '" viewBox="0 0 ' + svgSize + ' ' + svgSize + '">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r2 + '" fill="none" stroke="var(--border)" stroke-width="20"/>' +
        slices +
        '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="22" font-weight="800" fill="var(--text-primary)">' + total + '</text>' +
        '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="10" fill="var(--text-muted)">\u603b\u8ba1</text>' +
      '</svg></div>' + legend + '</div>';
    }

    function renderRankTable(items, nameKey, nameLabel) {
      if (!items || items.length === 0) return '<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:.82rem">\u6682\u65e0\u6570\u636e</div>';
      var maxTotal = 1;
      items.forEach(function(r) { if (r.total > maxTotal) maxTotal = r.total; });
      var html = '';
      items.forEach(function(r, idx) {
        var pct = Math.max(5, (r.total / maxTotal) * 100);
        html += '<div style="margin-bottom:12px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">' +
            '<div style="font-size:.78rem;color:var(--text-primary);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">' +
              '<span style="display:inline-block;width:18px;height:18px;border-radius:50%;background:rgba(var(--primary-rgb),.12);color:var(--primary);text-align:center;line-height:18px;font-size:.65rem;font-weight:700;margin-right:6px">' + (idx + 1) + '</span>' +
              esc(r[nameKey] || '-') +
            '</div>' +
            '<div style="font-size:.72rem;color:var(--text-muted);white-space:nowrap;margin-left:8px">' + fmtNum(r.total) + ' / ' + r.success_rate + '%</div>' +
          '</div>' +
          '<div style="height:4px;background:var(--bg-input);border-radius:4px;overflow:hidden">' +
            '<div style="height:100%;width:' + pct.toFixed(0) + '%;background:linear-gradient(90deg,var(--primary),rgba(var(--primary-rgb),.4));border-radius:4px;transition:width .3s"></div>' +
          '</div>' +
        '</div>';
      });
      return html;
    }

    function renderErrorList(errors) {
      var html = '';
      errors.forEach(function(e) {
        html += '<div style="padding:10px 12px;background:var(--bg-base);border:1px solid var(--border-light);border-radius:var(--radius-sm);margin-bottom:8px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">' +
            '<div style="font-size:.78rem;font-weight:600;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">' + esc(e.to_email || '') + '</div>' +
            '<span class="badge badge-danger" style="font-size:.6rem;padding:1px 6px;margin-left:6px">' + esc(e.status || '') + '</span>' +
          '</div>' +
          '<div style="font-size:.7rem;color:var(--text-muted);margin-bottom:4px">' + esc(e.subject || '') + '</div>' +
          '<div style="font-size:.68rem;color:var(--danger);font-family:var(--font-mono);word-break:break-all">' + esc(e.error_message || '') + '</div>' +
          '<div style="font-size:.65rem;color:var(--text-muted);margin-top:4px">' + esc(formatLogTime(e.created_at)) + ' \u00b7 ' + esc(e.user_email || '-') + ' \u00b7 ' + esc(e.provider_name || '-') + ' \u00b7 ' + esc(e.account_email || '-') + '</div>' +
        '</div>';
      });
      return html;
    }
    function renderSettings(main) {
      main.innerHTML = \`
        <div class="page-header">
          <h1 class="page-title">系统设置</h1>
          <p class="page-subtitle">SYSTEM SETTINGS</p>
        </div>

        <style>
          .settings-card{margin-bottom:20px}
          .settings-card-body{padding:24px 28px;display:grid;grid-template-columns:1fr 1fr;gap:18px 28px}
          .settings-card-body .full-row{grid-column:1 / -1}
          .settings-field-desc{font-size:.72rem;color:var(--text-muted);margin-top:4px;line-height:1.5}
          .settings-input-suffix{display:flex;align-items:center;gap:8px}
          .settings-input-suffix .form-input{flex:1}
          .settings-input-suffix .suffix{font-size:.78rem;color:var(--text-muted);white-space:nowrap}
          .settings-toggle{position:relative;display:inline-block;width:42px;height:24px;cursor:pointer;flex-shrink:0}
          .settings-toggle input{opacity:0;width:0;height:0;position:absolute}
          .settings-toggle-slider{position:absolute;inset:0;background:var(--border);border-radius:100px;transition:.2s}
          .settings-toggle-slider:before{content:'';position:absolute;width:18px;height:18px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.2s;box-shadow:0 1px 3px rgba(0,0,0,.2)}
          .settings-toggle input:checked + .settings-toggle-slider{background:var(--primary)}
          .settings-toggle input:checked + .settings-toggle-slider:before{transform:translateX(18px)}
          .settings-toggle-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 16px;background:var(--bg-base);border:1px solid var(--border-light);border-radius:var(--radius-sm)}
          .settings-toggle-row.maintenance-on{border-color:rgba(217,119,6,.4);background:rgba(217,119,6,.06)}
          .settings-toggle-text{flex:1}
          .settings-toggle-text .t-title{font-size:.85rem;font-weight:600;color:var(--text-primary)}
          .settings-toggle-text .t-desc{font-size:.72rem;color:var(--text-muted);margin-top:2px}
          .settings-card-footer{padding:12px 28px;border-top:1px solid var(--border-light);font-size:.7rem;color:var(--text-muted);font-family:var(--font-mono)}
          .settings-banner{display:flex;align-items:center;gap:10px;padding:12px 16px;background:rgba(217,119,6,.1);border:1px solid rgba(217,119,6,.3);border-radius:var(--radius-sm);color:var(--warning);font-size:.82rem;font-weight:500;margin-bottom:20px}
          .settings-sysinfo{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
          .settings-sysinfo-item{padding:14px 16px;background:var(--bg-base);border:1px solid var(--border-light);border-radius:var(--radius-sm)}
          .settings-sysinfo-item .s-label{font-size:.68rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}
          .settings-sysinfo-item .s-value{font-size:.9rem;font-weight:600;color:var(--text-primary);font-family:var(--font-mono)}
          @media (max-width:768px){.settings-card-body{grid-template-columns:1fr}.settings-sysinfo{grid-template-columns:1fr}}
        </style>

        <div class="toolbar">
          <div class="toolbar-left"></div>
          <div class="toolbar-right">
            <button class="btn btn-ghost" onclick="renderPage('settings', true)">重置</button>
            <button class="btn btn-primary" id="settings-save-btn" onclick="saveSettings()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              保存设置
            </button>
          </div>
        </div>

        <div id="settings-banner-area"></div>
        <div id="settings-cards-area"><div style="text-align:center;padding:64px;color:var(--text-muted)">加载设置中...</div></div>

        <div class="card settings-card" style="margin-top:24px">
          <div class="card-header"><div style="font-size:.95rem;font-weight:600">系统信息</div><span class="badge badge-muted">只读</span></div>
          <div class="card-padded" style="padding:24px 28px">
            <div class="settings-sysinfo">
              <div class="settings-sysinfo-item"><div class="s-label">版本</div><div class="s-value">v1.0.0</div></div>
              <div class="settings-sysinfo-item"><div class="s-label">运行环境</div><div class="s-value">Cloudflare Workers</div></div>
              <div class="settings-sysinfo-item"><div class="s-label">数据库</div><div class="s-value">D1 + KV</div></div>
            </div>
          </div>
        </div>
      \`;

      // 拉取设置数据
      apiCache('/admin/settings').then(function(resp) {
        if (!resp.success) { document.getElementById('settings-cards-area').innerHTML = '<div class="card"><div class="card-padded" style="color:var(--text-muted)">设置加载失败：' + esc(resp.error || '未知错误') + '</div></div>'; return; }

        // 扁平化为 { key: { value, description, updated_at, updated_by } }
        var flat = {};
        Object.keys(resp.data || {}).forEach(function(cat) {
          (resp.data[cat] || []).forEach(function(item) { flat[item.key] = item; });
        });

        renderSettingsCards(flat);
      }).catch(function(e) {
        document.getElementById('settings-cards-area').innerHTML = '<div class="card"><div class="card-padded" style="color:var(--text-muted)">设置加载失败</div></div>';
      });

      // 设置区块定义（展示顺序）
      function renderSettingsCards(flat) {
        var sections = [
          {
            title: '平台设置', subtitle: 'PLATFORM',
            fields: [
              { key: 'platform_name', label: '平台名称', type: 'text', full: true, placeholder: 'Teaven Email' },
              { key: 'admin_contact_email', label: '管理员联系邮箱', type: 'email', placeholder: 'admin@example.com' },
              { key: 'announcement', label: '系统公告', type: 'textarea', full: true, placeholder: '展示给所有用户的公告内容（留空则不展示）' }
            ]
          },
          {
            title: '邮件发送', subtitle: 'MAIL DELIVERY',
            fields: [
              { key: 'default_max_retries', label: '默认最大重试次数', type: 'number', min: 0, max: 10, placeholder: '3', desc: '单封邮件发送失败后的最大重试次数' },
              { key: 'default_daily_limit_per_user', label: '每用户每日发送上限', type: 'number', min: 0, max: 1000000, placeholder: '1000', suffix: '封', desc: '0 表示不限制。超出后拒绝发信并返回 429' }
            ]
          },
          {
            title: '验证码', subtitle: 'VERIFICATION CODE',
            fields: [
              { key: 'verification_code_ttl_minutes', label: '验证码有效期', type: 'number', min: 1, max: 60, placeholder: '10', suffix: '分钟', desc: '调用方未指定时的默认有效期' },
              { key: 'verification_code_length', label: '验证码长度', type: 'number', min: 4, max: 10, placeholder: '6', suffix: '位', desc: '数字验证码的位数（4-10）' },
              { key: 'verification_max_attempts', label: '最大尝试次数', type: 'number', min: 1, max: 20, placeholder: '5', full: true, desc: '单条验证码的最大验证尝试次数，超出后作废' }
            ]
          },
          {
            title: '安全与维护', subtitle: 'SECURITY & MAINTENANCE',
            fields: [
              { key: 'maintenance_mode', label: '维护模式', type: 'toggle', desc: '开启后将拒绝所有发信与验证码请求（管理员后台不受影响）' },
              { key: 'maintenance_message', label: '维护提示信息', type: 'textarea', full: true, placeholder: '维护模式开启时返回给用户的提示信息' },
              { key: 'auto_api_key_ttl_hours', label: '登录 Key 有效期', type: 'number', min: 1, max: 168, placeholder: '24', suffix: '小时', desc: '账号密码登录自动创建的 API Key 有效期' }
            ]
          }
        ];

        var html = '';
        sections.forEach(function(sec) {
          // 计算该区块最近更新时间
          var latest = '';
          sec.fields.forEach(function(f) { var v = flat[f.key]; if (v && v.updated_at && v.updated_at > latest) latest = v.updated_at; });

          html += '<div class="card settings-card">';
          html += '<div class="card-header"><div style="font-size:.95rem;font-weight:600">' + esc(sec.title) + '</div><span style="font-size:.66rem;color:var(--text-muted);font-family:var(--font-mono);letter-spacing:.06em">' + esc(sec.subtitle) + '</span></div>';
          html += '<div class="settings-card-body">';
          sec.fields.forEach(function(f) {
            var v = flat[f.key] ? flat[f.key].value : '';
            var desc = f.desc || (flat[f.key] && flat[f.key].description) || '';
            html += '<div class="form-group' + (f.full ? ' full-row' : '') + '">';
            html += '<label class="form-label">' + esc(f.label) + '</label>';
            if (f.type === 'textarea') {
              html += '<textarea class="form-textarea" id="set-' + esc(f.key) + '" style="min-height:84px" placeholder="' + esc(f.placeholder || '') + '">' + esc(v) + '</textarea>';
            } else if (f.type === 'toggle') {
              var on = (v === '1' || v === 'true');
              html += '<div class="settings-toggle-row' + (on ? ' maintenance-on' : '') + '" id="set-maintenance-row">';
              html += '<div class="settings-toggle-text"><div class="t-title">' + (on ? '维护模式已开启' : '维护模式已关闭') + '</div><div class="t-desc">' + esc(desc) + '</div></div>';
              html += '<label class="settings-toggle"><input type="checkbox" id="set-' + esc(f.key) + '" ' + (on ? 'checked' : '') + ' onchange="onMaintenanceToggle(this.checked)"><span class="settings-toggle-slider"></span></label>';
              html += '</div>';
            } else {
              var suffix = f.suffix ? '<span class="suffix">' + esc(f.suffix) + '</span>' : '';
              html += '<div class="settings-input-suffix">';
              html += '<input class="form-input" id="set-' + esc(f.key) + '" type="' + esc(f.type) + '" value="' + esc(v) + '"' + (f.min !== undefined ? ' min="' + f.min + '"' : '') + (f.max !== undefined ? ' max="' + f.max + '"' : '') + ' placeholder="' + esc(f.placeholder || '') + '">';
              html += suffix + '</div>';
              if (desc) html += '<div class="settings-field-desc">' + esc(desc) + '</div>';
            }
            html += '</div>';
          });
          html += '</div>'; // body
          if (latest) {
            html += '<div class="settings-card-footer">最近更新：' + esc(formatLogTime(latest)) + '</div>';
          }
          html += '</div>';
        });
        document.getElementById('settings-cards-area').innerHTML = html;

        // 渲染维护模式横幅
        var mm = flat['maintenance_mode'];
        var mmOn = mm && (mm.value === '1' || mm.value === 'true');
        document.getElementById('settings-banner-area').innerHTML = mmOn
          ? '<div class="settings-banner"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>维护模式当前已开启，所有发信与验证码请求将被拒绝</div>'
          : '';
      }
    }

    function onMaintenanceToggle(on) {
      var row = document.getElementById('set-maintenance-row');
      if (!row) return;
      var title = row.querySelector('.t-title');
      if (on) {
        row.classList.add('maintenance-on');
        if (title) title.textContent = '维护模式已开启';
      } else {
        row.classList.remove('maintenance-on');
        if (title) title.textContent = '维护模式已关闭';
      }
    }

    async function saveSettings() {
      var btn = document.getElementById('settings-save-btn');
      if (btn) { btn.disabled = true; btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>保存中...'; }

      var keys = ['platform_name','admin_contact_email','announcement','default_max_retries','default_daily_limit_per_user','verification_code_ttl_minutes','verification_code_length','verification_max_attempts','maintenance_mode','maintenance_message','auto_api_key_ttl_hours'];
      var payload = {};
      for (var i = 0; i < keys.length; i++) {
        var el = document.getElementById('set-' + keys[i]);
        if (!el) continue;
        if (el.type === 'checkbox') {
          payload[keys[i]] = el.checked ? '1' : '0';
        } else {
          payload[keys[i]] = el.value;
        }
      }

      try {
        var resp = await apiMutate('/admin/settings', { method: 'PUT', body: JSON.stringify(payload) });
        if (resp.success) {
          toast('设置已保存');
          renderPage('settings');
        } else {
          toast(resp.error || '保存失败', 'error');
        }
      } catch (e) {
        // apiMutate 已弹 toast
      } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>保存设置'; }
      }
    }

    // 全局总览
    async function renderOverview(main) {
      var resp = await apiCache('/admin/stats');
      if (!resp.success) {
        main.innerHTML = '<div style="max-width: 480px; margin: 100px auto; text-align: center;">' +
          '<div style="color: var(--danger); font-size: 1.2rem; margin-bottom: 16px;">加载失败</div>' +
          '<div style="color: var(--text-muted); margin-bottom: 24px;">' + esc(resp.error || '无法加载数据') + '</div>' +
          '<button class="btn btn-primary" onclick="location.reload()">重新加载</button>' +
        '</div>';
        return;
      }
      var d = resp.data;

      main.innerHTML = \`
        <div class="page-header">
          <h1 class="page-title">全局总览</h1>
          <p class="page-subtitle">PLATFORM OVERVIEW</p>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
            <div class="stat-label">用户数</div>
            <div class="stat-value orange">\${d.users}</div>
            <div class="stat-change">个活跃用户</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon blue"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22v-5"/><path d="M9 8V2h6v6"/><path d="M15 8H9"/><path d="M3 17v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3"/></svg></div>
            <div class="stat-label">发送通道</div>
            <div class="stat-value blue">\${d.providers}</div>
            <div class="stat-change">个通道配置</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon purple"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></div>
            <div class="stat-label">发件账号</div>
            <div class="stat-value purple">\${d.accounts}</div>
            <div class="stat-change">个账号</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg></div>
            <div class="stat-label">模板数</div>
            <div class="stat-value orange">\${d.templates}</div>
            <div class="stat-change">个邮件模板</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg></div>
            <div class="stat-label">总邮件数</div>
            <div class="stat-value green">\${d.total_mails}</div>
            <div class="stat-change">封已发送</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
            <div class="stat-label">今日发送</div>
            <div class="stat-value orange">\${d.today_sent}</div>
            <div class="stat-change">封今日</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon red"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg></div>
            <div class="stat-label">今日失败</div>
            <div class="stat-value red">\${d.today_failed}</div>
            <div class="stat-change">封失败</div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">平台健康状态</div>
              <div class="card-subtitle">PLATFORM HEALTH STATUS</div>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
            <div style="text-align: center; padding: 32px 24px; background: var(--bg-base); border-radius: var(--radius-md);">
              <div style="font-size: 3rem; font-weight: 800; color: var(--success); margin-bottom: 12px;">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              </div>
              <div style="font-size: 1.1rem; font-weight: 600;">运行正常</div>
              <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">All Systems Operational</div>
            </div>
            <div style="text-align: center; padding: 32px 24px; background: var(--bg-base); border-radius: var(--radius-md);">
              <div style="font-size: 2.5rem; font-weight: 800; color: var(--primary);">\${d.users}</div>
              <div style="font-size: 1.1rem; font-weight: 600; margin-top: 8px;">活跃用户</div>
              <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">Active Users</div>
            </div>
            <div style="text-align: center; padding: 32px 24px; background: var(--bg-base); border-radius: var(--radius-md);">
              <div style="font-size: 2.5rem; font-weight: 800; color: var(--success);">\${d.today_sent > 0 ? ((d.today_sent - d.today_failed) / d.today_sent * 100).toFixed(1) : 100}%</div>
              <div style="font-size: 1.1rem; font-weight: 600; margin-top: 8px;">送达率</div>
              <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">Delivery Rate</div>
            </div>
          </div>
        </div>
      \`;
    }

    // 用户管理
    async function renderUsers(main) {
      var users = [];
      try {
        var resp = await apiCache('/admin/tenants');
        users = resp.data || [];
      } catch (e) {
        console.error('[renderUsers] Failed to load users:', e);
      }
      _usersData = users;

      main.innerHTML = \`
        <div class="page-header">
          <h1 class="page-title">用户管理</h1>
          <p class="page-subtitle">USER MANAGEMENT</p>
        </div>

        <div class="toolbar">
          <div class="toolbar-left"></div>
          <div class="toolbar-right">
            <button class="btn btn-primary" onclick="showCreateUserModal()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              新建用户
            </button>
          </div>
        </div>

        <div class="card">
          \${users.length === 0 ? \`
            <div style="text-align: center; padding: 64px 32px;">
              <div style="width: 80px; height: 80px; margin: 0 auto 24px; background: var(--bg-base); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--text-muted);"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: 8px;">暂无用户</div>
              <div style="font-size: 0.9rem; color: var(--text-muted);">创建第一个用户开始使用平台</div>
            </div>
          \` : \`
            <div class="list-card">
              \${users.map(function(t) {
                return '<div class="list-item">' +
                  '<div class="list-item-info">' +
                    '<div class="list-item-title">' +
                      esc(t.name) +
                      (t.is_super_admin ? '<span class="badge-super">超管</span>' : '') +
                    '</div>' +
                    '<div class="list-item-subtitle">' + esc(t.email) + ' · API Keys: ' + t.api_key_count + ' · 模板: ' + t.template_count + ' · 邮件: ' + t.mail_count + '</div>' +
                  '</div>' +
                  '<div class="list-item-actions">' +
                    '<span class="badge ' + (t.status === 'active' ? 'badge-success' : 'badge-danger') + '">' + esc(t.status) + '</span>' +
                    '<button class="btn btn-sm btn-ghost" data-tid="' + esc(t.id) + '" onclick="showEditUserModal(this.dataset.tid)">编辑</button>' +
                    '<button class="btn btn-sm btn-ghost" data-tid="' + esc(t.id) + '" data-tstatus="' + (t.status === 'active' ? 'disabled' : 'active') + '" onclick="toggleUser(this.dataset.tid, this.dataset.tstatus)">' + (t.status === 'active' ? '禁用' : '启用') + '</button>' +
                    '<button class="btn btn-sm btn-secondary" data-tid="' + esc(t.id) + '" onclick="impersonateUser(this.dataset.tid)">模拟登录</button>' +
                  '</div>' +
                '</div>';
              }).join('')}
            </div>
          \`}
        </div>
      \`;
    }

    async function toggleUser(id, status) {
      await apiMutate('/admin/tenants/' + id, { method: 'PUT', body: JSON.stringify({ status: status }) });
      renderPage('users');
      toast('用户状态已更新');
    }

    // 编辑用户昵称
    function showEditUserModal(id) {
      var u = _usersData.find(function(x) { return x.id === id; });
      if (!u) { toast('用户数据未找到', 'error'); return; }

      var overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.innerHTML = '<div class="modal">' +
        '<div class="modal-title">编辑用户</div>' +
        '<div class="form-group">' +
          '<label class="form-label">昵称</label>' +
          '<input class="form-input" id="eu-name" maxlength="50" value="' + esc(u.name) + '" placeholder="如：张三">' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">邮箱</label>' +
          '<input class="form-input" value="' + esc(u.email) + '" disabled style="opacity: 0.6;">' +
        '</div>' +
        '<div class="modal-footer">' +
          '<button class="btn btn-ghost" onclick="this.closest(&#39;.modal-overlay&#39;).remove()">取消</button>' +
          '<button class="btn btn-primary" id="eu-save-btn">保存</button>' +
        '</div>' +
      '</div>';
      document.body.appendChild(overlay);
      overlay.querySelector('#eu-name').focus();
      overlay.querySelector('#eu-name').select();

      overlay.querySelector('#eu-save-btn').addEventListener('click', async function() {
        var btn = this;
        var name = overlay.querySelector('#eu-name').value.trim();
        if (!name) { toast('昵称不能为空', 'error'); return; }
        if (name === u.name) { overlay.remove(); return; }

        btn.disabled = true;
        try {
          var resp = await apiMutate('/admin/tenants/' + id, { method: 'PUT', body: JSON.stringify({ name: name }) });
          if (resp.success) {
            overlay.remove();
            renderPage('users');
            toast('昵称已更新');
          } else {
            btn.disabled = false;
            toast(resp.error || '更新失败', 'error');
          }
        } catch (e) {
          btn.disabled = false;
          toast('请求异常：' + e.message, 'error');
        }
      });
      overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    }

    // 发送通道
    async function renderProviders(main) {
      var resp = await apiCache('/admin/providers');
      var providers = resp.data || [];
      _providersData = providers;

      main.innerHTML = \`
        <div class="page-header">
          <h1 class="page-title">发送通道</h1>
          <p class="page-subtitle">MAIL DELIVERY PROVIDERS</p>
        </div>

        <div class="toolbar">
          <div class="toolbar-left"></div>
          <div class="toolbar-right">
            <button class="btn btn-primary" onclick="showAdminProviderModal()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              添加发送通道
            </button>
          </div>
        </div>

        <div class="card card-padded">
          \${providers.length === 0 ? \`
            <div style="text-align: center; padding: 64px 32px;">
              <div style="width: 80px; height: 80px; margin: 0 auto 24px; background: var(--bg-base); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--text-muted);"><path d="M12 22v-5"/><path d="M9 8V2h6v6"/><path d="M15 8H9"/><path d="M3 17v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3"/></svg>
              </div>
              <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: 8px;">暂无发送通道</div>
              <div style="font-size: 0.9rem; color: var(--text-muted);">添加发送通道以启用邮件投递</div>
            </div>
          \` : \`
            <div class="provider-grid">
              \${providers.map(function(p) {
                var config = typeof p.config === 'string' ? JSON.parse(p.config) : p.config;
                var configInfo = p.type === 'smtp' ? 'SMTP: ' + config.host + ':' + config.port : (p.type === 'api' ? 'API: ' + (config.provider_name || 'Generic') : 'Cloudflare Email Sending: ' + (config.domain || ''));
                return '<div class="provider-card">' +
                  '<div class="provider-header">' +
                    '<div class="provider-name">' + esc(p.name) + '</div>' +
                    '<span class="badge ' + (p.enabled ? 'badge-success' : 'badge-muted') + '">' + (p.enabled ? '启用' : '禁用') + '</span>' +
                  '</div>' +
                  '<div class="provider-config">' + esc(configInfo) + '</div>' +
                  '<div class="provider-footer">' +
                    '<span class="badge badge-info">' + esc(p.type) + '</span>' +
                    '<div style="display: flex; gap: 8px;">' +
                      '<button class="btn btn-sm btn-ghost" data-pid="' + esc(p.id) + '" data-penabled="' + (!p.enabled ? 1 : 0) + '" onclick="toggleProvider(this.dataset.pid, +this.dataset.penabled)">' + (p.enabled ? '禁用' : '启用') + '</button>' +
                      '<button class="btn btn-sm btn-ghost" data-pid="' + esc(p.id) + '" onclick="showAdminProviderEditModal(this.dataset.pid)">编辑</button>' +
                      '<button class="btn btn-sm btn-danger" data-pid="' + esc(p.id) + '" onclick="deleteAdminProvider(this.dataset.pid)">删除</button>' +
                    '</div>' +
                  '</div>' +
                '</div>';
              }).join('')}
            </div>
          \`}
        </div>
      \`;
    }

    function showAdminProviderModal() {
      var overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.innerHTML = '<div class="modal">' +
        '<div class="modal-title">添加发送通道</div>' +
        '<div class="form-group">' +
          '<label class="form-label">名称 *</label>' +
          '<input class="form-input" id="p-name" placeholder="如：SendGrid 生产环境">' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">类型 *</label>' +
          '<select class="form-select" id="p-type" onchange="toggleProviderConfig(this.closest(&#39;.modal-overlay&#39;))">' +
            '<option value="smtp">SMTP</option>' +
            '<option value="api">第三方 API</option>' +
            '<option value="cloudflare_email">Cloudflare Email Sending</option>' +
          '</select>' +
        '</div>' +
        '<div id="p-config-area"></div>' +
        '<div class="modal-footer">' +
          '<button class="btn btn-ghost" onclick="this.closest(&#39;.modal-overlay&#39;).remove()">取消</button>' +
          '<button class="btn btn-primary" id="p-save-btn">创建</button>' +
        '</div>' +
      '</div>';
      document.body.appendChild(overlay);
      toggleProviderConfig(overlay);

      overlay.querySelector('#p-save-btn').addEventListener('click', async function() {
        var name = overlay.querySelector('#p-name').value.trim();
        var type = overlay.querySelector('#p-type').value;
        if (!name) { toast('请输入名称', 'error'); return; }
        var config = getProviderConfig(overlay, type);
        if (!config) return;
        var resp = await apiMutate('/admin/providers', { method: 'POST', body: JSON.stringify({ name: name, type: type, config: config }) });
        if (resp.success) { overlay.remove(); renderPage('providers'); toast('发送通道创建成功'); }
        else toast(resp.error, 'error');
      });
      overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    }

    function showAdminProviderEditModal(id) {
      var p = _providersData.find(function(x) { return x.id === id; });
      if (!p) { toast('通道数据未找到', 'error'); return; }
      var config = typeof p.config === 'string' ? JSON.parse(p.config) : p.config;

      var overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.setAttribute('data-edit-id', id);
      overlay.setAttribute('data-edit-type', p.type);
      overlay.innerHTML = '<div class="modal">' +
        '<div class="modal-title">编辑发送通道</div>' +
        '<div class="form-group">' +
          '<label class="form-label">名称 *</label>' +
          '<input class="form-input" id="p-name" value="' + esc(p.name) + '" placeholder="如：SendGrid 生产环境">' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">类型 *</label>' +
          '<select class="form-select" id="p-type" onchange="toggleProviderConfig(this.closest(&#39;.modal-overlay&#39;))">' +
            '<option value="smtp"' + (p.type === 'smtp' ? ' selected' : '') + '>SMTP</option>' +
            '<option value="api"' + (p.type === 'api' ? ' selected' : '') + '>第三方 API</option>' +
            '<option value="cloudflare_email"' + (p.type === 'cloudflare_email' ? ' selected' : '') + '>Cloudflare Email Sending</option>' +
          '</select>' +
        '</div>' +
        '<div id="p-config-area"></div>' +
        '<div class="modal-footer">' +
          '<button class="btn btn-ghost" onclick="this.closest(&#39;.modal-overlay&#39;).remove()">取消</button>' +
          '<button class="btn btn-primary" id="p-save-btn">保存修改</button>' +
        '</div>' +
      '</div>';
      document.body.appendChild(overlay);

      // 填充配置字段
      var area = overlay.querySelector('#p-config-area');
      if (p.type === 'smtp') {
        area.innerHTML = '<div class="form-group"><label class="form-label">Host *</label><input class="form-input" id="pc-host" value="' + esc(config.host || '') + '" placeholder="smtp.example.com"></div>' +
          '<div class="form-group"><label class="form-label">Port *</label><input class="form-input" id="pc-port" value="' + (config.port || '') + '" placeholder="587" type="number"></div>' +
          '<div class="form-group"><label class="form-label">Username *</label><input class="form-input" id="pc-user" value="' + esc(config.username || '') + '" placeholder="user@example.com"></div>' +
          '<div class="form-group"><label class="form-label">Password</label><input class="form-input" id="pc-pass" type="password" placeholder="留空则不修改"><div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">已保存的密码出于安全原因不显示，留空则保持原密码不变</div></div>' +
          '<div class="form-group"><label class="form-label">加密</label><select class="form-select" id="pc-enc"><option value="tls"' + (config.encryption === 'tls' ? ' selected' : '') + '>TLS</option><option value="ssl"' + (config.encryption === 'ssl' ? ' selected' : '') + '>SSL</option><option value="none"' + (config.encryption === 'none' ? ' selected' : '') + '>None</option></select></div>';
      } else if (p.type === 'api') {
        area.innerHTML = '<div class="form-group"><label class="form-label">Provider 名称</label><select class="form-select" id="pc-pname" onchange="toggleApiProviderFields(this.closest(&#39;.modal-overlay&#39;))"><option value="sendgrid"' + (config.provider_name === 'sendgrid' ? ' selected' : '') + '>SendGrid</option><option value="mailgun"' + (config.provider_name === 'mailgun' ? ' selected' : '') + '>Mailgun</option><option value="resend"' + (config.provider_name === 'resend' ? ' selected' : '') + '>Resend</option><option value="ahasend"' + (config.provider_name === 'ahasend' ? ' selected' : '') + '>AhaSend</option><option value="sweego"' + (config.provider_name === 'sweego' ? ' selected' : '') + '>Sweego</option><option value="generic"' + (config.provider_name === 'generic' || !config.provider_name ? ' selected' : '') + '>通用</option></select></div>' +
          '<div class="form-group" id="pc-url-group"><label class="form-label">API URL（可选）</label><input class="form-input" id="pc-url" value="' + esc(config.api_url || '') + '" placeholder="https://api.example.com/send"></div>' +
          '<div class="form-group" id="pc-accountid-group" style="display: ' + (config.provider_name === 'ahasend' ? 'block' : 'none') + ';"><label class="form-label">Account ID *</label><input class="form-input" id="pc-accountid" value="' + esc(config.account_id || '') + '" placeholder="AhaSend Account ID"></div>' +
          '<div class="form-group"><label class="form-label">API Key</label><input class="form-input" id="pc-apikey" type="password" placeholder="留空则不修改"><div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">已保存的 API Key 出于安全原因不显示，留空则保持原 Key 不变</div></div>';
      } else {
        area.innerHTML = '<div class="form-group"><label class="form-label">发送域名 *</label><input class="form-input" id="pc-domain" value="' + esc(config.domain || '') + '" placeholder="example.com"><div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">该域名必须已在 Cloudflare Email Sending 开通，并通过 wrangler 的 send_email binding 发送。</div></div>';
      }

      // 如果类型是 api 且是 ahasend，调整 URL/AccountID 显示
      if (p.type === 'api') {
        toggleApiProviderFields(overlay);
      }

      overlay.querySelector('#p-save-btn').addEventListener('click', async function() {
        var name = overlay.querySelector('#p-name').value.trim();
        var type = overlay.querySelector('#p-type').value;
        if (!name) { toast('请输入名称', 'error'); return; }
        var newConfig = getProviderConfig(overlay, type);
        if (!newConfig) return;

        // 合并原始配置：如果敏感字段（密码/API Key）未填，保留原始值
        // 因为后端 updateProvider 会整体替换 config JSON 列
        var mergedConfig = {};
        var origConfig = typeof p.config === 'string' ? JSON.parse(p.config) : p.config;
        if (type === p.type) {
          // 同类型编辑，合并所有原始字段，然后用新值覆盖
          Object.keys(origConfig).forEach(function(k) { mergedConfig[k] = origConfig[k]; });
          Object.keys(newConfig).forEach(function(k) {
            var val = newConfig[k];
            // 敏感字段为空字符串时保留原值
            if ((k === 'password' || k === 'api_key') && val === '') return;
            if (val !== undefined) mergedConfig[k] = val;
          });
        } else {
          // 类型变更，直接用新配置（过滤空敏感字段）
          Object.keys(newConfig).forEach(function(k) {
            if (newConfig[k] !== undefined) mergedConfig[k] = newConfig[k];
          });
        }

        var body = { name: name, type: type, config: mergedConfig };
        var resp = await apiMutate('/admin/providers/' + id, { method: 'PUT', body: JSON.stringify(body) });
        if (resp.success) { overlay.remove(); renderPage('providers'); toast('发送通道已更新'); }
        else toast(resp.error, 'error');
      });
      overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    }

    function toggleProviderConfig(overlay) {
      var type = overlay.querySelector('#p-type').value;
      var area = overlay.querySelector('#p-config-area');
      if (type === 'smtp') {
        area.innerHTML = '<div class="form-group"><label class="form-label">Host *</label><input class="form-input" id="pc-host" placeholder="smtp.example.com"></div>' +
          '<div class="form-group"><label class="form-label">Port *</label><input class="form-input" id="pc-port" placeholder="587" type="number"></div>' +
          '<div class="form-group"><label class="form-label">Username *</label><input class="form-input" id="pc-user" placeholder="user@example.com"></div>' +
          '<div class="form-group"><label class="form-label">Password *</label><input class="form-input" id="pc-pass" type="password" placeholder="••••"></div>' +
          '<div class="form-group"><label class="form-label">加密</label><select class="form-select" id="pc-enc"><option value="tls">TLS</option><option value="ssl">SSL</option><option value="none">None</option></select></div>';
      } else if (type === 'api') {
        area.innerHTML = '<div class="form-group"><label class="form-label">Provider 名称</label><select class="form-select" id="pc-pname" onchange="toggleApiProviderFields(this.closest(&#39;.modal-overlay&#39;))"><option value="sendgrid">SendGrid</option><option value="mailgun">Mailgun</option><option value="resend">Resend</option><option value="ahasend">AhaSend</option><option value="sweego">Sweego</option><option value="generic">通用</option></select></div>' +
          '<div class="form-group" id="pc-url-group"><label class="form-label">API URL（可选）</label><input class="form-input" id="pc-url" placeholder="https://api.example.com/send"></div>' +
          '<div class="form-group" id="pc-accountid-group" style="display: none;"><label class="form-label">Account ID *</label><input class="form-input" id="pc-accountid" placeholder="AhaSend Account ID"></div>' +
          '<div class="form-group"><label class="form-label">API Key *</label><input class="form-input" id="pc-apikey" type="password" placeholder="••••"></div>';
      } else {
        area.innerHTML = '<div class="form-group"><label class="form-label">发送域名 *</label><input class="form-input" id="pc-domain" placeholder="example.com"><div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">该域名必须已在 Cloudflare Email Sending 开通，并通过 wrangler 的 send_email binding 发送。</div></div>';
      }
    }

    function toggleApiProviderFields(overlay) {
      var pname = overlay.querySelector('#pc-pname') ? overlay.querySelector('#pc-pname').value : '';
      var urlGroup = overlay.querySelector('#pc-url-group');
      var accountIdGroup = overlay.querySelector('#pc-accountid-group');
      // ahasend 需要 Account ID，隐藏 URL
      // sweego 只需 API Key（端点固定），隐藏 URL 和 Account ID
      if (pname === 'ahasend') {
        if (urlGroup) urlGroup.style.display = 'none';
        if (accountIdGroup) accountIdGroup.style.display = 'block';
      } else if (pname === 'sweego') {
        if (urlGroup) urlGroup.style.display = 'none';
        if (accountIdGroup) accountIdGroup.style.display = 'none';
      } else {
        if (urlGroup) urlGroup.style.display = 'block';
        if (accountIdGroup) accountIdGroup.style.display = 'none';
      }
    }

    function getProviderConfig(overlay, type) {
      if (type === 'smtp') {
        var host = overlay.querySelector('#pc-host') ? overlay.querySelector('#pc-host').value.trim() : '';
        var port = parseInt(overlay.querySelector('#pc-port') ? overlay.querySelector('#pc-port').value : '0');
        var username = overlay.querySelector('#pc-user') ? overlay.querySelector('#pc-user').value.trim() : '';
        var password = overlay.querySelector('#pc-pass') ? overlay.querySelector('#pc-pass').value.trim() : '';
        var encryption = overlay.querySelector('#pc-enc') ? overlay.querySelector('#pc-enc').value : 'tls';
        if (!host || !port || !username || !password) { toast('请填写所有 SMTP 配置', 'error'); return null; }
        return { host: host, port: port, username: username, password: password, encryption: encryption };
      } else if (type === 'api') {
        var api_key = overlay.querySelector('#pc-apikey') ? overlay.querySelector('#pc-apikey').value.trim() : '';
        var provider_name = overlay.querySelector('#pc-pname') ? overlay.querySelector('#pc-pname').value : 'generic';
        var api_url = overlay.querySelector('#pc-url') ? overlay.querySelector('#pc-url').value.trim() : '';
        var account_id = overlay.querySelector('#pc-accountid') ? overlay.querySelector('#pc-accountid').value.trim() : '';
        if (!api_key) { toast('请填写 API Key', 'error'); return null; }
        if (provider_name === 'ahasend' && !account_id) { toast('请填写 AhaSend Account ID', 'error'); return null; }
        var cfg = { api_key: api_key, provider_name: provider_name };
        // sweego 端点固定，不存 api_url；其余 provider 保留 api_url（含通用/mailgun）
        if (provider_name !== 'sweego' && api_url) cfg.api_url = api_url;
        if (account_id) cfg.account_id = account_id;
        return cfg;
      } else {
        var domain = overlay.querySelector('#pc-domain') ? overlay.querySelector('#pc-domain').value.trim() : '';
        if (!domain) { toast('请填写域名', 'error'); return null; }
        return { domain: domain };
      }
    }

    async function toggleProvider(id, enabled) {
      await apiMutate('/admin/providers/' + id, { method: 'PUT', body: JSON.stringify({ enabled: enabled ? 1 : 0 }) });
      renderPage('providers');
      toast('发送通道状态已更新');
    }

    async function deleteAdminProvider(id) {
      if (!confirm('确定删除此发送通道？此操作不可撤销。')) return;
      await apiMutate('/admin/providers/' + id, { method: 'DELETE' });
      renderPage('providers');
      toast('发送通道已删除');
    }

    // 发件账号
    async function renderAllAccounts(main) {
      var accountsResp = await apiCache('/admin/accounts');
      var accounts = accountsResp.data || [];

      // 缓存账号数据供编辑/测试使用
      _accountsById = {};
      accounts.forEach(function(a) { _accountsById[a.id] = a; });

      main.innerHTML = \`
        <div class="page-header">
          <h1 class="page-title">发件账号</h1>
          <p class="page-subtitle">SENDER ACCOUNTS MANAGEMENT</p>
        </div>

        <div class="toolbar">
          <div class="toolbar-left"></div>
          <div class="toolbar-right">
            <button class="btn btn-primary" onclick="showAddAccountModal()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              添加发件账号
            </button>
          </div>
        </div>

        <div class="card">
          \${accounts.length === 0 ? \`
            <div style="text-align: center; padding: 64px 32px;">
              <div style="width: 80px; height: 80px; margin: 0 auto 24px; background: var(--bg-base); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--text-muted);"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </div>
              <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: 8px;">暂无发件账号</div>
              <div style="font-size: 0.9rem; color: var(--text-muted);">添加发件账号以发送邮件</div>
            </div>
          \` : \`
            <div class="list-card">
              \${accounts.map(function(a) {
                return '<div class="list-item">' +
                  '<div class="list-item-info">' +
                    '<div class="list-item-title">' + esc(a.name) + '</div>' +
                    '<div class="list-item-subtitle">' + esc(a.email) + ' · ' + esc(a.provider_name || '-') + ' · 今日: ' + (a.sent_today || 0) + '/' + (a.daily_limit || 1000) +
                      ((a.categories || '') ? ' · <span style="color: var(--primary);">分类: ' + esc((function() { var m = {VERIFY:'验证邮件',NOTIFY:'通知邮件',MARKETING:'营销邮件',SYSTEM:'系统邮件',SECURITY_ALERT:'安全警报'}; return a.categories.split(',').map(function(c){return m[c.trim()]||c;}).join(','); })()) + '</span>' : '') +
                    '</div>' +
                  '</div>' +
                  '<div class="list-item-actions">' +
                    '<span class="badge ' + (a.enabled ? 'badge-success' : 'badge-muted') + '">' + (a.enabled ? '启用' : '禁用') + '</span>' +
                    '<button class="btn btn-sm btn-ghost" data-acctid="' + esc(a.id) + '" onclick="showEditAccountModal(this.dataset.acctid)"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg> 编辑</button>' +
                    '<button class="btn btn-sm btn-ghost" data-acctid="' + esc(a.id) + '" onclick="showTestAccountModal(this.dataset.acctid)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg> 测试</button>' +
                    '<button class="btn btn-sm btn-ghost" data-acctid="' + esc(a.id) + '" data-acctenabled="' + (!a.enabled ? 1 : 0) + '" onclick="toggleAccount(this.dataset.acctid, +this.dataset.acctenabled)">' + (a.enabled ? '禁用' : '启用') + '</button>' +
                    '<button class="btn btn-sm btn-danger" data-acctid="' + esc(a.id) + '" onclick="deleteAdminAccount(this.dataset.acctid)">删除</button>' +
                  '</div>' +
                '</div>';
              }).join('')}
            </div>
          \`}
        </div>
      \`;
    }

    function showAddAccountModal() {
      var overlay = document.createElement('div');
      overlay.className = 'modal-overlay';

      apiCache('/admin/providers').then(function(resp) {
        var providers = resp.data || [];
        overlay.innerHTML = '<div class="modal">' +
          '<div class="modal-title">添加全局发件账号</div>' +
          '<div class="form-group">' +
            '<label class="form-label">发送通道</label>' +
            '<select class="form-select" id="ac-provider">' +
              providers.map(function(p) { return '<option value="' + esc(p.id) + '">' + esc(p.name) + ' (' + esc(p.type) + ')</option>'; }).join('') +
            '</select>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">账号名称</label>' +
            '<input class="form-input" id="ac-name" placeholder="如：通知邮箱">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">邮箱地址</label>' +
            '<input class="form-input" id="ac-email" placeholder="noreply@example.com">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">显示名称</label>' +
            '<input class="form-input" id="ac-display" placeholder="Teaven 通知">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">每日限额</label>' +
            '<input class="form-input" id="ac-limit" type="number" value="1000">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">适用分类</label>' +
            '<div id="ac-categories" style="display: flex; flex-wrap: wrap; gap: 8px;">' +
              '<label style="display: flex; align-items: center; gap: 6px; padding: 6px 12px; background: var(--bg-base); border: 1px solid var(--border); border-radius: var(--radius-sm); cursor: pointer; font-size: 0.85rem;">' +
                '<input type="checkbox" value="VERIFY" style="accent-color: var(--primary);"> 验证邮件' +
              '</label>' +
              '<label style="display: flex; align-items: center; gap: 6px; padding: 6px 12px; background: var(--bg-base); border: 1px solid var(--border); border-radius: var(--radius-sm); cursor: pointer; font-size: 0.85rem;">' +
                '<input type="checkbox" value="NOTIFY" style="accent-color: var(--primary);"> 通知邮件' +
              '</label>' +
              '<label style="display: flex; align-items: center; gap: 6px; padding: 6px 12px; background: var(--bg-base); border: 1px solid var(--border); border-radius: var(--radius-sm); cursor: pointer; font-size: 0.85rem;">' +
                '<input type="checkbox" value="MARKETING" style="accent-color: var(--primary);"> 营销邮件' +
              '</label>' +
              '<label style="display: flex; align-items: center; gap: 6px; padding: 6px 12px; background: var(--bg-base); border: 1px solid var(--border); border-radius: var(--radius-sm); cursor: pointer; font-size: 0.85rem;">' +
                '<input type="checkbox" value="SYSTEM" style="accent-color: var(--primary);"> 系统邮件' +
              '</label>' +
              '<label style="display: flex; align-items: center; gap: 6px; padding: 6px 12px; background: var(--bg-base); border: 1px solid var(--border); border-radius: var(--radius-sm); cursor: pointer; font-size: 0.85rem;">' +
                '<input type="checkbox" value="SECURITY_ALERT" style="accent-color: var(--primary);"> 安全警报' +
              '</label>' +
            '</div>' +
            '<div class="form-hint">选择该账号可用于哪些分类邮件的发送，可多选。留空则不参与自动路由。</div>' +
          '</div>' +
          '<div class="modal-footer">' +
            '<button class="btn btn-ghost" onclick="this.closest(&#39;.modal-overlay&#39;).remove()">取消</button>' +
            '<button class="btn btn-primary" id="ac-save-btn">创建</button>' +
          '</div>' +
        '</div>';
        document.body.appendChild(overlay);

        overlay.querySelector('#ac-save-btn').addEventListener('click', async function() {
          // 收集选中的分类
          var checkedCats = [];
          overlay.querySelectorAll('#ac-categories input[type=checkbox]:checked').forEach(function(cb) { checkedCats.push(cb.value); });
          var body = {
            provider_id: overlay.querySelector('#ac-provider').value,
            name: overlay.querySelector('#ac-name').value.trim(),
            email: overlay.querySelector('#ac-email').value.trim(),
            display_name: overlay.querySelector('#ac-display').value.trim(),
            daily_limit: parseInt(overlay.querySelector('#ac-limit').value || '1000'),
            categories: checkedCats.join(',')
          };
          if (!body.name || !body.email) { toast('请填写账号名称和邮箱', 'error'); return; }
          var resp = await apiMutate('/admin/accounts', { method: 'POST', body: JSON.stringify(body) });
          if (resp.success) { overlay.remove(); renderPage('accounts'); toast('账号创建成功'); }
          else toast(resp.error, 'error');
        });
        overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
      });
    }

    async function toggleAccount(id, enabled) {
      await apiMutate('/admin/accounts/' + id, { method: 'PUT', body: JSON.stringify({ enabled: enabled ? 1 : 0 }) });
      renderPage('accounts');
      toast('账号状态已更新');
    }

    async function deleteAdminAccount(id) {
      if (!confirm('确定删除此发件账号？')) return;
      await apiMutate('/admin/accounts/' + id, { method: 'DELETE' });
      renderPage('accounts');
      toast('账号已删除');
    }

    // ==================== 编辑发件账号 ====================
    function showEditAccountModal(acctId) {
      var account = _accountsById[acctId];
      if (!account) { toast('账号数据未找到，请刷新页面', 'error'); return; }

      var overlay = document.createElement('div');
      overlay.className = 'modal-overlay';

      apiCache('/admin/providers').then(function(resp) {
        var providers = resp.data || [];
        overlay.innerHTML = '<div class="modal" style="max-width: 500px;">' +
          '<div class="modal-title">编辑发件账号</div>' +
          '<div class="form-group">' +
            '<label class="form-label">发送通道</label>' +
            '<select class="form-select" id="ae-provider">' +
              providers.map(function(p) {
                return '<option value="' + esc(p.id) + '"' + (p.id === account.provider_id ? ' selected' : '') + '>' + esc(p.name) + ' (' + esc(p.type) + ')</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">账号名称</label>' +
            '<input class="form-input" id="ae-name" value="' + esc(account.name) + '" placeholder="如：通知邮箱">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">邮箱地址</label>' +
            '<input class="form-input" id="ae-email" value="' + esc(account.email) + '" placeholder="noreply@example.com">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">显示名称</label>' +
            '<input class="form-input" id="ae-display" value="' + esc(account.display_name || '') + '" placeholder="Teaven 通知">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">每日限额</label>' +
            '<input class="form-input" id="ae-limit" type="number" value="' + (account.daily_limit || 1000) + '">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">适用分类</label>' +
            '<div id="ae-categories" style="display: flex; flex-wrap: wrap; gap: 8px;">' +
              (function() {
                var catNames = {VERIFY:'验证邮件', NOTIFY:'通知邮件', MARKETING:'营销邮件', SYSTEM:'系统邮件', SECURITY_ALERT:'安全警报'};
                var currentCats = (account.categories || '').split(',').map(function(s) { return s.trim(); }).filter(Boolean);
                return ['VERIFY', 'NOTIFY', 'MARKETING', 'SYSTEM', 'SECURITY_ALERT'].map(function(cat) {
                  return '<label style="display: flex; align-items: center; gap: 6px; padding: 6px 12px; background: var(--bg-base); border: 1px solid var(--border); border-radius: var(--radius-sm); cursor: pointer; font-size: 0.85rem;">' +
                    '<input type="checkbox" value="' + cat + '" style="accent-color: var(--primary);"' + (currentCats.indexOf(cat) >= 0 ? ' checked' : '') + '> ' + catNames[cat] +
                  '</label>';
                }).join('');
              })() +
            '</div>' +
            '<div class="form-hint">留空则不参与自动路由，所有用户均可使用配置了分类的账号发送对应分类的邮件。</div>' +
          '</div>' +
          '<div class="modal-footer">' +
            '<button class="btn btn-ghost" onclick="this.closest(&#39;.modal-overlay&#39;).remove()">取消</button>' +
            '<button class="btn btn-primary" id="ae-save-btn">保存修改</button>' +
          '</div>' +
        '</div>';
        document.body.appendChild(overlay);

        overlay.querySelector('#ae-save-btn').addEventListener('click', async function() {
          var checkedCats = [];
          overlay.querySelectorAll('#ae-categories input[type=checkbox]:checked').forEach(function(cb) { checkedCats.push(cb.value); });
          var body = {
            provider_id: overlay.querySelector('#ae-provider').value,
            name: overlay.querySelector('#ae-name').value.trim(),
            email: overlay.querySelector('#ae-email').value.trim(),
            display_name: overlay.querySelector('#ae-display').value.trim(),
            daily_limit: parseInt(overlay.querySelector('#ae-limit').value || '1000'),
            categories: checkedCats.join(',')
          };
          if (!body.name || !body.email) { toast('请填写账号名称和邮箱', 'error'); return; }
          var resp = await apiMutate('/admin/accounts/' + acctId, { method: 'PUT', body: JSON.stringify(body) });
          if (resp.success) { overlay.remove(); renderPage('accounts'); toast('账号已更新'); }
          else toast(resp.error, 'error');
        });
        overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
      });
    }

    // ==================== 测试发件账号 ====================
    function showTestAccountModal(acctId) {
      var account = _accountsById[acctId];
      if (!account) { toast('账号数据未找到，请刷新页面', 'error'); return; }

      var overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.innerHTML = '<div class="modal" style="max-width: 460px;">' +
        '<div class="modal-title">发送测试邮件</div>' +
        '<div style="margin-bottom: 16px; padding: 12px 16px; background: var(--bg-base); border-radius: var(--radius-sm); font-size: 0.85rem; color: var(--text-secondary);">' +
          '<div><strong style="color: var(--text-primary);">账号：</strong>' + esc(account.name) + '</div>' +
          '<div><strong style="color: var(--text-primary);">邮箱：</strong>' + esc(account.email) + '</div>' +
          '<div><strong style="color: var(--text-primary);">通道：</strong>' + esc(account.provider_name || '-') + '</div>' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">收件邮箱</label>' +
          '<input class="form-input" id="at-to" type="email" value="' + esc(account.email) + '" placeholder="输入收件人邮箱">' +
          '<div style="margin-top: 6px; font-size: 0.78rem; color: var(--text-muted);">默认发给自己，可修改为其他邮箱</div>' +
        '</div>' +
        '<div class="modal-footer">' +
          '<button class="btn btn-ghost" onclick="this.closest(&#39;.modal-overlay&#39;).remove()">取消</button>' +
          '<button class="btn btn-primary" id="at-send-btn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg> 发送测试</button>' +
        '</div>' +
      '</div>';
      document.body.appendChild(overlay);

      overlay.querySelector('#at-send-btn').addEventListener('click', async function() {
        var btn = this;
        var toEmail = overlay.querySelector('#at-to').value.trim();
        if (!toEmail) { toast('请输入收件邮箱', 'error'); return; }

        btn.disabled = true;
        btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spinner"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> 发送中...';

        try {
          var resp = await api('/admin/accounts/' + acctId + '/test', { method: 'POST', body: JSON.stringify({ to: toEmail }) });
          if (resp.success) {
            overlay.remove();
            toast('测试邮件发送成功！请查收 ' + toEmail, 'success');
          } else {
            btn.disabled = false;
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg> 发送测试';
            toast('发送失败：' + (resp.error || '未知错误'), 'error');
            if (resp.detail) {
              var detail = document.createElement('div');
              detail.style.cssText = 'margin-top: 12px; padding: 10px 12px; background: var(--bg-base); border-radius: var(--radius-sm); font-size: 0.8rem; color: var(--danger); max-height: 200px; overflow-y: auto; white-space: pre-wrap;';
              detail.textContent = '详细信息：' + resp.detail;
              overlay.querySelector('.modal').appendChild(detail);
            }
          }
        } catch (e) {
          btn.disabled = false;
          btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg> 发送测试';
          toast('请求异常：' + e.message, 'error');
        }
      });
      overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    }

    // ========== 分类路由管理（超管统一配置） ==========
    // 创建用户
    function showCreateUserModal() {
      var overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.innerHTML = '<div class="modal">' +
        '<div class="modal-title">新建用户</div>' +
        '<div class="form-group">' +
          '<label class="form-label">姓名</label>' +
          '<input class="form-input" id="ct-name" placeholder="如：张三">' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">邮箱</label>' +
          '<input class="form-input" id="ct-email" type="email" placeholder="user@example.com">' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">密码（至少6位）</label>' +
          '<input class="form-input" id="ct-password" type="password" placeholder="至少6位密码">' +
        '</div>' +
        '<div class="form-group">' +
          '<label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">' +
            '<input type="checkbox" id="ct-super" style="accent-color: var(--primary);">' +
            '<span style="font-size: 0.9rem;">设为超级管理员</span>' +
          '</label>' +
        '</div>' +
        '<div class="modal-footer">' +
          '<button class="btn btn-ghost" onclick="this.closest(&#39;.modal-overlay&#39;).remove()">取消</button>' +
          '<button class="btn btn-primary" id="ct-save-btn">创建</button>' +
        '</div>' +
      '</div>';
      document.body.appendChild(overlay);

      overlay.querySelector('#ct-save-btn').addEventListener('click', async function() {
        var name = overlay.querySelector('#ct-name').value.trim();
        var email = overlay.querySelector('#ct-email').value.trim();
        var password = overlay.querySelector('#ct-password').value;
        var isSuper = overlay.querySelector('#ct-super').checked ? 1 : 0;
        if (!name || !email || !password) { toast('请填写所有字段', 'error'); return; }
        if (password.length < 6) { toast('密码至少需要6位', 'error'); return; }

        var resp = await apiMutate('/admin/tenants', { method: 'POST', body: JSON.stringify({ name: name, email: email, password: password, is_super_admin: isSuper }) });
        if (resp.success) {
          overlay.innerHTML = '<div class="modal" style="border-color: var(--success);">' +
            '<div style="text-align: center; margin-bottom: 24px;">' +
              '<div style="font-size: 3rem; margin-bottom: 16px;"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--success);"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div>' +
              '<div class="modal-title" style="text-align: center;">用户创建成功！</div>' +
            '</div>' +
            '<p style="color: var(--text-muted); margin-bottom: 8px;">用户: <strong>' + esc(resp.data.user.name) + '</strong> (' + esc(resp.data.user.email) + ')</p>' +
            '<p style="color: var(--text-muted); margin-bottom: 12px;">API Key（仅显示一次）：</p>' +
            '<div class="code-block" style="margin-bottom: 24px;">' + esc(resp.data.api_key.key) + '</div>' +
            '<button class="btn btn-primary" onclick="this.closest(&#39;.modal-overlay&#39;).remove(); renderPage(&#39;users&#39;);" style="width: 100%;">关闭</button>' +
          '</div>';
          toast('用户创建成功');
        } else {
          toast(resp.error, 'error');
        }
      });
      overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    }

    // 模拟登录（使用签名临时令牌，24h有效，不创建永久API Key）
    async function impersonateUser(tid) {
      var resp = await api('/admin/tenants/' + tid + '/impersonate', { method: 'POST' });
      if (!resp.success) { toast(resp.error, 'error'); return; }

      var overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.innerHTML = '<div class="modal" style="border-color: var(--primary);">' +
        '<div style="text-align: center; margin-bottom: 24px;">' +
          '<div style="font-size: 3rem; margin-bottom: 16px;"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--primary);"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>' +
          '<div class="modal-title" style="text-align: center;">模拟登录</div>' +
        '</div>' +
        '<p style="color: var(--text-muted); margin-bottom: 8px;">用户: <strong>' + esc(resp.data.user.name) + '</strong> (' + esc(resp.data.user.email) + ')</p>' +
        '<p style="color: var(--text-muted); margin-bottom: 12px;">临时令牌（24小时有效，无需管理）：</p>' +
        '<div class="code-block" style="margin-bottom: 12px; font-size: 0.78rem;">' + esc(resp.data.impersonation_token) + '</div>' +
        '<p style="color: var(--warning); font-size: 0.78rem; margin-bottom: 16px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg> 令牌24小时后自动过期，无需手动清理。到期后需重新模拟登录。</p>' +
        '<div style="display: flex; gap: 12px; justify-content: flex-end;">' +
          '<button class="btn btn-ghost" onclick="this.closest(&#39;.modal-overlay&#39;).remove()">取消</button>' +
          '<button class="btn btn-primary" id="impersonate-switch-btn">以此身份登录</button>' +
        '</div>' +
      '</div>';
      document.body.appendChild(overlay);

      overlay.querySelector('#impersonate-switch-btn').addEventListener('click', function() {
        // 将被模拟用户的名称保存到 dashboard 的 localStorage，供侧栏显示
        localStorage.setItem('teaven_user_name', resp.data.user.name || '');
        localStorage.setItem('teaven_user_email', resp.data.user.email || '');
        window.open('/dashboard?imp_token=' + encodeURIComponent(resp.data.impersonation_token), '_blank');
        overlay.remove();
      });
      overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    }

    // 登录页面
    function setupPage() {
      // 隐藏侧栏、顶部导航和顶栏
      var sidebar = document.getElementById('sidebar');
      var mainWrap = document.getElementById('mainWrap');
      var topHeader = document.querySelector('.top-header');
      if (sidebar) sidebar.style.display = 'none';
      if (mainWrap) mainWrap.style.marginLeft = '0';
      if (topHeader) topHeader.style.display = 'none';

      fetch(API_BASE + '/setup/status').then(function(r) { return r.json(); }).then(function(resp) {
        var needsSetup = resp.data && resp.data.needs_setup;
        var main = document.getElementById('main-content');
        if (needsSetup) {
          main.innerHTML = initPage();
        } else {
          main.innerHTML = loginPage();
        }
      }).catch(function(err) {
        console.error('Failed to check setup status:', err);
        var main = document.getElementById('main-content');
        main.innerHTML = '<div style="max-width: 480px; margin: 100px auto; text-align: center;">' +
          '<div style="color: var(--danger); font-size: 1.2rem; margin-bottom: 16px;">无法连接到服务器</div>' +
          '<div style="color: var(--text-muted); margin-bottom: 24px;">请检查网络连接或稍后重试</div>' +
          '<button class="btn btn-primary" onclick="location.reload()">重新加载</button>' +
        '</div>';
      });
      return '<div style="text-align: center; padding: 120px; color: var(--text-muted);">加载中...</div>';
    }

    function loginPage() {
      return '<div style="max-width: 480px; margin: 100px auto;">' +
        '<div style="text-align: center; margin-bottom: 48px;">' +
          '<div style="font-size: 4rem; font-weight: 800; background: linear-gradient(135deg, var(--orange-400), var(--orange-600)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 16px;">Teaven Email</div>' +
          '<div style="font-size: 1.5rem; font-weight: 600; margin-bottom: 8px;">超级管理员登录</div>' +
          '<div style="color: var(--text-muted); font-size: 0.9rem;">使用超级管理员账号登录</div>' +
        '</div>' +
        '<div class="card auth-card">' +
          '<div class="form-group">' +
            '<label class="form-label">邮箱</label>' +
            '<input class="form-input" id="login-email" type="email" placeholder="admin@example.com" value="' + esc(localStorage.getItem('teaven_admin_email') || '') + '">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">密码</label>' +
            '<input class="form-input" id="login-password" type="password" placeholder="输入密码">' +
          '</div>' +
          '<button class="btn btn-primary btn-lg" onclick="doLogin()" style="width: 100%;">登 录</button>' +
          '<div style="text-align: center; margin-top: 24px; color: var(--text-muted);">' +
            '或 <a href="#" onclick="document.getElementById(&#39;main-content&#39;).innerHTML=apiKeyFallbackPage(); return false;" style="color: var(--primary); text-decoration: none;">使用 API Key 登录</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    }

    function apiKeyFallbackPage() {
      return '<div style="max-width: 480px; margin: 100px auto;">' +
        '<div style="text-align: center; margin-bottom: 48px;">' +
          '<div style="font-size: 3rem; margin-bottom: 16px;"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--primary);"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg></div>' +
          '<div style="font-size: 1.5rem; font-weight: 600; margin-bottom: 8px;">API Key 登录</div>' +
          '<div style="color: var(--text-muted); font-size: 0.9rem;">输入超级管理员的 API Key</div>' +
        '</div>' +
        '<div class="card auth-card">' +
          '<div class="form-group">' +
            '<label class="form-label">API Key</label>' +
            '<input class="form-input" id="setup-key" type="password" placeholder="sk_...">' +
          '</div>' +
          '<button class="btn btn-primary btn-lg" onclick="saveApiKey()" style="width: 100%;">进 入</button>' +
          '<div style="text-align: center; margin-top: 24px; color: var(--text-muted);">' +
            '<a href="#" onclick="document.getElementById(&#39;main-content&#39;).innerHTML=loginPage(); return false;" style="color: var(--primary); text-decoration: none;">返回账号登录</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    }

    function doLogin() {
      var email = document.getElementById('login-email').value.trim();
      var password = document.getElementById('login-password').value;
      if (!email || !password) { toast('请输入邮箱和密码', 'error'); return; }

      var btn = document.querySelector('.btn-primary');
      btn.disabled = true;
      btn.textContent = '登录中...';

      localStorage.setItem('teaven_admin_email', email);

      fetch(API_BASE + '/setup/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, password: password })
      }).then(function(r) { return r.json(); }).then(function(resp) {
        if (resp.success) {
          // 保存用户信息到 localStorage，用于侧栏展示
          if (resp.data && resp.data.user) {
            localStorage.setItem('teaven_admin_name', resp.data.user.name || '');
            localStorage.setItem('teaven_admin_email', resp.data.user.email || '');
          }
          // 登录成功后，始终调用 key-from-password 获取/创建 API Key
          fetch(API_BASE + '/setup/key-from-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password: password, name: 'Admin Login' })
          }).then(function(r2) { return r2.json(); }).then(function(resp2) {
            if (resp2.success) {
              // 将登录 Key 存入 sessionStorage，使后续请求带 Authorization 头，
              // 避免在反代场景下因 Set-Cookie 未被正确转发而丢失会话
              if (resp2.data && resp2.data.api_key && resp2.data.api_key.key) {
                sessionStorage.setItem('teaven_admin_key', resp2.data.api_key.key);
              }
              localStorage.setItem('teaven_has_session', '1');
              location.reload();
            } else {
              toast('获取 API Key 失败: ' + (resp2.error || '未知错误'), 'error');
              btn.disabled = false;
              btn.textContent = '登 录';
            }
          });
        } else {
          toast(resp.error, 'error');
          btn.disabled = false;
          btn.textContent = '登 录';
        }
      }).catch(function() {
        toast('网络错误', 'error');
        btn.disabled = false;
        btn.textContent = '登 录';
      });
    }

    function saveApiKey() {
      var key = document.getElementById('setup-key').value.trim();
      if (!key) { toast('请输入 API Key', 'error'); return; }
      sessionStorage.setItem('teaven_admin_key', key);
      localStorage.removeItem('teaven_admin_key');
      location.reload();
    }

    function initPage() {
      return '<div style="max-width: 480px; margin: 100px auto;">' +
        '<div style="text-align: center; margin-bottom: 48px;">' +
          '<div style="font-size: 4rem; font-weight: 800; background: linear-gradient(135deg, var(--orange-400), var(--orange-600)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 16px;">Teaven Email</div>' +
        '</div>' +
        '<div class="card auth-card">' +
          '<div class="form-group">' +
            '<label class="form-label">姓名</label>' +
            '<input class="form-input" id="init-name" placeholder="如：张三">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">邮箱</label>' +
            '<input class="form-input" id="init-email" placeholder="admin@example.com">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label">密码（至少6位）</label>' +
            '<input class="form-input" id="init-password" type="password" placeholder="至少6位密码">' +
          '</div>' +
          '<button class="btn btn-primary btn-lg" onclick="doInit()" style="width: 100%;">创建账户</button>' +
        '</div>' +
      '</div>';
    }

    function doInit() {
      var name = document.getElementById('init-name').value.trim();
      var email = document.getElementById('init-email').value.trim();
      var password = document.getElementById('init-password').value;
      if (!name || !email || !password) { toast('请填写所有字段', 'error'); return; }
      if (password.length < 6) { toast('密码至少需要6位', 'error'); return; }

      fetch(API_BASE + '/setup/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, email: email, password: password })
      }).then(function(r) { return r.json(); }).then(function(resp) {
        if (resp.success) {
          localStorage.setItem('teaven_admin_email', email);
          localStorage.setItem('teaven_admin_name', resp.data.user.name);
          localStorage.setItem('teaven_has_session', '1');
          var main = document.getElementById('main-content');
          main.innerHTML = '<div class="card" style="max-width: 560px; margin: 80px auto; border-color: var(--success);">' +
            '<div style="text-align: center; margin-bottom: 32px;">' +
              '<div style="font-size: 3rem; margin-bottom: 16px;"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--success);"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div>' +
              '<div style="font-size: 1.5rem; font-weight: 600;">初始化成功！</div>' +
            '</div>' +
            '<p style="color: var(--text-muted); margin-bottom: 8px;">账户: <strong>' + esc(resp.data.user.email) + '</strong></p>' +
            '<p style="color: var(--text-muted); margin-bottom: 12px;">你的 API Key（请保存；浏览器已通过 HttpOnly Cookie 登录）：</p>' +
            '<div class="code-block" style="margin-bottom: 24px;">' + esc(resp.data.api_key.key) + '</div>' +
            '<button class="btn btn-primary btn-lg" onclick="location.reload()" style="width: 100%;">进入后台</button>' +
          '</div>';
        } else {
          toast(resp.error, 'error');
        }
      }).catch(function() { toast('网络错误，请重试', 'error'); });
    }

    // 初始化：先校验会话身份，确认是超级管理员再渲染后台
    (async function init() {
      syncAutoRefreshUI();
      restartAutoRefresh();
      if (!hasAuth()) {
        document.getElementById('main-content').innerHTML = setupPage();
        return;
      }
      var identity = await resolveAdminIdentity();
      if (!identity.authenticated) {
        clearAdminSession();
        document.getElementById('main-content').innerHTML = setupPage();
        return;
      }
      if (!identity.superAdmin) {
        renderNoPermission(identity.user);
        return;
      }
      updateSidebarUser();
      var initialPage = normalizePage((location.hash || '#dashboard').slice(1));
      showSection(initialPage);
      preloadCorePages(initialPage);
    })();
  </script>
</body>
</html>`;
}
