<!--
  ═══════════════════════════════════════════════════════════
  METADATA (Playground 读取用,不是最终页面渲染的一部分)
  name: Offer Card
  group: 卡片视图 (Card View)
  order: 40
  description: >
    Offers 页面"卡片/网格视图"(tile view)里的一张卡片,对应 ACV 通用
    Auction Card 结构(见 acv-auction-cards 技能):图片区(带经销商/
    lane 徽标 + OfferTypeBadge 状态徽标)+ Vehicle Detail 区(标题/里程·
    VIN/Auction ID)+ Flexible 区(倒计时 + New/Received StatusChip +
    分隔线 + 一句话消息)。之后会有不同 scenario 复用这个组件传不同数据,
    所以除了标题/里程/VIN/Auction ID 之外的字段都做成可选(v-if),不强
    制要求每张卡都有倒计时或消息文案。
  path: fragments/OfferCard/OfferCard.vue
  source_of_truth: >
    Figma 文件 "Offers - Negotiation" (fileKey 4z7FK34Fgit7Fi9UxZu0za),
    "tile version" 主帧 node-id 7432:68669,卡片节点
    6837:69394→7432:69394("Card/General Auction/Desktop",hidden=false)。
    get_design_context 核实:
    - 卡片容器:白底,边框 1px #E8E9EB,圆角 12px,内容 flex-col gap 12px,
      底部 padding 12px。
    - 图片区:高 210px,宽度撑满,object-fit cover(真实设计里是一张
      600px 素材裁切居中,组件简化成普通图片填充)。
    - 图片区左下角叠了两个徽标(同一行,y 几乎一致):
      1. OfferTypeBadge 状态徽标(In Negotiation / Make Offer)——
         【重要】这两个状态在卡片上的样式和表格里的 OfferTypeBadge
         **不完全一样**,是两套独立核实的数值,没有强行复用同一个组件:
         · In Negotiation(节点 7432:69450):背景 #1C1D1F,白字,圆角
           **8px**,**没有边框**,padding 6px/2px——表格版本是圆角3px
           带白色描边,这里明确不一样。
         · Make Offer(节点 7441:5248/5254):外层包裹框边框 1px
           #8D9199 圆角3px,内层白底芯片圆角3px padding6px/4px 文字
           #0E0E0F——这个和表格版本的 Make Offer 数值完全一致。
      2. 经销商/lane 徽标(节点 7432:69403,Figma 图层名叫 "lanes" 但
         实际内容是经销商名 "CarMax Boston"):背景
         rgba(0,0,0,0.4) + backdrop-blur(0.75px),白字 12px letter-
         spacing .4px,圆角 8px,padding 10px/2px。两个徽标间距按真实
         坐标算出来是 5px(18+93=111 到 116),用了文件里确认存在的
         Space/6(6px)token 代替,不是瞎猜的整数。
    - Vehicle Detail 区(节点 7432:69405,无额外 gap,靠各行本身的
      line-height 撑开):
      1. 车辆标题 16px Medium 色 #0E0E0F(注意:Figma 里这个示例的文字
         字面就是 "Year Make Model",看起来像是设计师忘记替换的占位
         文案,不是我编的,已经在 status 里标注,不要当成"真实车型名"。
      2. "{mileage} ・ VIN {vin} [复制图标]" 14px Regular 色 #55575C,
         VIN 后面跟一个复制图标(节点 7432:69414,已下载真实 SVG),
         点击会把 VIN 复制到剪贴板(图标本身的常规含义,不是我加的
         额外功能)。
      3. "Auction ID: {auctionId}" 14px Regular 色 #55575C。
    - Flexible 区(节点 7432:69434,gap 8px)——Figma 文件里有现成的
      "_block/Card-Auction Details" 库组件,但在这个实例里是 hidden=
      true 没有用上,实际可见的是一个自定义组合(符合 acv-auction-cards
      技能里"自定义 Flexible 区也可以,只要遵守间距/字号/颜色规范"的
      要求):
      1. 倒计时行:Clock 图标(16×16,已下载真实 SVG)+ "45m Left" 14px
         Medium 色 #CC433A(text/system/danger),右侧并排 New/Received
         两个小 chip——颜色数值(New 背景#F4FFF6 文字#006C4C,Received
         背景#F0F8FF 文字#0061A5)和已核实的 fragments/StatusChip 完全
         一致,直接复用该组件(New 这里没有 icon,所以传
         show-icon="false")。
      2. 分隔线,色 #EBEBEB,高 1px。
      3. 消息块:主消息 14px Medium 色 #0E0E0F(如"Seller countered
         $4,500"),副消息 14px Regular 色 #55575C(如"You offered
         $3,800 · Today, 08:45 AM")。
  status: >
    图片区右上角原本有一列 hidden=true 的 Controls 图标(watchlist /
    hide / note / more,4 个,节点 7432:69398),不是当前可见设计,没有
    实现,如果这些操作按钮其实需要显示,请指出来(acv-auction-cards
    技能里对这类图标按钮有"最多3个按钮/悬停要带tooltip"的规则,到时候
    要一并遵守)。
    车辆标题示例文案 "Year Make Model" 看起来是设计师留下的占位符,不是
    真实车型名,mock.js 里暂时原样保留,等你给真实 scenario 数据时再替换。
    "45m Left" 这个倒计时/New+Received 状态行、"Auction ID: xxx" 这一行、
    消息块,是否在所有卡片场景下都会出现,还是只在特定状态下才显示,
    目前只看到这一个例子,已经把它们做成可选(不传就不渲染),具体规则
    等你给不同 scenario 后再确认。

    【2026-08 新增 hover 按钮,V1/V2 两个版本】对照节点 7498:68345 核实
    的 V1:鼠标 hover 卡片时,INFO 区变模糊(该节点自己带了 blur-[2px]
    class,不是我加的),叠一层三个按钮(Primary Action / Secondary /
    Tertiary)。Tertiary 在这个 Figma 实例里 Code Connect 映射的也是
    secondary 样式的按钮组件,视觉上和 Secondary 一样,不是我漏做区分。
    按钮本身的具体 padding/字号在 Figma 里是外部 acv-shared-vuejs
    Button 组件,没有给出像素级样式——渐变色沿用了本项目已核实过的同一个
    Gradient/Button token 数值(DealershipFilterDropdown "Apply Filter"
    按钮那个渐变),不是重新单独核实的,其余 padding/圆角是合理估的药丸
    形状,待确认。新增 `buttonVersion` prop('v1'/'v2'/其它值都不渲染),
    Playground Controls 面板可以切换。

    【2026-08 V2 到货,对照节点 7499:69479 核实】和 V1 结构上完全不同,
    不只是"按钮数量不一样":
    - 按钮**不是** hover 才出现的绝对定位浮层,是正常排在 `.offer-card__
      info` 信息区最下面、一直可见的普通流内元素(Figma JSX 里这块在
      "INFO" 容器内部,是它的第三个子元素,没有任何 absolute/blur 相关
      class),所以 hover 卡片**不会**触发模糊——这是和 V1 最本质的区别,
      不是缺失了模糊效果,是这个版本本来就不需要。
    - 只有 **2 个**按钮(Primary Action + Secondary),没有 V1 的
      Tertiary。
    - 按钮上方多一条分隔线(#EBEBEB,复用了和消息块上方那条一样的
      `.offer-card__divider`,该节点里确实是这么排的,不是我多画的)。
    - 为了不让这条新按钮块被"卡片 hover → INFO 模糊"这条 V1 专属规则
      误伤(V2 按钮现在也在 `.offer-card__info` 里面),给卡片根节点加了
      `.offer-card--v1` 修饰类(`buttonVersion === 'v1'` 时才加),模糊
      规则改成只在 `.offer-card--v1:hover` 时生效,V2 模式下 hover 卡片
      按钮一直清晰可见。
    - 【待你确认】V2 这个 Figma 帧里 mileage/VIN/Auction ID 这几行文字
      量出来是 12px,V1 对应帧里是 14px——目前判断这大概率是设计稿复制
      出两个卡片帧时手滑改动的字号漂移,不是"V2 整张卡片都要改小字号"
      这种有意的设计变更,所以**没有**跟着改小,组件里两个版本共享同一套
      14px 的 Vehicle Detail 样式。如果 V2 其实真的要求整卡缩字号,请
      明确告知,目前只是没有主动去猜。

    【2026-08 V1 补充:按钮数量 1/2/3,对照节点 7501:69741 核实】你给的
    这个新节点是同一张 V1 卡片的两个真实实例(1 个按钮/2 个按钮),不是
    我猜的"按钮少了该显示哪个":
    - 1 按钮实例:只有 Primary Action。
    - 2 按钮实例:Primary Action + 一个描边按钮,这个描边按钮 Figma 里
      的 layer 名字/label 字面就是 "Tertiary"(不是 "Secondary"),视觉
      上和 Secondary 一样(都是描边药丸),所以组件里"2 按钮"时显示的是
      Primary + Tertiary,不是 Primary + Secondary——照抄 Figma 字面
      结果,不是我自己选的搭配。
    - 新增 `buttonCount` prop(1/2/3,默认 3,只在 buttonVersion==='v1'
      时生效),对应产生 3 个组合。
    - 【重要发现,不是我编的规则】hover 模糊的范围也跟着按钮数量变化,
      三个数量在 Figma 里各自标的 blur-[2px] 范围本来就不一样:
      1 按钮只模糊车辆信息(标题/里程/VIN/Auction ID);2 按钮车辆信息+
      倒计时/状态chip 那一行一起模糊,消息块不模糊;3 按钮(即之前
      7498:68345 核实的版本)连消息块也模糊,等于整个 info 区。推测原因
      是浮层按钮块本身的高度随按钮数量变化,盖住的信息区范围跟着变,不是
      设计师标错——已经把之前"V1 hover 统一模糊整个 info"的规则拆成按
      `buttonCount` 区分的三条规则,3 按钮时行为和之前完全一样(向后兼容
      默认值)。

    【2026-08 按你的要求:V1 hover 按钮改名 + 卡片图片进 VDP】
    - V1 hover 浮层的 Primary 按钮文案从占位的 "Primary Action" 改成
      "Manage Offer"——这是你直接给的业务命名,不是 Figma 核实到的文案
      (Figma 里这颗按钮字面就是占位符 "Primary Action"),只改了 V1
      (hover 才出现的这个按钮),V2 一直可见的 Primary 按钮文案没有动,
      按你的原话"hover on 的action"来看应该只针对 hover 触发的这个。
      Secondary/Tertiary 按钮文案也没有动。
    - 卡片图片(`.offer-card__image`)现在也包了一层
      `<a target="_blank">` 链去 VDP 占位页(`assets/vdp/vdp-page.html`),
      和表格视图 `OfferTableRow` 点缩略图的行为保持一致——细节/取舍(为
      什么是占位页不是真的 VDP 集成)见 fragments/OfferTableRow/notes.md,
      这里不重复。

    【2026-08 按你给的 "Offer card — content & interaction spec" 重写内容
    模型】你明确说"card 的 layout 和 hover 的 interaction 都不需要调整,
    只需要改 copy,和应该对应显示的状态"——这次改动没有动卡片的整体结构
    (图片区/Vehicle Detail 区/Flexible 区/hover 浮层这套 DOM 骨架不变),
    也没有动 hover 时"模糊+按钮块浮出"这套底层机制,改的是:
    1. 用 `dealState`('received'/'sent'/'declined'/'expired')+ `isNew`
       两个 prop 取代原来 4 个互相独立的布尔值
       (statusNew/statusReceived/statusSent/statusDeclined)——原来的写法
       可以传出"同时 Received+Sent"这种规范里明确禁止的非法组合,新的写法
       从结构上就不可能选出两个状态芯片。`isNew` 只在 `dealState` 是
       received/declined 时才会真的渲染(规范:"New 从不和 Sent 一起
       出现")。
    2. 新增 `viewerRole`('buyer'/'seller')prop——这是这份规范第一次把
       "谁在看这张卡"变成一个需要感知的维度,之前组件完全不区分买家/卖家
       视角。
    3. 原来 `primaryMessage`/`secondaryMessage` 两个自由文本 prop 删掉了,
       改成由 `viewerRole` + `offerType` + `dealState` + 几个数值/时间戳
       prop(`counterpartyAmount`/`ownAmount`/`ownTimestamp`/`expiredAt`/
       `gapAmount`+`showGap`)在组件内部按规范里两张表(buyer/seller)逐条
       算出来——这样这两行文案不可能被手写成不符合规范的措辞(比如在芯片
       文字里重复"Received"这种规范明确禁止的写法)。9 种"角色×类型×状态"
       组合的文案是**逐条照抄规范表格**,不是套一个通用公式生成的——因为
       规范里同样是"关闭状态"的 declined/expired,buyer 侧 line2 用的是
       "你自己"的金额,seller 侧 line2 用的却是"对方"的金额,两边不对称,
       没法用一个公式覆盖,只能按行抄。
    4. hover 按钮的文案/个数/顺序也不再是写死的"Manage Offer/Secondary/
       Tertiary",改成按 `viewerRole`+`offerType`+`dealState` 从规范第4节
       两张表里查出来的按钮组(见下面 `hoverButtons` computed)。规范里
       "Remove From List" 是"grey outlined"、和 "View Details" 的橙色
       outline 视觉上不一样,新增了 `.offer-card__hover-btn--grey-outline`
       这个 CSS 变体(之前没有这个按钮样式)。
    5. 【这是唯一一处真正动到"hover 机制"数值的地方,不是纯 copy】规范
       第4节的表格写明"1个按钮"和"2个按钮"两种情况的模糊覆盖范围是一样的
       ("identity + status dimmed, message stays readable"),但组件原来
       1按钮只模糊车辆信息、2按钮才连倒计时/状态chip那一行一起模糊,两者
       不一致。已经把 1 按钮的模糊范围也扩大到和 2 按钮一样(vehicle +
       flex-row),3按钮模糊整个info区不变。这个改动是这份新规范自己明确
       写出来的规则,不是我顺便调整的。
    6. 倒计时新增 `timeLeftUrgent` prop(< 1小时 =true,红色;否则灰色)
       ——因为这是 mock 数据不是真的实时倒计时,没法在组件里自己算"是否
       小于1小时",这个判断交给传值的人(mock/Dashboard)。`dealState` 是
       declined/expired 时倒计时整块都不渲染(规范:"closed deals remove
       the whole countdown")。
    7. 【规范第2节"可选:the gap",规范自己标了是 open question】新增
       `showGap`+`gapAmount` 两个 prop,默认 `showGap:false`。只在
       `dealState==='received'` 时,打开后会把 line2 的时间戳换成
       "· {gapAmount} apart",不会用在 sent 状态(规范:"不能在等待的
       状态下对一个还没实现的差额采取行动")。这个功能默认关闭,因为规范
       第7节把它列为待产品确认的问题,不是已经拍板的设计。

    【2026-08 按你的要求:点任意 hover 按钮打开 Information Dialog】
    你明确说"我知道这不合理,先这样做,之后会调整"——所以现在不区分点了
    Accept/Decline/Counter/View Details/Manage Offer/Raise Your Offer/
    Remove From List 里的哪一个,`hoverButtons` 数组里每个按钮的
    `@click` 统一只做一件事:把内部的 `dialogOpen` ref 设成 true。
    `<InformationDialog>` 用 `v-model="dialogOpen"` 挂在卡片模板最后,
    组件内部用 `<Teleport to="body">` 渲染,不会被 `.offer-card` 自己的
    `overflow:hidden` 裁掉。Dialog 需要卡片本身没有的几个字段
    (`reservePrice`/`acvEstimate`/`reportUrl`/`history`——原来还有个
    `openingBidAmount`/`floorAmount`/`ceilingAmount`,2026-09 发现是多余
    的、用错位置的字段,已删掉,见下面2026-09条目),已经作为新 prop 加在
    OfferCard 上,默认值给了合理的占位数字,细节和内容规则见
    fragments/InformationDialog/notes.md,这里不重复。

    【2026-09 按你的要求新增 card 内容 v2,不是 Figma 核实,是你直接给的
    文字规则】新增 `cardVersion` prop('v1'/'v2',默认 'v1',不传就是原来
    一直在用的行为,完全不影响任何现有页面/mock),为以后还会有更多版本
    预留了字符串枚举而不是布尔值。v2 改了两处内容(没有动 hover 机制/
    倒计时颜色规则/按钮组这些交互层面的东西,你也没有要求改这些):
    1. 车辆信息区第二行从"{mileage} ・ VIN {vin}"改成"Auction ID
       {auctionId} ・ VIN {vin}",同时不再单独渲染下面那行"Auction ID:
       xxx"(本来就是同一个 auctionId,v1 分两行显示,v2 合并成一行,
       原话"这样减少一行字")。`mileage` prop 在 v2 下还是存在(没删,
       数据源可能还需要),只是卡片不再显示它。【2026-09 补充】刚开始
       只放了裸数字("452161 ・ VIN 884523"),你指出"auction ID 要加到
       ID number 前面上去"——现在改成"Auction ID {auctionId}"(照
       VIN 那半边"VIN {vin}"不带冒号的格式,不是"Auction ID:
       {auctionId}"那种带冒号的写法,和同一行内 VIN 那半边保持一致)。
    2. 两行文案的规则彻底不一样,新增 `messageLine1V2`/`messageLine2V2`
       两个 computed(v1 原来的逻辑原样保留在 `messageLine1V1`/
       `messageLine2V1`,一个字没动),按 `cardVersion` 选择用哪一套:
       - `sent`(轮到对方,你在等):line1 只说"Waiting on the
         {对方}",不带时间——你原话"因为等待没有时间节点";line2 是
         "你自己最后一个动作 + 时间"(这条和 v1 的措辞、结构完全一样,
         你给的例子"Your counter $4,200 · Today, 09:10 AM"本来就和已有
         实现一致,没有需要改的地方)。
       - `received`(轮到你,对方刚发过来):line1 变成"对方刚做的动作 +
         金额 + **那次动作的时间点**"(v1 原来 line1 不带时间,v2 新增,
         需要新 prop `counterpartyTimestamp`);line2 从"你自己金额 + 你
         自己的时间"改成"你自己金额 + **和对方差多少**"(新增
         `gapBetween()` 函数,直接从 `counterpartyAmount`/`ownAmount`
         两个已有金额算差值,不需要像 v1 的 `gapAmount` 那样另外单独传
         一个字符串,不存在两边数字对不上的风险)。买家这一侧的措辞按你
         截图给的例子"Your offer $3,800 · $700 apart"写死用"offer"这个
         词(不是"counter")——卖家这一侧你没给对应例子,沿用它原来就在
         用的"Your counter"/"Your reserve"措辞,只是结构上加了差额,
         没有像买家那样改动词。
       - `declined`/`expired`:你没提到要改,v2 原样复用 v1 的文案,一个
         字没变。
    3. 新增 prop `counterpartyTimestamp`(对方最近一次动作的时间点),
       只有 v2 的 `received` 状态 line1 会用到,默认空字符串——不传就是
       "对方 动作 金额"不带时间,不会渲染出多余的分隔符。
    【2026-09 三处 v2 布局微调,你直接给的截图指示】
    1. line1 的时间(v2 received 状态才有,比如"Seller countered
       $4,500"后面的"Today, 08:45 AM")不再拼进文案字符串里跟着金额,
       改成单独一个元素 `messageLine1Timestamp`,和 line1 文字放在同
       一个 flex 行里两端对齐——文字贴左,时间永远贴最右边。sent/
       declined/expired 这几个没有这个时间的状态,这个值是空字符串,
       不会渲染出多余的行。
    2. 状态chip(New/Received/Sent/Declined/Expired 那一排)不管这张
       卡有没有倒计时都要贴在最右边——之前 `.offer-card__flex-row` 靠
       `justify-content:space-between` 让倒计时贴左、chip贴右,但
       declined/expired 这类没有倒计时的卡片这一行只剩chip一个孩子,
       `space-between` 对单个孩子不生效,会退回默认贴左。给
       `.offer-card__status-pills` 加了 `margin-left:auto`,不依赖
       倒计时那个兄弟节点陪着,自己就会贴右。
    3. 消息块最下面两行(line1所在行 + line2)之间补了2px的间距,之前
       是紧贴的0间距。
    【待你确认】倒计时"<1小时=红色"这条规则你在这条消息里也提了一遍,
    组件里这条规则本来就已经实现(靠 `timeLeftUrgent` prop 决定颜色),
    v1/v2 共用同一段倒计时markup,没有改动——如果你的意思是这个颜色应该
    由卡片自己去解析 `timeLeft` 文本里到底有没有"h"来自动判断,而不是靠
    外部传的 `timeLeftUrgent` 布尔值,请明确说一下,现在没有做这个改动
    (担心猜错方向,搞出一个你没要求的新机制)。

    【2026-09-08 按你的要求删除 v1】你确认 tile view 只需要 v2,v1(车辆
    信息第二行显示 mileage、message 两行用旧文案规则)已经完全不需要,
    删掉了 `cardVersion` prop 本身——组件不再有版本分支,`messageLine1`/
    `messageLine2` 直接就是原来 v2 的那套算法(`messageLine1V2`/
    `messageLine2V2` 改名,不再需要按 `cardVersion` 选择)。车辆信息第二
    行原来 `cardVersion==='v2' ? auctionId : mileage` 的三元表达式改成
    恒定显示 `Auction ID: {{ auctionId }}`,原来只在非 v2 时才渲染的
    "Auction ID: xxx" 独立那一行(本来就是死代码,cardVersion 恒为
    'v2')一并删掉。`showGap`/`gapAmount` 这两个只服务于 v1 message
    line2 的 prop 也一起删了(v1 的分支删掉之后没有任何代码再读它们)。
    `mileage` prop 本身没有删——它还要传给 `InformationDialog` 显示
    "Odometer: {mileage}",和卡片自己"要不要显示mileage行"是两件不同
    的事。同步删掉了 `OfferDashboard.vue` 的 `cardVersion` prop(不再
    需要透传"v1"还是"v2"给 tile view 的卡片),细节见
    fragments/OfferDashboard/notes.md。

    【2026-09-08 按你的要求删除 In Negotiation 徽标的 ring 样式】你确认
    tile view 的徽标只留 default 样式,ring(白色描边+投影)这个 2026-
    09-02 才加的概念稿方向不需要了。删掉了 `badgeStyle` prop 本身,
    `<ImageBadge>` 不再传 `:ring` 这个 prop(交给它自己默认值,恒为
    false)。`ImageBadge.vue` 组件本身的 `ring` 能力没有删——它是一个
    独立的通用组件,自己的 Playground 页面(order 39)还留着 ring 的
    demo,只是 OfferCard 不会再用它。同步删掉了 `OfferDashboard.vue` 的
    `cardBadgeStyle` prop(不再需要透传 default/ring 给 tile view 的
    卡片),细节见 fragments/OfferDashboard/notes.md。
  ═══════════════════════════════════════════════════════════
-->
<template>
  <!-- 2026-09-03(第五次)按 Figma node 7672:20143 核实,模糊范围不再
       按按钮数量区分(见下面 CSS 的 .offer-card--v1:hover
       .offer-card__flex-section),-btn-1/-btn-2/-btn-3 这三个修饰类已经
       没有 CSS 规则再引用,删掉,只留 -v1 本身(hoverButtons.length>0,
       现在恒为真,用来在 cardVersion 之外的旧 buttonVersion 场景里限定
       "有 hover 按钮才模糊",细节见下面 CSS 注释)。 -->
  <div
    class="offer-card"
    :class="{ 'offer-card--v1': hoverButtons.length > 0, 'offer-card--mobile-actions': mobileActions }"
  >
    <!-- 2026-08 按你的要求:点卡片图片也进 VDP,和表格视图
         (OfferTableRow)点缩略图的行为保持一致,同样是先用占位截图页
         (assets/vdp/vdp-page.html)示意这个交互位置,细节/取舍见
         fragments/OfferTableRow/notes.md,这里不重复贴一遍。 -->
    <a
      href="/assets/vdp/vdp-page.html"
      target="_blank"
      rel="noopener"
      class="offer-card__image"
      @click="$emit('viewed')"
    >
      <img v-if="photoUrl" :src="photoUrl" alt="" class="offer-card__photo">
      <div class="offer-card__image-badges">
        <ImageBadge
          v-if="offerType !== 'none'"
          :variant="offerType"
          :label="offerTypeLabel"
        />
        <ImageBadge v-if="dealerName && isMultiDealer" variant="dealer" :label="dealerName" />
      </div>
    </a>

    <!-- 2026-12-17 新增 Notes 图标,配合 showNotes prop(OfferDashboard
         按当前 tab 算,Frank 原型 OFFERS_SELL_NOTES=false,只在 Buying
         tab 显示)。是 `.offer-card` 的直接子元素,不是嵌在上面
         `.offer-card__image` 这个 <a> 标签里面——嵌在 <a> 里的话点图标会
         触发 <a> 的 VDP 跳转,而且 <button> 嵌在 <a> 里本身也不是合法的
         HTML 结构。叠在图片右上角靠的是 `.offer-card` 根节点自己的
         position:relative + top:12px/right:12px,细节见
         fragments/NoteDialog/notes.md。 -->
    <button
      v-if="showNotes"
      type="button"
      class="offer-card__note-btn"
      :class="{ 'offer-card__note-btn--has-note': !!note }"
      :aria-label="note ? 'View note' : 'Add note'"
      @click="noteDialogOpen = true"
    >
      <svg width="16" height="16" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><path d="M200-200h360v-200h200v-360H200v560Zm0 80q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v400L600-120H200Zm80-280v-80h200v80H280Zm0-160v-80h400v80H280Zm-80 360v-560 560Z"/></svg>
      <span v-if="note" class="offer-card__note-dot" aria-hidden="true"></span>
    </button>

    <div class="offer-card__info">
      <div class="offer-card__vehicle">
        <div class="offer-card__vehicle-title">{{ vehicleTitle }}</div>
        <div class="offer-card__vehicle-sub">
          <span>Auction ID: {{ auctionId }}</span>
          <span>・</span>
          <span class="offer-card__vin" :class="{ 'is-copied': copiedVin }">
            VIN {{ vin }}
            <button type="button" class="offer-card__copy-btn" :class="{ 'is-copied': copiedVin }" aria-label="Copy full VIN" @click="copyVin">
              <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.52941 9.6C3.20588 9.6 2.92902 9.4826 2.69882 9.2478C2.46824 9.0126 2.35294 8.73 2.35294 8.4V1.2C2.35294 0.87 2.46824 0.5874 2.69882 0.3522C2.92902 0.1174 3.20588 0 3.52941 0H8.82353C9.14706 0 9.42412 0.1174 9.65471 0.3522C9.8849 0.5874 10 0.87 10 1.2V8.4C10 8.73 9.8849 9.0126 9.65471 9.2478C9.42412 9.4826 9.14706 9.6 8.82353 9.6H3.52941ZM1.17647 12C0.852941 12 0.575882 11.8826 0.345294 11.6478C0.115098 11.4126 0 11.13 0 10.8V3C0 2.83 0.0564707 2.6874 0.169412 2.5722C0.281961 2.4574 0.421569 2.4 0.588235 2.4C0.754902 2.4 0.894706 2.4574 1.00765 2.5722C1.1202 2.6874 1.17647 2.83 1.17647 3V10.8H7.05882C7.22549 10.8 7.36529 10.8576 7.47824 10.9728C7.59078 11.0876 7.64706 11.23 7.64706 11.4C7.64706 11.57 7.59078 11.7124 7.47824 11.8272C7.36529 11.9424 7.22549 12 7.05882 12H1.17647Z" fill="currentColor"/>
              </svg>
              <span class="offer-card__vin-tooltip">{{ copiedVin ? 'Copied' : 'Copy full VIN' }}</span>
            </button>
          </span>
        </div>
      </div>

      <div v-if="hasCountdown || hasStateChip || messageLine1" class="offer-card__flex-section">
        <div v-if="hasCountdown || hasStateChip" class="offer-card__flex-row">
          <div v-if="hasCountdown" class="offer-card__time-left" :class="{ 'offer-card__time-left--grey': !timeLeftUrgent }">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 13.3333C9.41449 13.3333 10.771 12.7714 11.7712 11.7712C12.7714 10.771 13.3333 9.41449 13.3333 8C13.3333 6.58551 12.7714 5.22896 11.7712 4.22876C10.771 3.22857 9.41449 2.66667 8 2.66667C6.58551 2.66667 5.22896 3.22857 4.22876 4.22876C3.22857 5.22896 2.66667 6.58551 2.66667 8C2.66667 9.41449 3.22857 10.771 4.22876 11.7712C5.22896 12.7714 6.58551 13.3333 8 13.3333ZM8 1.33333C8.87548 1.33333 9.74239 1.50577 10.5512 1.8408C11.3601 2.17583 12.095 2.6669 12.714 3.28595C13.3331 3.90501 13.8242 4.63994 14.1592 5.44878C14.4942 6.25761 14.6667 7.12452 14.6667 8C14.6667 9.76811 13.9643 11.4638 12.714 12.714C11.4638 13.9643 9.76811 14.6667 8 14.6667C4.31333 14.6667 1.33333 11.6667 1.33333 8C1.33333 6.23189 2.03571 4.5362 3.28595 3.28595C4.5362 2.03571 6.23189 1.33333 8 1.33333ZM8.33333 4.66667V8.16667L11.3333 9.94667L10.8333 10.7667L7.33333 8.66667V4.66667H8.33333Z" :fill="timeLeftUrgent ? '#CC433A' : '#55575C'"/>
            </svg>
            {{ timeLeft }}
          </div>
          <div v-if="hasStateChip" class="offer-card__status-pills">
            <StatusChip v-if="showNewChip" status="new" label="New" :show-icon="false" />
            <StatusChip :status="dealState" :label="stateChipLabel" />
          </div>
        </div>

        <template v-if="messageLine1">
          <div class="offer-card__divider" />
          <div class="offer-card__message">
            <div class="offer-card__message-row">
              <div class="offer-card__message-primary">{{ messageLine1 }}</div>
              <div v-if="messageLine1Timestamp" class="offer-card__message-timestamp">{{ messageLine1Timestamp }}</div>
            </div>
            <div v-if="messageLine2" class="offer-card__message-secondary">{{ messageLine2 }}</div>
          </div>
        </template>
      </div>
    </div>

    <!-- 2026-08 按你给的 "Offer card — content & interaction spec" 重写:
         按钮的文案/个数/顺序不再写死,改成按 viewerRole+offerType+
         dealState 从 hoverButtons computed 查出来的按钮组渲染,细节和
         "这是唯一动到 hover 机制数值的地方"那条说明见上面 METADATA。
         hover 时信息区变模糊、按钮块浮出这套底层机制本身没有变。 -->
    <!-- 2026-09-11 按你的要求:mobileActions 为真时,按钮块上方加一条
         分隔线(照抄 .offer-card__divider,和上面 flex-section 内部消息
         气泡前的分隔线是同一条规则),把"内容"和"按钮"分开——桌面版
         hover 浮层直接盖在内容上,不需要这条线,只在 mobile 布局下加。 -->
    <div v-if="hoverButtons.length && mobileActions" class="offer-card__divider offer-card__divider--mobile-actions" />
    <div
      v-if="hoverButtons.length"
      class="offer-card__hover-buttons"
      :class="{ 'offer-card__hover-buttons--mobile': mobileActions }"
    >
      <button
        v-for="(btn, i) in hoverButtons"
        :key="i"
        type="button"
        class="offer-card__hover-btn"
        :class="`offer-card__hover-btn--${btn.style}`"
        @click="handleHoverButtonClick(btn.label)"
      >{{ btn.label }}</button>
    </div>

    <!-- 2026-08 按你的要求:点卡片上任意一个 hover 按钮(不管是 Accept/
         Decline/Counter/View Details/Manage Offer/Raise Your Offer)都
         打开这同一个 Information Dialog——你明确说"我知道这不合理,先这样
         做,之后会调整",所以这里没有按点了哪个按钮去区分打开不同内容,
         统一用 dialogOpen 这一个开关。Dialog 内容(金额区/历史/输入面板/
         按钮)另外按 viewerRole+offerType+dealState 算,和卡片是同一套
         模型,细节见 fragments/InformationDialog/notes.md。
         【2026-09-02 例外】"Remove From List" 已经从这条统一规则里单独
         拆出来,不再打开这个 Dialog,细节见
         fragments/RemoveFromListDialog/notes.md。 -->
    <InformationDialog
      v-model="dialogOpen"
      :mobile="mobileActions"
      :photo-url="photoUrl"
      :vehicle-title="vehicleTitle"
      :vin="vin"
      :mileage="mileage"
      :auction-id="auctionId"
      :offer-type="offerType"
      :viewer-role="viewerRole"
      :deal-state="dealState"
      :is-new="dialogIsNewSnapshot"
      :counterparty-amount="counterpartyAmount"
      :own-amount="ownAmount"
      :reserve-price="reservePrice"
      :acv-estimate="acvEstimate"
      :report-url="reportUrl"
      :time-left="timeLeft"
      :time-left-urgent="timeLeftUrgent"
      :history="history"
      :has-prev="hasPrevDeal"
      :has-next="hasNextDeal"
      :note="note"
      :show-notes="showNotes"
      @prev="$emit('prev-deal')"
      @next="$emit('next-deal')"
      @open-note="noteDialogOpen = true"
    />
    <RemoveFromListDialog v-model="removeDialogOpen" :mobile="mobileActions" @remove="$emit('remove-from-list')" />
    <NoteDialog
      v-model="noteDialogOpen"
      :text="note"
      :mobile="mobileActions"
      @save="$emit('save-note', $event)"
      @delete="$emit('delete-note')"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import StatusChip from '../StatusChip/StatusChip.vue'
import InformationDialog from '../InformationDialog/InformationDialog.vue'
import ImageBadge from '../ImageBadge/ImageBadge.vue'
import RemoveFromListDialog from '../RemoveFromListDialog/RemoveFromListDialog.vue'
import NoteDialog from '../NoteDialog/NoteDialog.vue'

const dialogOpen = ref(false)
// 2026-09-02 新增,配合 "Remove From List" 按钮的二次确认框,细节见
// fragments/RemoveFromListDialog/notes.md
const removeDialogOpen = ref(false)
// 2026-12-17 新增,配合新的 Notes 功能,细节见
// fragments/NoteDialog/notes.md
const noteDialogOpen = ref(false)
// 2026-09-14 新增,你反馈:点开一张 New 的卡片进 dialog 之后,里面的 New
// 徽标不该立刻消失——应该是"这次打开时它就是 New 的",要等关掉、再重新
// 打开(第二次)才不显示 New。但背后列表/卡片本身的 New 标记(以及
// sidebar/tab 上的数字)还是要立刻更新,这两件事不是同一回事:emit
// 'viewed' 会让 OfferDashboard 立刻标记这条 deal 已读(列表/计数立刻变),
// 但传给这次已经打开的 dialog 的 isNew 不能直接绑活的 `isNew` prop(那样
// 会随背后状态一起立刻变成 false)。做法是在打开的这一刻,把当时的
// `isNew` 值拍一张"快照"存起来,传给 dialog 的是这个快照,不是活的 prop
// ——快照只在"每一次真正打开"时重新拍一次,dialog 开着的这段时间里,不管
// 背后 isNew 变成什么,快照都不变,直到下一次重新打开才会拍一张新的
// (那时 isNew 已经是 false 了,快照也就正确地变成 false)。
const dialogIsNewSnapshot = ref(false)
// 2026-09-02 按你的要求:点 VDP 图片链接、或点任何一个会打开
// InformationDialog 的 hover 按钮,都算"看过这笔 deal"了,emit 一个
// viewed 事件,让 OfferDashboard 把这一行的 New 标记清掉(细节见
// fragments/OfferDashboard/notes.md)。"Remove From List" 走的是另一个
// 确认框,不算"看过",不 emit viewed。
function handleHoverButtonClick(label) {
  if (label === 'Remove From List') {
    removeDialogOpen.value = true
  } else {
    // 拍快照必须在 emit('viewed') 之前——emit 会让父级同步把 isNew 改成
    // false,顺序反了快照就拍到"已经清空"之后的值,等于没拍。
    dialogIsNewSnapshot.value = props.isNew
    dialogOpen.value = true
    emit('viewed')
  }
}
// 2026-09-02 按 Figma node 7597:112866 新增:配合 InformationDialog 的
// Previous/Next,OfferDashboard 需要能"关掉这张卡的对话框、打开相邻那张
// 卡的对话框",但 dialogOpen 这个 ref 本身没有对外暴露(只在这个组件内部
// 用),所以露出这两个方法作为唯一的外部控制入口,不直接暴露 ref 本身。
// 2026-09-14 openDialog 新增可选参数 isNewSnapshot——切到相邻卡片时,
// OfferDashboard 那边是"先 markSeen 再 openDialog"(细节见
// fragments/OfferDashboard/notes.md),如果这里不接一个参数、自己现场读
// `props.isNew`,读到的已经是 markSeen 生效之后的 false,同样等于没拍到
// 快照——所以由调用方在 markSeen 之前就把"当时的" isNew 值算好,当参数
// 传进来。不传时(比如其它测试/调用场景)退回读当前 props.isNew,不强制
// 要求所有调用方都必须传。
defineExpose({
  openDialog: (isNewSnapshot) => {
    dialogIsNewSnapshot.value = isNewSnapshot !== undefined ? isNewSnapshot : props.isNew
    dialogOpen.value = true
  },
  closeDialog: () => { dialogOpen.value = false }
})

const props = defineProps({
  photoUrl: { type: String, default: '' },
  // in-negotiation | make-offer —— 每笔 deal 必然是这两种之一,这是
  // deal 的"类型"(固定不变),不是会变化的"状态"。'none' 只作为防御性
  // 兜底保留(徽标就不渲染),规范里不存在这个值。
  offerType: { type: String, default: 'in-negotiation' },
  dealerName: { type: String, default: 'CarMax Boston' },
  // 2026-09-02 按你的要求新增:图片上的 dealer/lane 徽标只在 Buying/
  // Selling 都是"有意义要区分多个经销商"的场景才显示——Buying tab 不
  // 显示(不管账号本身是不是多经销商),Selling tab 只在账号是多经销商
  // 时显示。这个判断在 OfferDashboard 那一层算好(effectiveMultiDealer),
  // 这里只是被动接收结果,不自己判断"当前是哪个 tab",细节见
  // fragments/OfferDashboard/notes.md。默认 true 不影响任何已有用法
  // (没有传这个 prop 的场景,比如各自的 Playground 页面,行为不变)。
  isMultiDealer: { type: Boolean, default: true },
  vehicleTitle: { type: String, default: 'Year Make Model' },
  mileage: { type: String, default: '250,000 miles' },
  vin: { type: String, default: '192211' },
  auctionId: { type: String, default: '452161' },
  timeLeft: { type: String, default: '45m Left' },
  // 2026-08 按你给的 card 内容规范新增:< 1小时 = 红色,否则灰色。因为
  // 这里是 mock 数据不是真的实时倒计时,没法自己算"是否小于1小时",这个
  // 判断交给传值的人。
  timeLeftUrgent: { type: Boolean, default: false },
  // 2026-08 按你给的 "Offer card — content & interaction spec" 重写:
  // 谁在看这张卡——buyer 还是 seller,决定文案的措辞和 hover 按钮的行为
  viewerRole: { type: String, default: 'seller' },
  // received | sent | declined | expired —— 5 个状态里"New"是独立的
  // 标记(见下面 isNew),不算这 4 个互斥状态之一
  dealState: { type: String, default: 'received' },
  // New 是"未读"标记,不是一个独立状态,只在 dealState 是
  // received/declined 时才会真的渲染(规范:New 从不和 Sent 一起出现)
  isNew: { type: Boolean, default: true },
  // 对方最近的金额(Received 时对方刚出的价;Declined/Expired 时是"桌上
  // 最后那个数字")
  counterpartyAmount: { type: String, default: '$4,500' },
  // 你自己最近的金额(offer/counter/reserve,视 role+state 而定)
  ownAmount: { type: String, default: '$3,800' },
  // 你自己那个金额发出的时间,只在 received/sent 这种"进行中"的状态下
  // 显示在 line2(Declined/Expired 不显示时间,规范:deal 已经结束,
  // 什么时候结束不重要)
  ownTimestamp: { type: String, default: 'Today, 08:45 AM' },
  // Expired 状态下可选的结束时间,拼在 line1 "Time ran out" 后面
  // (规范:"if the timeout moment matters"),不传就只显示 "Time ran out"
  expiredAt: { type: String, default: '' },
  // 2026-08 按你的要求新增:点任意 hover 按钮都会打开 Information
  // Dialog,这几个 prop 是卡片本身用不到、但 Dialog 需要的额外数据——
  // 见 fragments/InformationDialog/notes.md。
  // 【2026-09】原来这里还有一个 openingBidAmount,已经删掉——Dialog 的
  // "Highest Bid"/"Buyer High Bid" 那个数字应该直接用 ownAmount/
  // counterpartyAmount 算(和卡片上是同一个数字,"永远显示最新的数字,
  // 不是开盘价"),之前多出来一个不相关的静态prop是一个真实bug,细节见
  // fragments/InformationDialog/notes.md。
  // 2026-09-01:默认值原来是 $26,000/$25,000,和上面 ownAmount/
  // counterpartyAmount 的默认值($3,800/$4,500)不是同一条协商链路——
  // 按 "Offer States Logic for CC.md" 的 Number rules 改成和这两个默认值
  // 一致的 $4,800/$4,600,细节见 mock.js 文件头注释。
  reservePrice: { type: String, default: '$4,800' },
  acvEstimate: { type: String, default: '$4,600' },
  reportUrl: { type: String, default: '#' },
  history: { type: Array, default: () => [] },
  // 对方最近一次动作的时间点(比如"卖家countered"是什么时候发生的),
  // message line1 在 dealState 是 received 时会用到。默认空字符串,不传
  // 就不在line1追加时间。
  counterpartyTimestamp: { type: String, default: '' },
  // 2026-09-02 按 Figma node 7597:112866 新增,透传给 InformationDialog
  // 的 hasPrev/hasNext——这两个值本身"这张卡是不是列表里第一/最后一张"
  // 这件事,OfferCard 自己不知道(它只认识自己这一张卡),要由外层
  // (OfferDashboard 的 rowsAsCards)按当前卡片在可见列表里的位置算好了
  // 传进来。默认都是 false,不传就是"没有其他 deal 可以切",两个按钮都
  // 不显示,不影响任何已有用法。
  hasPrevDeal: { type: Boolean, default: false },
  hasNextDeal: { type: Boolean, default: false },
  // 2026-09-11 新增,配合 mobile 版设计:mobile 上没有真正的 hover(触屏
  // 点一下会短暂触发 :hover,容易闪烁/行为不一致,不能依赖),所以这批按钮
  // 不再是"hover 才浮出的绝对定位浮层",改成正常排在卡片最下面、一直
  // 可见的一块,上面加一条分隔线跟内容区分开;同时不再触发"hover 时
  // info 模糊"这个效果(反正内容没有被浮层盖住,不需要模糊)。按钮本身
  // 的文案/个数/顺序(hoverButtons 这个 computed)完全不变,只是这个 prop
  // 为真时把它的呈现方式换掉,内容/业务逻辑还是同一份代码,细节见
  // fragments/OfferCard/notes.md。默认 false,不传不影响任何已有用法。
  mobileActions: { type: Boolean, default: false },
  // 2026-12-17 新增,配合新的 Notes 功能——这张卡当前的 note 文字,空
  // 字符串 = 还没有 note,数据本身存在 OfferDashboard 的
  // notesByAuctionId 里,这个组件自己不维护 note 数据,细节见
  // fragments/NoteDialog/notes.md。
  note: { type: String, default: '' },
  // Frank 原型 OFFERS_SELL_NOTES=false,Notes 只在 Buying tab 显示,
  // OfferDashboard 按当前 tab 算好传进来。
  showNotes: { type: Boolean, default: true }
})
// 2026-09-02 新增,配合上面两个 prop——点了 InformationDialog 的
// Previous/Next 之后,OfferCard 自己不知道"上一张/下一张是哪张卡",只是
// 把这个意图原样往上 emit,交给真正维护列表的 OfferDashboard 处理
// 2026-09-02 新增 remove-from-list:"Remove From List" 这个 hover 按钮
// 不再和其它按钮一样打开 InformationDialog,改成先弹这个二次确认框,
// 点 "Yes, Remove" 才 emit 这个事件,由 OfferDashboard 接住真正做移除,
// 细节见 fragments/RemoveFromListDialog/notes.md
// 2026-12-17 新增 save-note/delete-note,同 remove-from-list 的道理,
// 细节见 fragments/NoteDialog/notes.md
const emit = defineEmits(['prev-deal', 'next-deal', 'remove-from-list', 'viewed', 'save-note', 'delete-note'])

const offerTypeLabel = computed(() =>
  props.offerType === 'make-offer' ? 'Make Offer' : 'In Negotiation'
)

const isBuyer = computed(() => props.viewerRole === 'buyer')
const isMakeOffer = computed(() => props.offerType === 'make-offer')

// 2026-08 按你给的规范:倒计时/状态chip在 declined/expired 时整块消失
const isClosed = computed(() => props.dealState === 'declined' || props.dealState === 'expired')
const hasCountdown = computed(() => !!props.timeLeft && !isClosed.value)
const hasStateChip = computed(() => !!props.dealState)

// New 只能和 received/declined 搭配,从不和 sent 一起出现——这里直接
// 从结构上挡掉非法组合,不是靠调用方自己记得别传错
const showNewChip = computed(() =>
  props.isNew && (props.dealState === 'received' || props.dealState === 'declined')
)

const stateChipLabel = computed(() => {
  const labels = { received: 'Received', sent: 'Sent', declined: 'Declined', expired: 'Expired' }
  return labels[props.dealState] || ''
})

// 2026-09 按你给的 "Offer card — content & interaction spec" 逐条抄的
// 文案——不是套一个通用公式生成的,因为 declined/expired 这两个"关闭
// 状态"在 buyer 侧 line2 用的是自己的金额,seller 侧用的却是对方的金额,
// 两边不对称,没法用一个公式覆盖。原话:"Latest move first显示在卡
// 底部的第一行,Waiting on the seller时间显示在第二行,因为等待没有时间
// 节点。就显示买家最后一个行为在第二行。" + "如果收到counter没有counter
// back,买家显示时间在第一行对应买家counter时间点...卖家则会显示waiting
// on the buyer"。归纳成一条统一规则(buyer/seller对称):
// - dealState 是 sent(轮到对方,你在等):line1 只说"Waiting on the
//   {对方}",不带时间(等待本身没有时间点);line2 显示"你自己最后一个
//   动作 + 它的时间点"——这条和 v1 的 sent 分支文案完全一样,没有变化,
//   因为你给的例子("Your counter $4,200 · Today, 09:10 AM")本来就和
//   已有实现一致。
// - dealState 是 received(轮到你,对方刚动作完):line1 变成"对方刚做的
//   动作 + 金额 + 那个动作的时间点"(v1 原来没有时间);line2 从"你自己
//   金额 + 你自己的时间"改成"你自己金额 + 和对方差多少"(v1 的
//   showGap/gapAmount 是可选、默认关闭的,v2 里这个差额规则默认开启,
//   直接从 counterpartyAmount/ownAmount 算,不需要外部再传一个
//   gapAmount)。买家这一侧的措辞按你截图给的例子写死成"Your offer"
//   (不是"Your counter")——卖家这一侧没有对应例子,沿用它本来就在用的
//   "Your counter"/"Your reserve"措辞,只是结构上加了差额。
// - declined/expired 这两个关闭状态你没有提到要改,原样复用 v1 的文案。
// 2026-09-02 按你的要求更正:In Negotiation 的 sent(等对方回复)状态
// 不再显示"Waiting on the seller/buyer",改成和 received(轮到你)状态
// 同一套结构——line1 永远是"最后一个动作"(不管是你自己还是对方做的)+
// 右侧时间,line2 是"对方最近一次的数字"+差额。原因(你的原话):In
// Negotiation 里买卖双方可以无限次连续 counter,只要比自己上一次更靠近
// 对方(不能等于或反向,否则对方直接接受就好,不需要继续还价);Make
// Offer 买家只能出一次价,之后只能等卖家回应,不能连续出价——所以这条
// 改动只影响 In Negotiation,Make Offer 的"Waiting on the seller"原样
// 保留,没有变。
// - sent + In Negotiation:line1 = "You countered {你自己最新的金额}"
//   (是你刚发的这个counter让你进入"等待"状态,所以"最后一个动作"就是
//   你自己的);line1 时间用 ownTimestamp。
//   【2026-09-09 更正】这里原来写的是"{你自己的角色} countered ..."
//   (比如买家侧显示"Buyer countered"),你反馈这样看着很奇怪——你自己
//   做的动作却被叫成第三人称的角色名。检查了 messageLine1/messageLine2
//   全部分支后发现统一规则应该是"自己的动作/数字用You/Your,对方的
//   动作/数字用角色名",而且 declined 分支(卖家自己拒绝时)已经是
//   "You declined the offer"这个正确写法——sent 分支这里是唯一没跟上
//   规则的,现在改成固定的"You countered",不再按 isBuyer 选角色名。
// - sent + Make Offer:不变,还是 "Waiting on the seller/buyer",没有
//   时间(等待本身没有时间点)——这里描述的是"在等谁",不是"谁做了动作",
//   不受上面这条人称规则约束。
// - received:不变,line1 还是对方刚做的动作 + counterpartyTimestamp,
//   对方的动作本来就该用角色名,符合统一规则。
const messageLine1 = computed(() => {
  const s = props.dealState
  if (s === 'declined') {
    // 2026-09-09 修复真实bug:这句原来不管 offerType 都写死用"offer"
    // (比如 In Negotiation 也显示"declined your offer"),你反馈 In
    // Negotiation 里应该都叫 counter 不叫 offer,已经按 isMakeOffer 分开。
    if (isMakeOffer.value) return isBuyer.value ? 'Seller declined your offer' : 'You declined the offer'
    return isBuyer.value ? 'Seller declined your counter' : 'You declined the counter'
  }
  if (s === 'expired') return `Time ran out${props.expiredAt ? ' · ' + props.expiredAt : ''}`
  if (s === 'sent') {
    if (isMakeOffer.value) return isBuyer.value ? 'Waiting on the seller' : 'Waiting on the buyer'
    return `You countered ${props.ownAmount}`
  }
  if (s === 'received') {
    const who = isBuyer.value ? 'Seller' : 'Buyer'
    const verb = isBuyer.value ? 'countered' : (isMakeOffer.value ? 'offered' : 'countered')
    return `${who} ${verb} ${props.counterpartyAmount}`
  }
  return ''
})

// 2026-09 按你的要求:line1 的时间不再拼进文案字符串里挤在金额后面,改成
// 单独一个元素,和 line1 文字同一行、靠最右边对齐(截图里"Seller
// countered $4,500"和"Today, 08:45 AM"分别贴在这一行的左右两端)。
// 【2026-09-02 更正】sent 状态原来整体没有这个时间(因为line1整体是
// "Waiting on..."没有时间点)——现在 In Negotiation 的 sent 状态 line1
// 变成"你自己的最后一个动作",对应的时间(ownTimestamp)也要跟着显示在
// 右侧,和 received 状态是同一个位置/同一套视觉。Make Offer 的 sent
// 状态没有变,还是没有时间。declined/expired 也没有,v1 从来没有过这个
// 时间。
const messageLine1Timestamp = computed(() => {
  if (props.dealState === 'received') return props.counterpartyTimestamp || ''
  if (props.dealState === 'sent' && !isMakeOffer.value) return props.ownTimestamp || ''
  return ''
})

// 差额只在双方都有具体金额时才算得出来(和 InformationDialog 的
// splitAmount 计算方式一致,同样的"字符串转数字"写法,没有再造一个新规则)
function gapBetween(a, b) {
  const na = Number(String(a).replace(/[^0-9.]/g, ''))
  const nb = Number(String(b).replace(/[^0-9.]/g, ''))
  if (!na || !nb) return ''
  return '$' + Math.abs(na - nb).toLocaleString('en-US')
}

const messageLine2 = computed(() => {
  const s = props.dealState
  if (s === 'declined' || s === 'expired') {
    // 2026-09-09 修复真实bug:同上,原来不管 offerType 都写死"offer"。
    if (isMakeOffer.value) return isBuyer.value ? `Your offer ${props.ownAmount}` : `Buyer offered ${props.counterpartyAmount}`
    return isBuyer.value ? `Your counter ${props.ownAmount}` : `Buyer countered ${props.counterpartyAmount}`
  }
  if (s === 'sent') {
    // Make Offer:不变,原来的"Your offer/counter + 你自己的时间"。
    // In Negotiation:line1 已经把"你自己的最后一个动作+时间"说完了,
    // line2 换成"对方最近一次的数字+差额"——和 received 状态的 line2
    // 结构对称(那边是"你自己的数字+差额"),只是这次换成对方的数字。
    if (isMakeOffer.value) return `Your offer ${props.ownAmount} · ${props.ownTimestamp}`
    const who = isBuyer.value ? 'Seller' : 'Buyer'
    const gap = gapBetween(props.counterpartyAmount, props.ownAmount)
    return gap ? `${who} countered ${props.counterpartyAmount} · ${gap} apart` : `${who} countered ${props.counterpartyAmount}`
  }
  if (s === 'received') {
    if (!isBuyer.value && isMakeOffer.value) return `Your reserve ${props.ownAmount}`
    // 2026-09-09 修复真实bug:这里原来买家侧写死用"offer"（`isBuyer ?
    // 'offer' : 'counter'`）——但走到这一行的只可能是 In Negotiation
    // (Make Offer + 买家 不会 received，Make Offer + 卖家 received 已经
    // 被上面那行拦掉了)，所以永远该是 counter，不需要再按买家/卖家区分。
    const gap = gapBetween(props.counterpartyAmount, props.ownAmount)
    return gap ? `Your counter ${props.ownAmount} · ${gap} apart` : `Your counter ${props.ownAmount}`
  }
  return ''
})

// 2026-08 按规范第4节两张表(buyer/seller)查出来的 hover 按钮组——
// label + style('filled'/'outlined'/'grey-outline'),数组长度决定
// hover 时模糊覆盖范围(1/2/3 按钮对应 .offer-card--v1-btn-N,见 CSS)
// 2026-09-03 按你的要求简化:除了 declined/expired(维持原来两个按钮
// View Details + Remove From List 不变)之外,不管 buyer/seller、
// received/sent 哪种组合,统一只显示一个按钮 "Manage Offer"——点击行为
// 没变,还是走下面同一个 handleHoverButtonClick,打开同一个
// InformationDialog。之前 buyer received 三个按钮(Accept/Counter/View
// Details)、buyer sent 一到两个按钮、seller sent 的 View Details 这些
// 区分全部去掉,不再按 role/dealState 拆分出不同的按钮组合。
// 2026-09-14 按你的要求新增一条业务规则:Make Offer 里买家已经把offer
// 发出去、还在等卖家 Accept/Decline(sent 状态)的时候,不能再发第二次
// offer(细节见 InformationDialog 的 inputPanel computed 同名注释)——
// 既然这时候点开 dialog 什么都做不了,只能看,CTA 也该跟着改成
// "View Details"(和 declined/expired 那两个"看不能改"的状态一个待遇),
// 不再是暗示"还能操作"的"Manage Offer"。这个状态deal本身还没结束(不是
// declined/expired),所以只换文案,不带上"Remove From List"那个按钮。
const hoverButtons = computed(() => {
  const s = props.dealState
  if (s === 'declined' || s === 'expired') {
    return [
      { label: 'View Details', style: 'outlined' },
      { label: 'Remove From List', style: 'grey-outline' }
    ]
  }
  if (s === 'sent' && isMakeOffer.value && isBuyer.value) {
    return [{ label: 'View Details', style: 'outlined' }]
  }
  return [{ label: 'Manage Offer', style: 'filled' }]
})

// 2026-09-08 按你的要求新增:点击复制之后 tooltip 文字临时换成
// "Copied"(1.5秒后自动变回"Copy full VIN"),逻辑和
// OfferTableRow.vue 的 copyVin() 一模一样(两边没有共享 script,各自
// 维护一份)。`.is-copied` 这个 class 让按钮/tooltip 强制保持可见——
// 不然点完之后鼠标一移出卡片,`.offer-card:hover` 失效,按钮直接
// display:none,"Copied" 反馈跟着图标一起消失,还没看清就没了。
const copiedVin = ref(false)
let copiedVinTimer = null
function copyVin() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(props.vin).catch(() => {})
  }
  copiedVin.value = true
  clearTimeout(copiedVinTimer)
  copiedVinTimer = setTimeout(() => { copiedVin.value = false }, 1500)
}
</script>

