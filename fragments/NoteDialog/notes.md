# NoteDialog — Notes

## 2026-12-17 新建组件,配合 Offer Dashboard 新增 Notes 功能

你让我先确认 Frank 同事导出的原型(`C:\Users\Einphix\Downloads\index (2).html`)
里有没有 note 组件,确认过之后你说"按照这个 html 来增加这个 note 功能"。
Frank 这份原型里 `window.OFFERS_MVP = true` 是写死的,对应的是单条 note +
小弹窗这一套(没有多条 note 的侧边栏 `.ns-panel`,那部分代码虽然也在那份
html 里,但被这个开关整个关掉了,完全没碰)。

这次做的范围,按你确认的几点:
1. 一个 offer 只能有一条 note(MVP),不是 Frank 原型里 post-MVP 的多条
   note 侧边栏。
2. 只在 Buying tab 显示(Frank 原型里 `OFFERS_SELL_NOTES = false`,
   Selling tab 完全没有 note 功能),细节见
   [OfferDashboard/notes.md](../OfferDashboard/notes.md)。
3. 不做 toast 提示("Note added." 这种)——这个项目目前完全没有 toast
   组件,属于新增基础设施,这次先不做。
4. 不做鼠标悬停图标预览 note 内容的 tooltip——同样是目前没有的新机制,
   先不做。

## 结构抄的是 RemoveFromListDialog.vue,不是 Frank 原型的 class/机制

Frank 原型的 `#note-dialog` 用的是他们自己的 `acv-dialog`/`ds-textfield`/
`ss-btn` 这套基础类,我们项目里这些都不存在。这个组件整个照抄
[RemoveFromListDialog.vue](../RemoveFromListDialog/RemoveFromListDialog.vue)
已经验证过的结构:同一个 `Teleport to="body"` + 居中背板/mobile 时变成
贴底 bottom sheet + `inject('mobileDeviceFrameEl', null)` 贴合 Playground
Mobile view 模拟框的真实屏幕位置(不是铺满整个真实浏览器视口)——这整套
机制是复制过来的,不是重新发明。

保留的是 Frank 原型的交互逻辑,不是视觉样式:
- textarea 750 字符上限,剩余字数提示("N characters remaining")。
- Save Note 按钮在没有文字(trim 后为空)时禁用。
- 编辑已有 note(`text` prop 非空)时,header 多一个垃圾桶图标;点它
  整个弹窗原地切换成 "Delete Note?" 确认态(标题/正文/底部按钮一起换,
  不叠一层新弹窗),这个"原地切换"的做法和 Frank 原型的
  `setConfirming()` 是同一个思路。

## 颜色/按钮复用项目已核实的值,没有照抄 Frank 原型的颜色

- "Save Note"/"Delete" 主按钮:`linear-gradient(160deg, #F26522 13.86%,
  #FC4243 86.14%)`,和 DealershipFilterDropdown 的 "Apply Filter" 按钮
  同一个渐变(那边已经核实过是真实原型的确切 CSS 值)。
- "Cancel" 文字按钮:`#0061A5`,关闭 ×/垃圾桶图标:`#212121`——都是
  RemoveFromListDialog 已经在用的颜色,不是重新核实的。
- 有 note 时图标右上角的红点:`#FF5449`,直接借用 Frank 原型的值——这个
  颜色本项目没有独立核实过,待你确认是否要换成项目已有的某个红色 token。

弹窗宽度 480px(比 RemoveFromListDialog 的 560px 窄),是我自己的判断,
因为这个弹窗内容只有一个 textarea,不需要那么宽。

## 待你确认

1. 红点颜色 `#FF5449` 要不要换掉。
2. 要不要做 toast 提示/hover 预览 tooltip(这次按你的要求先跳过)。
3. 以后如果要做"一个 offer 多条 note"的完整版(Frank 原型里
   `OFFERS_MVP=false` 对应的 `.ns-panel` 侧边栏),这个组件需要整个换掉,
   不是在现有基础上加字段——侧边栏是列表+编辑两个视图来回切换,和这个
   小弹窗的"一个 offer 一条 note,原地切换 Add/Edit/Delete 三态"结构不
   一样。

## 2026-12-19 Selling tab 补上 Notes 功能

你反馈"昨天做的 note 相关更新,只做了 buying side,selling 都没有",要求
补上。

之前(见上面 2026-12-17 条目第 2 点)故意只给 Buying tab 做,是照抄 Frank
原型的 `OFFERS_SELL_NOTES = false` 这个开关。这次按你的要求把这个限制
去掉——Notes 现在 Buying/Selling 两个 tab 都有,不再是 Frank 原型里那个
"卖家侧完全没有这功能"的范围。

实现上只改了一处:[OfferDashboard/notes.md](../OfferDashboard/notes.md)
里的 `showNotesValue` 这个 computed,从"只在 Buying tab 为 true"改成
"始终为 true"。这个组件本身(NoteDialog.vue)完全没有改——它从一开始就
不知道"现在是哪个 tab",只认父组件传下来的 `note`/`showNotes` 等 prop,
这次改动对它是透明的,连带 OfferTableHeader/OfferTableRow/OfferCard/
InformationDialog 四处用到 `showNotes` 的地方全部一起生效,不需要逐个
组件改。
