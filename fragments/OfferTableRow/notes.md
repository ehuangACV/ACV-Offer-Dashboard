# OfferTableRow — Notes

## 2026-12-17 新增 Notes 列

配合 OfferDashboard 新增的 Notes 功能(来源是 Frank 同事的原型,细节见
[NoteDialog/notes.md](../NoteDialog/notes.md))。新增:
- `note` prop(String,默认空字符串)——这一行当前的 note 文字,数据
  本身存在 OfferDashboard 的 `notesByAuctionId` 里,这个组件自己不维护
  note 数据,只负责显示。
- `showNotes` prop(Boolean,默认 true)——Frank 原型 `OFFERS_SELL_NOTES
  =false`,Notes 只在 Buying tab 出现,这个组件自己不知道"现在是哪个
  tab",由 OfferDashboard 传进来。
- Notes 列:40px 圆形图标按钮(复用 Material 的 note/description 图标
  path),有 note 时右上角一个 `#FF5449` 红点(这个颜色借用 Frank 原型,
  本项目没有独立核实过)。
- 新建的 `NoteDialog` 组件(照抄 RemoveFromListDialog 的弹窗结构,细节
  见该组件自己的 notes.md),点图标打开,`noteDialogOpen` 是这个组件
  内部状态(同 `removeDialogOpen` 的道理),`@save`/`@delete` 原样 emit
  成 `save-note`/`delete-note`,交给 OfferDashboard 按 auctionId 更新
  真正的 note 数据——这个组件只认识自己这一行,不知道 auctionId 之外
  还有什么。
- 一个 offer 只能有一条 note(MVP 范围),没有做 Frank 原型里 post-MVP
  的多条 note 侧边栏。

## 2026-12-17(第二次)InformationDialog header 也要有 Notes 图标

你发截图指出"Manage Offer"弹窗(InformationDialog)的关闭 × 左边本来也
该有个 Notes 图标——核对 Frank 原型确认这是之前列改动清单时漏掉的第三个
入口(表格列图标/卡片图标/这个弹窗图标,原型里是同一个
`OFFERS_SELL_NOTES` 开关统一控制的三处)。这个文件这边只多了两处绑定:
`<InformationDialog>` 多传 `:note="note"` `:show-notes="showNotes"`,
多接 `@open-note="noteDialogOpen = true"`——复用的是已经存在的同一个
`noteDialogOpen`/`<NoteDialog>` 实例,不是又新建一份,细节见
[InformationDialog/notes.md](../InformationDialog/notes.md)。

## 2026-10-08 Auction ID/Type 列第二行(Type 徽标)跟 Vehicle 列对不齐

你反馈 Auction ID 这一列(`.offer-table-row__cell--dealer`)看起来不像
Vehicle 列那样居中对齐——量出来是真的 bug,不是视觉误差:两列第一行
(Auction ID 文字 / Vehicle 标题)顶部精确对齐,但第二行(Type 徽标 /
里程・VIN 文字)垂直中心差了 6px,徽标那一行肉眼看起来往下坠了一截。

根因是两个因素叠加:`.offer-table-row__dealer-sub` 的 `margin-top`
一直是 `4px`,而 `.offer-table-row__vehicle-sub` 是 `margin-top:0`——
这两个本该对齐的"第二行"起点本身就不一致;再加上 OfferTypeBadge 自己
有 padding,渲染出来比纯文字行(18px 行高)还高(22px),两个因素叠加
放大了"往下坠"的视觉效果。

改法:把 `margin-top` 从 `4px` 改成 `0`,跟 `vehicle-sub` 统一起点。
验证过:改完之后两列第二行的 `getBoundingClientRect().top` 都是同一个
数值,截图看徽标和"32,450 miles · 884523"这一行视觉上对齐了。

**【2026-10-08(第二次)你反馈不喜欢这个改法,撤销,换成另一种思路】**
你看了多经销商模式(`DriveTime Denver` / `348852` + 徽标)的截图,要求
"这个部分整体居中"——不是去对齐 Vehicle 列的第二行起点,而是让 Auction
ID/Type 这一整块(名字/ID 那一行 + 徽标那一行,当成一个整体)在 80px
高的行里自己居中。

撤销了上一条:`.offer-table-row__dealer-sub` 的 `margin-top` 改回 `4px`。
改法换成 `.offer-table-row__cell--dealer` 本身:去掉继承自
`.offer-table-row__cell` 的固定 `padding-top:21px`(那是假设内容从顶部
开始、用一个写死的数值"凑"视觉居中,不是真的居中,这也是为什么第一次
的根因分析会发现"跟 Vehicle 列对不上"——这两列的内容高度本来就可能不
一样,硬凑的 padding 数值只在特定内容高度下才碰巧对得上),改成
`display:flex; flex-direction:column; justify-content:center`,交给
flex 布局真正居中,不用再猜 padding 数值,也不用关心跟 Vehicle 列是否
对齐。验证过:多经销商模式下,量出来内容块(名字行顶部到徽标行底部)的
垂直中心是 496.5px,单元格自己的垂直中心是 497px,基本精确重合。

**【2026-10-08(第三次)你反馈这个改法还是不满意,彻底撤销,回到最早的
样子】**两次改动(对齐 Vehicle 列第二行 / 整块 flex 居中)都不是你想要
的效果,`.offer-table-row__cell--dealer` 和 `.offer-table-row__dealer-sub`
都还原成这次改动之前的原始 CSS——这一列不再单独做任何对齐处理,跟其它
列一样继承 `.offer-table-row__cell` 的固定 `padding-top:21px`。验证过:
还原后 `dealer-name`/`dealer-sub` 的 `getBoundingClientRect()` 跟最初
(改动前)的数值完全一致。这一条留着是为了记录"这两种思路都试过、都被
否掉了",避免以后又从同样的角度重新尝试。

## 2026-09-14(第二次)业务规则更正:Make Offer 买家 Sent 后 CTA 改成 View Details

跟 [OfferCard](../OfferCard/notes.md) 同一批修的同一条业务规则(买家
Make Offer 发出去等卖家回应期间不能再抬价),这个文件是完全同一套改法
——`hoverButtons` 里 `dealState==='sent' && offerType==='make-offer' &&
viewerRole==='buyer'` 这个组合的 CTA 从"Manage Offer"改成"View
Details"。细节和根因见 OfferCard/notes.md 同名条目,不重复。

## 2026-09-14 打开的 dialog 里 New 徽标不该跟着背后状态立刻消失

跟 [OfferCard](../OfferCard/notes.md) 同一批修的同一个问题,这个文件是
完全同一套改法(`dialogIsNewSnapshot` 快照 + `openDialog(isNewSnapshot)`
可选参数),只是 prop 名是 `statusNew` 不是 `isNew`。细节和根因分析见
OfferCard/notes.md 同名条目,不重复。

