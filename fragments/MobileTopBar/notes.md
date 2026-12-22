# MobileTopBar — Notes

## 2026-09-11 新增

Offer Dashboard mobile 版顶部条,细节和 Figma 核实数值见组件自己的
METADATA。这里补充说明"为什么是新组件,不是改 AppHeader"：

桌面版顶部是两个组件叠在一起——`AppHeader`(logo + Marketplace/My ACV
等导航链接 + 通知/头像)和 `Breadcrumb`("My ACV > Offers")。看了你给
的 Figma mobile 页面(node 7765:16893)后，这两个组件在 mobile 版里
**都不存在**——顶部只有一条"← Offers"，logo/导航链接全部收进了新增的
`MobileBottomNav`(细节见该组件 notes.md）。这不是 AppHeader 的响应式
变体，是两个完全不同的组件在这个页面里各自负责不同的职责，所以新建了
独立组件，没有在 AppHeader.vue 里加 mobile prop。

`title` 做成 prop 而不是写死 "Offers"，是为了这个组件以后可能被别的
mobile 页面复用；`back` 只是 emit 出去，具体"返回去哪"由使用方决定，
这个组件自己不知道页面导航栈。

## 2026-12-17 新增可选 `#actions` 具名插槽

配合 InformationDialog 的 mobile 变体要在这个顶部条右侧放一个 Notes
图标入口（细节见 fragments/InformationDialog/notes.md、
fragments/NoteDialog/notes.md）。插槽内容为空（`$slots.actions` 判断）
时完全不渲染 `.mobile-top-bar__actions` 这个容器——OfferDashboard 自己
最外层用这个组件（顶部"← Offers"）从来不传这个插槽，不受影响。
绝对定位贴右（`right:4px; top:50%` 垂直居中），跟左边 `.mobile-top-bar
__back` 贴左是同一个道理，不占正常流宽度，标题才能一直按整行居中,不是
相对"标题和两侧图标之间剩下的空间"居中。
