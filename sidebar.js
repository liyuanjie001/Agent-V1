/* ============================================================
   Roxy AI Agent V5 · 侧边栏（工具广场）
   ============================================================ */
(function () {
  var ICON = {
    grid: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    skill: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    flow: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6a3 3 0 0 1 3 3v6"/></svg>',
    task: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>',
    mcp: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 6.5l7 7M6.5 10.5l-3 3a3.5 3.5 0 0 0 5 5l3-3M17.5 13.5l3-3a3.5 3.5 0 0 0-5-5l-3 3"/></svg>',
    points: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
    cart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    list: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
    newchat: '<svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="url(#g1)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="10" y1="10" x2="14" y2="10"/></svg>',
    chevron: '<svg class="chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8l4 4 4-4"/></svg>'
  };

  var CONVS = [
    { name: 'FB账号登录操作', win: '窗口：亚马逊店铺A；LYJ-' },
    { name: 'FB账号登录操作', win: '窗口：亚马逊店铺A；LYJ-8...' },
    { name: '创建RoxyAI Agent窗口创建', win: '窗口：亚马逊店铺A；LYJ-8...' },
    { name: 'RoxyAI Agent窗口广告文案', win: '窗口：亚马逊店铺B；LYJ-6...' },
    { name: 'FB账号登录操作', win: '窗口：亚马逊店铺A；LYJ-8...' },
    { name: '创建RoxyAI Agent窗口创建', win: '窗口：TikTok小店；LYJ-3...' },
    { name: 'RoxyAI Agent窗口广告文案', win: '窗口：亚马逊店铺A；LYJ-8...' },
    { name: 'FB账号登录操作', win: '窗口：亚马逊店铺A；LYJ-8...' },
    { name: '创建RoxyAI Agent窗口创建', win: '窗口：Facebook主页；LYJ-2...' },
    { name: 'RoxyAI Agent窗口广告文案', win: '窗口：亚马逊店铺A；LYJ-8...' },
    { name: 'FB账号登录操作', win: '窗口：亚马逊店铺A；LYJ-8...' },
    { name: '创建RoxyAI Agent窗口创建', win: '窗口：亚马逊店铺C；LYJ-9...' }
  ];

  window.SCHEME = 3;

  var NAV = [
    { key: 'tools', label: '工具广场', icon: 'grid', type: 'section', children: [
      { key: 'skills', label: 'Skills', href: 'skills.html' },
      { key: 'scripts', label: '脚本', href: 'scripts.html' },
      { key: 'mcp', label: 'MCP', href: '#' }
    ]},
    { key: 'tasks', label: '任务列表', icon: 'list', href: 'tasks.html' },
    { key: 'points', label: '积分', icon: 'points', href: '#', cart: true }
  ];

  function render(root) {
    var active = root.getAttribute('data-active') || '';

    function ri(n) {
      if (n.type === 'section') {
        var h = '<div class="nav-group">' +
          '<div class="nav-group-title" onclick="this.parentNode.classList.toggle(\'collapsed\')">' +
            '<span class="tog-icon">' +
              '<span class="tog-default">' + (n.icon ? ICON[n.icon] : '') + '</span>' +
              '<span class="tog-hover">' + ICON.chevron + '</span>' +
            '</span>' + n.label + '</div>' +
          '<div class="nav-children">';
        n.children.forEach(function(c){
          h += '<a href="' + c.href + '" class="nav-child' + (c.key === active ? ' active' : '') + '">' +
            c.label + '</a>';
        });
        return h + '</div></div>';
      }
      return '<a href="' + n.href + '" class="' + (n.key === active ? 'active' : '') + '">' +
        ICON[n.icon] + n.label +
        (n.cart ? '<span class="cart">' + ICON.cart + '</span>' : '') + '</a>';
    }

    var convHtml = CONVS.map(function (c) {
      return '<div class="conv detailed">' +
        '<span class="cname">' + c.name + '</span>' +
        '<span class="sub">' + c.win + '</span></div>';
    }).join('');

    root.outerHTML =
      '<aside class="sidebar">' +
        '<div class="brand"><div class="logo"></div><div class="name">Roxy AI Agent</div></div>' +
        '<button class="btn-new" onclick="location.href=\'index.html\'">' + ICON.newchat + '<span class="txt">新建对话</span></button>' +
        '<div class="sidebar-body">' +
          '<nav class="nav">' + NAV.map(function(n){ return ri(n); }).join('') + '</nav>' +
          '<div class="list-title">对话列表</div>' +
          '<div class="conv-list">' + convHtml + '</div>' +
        '</div>' +
      '</aside>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('sidebar-root');
    if (root) render(root);
  });
})();
