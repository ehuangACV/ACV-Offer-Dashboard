<!--
  ═══════════════════════════════════════════════════════════
  METADATA
  name: Offer Tabs
  group: 导航与筛选 (Nav & Filters)
  order: 20
  description: >
    Buying / Selling 切换 tab,每个 tab 右侧带数量圆点徽标,选中态有蓝色
    底部指示条(2026-12-18 之前是橙色,见下面 status 新增条目)。
  path: fragments/OfferTabs/OfferTabs.vue
  source_of_truth: >
    Figma 文件 "Offers - Negotiation" (fileKey 4z7FK34Fgit7Fi9UxZu0za),
    节点 6903:23020("Tabs",hidden=false)。get_design_context 核实:
    - 底部通用分隔线(6903:23021 "track"):#DCDFE8。
    - Buying(选中态,6903:23023):背景 #FEF9F6(colors/accent-primary/
      primary-999),文字 Roboto Medium 16px/24 letter-spacing .15px 色
      #F26522(background/brand);数量徽标(6903:23026)背景 #F26522,
      文字白色 Inter Bold 12px/18;底部指示条(6903:23028)高 2px 色
      #F26522。
    - Selling(未选中态,6903:23029):无背景,文字 Roboto Regular 16px/24
      色 #757575(Global/text/tertiary);数量徽标(6903:23032)背景
      #D1D3D6(Global/grey/base),文字 #55575C(text/secondary)Inter
      Bold 12px/18;底部指示条资源(6903:23034)是 opacity=0 的线条,已
      下载真实 SVG 确认——未选中态確实没有可见指示条,不是漏画。
  status: >
    [2026-08 已解决] 之前 Figma 里只找到 "Buying 选中" 的可见实例,
    "Selling 选中"的样式是照搬 Buying 选中态数值互换过来的,标注过待确认。
    重新核实节点 7487:63045(hidden=false)后,找到了真实的"Selling 选中
    /Buying 未选中"实例——数值和之前互换猜测的完全一致(背景
    #FEF9F6、文字/指示条 #F26522、未选中态文字#757575/徽标背景#D1D3D6),
    不需要改动,这个待确认项可以关闭。
    另外还发现两个 hidden=true 的备用 tab 变体(6903:23035 带 "sell" 图标、
    6903:23041 带 "shopping_cart" 图标),看起来是带图标的旧设计,当前
    不用,未采用。

    [2026-08 新增点击交互] 之前这个组件完全是"哑"组件,两个 tab 按钮没有
    任何 click 处理,点 Selling 没有任何反应。按你的要求加了
    `@click` + `emit('select', 'buying'/'selling')`,由外层
    OfferDashboard 接住这个事件去真正切换 activeTab 和对应的数据,这个
    组件本身还是不持有状态,只是把"用户点了哪个"上报出去。

    [2026-08 修复:底部分割线实际渲染不可见] 你截图对比指出,底部通用
    分隔线(#DCDFE8)在实际页面里基本看不见,只有橙色选中指示条,没有
    灰色横线。排查发现:颜色/宽度/位置在 devtools 里量出来全部正确
    (`.offer-tabs__track` 是 `position:absolute` + `z-index:-1` + 1px
    高度),但这种写法在实际渲染里很容易被浏览器"抗锯齿"掉,是已知的
    CSS 坑,不是数值算错了。已经改成直接在 `.offer-tabs` 容器本身加
    `border-bottom:1px solid #DCDFE8`(标准、稳妥的画1px线做法),同时
    加了 `box-sizing:border-box` 让这条线占用组件本来就有的高度,不会
    多出1px 把 OfferDashboard 里已经核实过的"Tabs→搜索框 24px"这类间距
    顶下去。颜色/位置/覆盖范围和之前完全一样,只是实现机制换了。

    [2026-12-18 按你给的新参考改成蓝色方案] 新参考是另一个 Figma 文件
    "Q3-Audit-References"(fileKey emuSy6PsGK4Oaejtyzx1cE),节点 38:3846
    页面里的 Buying/Selling tab(节点 38:4059/38:4060)。get_design_context
    核实的数值和上面这套橙色方案不是同一次设计,是真正不同的颜色体系:
    - Buying(选中态):**没有背景色块**(不再是 #FEF9F6 的 pill),文字色
      #00558C(var(--text/brand-2nd)),底部指示条改成 2px 实色 #00558C
      (这个蓝和 InformationDialog 的 Notes 图标颜色是同一个值,见该组件
      notes.md)。
    - Selling(未选中态):文字色从 #757575 改成 #55575C
      (var(--text/secondary),这次参考文件给的具体 token)。
    - 数量徽标:不再跟着选中状态变色(之前选中态 #F26522/未选中态
      #D1D3D6),两个 tab 现在统一用 #FF5449(var(--background---system/
      alt/danger),和 NoteDialog 红点同一个值)背景 + 白字。
    桌面版(`.offer-tabs__tab`/`--selected`/`__count`/`__indicator`)按上面
    数值改了;mobile 变体(`.offer-tabs--mobile` 那一段,#004E7D 文字/
    指示条,来自另一个已核实的 Figma mobile 节点 7765:16901)这次没有动——
    你给的截图是桌面版布局,没有要求改 mobile,维持原样。
  ═══════════════════════════════════════════════════════════
-->
<template>
  <div class="offer-tabs" :class="{ 'offer-tabs--mobile': mobile }">
    <button
      type="button"
      class="offer-tabs__tab"
      :class="{ 'offer-tabs__tab--selected': activeTab === 'buying' }"
      @click="$emit('select', 'buying')"
    >
      <span class="offer-tabs__label">Buying</span>
      <!-- 2026-09-14 按你的要求:这两个数字代表"这个tab里有几条New没处理",
           0条时没什么要提醒的,不该显示一个"0"的红点/灰点。 -->
      <span v-if="!mobile && Number(buyingCount) > 0" class="offer-tabs__count">{{ buyingCount }}</span>
      <span v-if="activeTab === 'buying'" class="offer-tabs__indicator" />
    </button>
    <button
      type="button"
      class="offer-tabs__tab"
      :class="{ 'offer-tabs__tab--selected': activeTab === 'selling' }"
      @click="$emit('select', 'selling')"
    >
      <span class="offer-tabs__label">Selling</span>
      <span v-if="!mobile && Number(sellingCount) > 0" class="offer-tabs__count">{{ sellingCount }}</span>
      <span v-if="activeTab === 'selling'" class="offer-tabs__indicator" />
    </button>
  </div>
</template>

<script setup>
defineProps({
  // buying | selling
  activeTab: {
    type: String,
    default: 'buying'
  },
  buyingCount: {
    type: [String, Number],
    default: 3
  },
  sellingCount: {
    type: [String, Number],
    default: 2
  },
  // 2026-09-11 新增,配合 mobile 版设计(Figma node 7765:16901,"size:
  // Small" 变体)——数量徽标不显示、选中态不再是橙色描边pill背景+橙色
  // 字,改成蓝色(#004E7D)文字+蓝色底部指示条、字号从16px改成14px、
  // 两个 tab 各占50%宽度。细节见 notes.md。
  mobile: { type: Boolean, default: false }
})
defineEmits(['select'])
</script>

<style scoped>
/* 2026-08 按你的要求修复:底部通用分隔线之前是一个 z-index:-1、
   position:absolute、高度只有 1px 的 div(.offer-tabs__track),量出来的
   位置/颜色/宽度全部正确,但实际渲染出来几乎看不见——1px 高的绝对定位
   元素在有小数像素/图层合成的情况下很容易被浏览器"抗锯齿"到基本消失,
   这是已知的 CSS 坑,不是数值算错。改成直接在 `.offer-tabs` 容器本身
   加 `border-bottom`,这是画 1px 线最稳妥的标准做法,不会有这个问题。
   颜色/位置/覆盖范围和之前完全一样(#DCDFE8,贴着整行 tabs 底边,
   横跨全宽),只是实现方式换了,视觉效果应该是一致的,不是重新设计。 */
.offer-tabs {
  position: relative;
  display: flex;
  align-items: stretch;
  font-family: 'Roboto', sans-serif;
  border-bottom: 1px solid #DCDFE8;
  box-sizing: border-box;
}
/* 说明:.offer-tabs 高度是 auto(由内容撑起来的),box-sizing 对 auto
   高度不起"把border吸收进现有高度"的作用,所以整体高度确实比之前多了
   1px。这不影响 OfferDashboard 里已经核实过的"Tabs→搜索框 24px"这类
   间距——那些间距是通过下一个元素的 padding 相对 Tabs 底边算出来的,
   Tabs 底边往下移1px,后面的 padding 距离量出来还是精确 24px,只是整
   页高度多了可以忽略的1px,不是回归。 */

/* 2026-09-11 按你的要求:文字/数字徽标和下面那条分隔线(container 的
   border-bottom)、以及选中态的橙色指示条(.offer-tabs__indicator,
   position:absolute;bottom:0)之间的间距增加4px——两者都贴在
   .offer-tabs__tab 这个盒子的底边,`.offer-tabs` 又是 align-items:
   stretch,所以只需要把这个按钮自己的下 padding 从1px改成5px,按钮
   整体变高4px,分隔线/指示条跟着(它们的位置是相对这个变高的盒子算的)
   一起往下移4px,文字位置不变,两者之间的间距就精确多了4px。 */
.offer-tabs__tab {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: none;
  background: none;
  cursor: pointer;
  padding: 10px 16px 5px;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0.15px;
  color: #55575C;
}

.offer-tabs__tab--selected {
  color: #00558C;
}

.offer-tabs__count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 99px;
  background: #FF5449;
  color: #FFFFFF;
  font-family: 'Inter', 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 12px;
  line-height: 18px;
}

