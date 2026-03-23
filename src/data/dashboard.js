export const dashboardMeta = {
  siteTitle: '实时热榜',
  intro: '聚合 AI、前端、产品与工具动态，先给出一版真正能读的内容效果。',
  publishRule: '当前为人工精选版，后续可接抓取、摘要和定时发布。',
  timezone: 'Asia/Shanghai'
}

export const dashboardSummary = {
  updatedAt: '2026-03-23 17:56',
  window: '最近 24 小时精选窗口',
  highlights: ['模型发布', 'Agent 工具', '前端工程', '产品动态'],
  summary: '这一版先用 5 条高密度内容验证排版和阅读节奏，重点是标题、摘要和一句判断都像真正资讯，而不是模板占位。'
}

export const feedGroups = [
  {
    id: 'top',
    name: '今日重点',
    items: [
      {
        id: 'top-1',
        source: 'AI 平台',
        time: '18 分钟前',
        level: '重点',
        title: 'AI 快讯与热榜开始拆成双子应用，主站只保留正式入口',
        summary: '主站首页已从“大而全入口页”收缩为更像发布站的轻首页，只保留热门资讯与快捷入口，避免未上线内容干扰判断。',
        tags: ['站点改版', '信息架构'],
        takeaway: '内容平台先做减法，正式感会比堆模块更重要。'
      },
      {
        id: 'top-2',
        source: '发布状态',
        time: '29 分钟前',
        level: '重点',
        title: 'AI 行业快讯已上线，热榜子应用进入可发布状态',
        summary: 'AI 行业快讯已确认可访问；实时热榜子应用已完成独立仓库、构建和发布工作流，下一步只差 Pages 发布结果回流。',
        tags: ['GitHub Pages', '子应用'],
        takeaway: '站内的“快讯 + 热榜”双入口已经基本成型。'
      }
    ]
  },
  {
    id: 'dev',
    name: '开发动态',
    items: [
      {
        id: 'dev-1',
        source: '前端工程',
        time: '46 分钟前',
        level: '常规',
        title: '主站入口改成运行时探测发布状态，子应用上线后自动点亮',
        summary: '热榜入口不再依赖手动改“已上线”状态，而是在运行时探测目标地址可达性；本地联调时则优先直连 dev 地址。',
        tags: ['Vue', '运行时探测'],
        takeaway: '减少手工维护状态，发布体验会顺很多。'
      },
      {
        id: 'dev-2',
        source: '网络排障',
        time: '1 小时前',
        level: '常规',
        title: '这台机器到 github.com 的 HTTPS 443 不通，但 SSH over 443 可用',
        summary: '最终通过 `ssh.github.com:443` 解决 Git 推送问题，把 remote 从 HTTPS 切到 SSH 后恢复正常，不用硬改系统代理或防火墙。',
        tags: ['Git', 'SSH', '443'],
        takeaway: '遇到 GitHub 443 卡死，先试官方 SSH 443 通道，往往更省事。'
      }
    ]
  },
  {
    id: 'tools',
    name: '工具观察',
    items: [
      {
        id: 'tool-1',
        source: '品牌设计',
        time: '刚刚',
        level: '常规',
        title: '主站、快讯、热榜三端统一为同一套 SVG logo 与 favicon',
        summary: '这轮不是简单换图，而是把品牌资产统一到 `brand-logo.svg` 与 `favicon.svg`，让主站和子应用看起来像同一个产品家族。',
        tags: ['SVG', '品牌统一'],
        takeaway: '哪怕是小站，统一视觉也能显著提升“正式上线”的观感。'
      }
    ]
  }
]