## 2026-09-08 点击复制后 tooltip 文字临时变成 "Copied"
你要求"不管哪个 view,点击后显示 copied"——table/card 两边都要有这个
反馈,逻辑一模一样(细节见 [OfferCard](../OfferCard/notes.md))。

新增 `copiedVin` ref,`copyVin()` 点击后把它设成 true、1.5秒后
`setTimeout` 自动清成 false(重复点击会 `clearTimeout` 重新计时,不会
出现两个定时器互相打架)。tooltip 文字从固定的 "Copy full VIN" 改成
`{{ copiedVin ? 'Copied' : 'Copy full VIN' }}`。

新增 `.is-copied` 这个 class(绑在 pill 容器和按钮本身上),作用是让
pill 底色/padding、按钮的 `display`、tooltip 的 `opacity` 在"刚复制完"
这 1.5 秒内强制保持可见——不加这个的话,点击复制之后鼠标只要移出这一行
(`.offer-table-row:hover` 失效),图标会立刻 `display:none` 消失,
"Copied" 反馈还没看清就没了,这是纯靠 `:hover` 驱动可见性时必然会碰到
的问题,加一个独立于 hover 状态的 class 才能保证反馈能被看到。

## 2026-09-03(第三次)更正:pill 底色 + 复制图标只在 hover 整行时才出现
你指出"默认状态没变,hover on 才是蓝色背景和显示 copy icon",给了 node
7676:28776(和上一条的 7675:28425 是同一套行,这个是默认态)。核实后
确认:默认状态下 VIN 就是纯文字,没有 `#F5FBFF` pill 底色,也没有复制
图标——上一次(第二次)实现时把"hover 才有的效果"当成"一直显示的效果"
做了,是我看错了状态。

改法:`.offer-table-row__vin` 默认不带背景/padding(只保留
`inline-flex`+文字颜色/字重),`.offer-table-row__vin-copy-btn` 默认
`display:none`;pill 背景/padding 和图标的显示都挪到
`.offer-table-row:hover` 下面才生效——触发时机是 hover 整行(这一行本来
就有"hover 换出 CTA 按钮组"这个机制,细节见上面 2026-09-02 的记录),不是
单独 hover VIN 这几个字才触发,两者用的是同一个 `:hover` 入口。

## 2026-09-03(第二次)新增 VIN 复制图标 + hover tooltip(对照 Figma node 7675:28425)
你发了一张 table view hover 时弹出深色 tooltip "Copy full VIN" 的截图 +
这个 Figma 节点。核实后发现:table view 的 VIN 之前一直是纯文字
(`.offer-table-row__vin`,只有颜色/字重,没有任何交互),OfferCard 那边
早就有的"VIN 旁边一个复制图标,点了复制到剪贴板"的功能,table 这边一直
没做——这次按这个新节点补上,同时这个节点还多了一步 hover 图标弹出说明
tooltip,是 OfferCard 那边目前也没有的(OfferCard 的复制图标至今没有
tooltip)。

改法:
- `.offer-table-row__vin` 从纯文字改成 pill 容器(`display:inline-flex`,
  背景 `#F5FBFF`,右padding 4px,圆角999px——数值照抄这个节点,不是估的)。
- pill 内新增一个 `<button>`(复制图标 + 藏在里面的 tooltip),点击调用
  新增的 `copyVin()` 方法——逻辑和 [OfferCard.vue](../OfferCard/notes.md)
  的 `copyVin()` 完全一样(`navigator.clipboard.writeText(props.vin)`),
  两个组件各自维护自己的 script,没有共享,所以是复制了一份而不是引用
  同一个函数。
- tooltip 的样式(深色背景 #1C1D1F、白字 #F7F7F8、4px 10px padding、
  4px 圆角、hover 时 opacity 0→1)直接复用项目里
  [AppHeader.vue](../AppHeader/notes.md) 收缩态 Rewards 图标已经核实过
  的同一套 tooltip 惯例的数值,不是重新设计一套,只是这次用在了不同的
  触发元素上(那边是圆形图标按钮,这里是复制图标)。
- 复制图标本身用的是这次从 Figma 节点 7675:28494("Actions/copy")
  实际下载到的 16×16 SVG(fill #00558C,和 VIN 文字同色),不是沿用
  OfferCard 那个尺寸不同(10×12)的旧图标资源——两者是同一个"两张重叠
  单据"图案,只是导出尺寸不一样,按资产一致性原则用这次实际拿到的
  那份,不混用。

## 2026-09-03 hover 按钮简化成单一 "Manage Offer"
同 [OfferCard](../OfferCard/notes.md) 那边的改动,你要求 table/tile 两种
视图一起改:除了 `declined` 状态(表格行没有 `statusExpired`,只会落到
declined/sent/received 三种之一)之外,不管 buyer/seller、received/sent
哪种组合,`hoverButtons` computed 统一只返回一个按钮
`{ buttons: [{ label: 'Manage Offer', style: 'filled' }], infoLink: null }`
——之前 buyer received 的 Counter+Accept+"More Info"链接、buyer sent 的
Raise Your Offer+"More Info"、seller sent 的 View Details 这些区分全部
删掉,`infoLink`(分割线右边单独的"More Info"链接)这个结构也不再触发
(只有 declined 分支会走,而 declined 分支的 `infoLink` 本来就是
`null`)。declined 状态保持不变,还是两个按钮
(`View Details` 描边 + `Remove From List` 灰色描边)。

点击行为没有变,还是走原来的 `handleHoverButtonClick`——"Remove From
List" 走二次确认框,其余(现在就只有"Manage Offer"和 declined 的
"View Details")打开同一个 `InformationDialog`,也还是会 emit `viewed`。

原来只在 `hoverButtons` 里用到的 `isBuyer`/`isMakeOffer` 两个 computed
现在没有别的地方用了,一起删掉了(不是遗漏,是确认过整个文件只有
`hoverButtons` 引用过它们)。

## 2026-09-02(第三次)新增 hasPrevDeal/hasNextDeal,透传给 InformationDialog
配合 [InformationDialog](../InformationDialog/notes.md) 新增的两侧
Previous/Next(对照 Figma node 7597:112866)。做法和
[OfferCard](../OfferCard/notes.md) 那边完全一样:`hasPrevDeal`/
`hasNextDeal`(默认 false)原样传给 `hasPrev`/`hasNext`,`prev`/`next`
emit 转发成 `prev-deal`/`next-deal`,新增 `defineExpose({ openDialog,
closeDialog })` 给 [OfferDashboard](../OfferDashboard/notes.md) 一个
外部控制入口。真正算"排第几个""怎么切"的逻辑都在 OfferDashboard,这个
文件只是被动接收结果。