.offer-tabs__indicator {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  border-radius: 4px 4px 0 0;
  background: #00558C;
}

/* 2026-09-11 mobile 变体(Figma node 7765:16901,"size: Small")——两个
   tab 各占50%宽度(桌面版是按内容自适应宽度、贴左排列),字号16→14px,
   选中态不再是橙色 pill 背景(#FEF9F6 + border-radius:8px)+橙色字,
   改成纯色蓝(#004E7D)文字 + 蓝色底部指示条,没有背景色块;数量徽标
   完全不显示(上面 template 已经用 v-if="!mobile" 整个不渲染,不是靠
   CSS 隐藏)。padding 数值是按 Figma 这个 Code Connect 组件($size:Small)
   没有暴露具体像素、按 tabs 容器 39px 整体高度 + 14px/20行高文字反推的
   近似值,不是逐像素核实的 Figma 数值。 */
.offer-tabs--mobile .offer-tabs__tab {
  flex: 1;
  padding: 9px 16px 8px;
  font-size: 14px;
  letter-spacing: 0.1px;
}

.offer-tabs--mobile .offer-tabs__tab--selected {
  background: none;
  border-radius: 0;
  color: #004E7D;
}

.offer-tabs--mobile .offer-tabs__indicator {
  background: #004E7D;
}
</style>