<style scoped>
/* 2026-08 按你的要求(Dashboard 全屏卡片视图要响应式,卡片间距永远固定
   16px):原来这里有个 max-width:400px,没有对应的 Figma 核实记录,是
   之前随手加的防御性上限。card-grid 从写死 repeat(3,1fr) 改成
   auto-fit+minmax(280px,1fr) 之后,这个 400px 上限会在网格算出的列宽
   超过 400px 时把卡片卡住不再撑满,导致卡片和卡片之间看起来空隙比
   16px 更大(卡片本身没填满格子,不是 grid gap 变大了)。既然
   auto-fit 本身就会在卡片快要变太宽的时候自动多开一列、有自限效果,
   这个额外的 400px 硬上限已经不需要,删掉让卡片始终 100% 填满格子。
   【2026-09-09 重新加回 max-width,原因不一样,后来又撤销了】这次不是
   "防御性上限"——你当时明确要求卡片最宽420px,做法是卡片自己加
   `max-width:420px`+`justify-self:center`,格子本身还是 auto-fit 撑满
   整行,列宽比420px宽时卡片在格子里居中、不再继续变宽。
   【2026-09-14 撤销,恢复回 2026-08 的样子】你反馈"card 之间的距离变大
   了、不该这样"——这正是上面420px上限的直接后果:卡少、容器宽的时候,
   格子被 auto-fit 撑得比420px宽,卡片却封顶不再变宽,多出来的空间变成
   卡片两侧对称的留白,看起来就是"间距变大了"。核对下来你要的是"间距
   始终是固定的16px(grid gap本身),卡片本身应该填满格子"——这和420px
   上限这条规则是互斥的(格子多宽卡片就该多宽,不能又封顶又不出现留白),
   两条规则不能同时满足,你确认这次以"间距固定16px"为准,撤销420px上限。
   删掉 `max-width:420px`/`justify-self:center`,卡片重新 100% 填满格子,
   不管格子被 auto-fit 撑到多宽。 */