## 2026-09-02(第二次)三处小调整:hover背景色 / CTA右对齐 / 列改名
你看了上一条改动的实际效果后,给了三点修正:
1. **hover 背景色 #F0F8FF**:对照 Figma node 1:21166 核实,这个节点里
   hover 态那一整行(照片/dealer/vehicle/time/estimate/sent/received/
   update 每个 cell)背景都是 `#F0F8FF`,不是只有 Update 列。之前只做了
   Update 列内容切换,没有加这个背景色。直接在 `.offer-table-row:hover`
   这一级设置背景,不用逐个 cell 重复写。
2. **CTA 按钮组右对齐**:同一个 Figma 节点里,按钮组是
   `right:16px` 贴着列右边缘的,之前的实现是普通 flex 顺排、贴左。改成
   `.offer-table-row__ctas` 自己撑满整列宽度(`width:100%`)+
   `justify-content:flex-end`,只影响 CTA 这一块,不影响它旁边
   chips+日期(`.offer-table-row__update-default`)的对齐方式,两者互斥
   显示、各自独立布局。
3. **"ACV Estimate" 列改成 "Reserve Price"**:表头文案
   (`OfferTableHeader.vue`)和这一列显示的数字(原来绑定
   `acvEstimate`,改成绑定 `reservePrice`,这个 prop 本来就已经存在,是
   上一条改动里为 InformationDialog 新加的)都改了。`acvEstimate` 这个
   prop 本身**没有删除**——InformationDialog 弹窗里的 "ACV Estimate"
   那一行还在用它,只是表格这一列不再显示。CSS class 名字暂时还叫
   `--estimate`,是历史命名,不影响页面上显示的文字,以后如果要重命名
   class 再一起处理。

## 2026-09-02 新增 hover CTA + InformationDialog(对照 Figma node 1:21166)
你要求 table view 的 hover CTA "完全对应" card(OfferCard)hover 的 CTA
——点击后打开同一个 Information Dialog,因为 table/tile 是同一笔 deal 的
两种展示方式,数据和交互都该一样。你给了 Figma node `1:21166`(fileKey
`4z7FK34Fgit7Fi9UxZu0za`,"Offers - Negotiation" 文件)作为 CTA 具体样式
的参照——`get_design_context` 核实这个节点真实渲染出来是一条 hover 态的
表格行:Update 列的 StatusChip/日期被换成 "Counter"(outlined 小号
pill)+ "Accept $26,000"(filled 渐变 pill)+ 一条 1px 分割线 + 纯
文字链接 "More Info"(颜色 `#0061A5`,复用本项目已核实过的链接色,不是
Figma 原始 token 给的 `#004E7D`)。【2026-09-02 更正】filled 按钮最初带
字面的"✓"字符前缀(和 `InformationDialog` 的 Accept 按钮同一个写法),
你直接要求去掉,两处都改成纯文字,不再带勾。

实现上:
- 新增 `viewerRole`/`reservePrice`/`reportUrl`/`history` 4 个 prop——
  后三个字段本来就已经在 `mock.js` 每一行上了(之前只喂给 `rowsAsCards`
  转换成的 OfferCard props),这次补上声明才能真正传给这个组件里新增的
  `InformationDialog`;`viewerRole` 由 `OfferDashboard.vue` 按当前
  Buying/Selling tab 传进来(和 tile 视图的 OfferCard 拿的是同一个值,
  见该文件的 notes.md)。
- 新增的 `hoverButtons` computed 直接复用 `OfferCard.vue` 的
  `hoverButtons` 状态表(buyer/seller × received/sent/declined,同一套
  viewerRole+dealState 判断),只是多拆出一个 `infoLink` 字段——Figma 这
  个参照帧里 "More Info" 是分割线右边单独的链接,不是第三个和
  Counter/Accept 同等视觉权重的按钮,这一点和卡片版本(三个按钮堆成一排
  竖排大按钮,没有分割线+链接结构)不一样,但背后对应的还是同一组动作,
  不是新发明的交互。`declined` 这个组合两个按钮都不是"主操作",没有对应
  的分割线+链接结构可参照,保持原来两个平级按钮的样子。
- 点按钮组里任意一个(包括"More Info")都打开同一个
  InformationDialog,不按点了哪个区分内容——延续 OfferCard 那边"先这样
  做,之后会调整"的已知简化,不是这次新引入的。
- CSS 上没有照抄 OfferCard 那套"绝对定位 + backdrop-filter 模糊"的
  hover 机制——表格行只有 80px 高,Update 列背后本来就没有车辆信息挡着,
  直接用 `display:none`/`flex` 切换"chips+日期"和"CTA按钮组"两块内容。
- `component-playground.html` 的镜像里,`OfferTableRow` 这个
  defineComponent 整块挪到了 `InformationDialog` 定义之后(原来在它
  前面)——静态镜像文件里 `components: { InformationDialog:
  InformationDialog }` 是在 `defineComponent()` 调用那一刻就读取右边这
  个变量的值,如果还留在原来的位置会拿到 `undefined`,细节见那段代码
  自己的注释。

## 2026-09-01(第二次调整)三行的数字整体往下移,离 reserve 更远
你要求"个别 example 的 counter number 比之前更低一点",举了具体例子
reserve $5,500 / Highest Bid $4,500 / Seller Counter $5,000。这正好是
`rowWithNoStatusChip` 当时的 reserve(改之前是 $5,000/$5,300),照你给的
数字直接改了这一行;另外挑了 `rowChevyMalibu`/`rowFordEscapeSE` 两行做
同样的调整(reserve 不变,买家/卖家整体往下移一档,离 reserve 更远、
gap 保持不变),覆盖大/中/小三个金额量级。三行仍然满足严格区间(买家<
卖家<reserve,不相等)。具体新旧数字对比见 `mock.js` 各自字段旁的注释。

## 2026-09-01 按 "Offer States Logic for CC.md" 的 Number rules 整批重新生成金额,删掉两行
你截图指出 Information Dialog 里 "Highest Bid $26,000 / Seller Counter
$7,000 / Reserve $27,000"、"Between $26,000 and $7,000"、split "$16,500"
互相矛盾,逐行核对后发现不止这一处。你给了完整的生成规则(reserve 先定→
买家开盘价严格<reserve→卖家 counter 严格落在买家最新和 reserve 之间→
后续每一方新 counter 必须严格更接近对方,不能等于对方数字、不能反向)+
两轮修正(锚点只在存在时才生效、区间是严格区间不是闭区间、买家出价相对
reserve 收紧到 85%–97%、In Negotiation<6h/Make Offer<24h 没有例外),要求
**整批重新生成,不是逐个打补丁**——"Between $26,000 and $7,000" 这个 bug
正是补丁式修法(改一个数字,gap/split/区间这些派生值没跟着改)的直接后果。

