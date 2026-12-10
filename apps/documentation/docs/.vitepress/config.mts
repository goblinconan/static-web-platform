import { defineConfig } from 'vitepress';

export default defineConfig({
  lang: 'zh-CN',
  title: 'Static Web Platform',
  description: '多框架纯静态网站开发与部署平台',
  appearance: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Static Web Platform',
    nav: [
      { text: '指南', link: '/guide/getting-started' },
      { text: '应用模板', link: '/guide/templates' },
      { text: '设计令牌', link: '/guide/design-tokens' },
      { text: '部署', link: '/guide/deployment' },
      { text: '验收报告', link: '/report/acceptance' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始使用',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '目录结构', link: '/guide/structure' },
            { text: '应用模板', link: '/guide/templates' },
          ],
        },
        {
          text: '开发规范',
          items: [
            { text: '设计令牌', link: '/guide/design-tokens' },
            { text: '质量门禁', link: '/guide/quality' },
            { text: '测试体系', link: '/guide/testing' },
            { text: '构建与部署', link: '/guide/deployment' },
          ],
        },
      ],
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            // 中文文档需要按词切分，默认分词器会把整句当成一个 token
            tokenize: (text: string) => {
              const segmenter = new Intl.Segmenter('zh-CN', { granularity: 'word' });
              return Array.from(segmenter.segment(text))
                .filter((part) => part.isWordLike)
                .map((part) => part.segment.toLowerCase());
            },
          },
        },
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    outline: {
      label: '本页目录',
      level: [2, 3],
    },
    docFooter: {
      prev: '上一节',
      next: '下一节',
    },
    darkModeSwitchLabel: '外观',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    lastUpdated: {
      text: '最后更新于',
    },
  },
});