.offer-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  padding-bottom: 12px;
  background: #FFFFFF;
  border: 1px solid #E8E9EB;
  border-radius: 12px;
  overflow: hidden;
  font-family: 'Roboto', sans-serif;
  box-sizing: border-box;
}

/* 2026-08 按你的要求新增,对照节点 7498:68345 核实的 V1 hover 按钮。
   信息区 hover 时变模糊(节点里 INFO 区本身带了 blur-[2px] class)+
   浮层三个按钮(gradient primary/描边 secondary/tertiary,tertiary 在
   这个 Figma 实例里 Code Connect 映射的也是 secondary 样式的按钮组件,
   视觉上和 secondary 一样,不是我少做了区分)。按钮本身的具体
   padding/字号在 Figma 里通过 Code Connect 换成了项目外部的
   acv-shared-vuejs Button 组件,没有给出像素级样式——渐变色沿用了
   本项目里已经核实过的同一个 Gradient/Button token 数值(DealershipFilterDropdown
   的 "Apply Filter" 按钮:160deg,#F26522 13.86% → #FC4243 86.14%),
   不是重新单独核实这颗按钮量出来的,其余 padding/圆角是合理估的药丸
   形状,待确认。 */
/* 只在 V1 模式下 hover 才模糊——V2 的按钮也在 .offer-card__info 里面,
   如果这条规则不限定 .offer-card--v1,V2 模式下 hover 卡片也会把它自己
   一直可见的按钮跟着模糊掉,那是不对的,两个版本是完全独立的交互 */