这次的完整改动、每一行具体数字和理由,全部写在 `mock.js` 文件头的注释里
(不在这里重复),这里只记两条会影响这份 notes.md 之前记录的结构性变化:
- **删掉了两行**:`rowWithMakeOffer`(买家+Make Offer+Received,这个
  组合本身不存在,之前只在注释里标注矛盾没有删,这次直接删掉)、
  `rowFiat500`(`offerType:'none'` 不是合法类型,每笔 deal 必须是 In
  Negotiation 或 Make Offer 之一)。下面几条 2026-08 的历史记录里提到
  这两行的地方(比如"12行"、"3个已核实的行"里的第二个)保留原样不动,
  当作历史记录看,不代表现在还是这个数字。
- 行数从 12 变成 10,Buying/Selling 的 5+5 切分(原来 6+6)记录在
  `OfferDashboard/notes.md`。
- `rowWithNoStatusChip`/`rowHyundaiKona`/`rowFordEscapeSE` 三行之前用
  `sentAmount`(或 `receivedAmount`)='--' 靠 `acvEstimate` 兜底凑
  gap/split,这次补上了真实数字——In Negotiation 的起点必然有一个真实
  的买家 high bid,不该用兜底值代替。

## 2026-09 按你的要求给 Buying tab 补状态多样性
你指出"offer dashboard buying tab 下要有不同的card 的不同状态"——之前
`OfferDashboard.vue` 的 `rowToDealState()` 只在 `statusDeclined`/
`statusSent` 为 true 时才不落到默认的 'received',而排在 Buying tab
(前6行)的 6 行数据里,**没有任何一行** `statusSent`/`statusDeclined`
是 true,所以 6 张卡片全部显示同一个 'received' 状态,看不出区别。改了
这两行自编的 mockup 数据(不是 Figma 核实数据,见下面"第二批照片"章节,
改这两行不影响任何已核实字段):
- `rowLexusES`:`statusDeclined` 改成 `true`。
- `rowJeepWrangler`:`statusReceived` 改成 `false`、`statusSent` 改成
  `true`——这一行本来 `receivedAmount` 就是 `'--'`(对方还没回复过),
  只有 `sentAmount`,标成 `statusReceived` 本身和数据矛盾,顺手修正。

现在 Buying tab 的 6 张卡片是 4 个 received + 1 个 sent(Jeep) + 1 个
declined(Lexus),不再是清一色的 received。**没有改** Selling tab(后
6行)——那边本来就已经有 `statusDeclined`(Fiat 500)和 `statusSent`
(Dodge Charger)分布,不缺多样性。

## 2026-08 你指出:Update 列的 New chip 不应该有星星图标
你之前发过截图指出这个位置的 New chip 是没有图标的,这次又发了一次截图
才发现之前一直没有生效(之前调整 `StatusChip` 组件的星星图标样式时,漏
把这里的用法一起改成 `show-icon="false"`)。已经补上,和 OfferCard 里
New chip 同样没有图标的处理保持一致。

## 2026-08 按你的要求:点最左边的图片打开 VDP
你给了一个别的团队做的独立 VDP 静态页面(`2023 Jeep Grand Cherokee
Overland — VDP.html`,Alpine.js 写的,不是我们项目的技术栈),明确说
"不需要做component,直接调用就行,不想花太多时间"。所以这里**没有**把
VDP 重新实现成 Vue 组件——原文件原样存进了 `assets/vdp/
2023-jeep-grand-cherokee-overland-vdp.html`,表格第一列(图片)包了一层
`<a target="_blank">` 链接过去,点了在新标签页打开这个静态文件,没有做
任何跳转前后的状态同步(比如"打开过的行的 New 状态应该消失"这条你之前
说过的逻辑,VDP 页面本身还没开始做,这次也没有实现)。
现在**所有行**点图片都打开同一个 VDP 文件——目前只有这一份示例文件,
不是每一行车都有各自对应的真实 VDP,不要误以为这是"点哪行就显示哪行
车的详情"这种真实的动态跳转。

## 2026-08 更正:上面那份 VDP html 已删除,换成一张截图占位
你反馈那份 html "信息都是破碎的"(大概是另一个团队页面里大量异步加载
的图片/脚本在静态另存时没能完整保留),决定先不用那个文件。已经把
`assets/vdp/2023-jeep-grand-cherokee-overland-vdp.html` 删掉,换成你在
对话里贴的一张真实 VDP 页面截图(存成
`assets/vdp/vdp-screenshot.webp`,从 ACV Marketplace VDP 页面
"2020 Land Rover Range Rover Sport HST" 截的图,Emily Huang 的账号)。

## 2026-08 你指出:要打开"页面",不是直接下载图片
上一步我把 `<a href>` 直接指向了图片文件本身(`vdp-screenshot.webp`),
你反馈这样点击有些情况下会变成"下载图片"而不是"打开页面查看",你要的
是点了跳一个页面、页面里放这张截图,"假装是VDP页面"就行。已经新建了
`assets/vdp/vdp-page.html`——一个只包了这张截图的最简单静态页面(纯
`<img>`,没有任何交互),把链接从图片文件改成指向这个页面。仍然只是
"点图片会跳去 VDP" 这个交互位置的占位示意,不是真的 VDP 集成,等真正的
VDP 页面/组件方案定下来了再换掉。

## 2026-08 按你的要求:VDP 占位页加了"返回"点击区域
你截图指出截图左上角那个圆形 back 按钮要能点击返回 dashboard,明确说
"只需要有个 interaction 区域,不需要实际再做一个按钮"、"不要花太久时间"。
`assets/vdp/vdp-page.html` 加了一个透明的圆形 `<button>`,绝对定位在截图
里那个箭头按钮大致的位置(按截图比例估的,不是像素级核实,left 1.7%/
top 7.3%/宽1.7%/高3.6%,用 6x CSS transform 放大截图肉眼核对过大致对准
箭头,不是瞎猜的数字,但也没有花时间做到像素精确)。点击执行
`window.close()`——因为这个页面是从表格图片 `target="_blank"` 打开的
新标签页,关掉这个标签页就等于"回到 dashboard"(dashboard 本来的标签页
还在,没有被这次跳转替换掉)。已经实际测试过:点这个区域确实会关闭当前
标签页。没有画箭头图标本身,截图上已经有箭头图案了,只是叠了一个看不见
的可点击区域上去。

## 2026-08 你直接要求的两个样式改动(不是 Figma 数值,当时的记录)
1. **vehicle-title 太长要 truncate**,照抄 dealer-name 已有的截断样式。
2. **vehicle-title 改成左对齐**,覆盖父级继承下来的居中。mileage・VIN
   那一行当时保持居中不变,标着"待确认是否也要左对齐"。

