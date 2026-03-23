export const dashboardMeta = {
  siteTitle: '实时热榜面板',
  intro: '聚合 AI、前端、产品与平台动态的高频更新内容，按模块快速浏览当天值得看的重点。',
  publishRule: '当前为静态结构版，后续可接抓取服务和定时更新。',
  timezone: 'Asia/Shanghai'
}

export const dashboardSummary = {
  updatedAt: '2026-03-23 16:43',
  window: '最近 24 小时热点窗口',
  highlights: ['AI 模型与平台', '前端生态', '产品与工具', '开发效率'],
  summary: '先把热榜面板的结构、分组和信息卡片落下来，后面接数据源时可以直接替换数据文件或 API。'
}

export const feedGroups = [
  {
    id: 'ai',
    name: 'AI 热点',
    items: [
      {
        id: 'ai-1',
        source: '模型动态',
        time: '刚刚',
        level: '重点',
        title: '头部模型发布与能力更新优先放在顶部卡位',
        summary: '适合承载模型发布、API 更新、价格调整、上下文长度变化和新能力开放。',
        tags: ['模型发布', 'API', '重点'],
        takeaway: '给日报、快讯和专题追踪提供统一热点入口。'
      },
      {
        id: 'ai-2',
        source: '平台动态',
        time: '10 分钟前',
        level: '常规',
        title: '平台级产品更新可归档到次级信息流',
        summary: '例如控制台改版、工作流功能新增、Agent 能力上线或生态合作。',
        tags: ['平台', 'Agent'],
        takeaway: '方便做“重点在上，常规在下”的阅读节奏。'
      }
    ]
  },
  {
    id: 'frontend',
    name: '前端趋势',
    items: [
      {
        id: 'fe-1',
        source: '前端生态',
        time: '25 分钟前',
        level: '常规',
        title: 'Vue、Vite、构建工具与框架更新适合单列追踪',
        summary: '把前端开发者真正关心的框架、构建、工程化和 UI 生态变化聚合进来。',
        tags: ['Vue', 'Vite', '工程化'],
        takeaway: '这块适合和用户现有技术方向直接对齐。'
      },
      {
        id: 'fe-2',
        source: '开发实践',
        time: '1 小时前',
        level: '重点',
        title: '高价值教程与踩坑总结可提升热榜实用性',
        summary: '不只放新闻，也可以放值得收藏的实践内容，比如部署、性能和构建优化。',
        tags: ['实践', '性能'],
        takeaway: '这样热榜不会只剩标题党。'
      }
    ]
  },
  {
    id: 'tools',
    name: '工具情报',
    items: [
      {
        id: 'tool-1',
        source: '效率工具',
        time: '2 小时前',
        level: '常规',
        title: '编辑器、协作工具和自动化服务适合并入工具情报',
        summary: '可收录 VS Code、Cursor、Codex、工作流平台、可视化搭建工具等更新。',
        tags: ['工具', '自动化'],
        takeaway: '便于后续做“值得试”的筛选。'
      },
      {
        id: 'tool-2',
        source: '发布监控',
        time: '今天',
        level: '常规',
        title: '后续接入真实数据源时，只需要替换这里的数据结构',
        summary: '当前子应用已经具备可展示的模块结构，后面加抓取、摘要或人工编辑都方便。',
        tags: ['结构版', '可扩展'],
        takeaway: '先把站做对，再补数据自动化。'
      }
    ]
  }
]