/* 2026-08 对照节点 7501:69741 核实:模糊范围不是固定"整个 info 区",
   是随按钮数量变化的——按钮越少,浮层按钮块本身越矮,盖住的信息区范围
   越小,Figma 里三个按钮数量的真实实例各自标注的 blur-[2px] 范围本来
   就不一样(不是设计师漏标,是这几个实例分别核实到的真实数值):
   - 1 个按钮(7501:69741 下面那张卡):Figma 里只模糊车辆信息(标题/
     里程/VIN/Auction ID)。
   - 2 个按钮(7501:69741 上面那张卡):车辆信息 + 倒计时/状态chip 那一
     行都模糊,消息块不模糊。
   - 3 个按钮(7498:68345):连最下面的消息块也一起模糊,等于整个 info
     区。
   【2026-08 按你给的 "Offer card — content & interaction spec" 第4节
   更正 1 按钮的模糊范围】规范表格明确写 1 按钮和 2 按钮的覆盖范围应该是
   一样的("identity + status dimmed, message stays readable"),不是
   1按钮更小范围。已经把 1 按钮也扩大到和 2 按钮一样同时模糊车辆信息+
   倒计时/状态chip那一行,不再只模糊车辆信息。这是规范自己明确写出来的
   规则,不是我顺便调整的。 */