## 2026-08 你指出对齐有问题,对照新节点核实:mileage 和 title 都应该左对齐
你给了新 Figma 节点 `7448:9966`(hidden=false 真实实例),核实结果:
Vehicle 列内容框自己写的是 `items-center`,但标题行和 mileage・VIN 行
两个子元素都是 `w-full`(撑满整个内容框),所以父级的 `items-center`
对它们没有任何视觉效果——真实渲染结果是两行都紧贴内容框左边界,即
**都是左对齐**,不是"标题左对齐、副标题居中"。上面第2点"mileage・VIN
待确认"现在有了确切答案:改成左对齐(`justify-content:flex-start`)。

顺带用这个新节点核实到 Vehicle 列内容框真实的内间距是 **left:14px /
right:35px**(不是其余列常见的左右各16px对称padding),内容宽度
195-14-35=**146px**——之前的 `max-width:163px`(按假设的对称16px
padding算出来的)已经改成这个真实数值。

## 已核实(hidden=false,对照了三条真实行实例)
| 列 | 宽度 | 样式要点 |
|---|---|---|
| 照片 | 80px(图 64×64) | 圆角数值未从 Figma 拿到具体像素,占位 8px |
| Dealer Name | 200px | 名称 14px/21 letter-spacing .25px 色 #0E0E0F;编号 12px/18 letter-spacing .4px 色 #55575C;下方可选叠加 OfferTypeBadge |
| Vehicle | 195px,居中 | 标题 14px/21 letter-spacing .25px 色 #212121;里程+VIN 12px/18 letter-spacing .4px 色 #757575,VIN 本身 Medium 色 #00558C |
| Time Remaining | 124px | 14px/21 letter-spacing .25px 色 #212121 |
| ACV Estimate | 123px | 同上,Regular 字重 |
| Sent | 85px | 14px/21,Medium 字重;真实值里出现过 "--" 表示未发起 |
| Received | 90px | 同 Sent |
| Update | flex-1 | StatusChip 堆叠(可 0~2 个)+ 日期 12px/18 letter-spacing .4px 色 #757575 |

## 2026-08 按你的要求:Dashboard 全屏 presentation 时表格列要跟着变宽
每列的 `width:Npx` 换成 `flex:N 1 Npx`(basis 还是原来核实过的像素值,
grow 用同一个数值),原理和 [OfferTableHeader/notes.md](../OfferTableHeader/notes.md)
里记的一样:表格容器正好 1122px 时数值完全不变,更宽时才会按比例一起
变宽。同时把 dealer-name(原 max-width:168px)和 vehicle-title(原
max-width:146px)两处单行截断的固定上限删掉了,改成让文字跟着所在
cell 的真实宽度截断——不删的话列变宽了、文字还卡在原来那个更窄的宽度
提前截断,达不到你要的效果。cell 自己的 padding(左右16px,或 vehicle
那一列的 14px/35px)没有变,截断宽度是靠这些 div 默认撑满 cell 内容框
的宽度自然算出来的,不是又写了一个新的固定数值。

## 2026-08 更正:Auction ID 和 OfferTypeBadge 要在同一行
之前版本把 Dealer Name / Auction ID / OfferTypeBadge 竖着堆成三行,你
指出 Auction ID 应该在徽标旁边。对照你给的新 Figma 帧(node 7403:4653,
结构和之前核实过的 6837:16215/16256/16296 一致)重新量了坐标,确认
Auction ID 文案和 OfferTypeBadge 确实在同一行、水平并排,间距约 8px
(从两行数据换算坐标得出,不是估的)。已经把模板改成 flex 行容器,不再
是竖排三行。

## 重要发现:更正了 OfferTypeBadge 的 "Make Offer" 边框结论
做这个组件时对照第二行真实数据,发现 "Make Offer" 徽标在真实使用场景里
被包在一个带边框(#8D9199,1px,圆角 3px)的父容器(node 6837:16269)
里,而之前 `fragments/OfferTypeBadge` 只单独查询了芯片本身节点
(6837:16275)就得出"无边框"的结论。已经回头更正了
[OfferTypeBadge/notes.md](../OfferTypeBadge/notes.md) 和对应的
`.vue` 样式,这里不重复贴数值,只记录这个交叉验证的过程。

## 2026-08 新增 isMultiDealer
对照单经销商参照帧(6837:16538 → 表格行 6837:16674,hidden=false):
第二列不再显示 dealerName,而是把 auctionId 直接当主标题显示(用原来
dealer-name 的字号字色,不是原来 auctionId 的小灰字),下面第二行只有
OfferTypeBadge、单独贴左对齐,auctionId 不会重复出现在第二行。数据本身
和多经销商版本的第一行完全一样(264578 / 2018 Ford Somemodel / New+
Received),只是展示方式不同,所以 mock 里的 `rowSingleDealer` 数值和
`rowWithNewAndReceived` 是一样的,只是 `isMultiDealer` 不同。

## 2026-08 补充:真实车辆照片
你提供了两张真实车辆照片(存在 `assets/vehicle-photos/` 下:
`2018-ford-focus-rs.jpg` 黑色 Ford Focus RS 掀背车、`2022-bmw-x5.jpg`
2022 BMW X5,车型/年份你自己确认的)。`rowWithNewAndReceived`(以及数值
相同的 `rowSingleDealer`)用了 Focus RS 的照片,`vehicleTitle` 也从占位
文案 "2018 Ford Somemodel" 改成真实车型 "2018 Ford Focus RS";
`rowWithMakeOffer` 用了 BMW X5 的照片,`vehicleTitle` 改成 "2022 BMW
X5"。`mileage`/`vin` 是你说的"可以随意编"的字段,按车重新编了合理数值,
不是任何真实数据源核实来的,`auctionId`/dealer/金额这些原本已核实的字段
没有改动。只拿到 2 张真实照片,`rowWithNoStatusChip` 这一行暂时没有对应
照片,`photoUrl` 留空、`vehicleTitle` 保持原来的占位文案,等你再给照片
补上。

## 2026-08 第二批照片:扩充成 12 行 mockup 数据(明确不是 Figma 核实数据)
你又给了 10 张新真实车辆照片,并明确要求"把 Dashboard 扩充成更大的
列表"。`mock.js` 里新增的 9 个导出(`rowLexusES`/`rowHyundaiKona`/
`rowJeepWrangler`/`rowFiat500`/`rowToyotaMatrix`/`rowFordEscapeTitanium`/
`rowChevyMalibu`/`rowDodgeCharger`/`rowFordEscapeSE`)**全部是自编的
mockup 演示数据**,和文件最上面 3 个已核实的行(`rowWithNewAndReceived`/
`rowWithMakeOffer`/`rowWithNoStatusChip`)性质不一样,别混为一谈:
- 照片是真的,vehicleTitle 是我根据照片外观目测猜的车型,年份基本靠
  目测估计,只有 Jeep Wrangler 那张照片挡风玻璃贴纸上能看清写着
  "2021",这个年份是确认的,其余年份都不是。
