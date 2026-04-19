/**
 * 博客文章数据（纯数据，供列表页与详情页读取）
 */
window.ARTICLES = [
  {
    id: 1,
    title: "理解 CSS Flexbox：主轴、交叉轴与常见坑",
    summary:
      "从 flex 容器与 flex 项目的基本概念出发，说明 justify-content、align-items 与 flex-grow 的协作方式，并列举换行与最小宽度导致的典型布局问题。",
    date: "2026-04-10",
    content: `
<p>Flexbox 已成为一维布局的首选：一行或一列内的对齐与分布，用少量属性就能表达清楚。要用好它，需要先分清<strong>主轴（main axis）</strong>与<strong>交叉轴（cross axis）</strong>——主轴由 <code>flex-direction</code> 决定，所有与「沿排列方向」相关的属性（如 <code>justify-content</code>）都作用在主轴上；垂直于主轴的是交叉轴，<code>align-items</code>、<code>align-self</code> 等控制的是交叉轴上的对齐。</p>
<p>容器上常用组合：<code>display: flex</code> + <code>gap</code> 做间距，比给子项逐个设 margin 更易维护。若需要多行，务必加上 <code>flex-wrap: wrap</code>，并注意子项的 <code>min-width</code> 默认值是 <code>auto</code>，在收缩时可能阻止换行，必要时对子项设置 <code>min-width: 0</code> 或固定宽度以避免内容撑破布局。</p>
<p><code>flex: 1</code> 是 <code>flex-grow: 1; flex-shrink: 1; flex-basis: 0%</code> 的简写（在多数重置样式下），适合「均分剩余空间」的导航或工具栏。若只希望「尽量占满但不均分」，应显式写 <code>flex-grow</code> 与 <code>flex-basis</code>，避免与预期不符。</p>
    `.trim(),
  },
  {
    id: 2,
    title: "HTTP/2 多路复用对前端资源策略的影响",
    summary:
      "介绍二进制分帧与单一 TCP 连接上的并行流，说明合并文件与域名分片在 HTTP/2 下的收益变化，并给出现代打包与缓存的实践建议。",
    date: "2026-04-05",
    content: `
<p>HTTP/1.1 时代，浏览器对同一域名有并发连接数限制，因此常见做法是<strong>合并 JS/CSS</strong>、<strong>雪碧图</strong>、甚至<strong>多域名分片（domain sharding）</strong>来绕过限制。HTTP/2 在单一连接上通过<strong>二进制分帧</strong>实现<strong>多路复用</strong>：多个请求/响应可交错传输，不再强烈依赖「减少请求个数」这一手段。</p>
<p>这并不意味着「越碎越好」。每个小文件仍有解析与缓存成本；过度拆分会导致缓存粒度变碎，一次小改便让用户重新下载许多 chunk。更稳妥的做法是：用打包工具按<strong>路由或业务边界</strong>做 code splitting，对长期不变的依赖单独打出 vendor chunk，并配合<strong>文件名带内容哈希</strong>做长期缓存，HTML 保持较短缓存或协商缓存。</p>
<p>若站点已全站启用 HTTP/2 或 HTTP/3，可重新评估雪碧图与过度合并；对第三方脚本仍应控制数量与体积，并优先使用 <code>async</code>/<code>defer</code> 避免阻塞解析。Server Push（推送）需谨慎使用，错误推送会浪费带宽，许多团队更依赖预加载提示（如 <code>rel=preload</code>）在可控范围内优化关键资源。</p>
    `.trim(),
  },
  {
    id: 3,
    title: "JavaScript 闭包：词法环境与常见内存注意事项",
    summary:
      "说明闭包与词法作用域的关系，通过示例展示闭包如何保留对外层变量的引用，并讨论事件监听与定时器中避免无意长期引用的写法。",
    date: "2026-03-28",
    content: `
<p><strong>闭包</strong>指函数能够访问其<strong>词法作用域</strong>外层已结束的变量绑定。引擎通过「环境记录」链（常说的作用域链）在调用时解析标识符，因此内层函数可以把外层函数的局部变量「带在身上」，即使外层函数已执行完毕。</p>
<p>典型用途包括：工厂函数返回带状态的接口、模块化尚未普及时的私有变量模拟、以及回调中稳定引用某一版本的配置对象。闭包本身不是内存泄漏，但<strong>闭包持有的引用会使被引用对象无法被回收</strong>。例如将内层函数挂到 <code>document</code> 的事件上，而内层函数又引用了一个巨大的外层局部对象，则在事件移除前该对象会一直存活。</p>
<p>实践上：在不需要时移除事件监听、清理 <code>setInterval</code>、避免在全局或长生命周期对象上挂接仅单次使用却引用大图的闭包。若只需读取外层某一快照值，可用局部常量复制一份，减少无意共享可变状态带来的调试难度。</p>
    `.trim(),
  },
  {
    id: 4,
    title: "使用 CSS 自定义属性做主题与组件令牌",
    summary:
      "介绍在 :root 与组件根节点上声明 -- 变量的方式，说明继承与局部覆盖如何统一配色与间距，并兼容运行时通过 JavaScript 切换主题。",
    date: "2026-03-15",
    content: `
<p><strong>CSS 自定义属性</strong>（变量，如 <code>--color-text</code>）与预处理器变量不同：它们参与级联与继承，可在运行时由 JavaScript 读写。适合作为设计令牌（design tokens）：在 <code>:root</code> 定义全局色板、字号、圆角，在组件根类名下再覆盖一层，实现同一组件在不同上下文的变体。</p>
<p>继承规则：子元素默认继承父元素上变量的<strong>计算值占位</strong>；在子树内重新声明同名变量即可局部换肤，不影响站点的其他区域。与 <code>color-mix()</code> 等现代函数结合时，可在保持主色的同时生成 hover 态，减少硬编码色值数量。</p>
<p>用 JS 切换主题时，可对 <code>document.documentElement</code> 设置 <code>style.setProperty('--bg', '#fff')</code>，或切换 <code>data-theme</code> 属性由选择器分支赋值。注意无障碍：对比度需满足 WCAG，深色模式下不仅改背景，也要同步前景色与阴影强度。</p>
    `.trim(),
  },
];