/* 2026-09-03(第五次)按你反馈"现在 hover 只应该 blur 最下面3行,除了
   vehicle title 和 auction ID + VIN 都要 blur"——对照 Figma node
   7672:20143 重新核实清楚:模糊的容器是 `.offer-card__flex-section`
   (倒计时/状态chip 那一行 + 分隔线 + 消息两行,加起来正好是"最下面3行"
   ——倒计时/chip行算1行,消息主/副两行各算1行),`.offer-card__vehicle`
   (标题 + Auction ID + VIN + copy icon)不在这个容器里,从来没被这条
   规则模糊过,一直是清晰的。
   上一版(2026-08)的规则是反的——直接给 `.offer-card__vehicle` 加了
   `filter:blur`,把车辆信息区也模糊了,还特意把消息块排除在外
   ("message stays readable"),这是照抄一份更早的、后来没有继续更新的
   规范文档("Offer card — content & interaction spec"第4节),和这次
   给的 Figma 节点(更新、更明确的参照)刚好反过来。以这次的 Figma 节点
   为准,不再区分按钮数量——Figma 里 1按钮/2按钮两个真实实例的模糊范围
   是同一个容器,不需要像之前那样按 `.offer-card--v1-btn-1/2/3` 分别
   写规则,`.offer-card--v1`(hoverButtons.length>0,现在恒为真)这一个
   选择器就够了。 */