- dealerName 是从 `DealershipFilterDropdown` 已核实的经销商名单里挑的
  (Apple Chevrolet / Classic Honda / DriveTime A / DriveTime Mall /
  DriveTime Denver / Baxter Auto Mall,以及重复使用了 CarMax Boston /
  Asbury Automotive Group),不代表这些经销商真的挂过这些车。
- auctionId / mileage / vin / 金额 / StatusChip / 倒计时全部是编的、
  内部自洽的演示数值,不对应任何 Figma 节点或真实业务记录。
- `rowFiat500` 特意把 `offerType` 设成 `'none'`,演示徽标不显示的情况
  (组件本身一直支持这个值,只是之前已核实的行都刚好用到了
  in-negotiation/make-offer,没机会展示)。

`OfferDashboard.vue` 用这 12 行(3 个已核实 + 9 个自编)替换了原来只有
3 行的列表,SidebarNav 的 "Offers" 数量、OfferTabs 的 Buying 数量、
FilterChipGroup 各 chip 的数量也全部改成了从这 12 行数据里动态算出来的
(不再是之前 Figma 截图核实过的静态数字)——这是你在扩充 Dashboard 时
明确认可的取舍,细节记录在 `OfferDashboard` 的 METADATA/notes.md 里。

## 2026-08 按你说明的业务规则,更正了两行 mock 数据的倒计时
你说明了(不是 Figma 数据,是你直接告诉我的业务逻辑,记录下来避免以后
再编出不合理的数值):
- **In Negotiation** = 拍卖阶段的最高出价人(High bidder from the
  auction),倒计时上限 **6 小时**,seller 能做的操作是 Accept/
  Decline/Counter。
- **Make Offer** = 拍卖结束后任意买家发的报价(Post-auction offer),
  倒计时上限 **24 小时**,seller 只能 Accept/Decline,不能 Counter。

按这条规则检查了 12 行 mock 数据(细节见 `OfferDashboard.vue` 的
`sellingRows`/`buyingRows` 分组),发现 Selling 那 6 行里有两行的倒计时
是自编时没考虑这条规则、超出了 In Negotiation 的 6 小时上限:
- `rowToyotaMatrix`:`2d 2h` → 改成 `4h 50m`。
- `rowFordEscapeSE`:`14h 20m` → 改成 `2h 15m`。
Selling 里另外两个 Make Offer 状态的行(`rowFordEscapeTitanium` 9h15m /
`rowDodgeCharger` 18h5m)本来就在 24 小时以内,没有改。这次检查范围只是
你要求的 Selling 那 6 行,Buying 那 6 行还没按这条规则核对过,待你确认
是否要一并检查(Buying 侧的对应业务规则你还没说明)。

## 待你确认
1. 车辆缩略图的圆角具体数值——Figma 用的是 mask SVG,没有直接给出
   border-radius 像素值,组件先用 8px 占位。
2. 三行示例里,照片资源(imgImage1 + imgImage2)看起来是同一张图片的
   两层重叠导出,组件只用了一个 `photoUrl`,如果实际设计确实需要叠加
   两张图(比如车辆图 + 角标),需要你说明具体用途。
3. 只见过 Update 列 0 个 / 1 个(仅 Received)/ 2 个(New+Received)
   StatusChip 叠加的情况,StatusChip 本身"+N 溢出"逻辑的触发阈值(第几个
   开始收纳)在这三行数据里都没有触发,继续沿用 StatusChip 自己
   notes.md 里的待确认状态。

## 2026-09-02 追加:新增 dialogVersion prop 透传
同 OfferCard,原样透传给内部嵌的 InformationDialog,细节见
[InformationDialog/notes.md](../InformationDialog/notes.md)。

## 2026-09-02 追加：所有 Today 都补上具体时间
按你的要求，"Today"旁边都要写具体时间。把 mock.js 里 9 行
updateDate:'Today'（原来是裸的日期，没有时间）改成对应那一行
history 数组最后一条事件的时间（比如 rowWithNewAndReceived 用卖家
还价的 09:00 AM），不是随便配的数字。组件本身的 prop 默认值
（OfferTableRow.vue）和 controls.js 的默认值也一起从 'Today' 改成
'Today, 08:45 AM'（跟 OfferCard 那边 ownTimestamp 的默认值保持一致）。

**有一行没有改，需要你确认**：rowLexusES 的 updateDate 还是裸的
'Today'——它的 history 最后一条事件时间戳是"Mon, Aug 24, 04:00 PM"，
不是今天，直接在"Today"后面补时间会变成一个错误的日期（比如
"Today, 04:00 PM"，但实际上这笔单子是上个月的事，不是今天）。这不是
这次改动本身要处理的问题，是这一行数据本来就有的日期不一致，需要你
确认 updateDate 到底该写"Mon, Aug 24"还是别的值，我没有擅自改。

## 2026-09-02 追加：Remove From List 按钮改接新的确认框
同 OfferCard，细节见 [RemoveFromListDialog/notes.md](../RemoveFromListDialog/notes.md)。

## 2026-09-02 追加：Update 列状态改成和 card 一致 + viewed 事件
1. Update 列的状态chip改成用 showNewChip/stateChipLabel（从已有的
   dealState 派生，和 OfferCard.vue 完全同一套逻辑），不再是
   statusNew/statusReceived/statusSent/statusDeclined 四个布尔值各自
   独立渲染——原来的写法在同一行多个布尔值同时为 true 时会同时显示
   好几个chip，和 card（同一时间只显示一个状态chip）不一致。细节见
   [OfferDashboard/notes.md](../OfferDashboard/notes.md)。
2. 新增 viewed emit：点 VDP 图片链接、或点任何一个会打开
   InformationDialog 的 hover 按钮（Remove From List 除外，它走另一个
   确认框），都 emit 这个事件，由 OfferDashboard 接住标记"看过"，细节
   同上。

## 2026-09-02 修了一个真实bug：More Info 链接没有跟着 emit viewed
加 viewed 事件时,只改了 hoverButtons.buttons 那个 v-for 循环里的按钮
点击处理(改成 handleHoverButtonClick(btn.label)),漏了旁边单独一个的
"More Info" 文字链接按钮——它有自己独立的 @click="dialogOpen = true",
没有走 handleHoverButtonClick,点了不会 emit viewed。用浏览器实测"点开
InformationDialog后New应该消失"这条功能时发现数字/chip 都没变才抓到
这个漏洞。已经改成 handleHoverButtonClick(hoverButtons.infoLink)（这个
label 永远是"More Info"，不会等于'Remove From List'，走的还是原来的
dialogOpen=true 分支，只是多了 emit('viewed') 这一步）。

## 2026-09-08 修复真实bug：窄屏下每一列的 flex-shrink 改成0