/* 2026-09-11 加了 :not(.offer-card--mobile-actions)——mobile 布局下按钮
   不是 hover 浮层,不需要也不应该触发这个模糊(触屏点一下会短暂触发
   :hover,不加这条会在 mobile 下闪一下模糊,内容其实没被任何东西盖住,
   模糊没有意义),细节见 mobileActions prop 旁边的注释。 */
.offer-card--v1:hover:not(.offer-card--mobile-actions) .offer-card__flex-section {
  filter: blur(2px);
}

/* 2026-08 你指出按钮位置要按截图调整:之前用 top:222px + bottom:12px +
   justify-content:center 把按钮块拉伸铺满卡片下半部分再居中,对3个按钮
   的情况凑巧看起来还行(内容差不多正好填满这段空间),但1个/2个按钮时
   按钮就会被居中显示在下半部分中间,跟截图里"按钮紧贴在车辆信息下面"
   的位置完全不对。改成不再拉伸铺满、不再居中——直接照 Figma 三个按钮
   数量各自核实到的数值(top 215~224px,取中间值 220px;水平边距
   ~11px,不是之前沿用车辆信息区的16px padding)定位,按钮块自己的高度
   完全由内容撑开(pt8px+按钮+gap8px+pb16px),1个按钮时块矮、紧贴在
   车辆信息下面,2/3个按钮时块跟着变高,不再需要手动居中。 */
/* 2026-09-03 按你的要求删掉了 backdrop-filter:blur(2px)——规范第4节
   写的是"identity + status dimmed, message stays readable"(消息块不
   模糊),车辆信息/倒计时·状态chip 那一行本身已经各自用 filter:blur()
   模糊过了(见上面 .offer-card--v1-btn-1/2/3 那几条规则),这个按钮块
   自己身上的 backdrop-filter 其实是多余的——它模糊的不是按钮块自己
   (按钮有自己的背景色,不需要背后模糊衬底),是"这个绝对定位的按钮块
   矩形范围内、恰好在按钮之间/底部padding空隙里,透出来的卡片内容"。
   declined/expired 这种没有倒计时的卡片,info 区整体比原来 3 按钮时代
   核实的高度矮,这个仍然写死在 top:220px 的按钮块下边缘会伸到消息块
   第一行的位置,backdrop-filter 就把这行本该保持清晰的消息文字也模糊
   了,直接违反了上面这条规则。删掉之后,按钮块矩形范围内该模糊的部分
   (车辆信息/倒计时行)本身已经用 filter:blur() 模糊过,视觉上没有变化;
   不该模糊的部分(伸到消息块的那一小截)现在会清晰显示,不再被误伤。 */
/* 2026-09-03(第四次)你反馈"hover on 后 VIN 旁边的 copy icon 被遮挡",
   对照 Figma node 7672:20143("Hover" 分区,fileKey
   4z7FK34Fgit7Fi9UxZu0za,"Offers - Negotiation" 文件)核实——这个节点
   同时给了 2 按钮和 1 按钮两个真实 hover 态实例,两个实例的按钮块都是
   `top` 定位(不是 bottom-anchored,虽然 2 按钮那个实例的 CSS 类名字面
   写的是 `bottom-[-1px]`,但换算成 top 值后两个实例其实是同一个数字,
   说明设计稿里这个块本来就是钉在车辆信息区正下方、按钮数量只影响它自己
   往下伸多长,不是钉在卡片底部再往上长)——车辆信息区(标题+Auction
   ID+VIN+copy icon)自己一直没有加 blur,只有它下面那一块(倒计时/状态
   chip + 分隔线 + 消息)才被模糊,按钮块的顶边贴着车辆信息区的下边缘,
   完全不会盖住车辆信息区。
   之前(第三次)"上移12px"改成 208px 是你直接给的调整量,不是核实过的
   Figma 数值——现在核对发现原来 220px、后来的 208px 都定得太靠上了,
   按钮块的顶部一直伸进车辆信息区(标题+Auction ID+VIN+copy icon)的范围
   里,VIN 旁边的 copy icon 因此被压在按钮块的透明 padding 区域下面看不清
   楚,这正是你这次反馈的问题。换算到我们卡片自己的真实结构(.offer-card
   根节点 gap:12px,子元素依次是 .offer-card__image(210px)→
   .offer-card__info,.offer-card__info 内部 padding:0 16px、gap:12px,
   第一个子元素 .offer-card__vehicle 在 v2 版本下高度是标题行24px+VIN行
   21px=45px,不含 v1 才有的单独 Auction ID 行):
   车辆信息区下边缘 = 210(图片)+12(卡片根gap)+45(车辆信息区自身高度)
   = 267px。改成 top:267px,正好贴着车辆信息区下边缘,按钮块的
   padding-top(8px)再让实际按钮往下多空 8px,不会有任何重叠。
   同时把 padding-bottom 从 16px 改成 8px(照抄这个 Figma 节点
   `pb-[8px]`,不是之前沿用车辆信息区左右padding估的16px)。 */
.offer-card__hover-buttons {
  position: absolute;
  left: 11px;
  right: 11px;
  top: 267px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 16px 8px;
  box-sizing: border-box;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s ease;
}

.offer-card:hover .offer-card__hover-buttons {
  opacity: 1;
  visibility: visible;
}

/* 2026-09-11 mobile 布局:不再是绝对定位的 hover 浮层,变成正常排在卡片
   最下面、一直可见的一块——position 改回 static 就足够让它跟着
   `.offer-card__info` 之后自然排列(它在 DOM 里本来就是紧跟在
   `.offer-card__info` 后面的兄弟节点,只是桌面版靠绝对定位盖上去),
   opacity/visibility 也不再依赖 hover。上下 padding 去掉(改成0),
   垂直间距交给 `.offer-card` 根节点本来就有的 `gap:12px`(flex column)
   和 `padding-bottom:12px` 处理,不然会跟这两个已有间距叠加变成过大的
   空白;水平 padding 保留 16px,跟其它内容区左右对齐。 */
.offer-card__hover-buttons--mobile {
  position: static;
  opacity: 1;
  visibility: visible;
  padding: 0 16px;
}

/* 分隔线复用 .offer-card__divider(和消息气泡前的那条是同一条规则),
   但那条线原本是在 `.offer-card__info` 的 16px 左右 padding 里用的,
   这里是直接挂在 `.offer-card` 根节点下(根节点自己没有左右 padding),
   补一条左右 16px 的 margin 让线的宽度跟内容区对齐,不会通到卡片两侧
   边缘。 */
.offer-card__divider--mobile-actions {
  margin: 0 16px;
}

.offer-card__hover-btn {
  width: 100%;
  padding: 10px 16px;
  border-radius: 100px;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  box-sizing: border-box;
}

/* 2026-08 按新的 content & interaction spec 重命名:原来的
   --primary/--secondary/--tertiary(对应 Figma "Primary/Secondary/
   Tertiary Button" 图层名)改成规范里的 --filled/--outlined,视觉数值
   完全没变,只是类名换成规范自己用的词("filled"/"outlined") */