你反馈窄屏下 table view 内容都乱掉、表头和数据行左对齐不上。根因是这
一行每一列原来 `flex: N 1 Npx`（shrink=1），和 `OfferTableHeader.vue`
各自独立收缩，收缩幅度天然不一致（这一行的图片格里有真实64px图片，
表头对应格是空div，最小宽度不一样），完整分析见
`fragments/OfferTableHeader/notes.md` 同名条目。

改法：这一行每一列的 shrink 全部改成0（`flex: N 0 Npx`），永远保持
Figma 核实过的宽度，不再靠挤宽度适应窄屏——不够宽时靠
`OfferDashboard.vue` 新增的 `.offer-dashboard__table-scroll` 容器横向
滚动。这也顺带修好了"里程・VIN被挤到换行、撑破写死的80px行高"这个
视觉问题，因为列宽不会再被压到比原始内容更窄。

## 2026-09-08（第二次）宽屏又对不齐 + Dealer/Auction ID 列太宽

上一条只改了 shrink，没动 flex-grow——宽屏时每列还是按比例被拉宽，
浮点比例分配在这一行和 `OfferTableHeader.vue` 两个独立的flex容器里
未必算出完全一致的像素值，又出现对不齐；拉宽本身也让 Auction-ID-only
模式（isMultiDealer=false，只有ID+Type徽标）显得太宽。完整根因分析和
改法见 `fragments/OfferDashboard/notes.md` 同名条目，这里只记录这个
文件自己的改动：grow 全部归零（`flex: 0 0 Npx`）；Dealer/Auction ID
这一列新增 `--dealer--wide` 修饰类，`isMultiDealer` 为真时才叠加上去
把宽度从140px覆盖回200px（`OfferTableHeader.vue` 也做了同样的切换，
判断条件是同一个prop，不会出现两边不同步的情况）。

## 2026-09-08（第三次）改成 CSS Grid，不再自己独立算 flex 宽度

上一条的根因分析还是不完整——即使 grow/basis 数值两边完全一样，这一行
和 `OfferTableHeader.vue` 仍然是两个各自独立的 flex 容器，各自单独算
一次"该变多宽"，算出来的浮点像素值在某些宽度下可能有细微差异，这才是
反复对不齐的真正原因；而且上一条把 grow 归零也带来一个副作用——宽屏下
表格不再跟着变宽了，这其实是之前明确要过的功能。完整根因分析和改法见
`fragments/OfferDashboard/notes.md` 同名条目，这里只记录这个文件自己
的改动：
- 新增 `gridLayout` prop（默认 false，不影响这一行自己独立的
  Playground 预览页，那边还是走原来的 flex 布局）；为 true 时给根
  元素加 `--grid` 修饰类，`display: contents`，把 8 个 `__cell` 交给
  外层 `OfferDashboard.vue` 的 grid 摆放，不再是自己的 flex 子项。
- `display: contents` 会让 `.offer-table-row` 自己不再生成盒子，原来
  画在"整行"这个盒子上的默认白底 + hover 变蓝背景色不会再生效——补了
  `.offer-table-row__cell { background:#FFFFFF; }` 和
  `.offer-table-row:hover .offer-table-row__cell { background:#F0F8FF; }`
  两条画在每个 cell 上的等价规则；flex 模式下这两条和原来画在行上的
  规则叠加，视觉上没有差别。用浏览器实测确认过 `:hover` 状态本身不
  依赖盒子——hover 变色、CTA 按钮组切换（`.offer-table-row:hover
  .offer-table-row__ctas`）这两个效果在 grid 模式下都正常触发。

## 2026-09-08（第五次）Vehicle/Update 两列的留白压缩到16px

你反馈"列与列之间要有最小间距（可以更大，不能更小）"，第一次尝试用
CSS Grid 的 `column-gap` 实现被你否掉了（会在列轨道之间留出真正的
空白缝，把整行背景切成一段一段，细节见
`fragments/OfferDashboard/notes.md` 同名条目）；正确方向是"触发横向
滚动之前先把每列自己的留白压到16px"。梳理清楚后，这个文件里只有两处
留白比16px更大：
- Vehicle 列右padding 35px→16px（`.offer-table-row__cell--vehicle`）,
  内容宽度146px不变，列宽从195px收窄到176px。
- Update 列左padding 24px→16px（`.offer-table-row__cell--update`）,
  内容区宽度185px不变，列宽从225px收窄到217px。
两处都只是压缩"留白"本身,没有改内容区可用宽度,所以车辆标题文字、
Update 列 hover 出来的 CTA 按钮组都还放得下,用浏览器实测过
`scrollWidth` 没有超出 `clientWidth`。`OfferTableHeader.vue`/
`OfferDashboard.vue` 的对应列宽/`tableGridColumns` 数值同步改了,否则
只改这个文件的 padding 不改宽度数值,触发横向滚动的临界点是不会变的。

## 2026-09-08（第七次）Reserve/estimate 列宽收窄到90px

你反馈"reserve/sent/time remaining间距太大"，第一次诊断猜成宽屏场景
（已撤销）。真正根因：这个文件里 `.offer-table-row__cell--estimate`
的123px是它还叫"ACV Estimate"时核实的历史宽度，标题缩短成"Reserve"
之后宽度一直没跟着改，多留了约38px的空白，完整分析见
`fragments/OfferDashboard/notes.md` 同名条目。收窄到90px，跟
`OfferTableHeader.vue`/`OfferDashboard.vue` 的改动同步。

## 2026-09-08（第八次）除 Vehicle/Update/Photo 外，其余列 padding 压缩到4px

你要求"除了vehicle和update这列，所有列宽减少32px"——用浏览器实测过,
Reserve/Sent/Received 三列直接砍32px会硬裁切金额/标题,细节和裁切
数据见 `fragments/OfferDashboard/notes.md` 同名条目。改成"压缩padding
而不是砍列宽":这个文件里 Dealer/Time/Reserve/Sent/Received 五列的
左右padding从16px压缩到4px,内容区宽度不变,列宽跟着减少24px(不是
32px)。Photo列没有动(64px固定图片,砍了会裁切)。Received这一列额外
补了3px(66→69px)避免标题被裁切。

## 2026-09-08（第九次）Sent/Received 字重从 Medium 统一改成 Regular

你反馈"Sent 和 Received 下面row里的字体好像是medium,和其他的字体不
一样"。核对后确认：这两列之前确实是 Medium(500)字重,是对照 Figma
真实行实例核实过的既有设计(见本文件"已核实"表格,`283-284`行:"Sent |
...Medium 字重" / "Received | 同 Sent"),Reserve(当时叫 ACV
Estimate)明确写的是"同上,Regular 字重"——两者刻意不一样,不是漏改。

你确认要统一成 Regular。改法：模板里 Sent/Received 两个 `<div>` 去掉
了 `offer-table-row__cell--strong` 这个 class(原来专门加上去让这两列
用 `font-weight:500` 的);这个 class 定义本身(`.offer-table-row__cell
--strong { font-weight: 500; }`)现在没有任何地方在用,一并删掉。用
浏览器 `getComputedStyle` 实测确认 Sent/Received/Reserve/Time 四列
现在的 `fontWeight` 都是 `"400"`,统一了。

## 2026-09-08（第十次）Buying/Selling 各挑2行改成 <1小时倒计时

你要求"buying 和 selling tab 下的deal time remaining 都有1-2个少于
1小时的time"。之前30行 mock 数据里没有一行是纯分钟(全部是"Xh Ym"
格式),`timeLeftUrgent`(判断是否<1小时、该不该显示成urgent红色的
computed,定义:`!/[hd]/.test(timeRemaining) && /m/.test(timeRemaining)`
——不含"h"/"d"、只有"m"就算urgent)一直没有true过的机会。

改法：从 Buying(前15行)/Selling(后15行)里各挑了2行**自编mockup
数据**(不是已核实的真实行数据,细节见本文件"已核实"表格上方的历史
说明——特意避开了最前面1-2行真实数据,不去动那些)，把 `timeRemaining`
改成纯分钟格式：
- Buying：`rowToyotaMatrixSent`(3h 05m→35m)、`rowKonaReceived2`
  (5h 10m→20m)。
- Selling：`rowFocusRsReceivedSeller`(3h 40m→50m)、
  `rowRx300SentSeller`(1h 10m→40m)。
这4行都不是 Declined 状态(Declined 整块不显示倒计时,改了也看不出
效果),细节见 `fragments/OfferDashboard/OfferDashboard.vue` 的 `rows`
数组顺序(用来确认哪些行属于 Buying/Selling 哪一半)。

用浏览器实测：Buying/Selling 两个 tab 的 Time Remaining 列各自出现了
2个纯分钟值；这个表格本身的 Time Remaining 单元格没有urgent红色样式
(那是 OfferCard/tile view 才有的效果，`timeLeftUrgent` 在这个文件里
只是透传给 InformationDialog，没有用来给这一列上色，一直是这样，不是
这次改漏了）；切到 tile view 确认这两行确实变成了红色的"35m Left"/
"20m Left"（`offer-card__time-left` 没有 `--grey` 修饰类，颜色是
`rgb(204,67,58)`），证明数据改动正确地经过 `rowTimeLeftUrgent()` 传到
了 OfferCard。

## 2026-09-08（第十一次）Reserve/Sent/Received 三列最小列宽各加12px

按你的要求，这三列的 `flex` 宽度分别从66/61/69px改成78/73/81px（各+
12px），跟 `OfferTableHeader.vue`/`OfferDashboard.vue` 的同名列宽同步。

## 2026-09-08（第十二次）Reserve/Sent/Received 三列最小列宽再加12px

按你的要求再加一次12px，三列变成90/85/93px，跟 `OfferTableHeader.vue`/
`OfferDashboard.vue` 的同名列宽同步。

## 2026-09-08（第十三次）Reserve/Sent/Received 三列最小列宽再加12px

按你的要求再加一次12px，三列变成102/97/105px，跟 `OfferTableHeader.vue`/
`OfferDashboard.vue` 的同名列宽同步。

## 2026-12-17 hover CTA 按钮组从右对齐改成左对齐

你反馈"notes icon 在 tables 上的位置，还有 hover on 的时候 button 的位置
也不对"，并给了一张参考截图确认"截图上是对的位置"。

根源：`.offer-table-row__ctas`（hover 整行时 Update 列显示的小号 CTA
按钮组，比如"Make New Offer"/"Remove From List"）从 2026-09-02 起一直是
`justify-content: flex-end`（右对齐），当时的理由是对照 Figma node
1:21166——那时 Update 是表格最后一列，"贴列右边缘"等于"贴表格真正的
右边缘"。后来 Notes 列加到了 Update 右边（见本文件上面"新增 Notes 列"
那条），右对齐就变成贴着 Notes 列、离 Notes 图标很近——这正是你说的
"位置不对"。

对照你给的参考截图（Frank 原型的表格，hover CTA 是左对齐，紧跟在 Asked
列后面，和 Notes 列之间留了一大块空白，和 CSS 里 `.upd-cta { justify-
self: start; }` 对得上），把 `.offer-table-row__ctas` 改成
`justify-content: flex-start`。改完用 `getBoundingClientRect()` 量过：
CTA 按钮左边缘到 Update 列左边缘正好 16px（跟这一列自己的 padding 一致），
和它旁边 chips+日期默认的左对齐（flex 默认 `justify-content: flex-
start`，没显式设置过）现在是一致的——这两块本来就该同一种对齐方式，之
前只是因为 Figma 的"贴右边缘"要求被迫不一致。

Notes 图标本身的垂直位置另外测过（`getBoundingClientRect()` 看各行纵向
间距，稳定在 80px 一行，hover 前后没有偏移），没有发现纵向错位的问题，
"位置不对"目前判断就是上面这一个右对齐的问题。

Frank 原型里还有一条"鼠标 hover 在 Notes 图标本身上时，Update 列强制切
回 chips+日期（不显示 CTA）"的互斥规则（`:has(td.offer-notes-td:hover)`），
这次没有一并实现——你这次反馈的是按钮位置，不是这条互斥行为，范围之外
的东西先不动，需要的话单独确认。

## 2026-12-17（第二次）Notes 图标和表头"Notes"文字没有居中对齐

你发了张截图说"notes title 和下面的icon center align"（表头"Notes"文字
和下面每一行的图标应该对齐）。

用 `getBoundingClientRect()` 量了表头和数据行的 Notes 列：表头文字已经
是居中的（centerX 和整列的 centerX 一致），但图标按钮的 centerX 比整列
centerX 偏左 12px——用 `getComputedStyle` 查 `.offer-table-row__cell
--notes` 的 `display`，结果是 `block`,不是 `flex`。

根因：`.offer-table-row__cell` 这个基础规则本身不是 flex 容器（就是普通
的 `height:80px` + padding 的 block 元素），`.offer-table-row__cell
--notes` 这条覆盖规则只写了 `align-items:center;justify-content:
center;`，没有同时写 `display:flex`——这两个属性在 block 元素上完全不
生效（CSS 规范:align-items/justify-content 只在 flex/grid 容器上有意义),
图标按钮实际上是贴着这个格子（padding 已经设成 0）的左上角摆放,不是
居中。反观 `OfferTableHeader.vue` 的 `.offer-table-header__cell` 基础
规则本身就是 `display:flex;flex-direction:column;`，所以表头那边的
"Notes"文字一直是真的居中的,只是数据行这边漏了 `display:flex`。

补上 `display: flex;` 后重新量过,图标和表头文字的 centerX 完全一致
(都是 1664px,之前图标是 1652px)。