.offer-card__hover-btn--filled {
  border: none;
  background: linear-gradient(160deg, #F26522 13.86%, #FC4243 86.14%);
  color: #FFFFFF;
}

.offer-card__hover-btn--outlined {
  border: 1px solid #F26522;
  background: #FFFFFF;
  color: #F26522;
}

/* 2026-08 新增,规范里 "Remove From List" 是"grey outlined",和上面
   "View Details" 的橙色 outline 是两种不同视觉,之前没有这个按钮样式。
   灰色数值不是 Figma 核实的,是照项目里已有的灰色系(#D1D3D6 边框/
   #55575C 文字,和 Pagination/表格里用的灰色描边按钮一致)估的,待确认 */
.offer-card__hover-btn--grey-outline {
  border: 1px solid #D1D3D6;
  background: #FFFFFF;
  color: #55575C;
}

.offer-card__image {
  display: block;
  position: relative;
  width: 100%;
  height: 210px;
  background: #DCDFE8;
  flex-shrink: 0;
}

.offer-card__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.offer-card__image-badges {
  position: absolute;
  left: 16px;
  bottom: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* 2026-12-17 新增,配合 Notes 功能,细节见 fragments/NoteDialog/notes.md。
   定位靠 .offer-card 根节点的 position:relative(不是 .offer-card__image
   自己,见模板里的注释,为什么没有把这颗按钮嵌进上面的 <a> 标签)。 */
.offer-card__note-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgba(33, 33, 33, 0.4);
  color: #FFFFFF;
  cursor: pointer;
  z-index: 1;
}

/* 红点颜色 #FF5449 借用 Frank 原型的值,本项目没有独立核实过,待确认
   (见 fragments/NoteDialog/notes.md"待你确认") */
.offer-card__note-btn--has-note .offer-card__note-dot {
  display: block;
  position: absolute;
  top: -3px;
  right: -3px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #FF5449;
  border: 2px solid #FFFFFF;
  box-sizing: content-box;
}
.offer-card__note-dot { display: none; }

/* 2026-09-02(第七次)你指出图片上这三个徽标(In Negotiation/Make
   Offer/dealer name)应该用同一个组件——原来这里各自的
   offer-card__type-badge 和 offer-card__lane-badge 这几条规则已经抽成
   独立组件 fragments/ImageBadge/ImageBadge.vue(颜色/边框数值原样搬过
   去,没有变),这里不再重复定义。之前几轮"统一高度/圆角/字重"的推导
   过程记录在 ImageBadge.vue 自己的注释和 OfferCard/notes.md 里。
   【2026-09-02 事故记录】上面这段注释原来把两个 class 名字写在一起时,
   中间意外拼出了 CSS 注释的结束符(星号紧跟着斜杠那两个字符),导致这条
   注释提前在这里结束,后面本来该是注释内容的中文说明被当成了真的 CSS
   代码(语法错误),连带把下面 .offer-card__info 那条设置左右16px
   padding 的规则也吃掉了——这就是"改了徽标之后卡片下半部分 padding
   消失"这个 bug 的真正原因,和 ImageBadge 本身的样式无关,纯粹是这条
   注释写法的失误。教训:CSS 注释里不要把两个 class 名字紧贴着写,中间
   至少留一个空格或用别的词分隔,否则容易再犯同样的错(这条注释自己
   刚刚就犯了一次,已经改写成现在这样)。 */

.offer-card__info {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 16px;
}

.offer-card__vehicle {
  display: flex;
  flex-direction: column;
}

.offer-card__vehicle-title {
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: 0.15px;
  color: #0E0E0F;
}

/* 2026-09-09 按你的要求核对 Roboto Regular 14px 的字体spec(行高20px/
   字间距0.1px),这里原来是21px/0.25px,已经改成对齐规格。 */
.offer-card__vehicle-sub {
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.1px;
  color: #55575C;
}

.offer-card__vin {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border-radius: 999px;
  color: #55575C;
}

/* 2026-09-08 按你的要求,把 OfferTableRow 那边刚做的"hover 才出现复制
   图标 + tooltip"效果同样搬到 card 上——之前这个复制图标一直是无条件
   常驻显示,没有这个"默认不显示,hover 才出现"的交互。
   【2026-09-08 第三次,更正】上一版这里的注释说"颜色沿用灰色系,不套用
   table 那套蓝色配色,也不加浅蓝底 pill"——你这次直接给了张截图,要求
   hover 时背景和图标颜色也要跟着变,等于是要 table 那套"浅蓝底 pill +
   蓝色图标/文字"的效果。改成:hover 卡片(或刚点过复制,`.is-copied`)
   时,`.offer-card__vin` 套上和 table 同一套浅蓝底
   (`#F5FBFF`)+文字变蓝(`#00558C`);图标的 `fill` 从写死的
   `#55575C` 改成 `currentColor`,跟着这个 `color` 一起变蓝,不用再单独
   写一条图标专属的颜色规则。默认(没 hover)状态颜色还是原来的
   `#55575C`,没有变。 */
.offer-card:hover .offer-card__vin,
.offer-card__vin.is-copied {
  padding: 0 4px 0 0;
  background: #F5FBFF;
  color: #00558C;
}
.offer-card__copy-btn {
  position: relative;
  display: none;
  align-items: center;
  border: none;
  background: none;
  padding: 0;
  cursor: pointer;
  color: inherit;
}
.offer-card:hover .offer-card__copy-btn,
.offer-card__copy-btn.is-copied {
  display: inline-flex;
}
/* 2026-09-14 按你的要求:mobile 上没有真正的 hover,上面这一整套"默认
   隐藏,hover 才出现复制图标 + 浅蓝底高亮"的交互在 mobile 上完全没用
   ——不只是少了 hover 时的提示这么简单,`.offer-card__copy-btn` 默认
   display:none 只在 hover/is-copied 时才显示,mobile 上 hover 永远
   不会触发,这个复制按钮实际上是完全点不到的死功能,不是"少个提示"这么
   轻微。改成 mobile 上复制图标 + 浅蓝底高亮常驻显示(不需要 hover 也
   一直是"这里可以点"的样子),点击后已有的"Copied"反馈(靠 is-copied
   这个状态类触发,本来就不依赖 hover)不用改,细节和取舍见 notes.md。 */
.offer-card--mobile-actions .offer-card__vin {
  padding: 0 4px 0 0;
  background: #F5FBFF;
  color: #00558C;
}
.offer-card--mobile-actions .offer-card__copy-btn {
  display: inline-flex;
}
/* tooltip 样式和 OfferTableRow.vue 的 .offer-table-row__vin-tooltip、
   AppHeader.vue 的 .app-header__tooltip 是同一套已核实数值,不重新设计。 */
.offer-card__vin-tooltip {
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  padding: 4px 10px;
  border-radius: 4px;
  background: #1C1D1F;
  color: #F7F7F8;
  font: 400 12px/18px 'Roboto', sans-serif;
  letter-spacing: 0.4px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity .1s ease;
  z-index: 10;
}
/* 2026-09-14(第二次)真正问题不是"图标点不到"(上面已经修过),是这个
   tooltip 弹出的触发方式本身还靠 :hover/:focus-visible——手机浏览器
   为了兼容"只考虑鼠标、没考虑触屏"的老网站,点击时会顺带模拟触发一次
   :hover,但触屏没有"移开鼠标"这个动作去结束它,这个模拟出来的 hover
   状态会卡住不消失,表现就是点一下图标,"Copy full VIN" 这条 tooltip
   弹出来之后一直悬在那盖住旁边的内容,不会自己收掉。改成 mobile 上
   (`.offer-card--mobile-actions`)只保留 `.is-copied` 这一条触发路径
   (本来就有点击后1.5秒自动消失的逻辑),不再让 :hover/:focus-visible
   这两个鼠标专属的触发方式在 mobile 上生效——桌面版行为完全不变。 */
.offer-card:not(.offer-card--mobile-actions) .offer-card__copy-btn:hover .offer-card__vin-tooltip,
.offer-card:not(.offer-card--mobile-actions) .offer-card__copy-btn:focus-visible .offer-card__vin-tooltip,
.offer-card__copy-btn.is-copied .offer-card__vin-tooltip {
  opacity: 1;
}

/* 2026-09-09 按你的要求:分隔线(.offer-card__divider)上下的间距从12px
   改成8px——这个间距不是分隔线自己的padding,是这个容器本身的
   flex gap,统一控制"倒计时行→分隔线"和"分隔线→消息文案"两处间距,
   改这一个值两边会一起变。 */
.offer-card__flex-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.offer-card__flex-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.offer-card__time-left {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0.1px;
  color: #CC433A;
}

/* 2026-08 你指出:倒计时不管紧急不紧急,字体都保持 14px medium,只有
   颜色跟着变(<1小时红色#CC433A,>=1小时灰色#55575C)——之前按规范文档
   字面"1 hour or more: grey, 14px regular"把字重也一起降成了regular,
   你说不对,已经改成只换颜色不换字重,字重统一沿用
   .offer-card__time-left 本身的 500(medium)。图标颜色在模板里用
   :fill 联动同一个判断。
   【2026-09-09 更正颜色,类名沿用不改】你对照 Figma Timer 组件核实过:
   14px/Medium/行高20/字间距0.1px 这几项都已经对得上,不用改;紧急时的
   红色#CC433A也不变;不紧急时的文字颜色改成#0E0E0F(跟卡片上大部分
   正文同一个深色)。类名还叫"--grey"但文字颜色已经不是灰色了,没有
   改名——改名要牵动模板里 :class 的绑定和别处可能的引用,属于没必要的
   额外重构,不是这次要改的范围。
   【2026-09-09 第二次,你要求 icon 改回去】图标 fill 这次单独改回了
   #55575C(灰色),不再跟文字颜色(#0E0E0F)绑在一起——不紧急状态下
   图标和文字现在是两个不同的颜色,这是你明确要求的,不是保留旧代码没
   改完。紧急状态下图标和文字还是同一个红色#CC433A,没有受这次改动
   影响。 */
.offer-card__time-left--grey {
  color: #0E0E0F;
}

/* 2026-09 按你的要求:不管有没有倒计时(比如 declined/expired 没有倒计时,
   .offer-card__flex-row 里只剩这一个孩子),这些状态chip都要贴在最右边——
   justify-content:space-between 只在有两个孩子时才会把单独一个推到最
   右边,只有一个孩子时会退回默认的靠左。加 margin-left:auto 让它自己
   会占满并靠右,不依赖是否有倒计时那个兄弟节点陪着。 */
.offer-card__status-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.offer-card__divider {
  height: 1px;
  background: #EBEBEB;
}

/* 2026-09 按你的要求:最下面第一行(message-row)和第二行(message-
   secondary)之间留 2px 空隙,之前是紧贴着的0间距 */
.offer-card__message {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

/* 2026-09 按你的要求新增:line1 的时间(v2 received 状态才有)不再拼进
   文案字符串里,改成单独一个元素,和 line1 文字同一行两端对齐——如果
   这一行有时间,时间永远贴在最右边 */
.offer-card__message-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.offer-card__message-primary {
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0.1px;
  color: #0E0E0F;
}

.offer-card__message-timestamp {
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.1px;
  color: #55575C;
  white-space: nowrap;
  flex-shrink: 0;
}

/* 2026-09-09 同上,行高/字间距从21px/0.25px改成对齐 Roboto Regular
   14px 的字体spec(20px/0.1px)。 */
.offer-card__message-secondary {
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.1px;
  color: #55575C;
}
</style>
