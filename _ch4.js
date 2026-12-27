/* =====================================================================
   第四章「逆潮」AGAINST THE TIDE —— 雷黑吃黑、黑潮拍賣夜大劫案、亞瑟赴約
   附帶新系統：醫院 / 便利店 / 補藥與興奮劑 / 死亡之眼 / 體力條 / 雷與同伴敵對
   自包含模組，附加在 game.js 尾端；所有新增文案以簡體原文為 key。
   ===================================================================== */
(function () {
  'use strict';

  /* ---------------- 文案（簡體原文 → 繁體 / English） ---------------- */
  var CH4_H = {
    "第四章 · 逆潮": "第四章 · 逆潮",
    "第四章 · 南洋克顿": "第四章 · 南洋克頓",
    "第四章「逆潮」开始 · 收尾": "第四章「逆潮」開始 · 收尾",
    "第四章完成 · 亚瑟还活着": "第四章完成 · 亞瑟還活著",
    "雷的账还没算完。亚瑟还活着——第五章，旧码头。": "雷的帳還沒算完。亞瑟還活著——第五章，舊碼頭。",
    "第四章未完成。": "第四章未完成。",
    "继续 · 第四章": "繼續 · 第四章",
    "逆潮 · 已解锁": "逆潮 · 已解鎖",
    "开始第四章": "開始第四章",
    "第 四 章 完 成": "第 四 章 完 成",
    "逆 潮": "逆 潮",
    "AGAINST THE TIDE · 潮水将至": "AGAINST THE TIDE · 潮水將至",
    "第 二 天 · 夜": "第 二 天 · 夜",
    "全篇共六章。第四章「逆潮」：雷黑吃黑捲走尾款，医院里的亚瑟醒来，四人各怀目的地闯进黑潮拍卖夜；约翰与妮娜追到栈桥，亚瑟只身赴约。": "全篇共六章。第四章「逆潮」：雷黑吃黑捲走尾款，醫院裡的亞瑟醒來，四人各懷目的地闖進黑潮拍賣夜；約翰與妮娜追到棧橋，亞瑟隻身赴約。",
    "<b>六 章</b>序章「结案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰烬」、第四章「逆潮」已开放。<br>第四章：收尾、病房、大劫案：黑潮拍卖夜、黑吃黑、宣战、逆潮 —— 雷黑吃黑，亚瑟隻身赴约。": "<b>六 章</b>序章「結案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰燼」、第四章「逆潮」已開放。<br>第四章：收尾、病房、大劫案：黑潮拍賣夜、黑吃黑、宣戰、逆潮 —— 雷黑吃黑，亞瑟隻身赴約。",
    "WASD 移动 · Shift 跑 · 空格 跳 · 左键 开枪 · E 互动/上下车 · R 换弹 · <b>F</b> 切换武器 · <b>G</b> 收起/拔出 · <b>V</b> 死亡之眼 · 滚轮 换枪 · 按住 <b>Alt</b>/<b>Q</b> 切换主角 · <b>Tab</b> 快切 · <b>M</b> 地图 · Esc 暂停": "WASD 移動 · Shift 跑 · 空格 跳 · 左鍵 開槍 · E 互動/上下車 · R 換彈 · <b>F</b> 切換武器 · <b>G</b> 收起/拔出 · <b>V</b> 死亡之眼 · 滾輪 換槍 · 按住 <b>Alt</b>/<b>Q</b> 切換主角 · <b>Tab</b> 快切 · <b>M</b> 地圖 · Esc 暫停",
    "死亡之眼（慢时间并自动标记敌人，开枪键自动瞄准射击；消耗生命值下方的橙色条）": "死亡之眼（慢時間並自動標記敵人，開槍鍵自動瞄準射擊；消耗生命值下方的橙色條）",
    "手柄：左摇杆移动，右摇杆视角，RT 开枪，RB 死亡之眼，A 上下车，X 跳跃，LB 奔跑，十字键下开切换轮盘（左右选人、松开即换），十字键左右直接换人。开枪、撞击、受击时手柄会震动。四位主角：约翰·摩根、雷·卡斯蒂略、妮娜·哈洛、亚瑟·摩根。": "手柄：左搖桿移動，右搖桿視角，RT 開槍，RB 死亡之眼，A 上下車，X 跳躍，LB 奔跑，十字鍵下開切換輪盤（左右選人、鬆開即換），十字鍵左右直接換人。開槍、撞擊、受擊時手柄會震動。四位主角：約翰·摩根、雷·卡斯蒂略、妮娜·哈洛、亞瑟·摩根。",
    "死亡之眼": "死亡之眼",
    "体力": "體力",
    "生命": "生命",
    "护甲": "護甲",
    "体力条": "體力條",
    "医院": "醫院",
    "南洋克顿医院": "南洋克頓醫院",
    "北城 · 医药用品 · 可进入": "北城 · 醫藥用品 · 可進入",
    "海风便利店": "海風便利店",
    "镇南 · 24H 便利店": "鎮南 · 24H 便利店",
    "黑潮商会 · 拍卖夜": "黑潮商會 · 拍賣夜",
    "黑潮商会": "黑潮商會",
    "黑潮帮": "黑潮幫",
    "医药用品 · 补药与兴奋剂": "醫藥用品 · 補藥與興奮劑",
    "医药用品": "醫藥用品",
    "神奇补药": "神奇補藥",
    "立即将生命、体力、死亡之眼与护甲全部回满，并解除力竭。": "立即將生命、體力、死亡之眼與護甲全部回滿，並解除力竭。",
    "普通小补药": "普通小補藥",
    "随机把生命、体力、死亡之眼或护甲中的一项回满。": "隨機把生命、體力、死亡之眼或護甲中的一項回滿。",
    "普通兴奋剂": "普通興奮劑",
    "所有数值回到最强状态并解除力竭；20 秒内受到的伤害降低 30%。": "所有數值回到最強狀態並解除力竭；20 秒內受到的傷害降低 30%。",
    "亚瑟专属兴奋剂": "亞瑟專屬興奮劑",
    "仅亚瑟可购买。所有数值回满并解除力竭；30 秒内伤害降低 45%、死亡之眼消耗减半、移动加快。": "僅亞瑟可購買。所有數值回滿並解除力竭；30 秒內傷害降低 45%、死亡之眼消耗減半、移動加快。",
    "仅亚瑟": "僅亞瑟",
    "限购一支": "限購一支",
    "购买": "購買",
    "钱不够，{0}要 ${1}。": "錢不夠，{0}要 ${1}。",
    "已购买并使用：{0}": "已購買並使用：{0}",
    "只有亚瑟本人可以购买这支专属兴奋剂。": "只有亞瑟本人可以購買這支專屬興奮劑。",
    "神奇补药下肚 · 生命、体力、死亡之眼与护甲全部回满": "神奇補藥下肚 · 生命、體力、死亡之眼與護甲全部回滿",
    "普通小补药起效 · {0}回满": "普通小補藥起效 · {0}回滿",
    "普通兴奋剂起效 · 全部数值回到最强状态（20 秒减伤）": "普通興奮劑起效 · 全部數值回到最強狀態（20 秒減傷）",
    "亚瑟专属兴奋剂起效 · 全部数值回满 · 30 秒强效增益": "亞瑟專屬興奮劑起效 · 全部數值回滿 · 30 秒強效增益",
    "按 E 购买医药用品（神奇补药 / 小补药 / 兴奋剂）": "按 E 購買醫藥用品（神奇補藥 / 小補藥 / 興奮劑）",
    "按 E 购买神奇补药等医药用品": "按 E 購買神奇補藥等醫藥用品",
    "按 E 与陈医生交谈（病房）": "按 E 與陳醫生交談（病房）",
    "病房里很安静。陈医生正在查看亚瑟的病历。": "病房裡很安靜。陳醫生正在查看亞瑟的病歷。",
    "陈医生": "陳醫生",
    "亚瑟·摩根": "亞瑟·摩根",
    "约翰·摩根": "約翰·摩根",
    "妮娜·哈洛": "妮娜·哈洛",
    "雷·卡斯蒂略": "雷·卡斯蒂略",
    "阿泰": "阿泰",
    "黑潮帮接头人 阿泰": "黑潮幫接頭人 阿泰",
    "雷的账还没算完。": "雷的帳還沒算完。",
    "力竭！接下来 4 分钟内无法奔跑，先休息一下。": "力竭！接下來 4 分鐘內無法奔跑，先休息一下。",
    "力竭中 · 还需 {0} 秒才能继续奔跑": "力竭中 · 還需 {0} 秒才能繼續奔跑",
    "休息够了，可以继续奔跑。": "休息夠了，可以繼續奔跑。",
    "先下车再使用死亡之眼。": "先下車再使用死亡之眼。",
    "死亡之眼已耗尽，吃补药或兴奋剂可以恢复。": "死亡之眼已耗盡，吃補藥或興奮劑可以恢復。",
    "死亡之眼 · 慢时间启动 · 按左键 / RT 自动射击标记目标": "死亡之眼 · 慢時間啟動 · 按左鍵 / RT 自動射擊標記目標",
    "死亡之眼 · 开启（约 5 秒）": "死亡之眼 · 開啟（約 5 秒）",
    "没有可标记的敌人。": "沒有可標記的敵人。",
    "死亡之眼：没有可射击的目标。": "死亡之眼：沒有可射擊的目標。",
    "死亡之眼：先拔出枪。": "死亡之眼：先拔出槍。",
    "死亡之眼：没有弹药。": "死亡之眼：沒有彈藥。",
    "死亡之眼 · 约翰的标记会定住敌人 3 秒": "死亡之眼 · 約翰的標記會定住敵人 3 秒",
    "死亡之眼 · 亚瑟肺癌削弱：不再定身，与其他同伴相同": "死亡之眼 · 亞瑟肺癌削弱：不再定身，與其他同伴相同",
    "使命完成": "使命完成",
    "任务完成：{0}  +${1}": "任務完成：{0}  +${1}",
    "新任务": "新任務",
    "剩余敌人 {0} 名": "剩餘敵人 {0} 名",
    "按 E 下车迎战": "按 E 下車迎戰",
    "先下车": "先下車",
    "同伴发现了雷——开火追杀！": "同伴發現了雷——開火追殺！",
    "操作雷时不能接同伴的任务点——切回同伴再继续。": "操作雷時不能接同伴的任務點——切回同伴再繼續。",
    "雷负伤从后门逃走了。": "雷負傷從後門逃走了。",
    "雷从后门潜进拍卖夜——目标：金库里的尾款。": "雷從後門潛進拍賣夜——目標：金庫裡的尾款。",
    "切换成约翰或妮娜再继续。": "切換成約翰或妮娜再繼續。",
    "切换成同伴后，雷会以敌人的身份出现。": "切換成同伴後，雷會以敵人的身份出現。",
    "雷·卡斯蒂略，你还敢来医院？": "雷·卡斯蒂略，你還敢來醫院？",
    "叛徒，站住。": "叛徒，站住。",
    "雷……你走不了了。": "雷……你走不了了。",
    "被同伴击毙的。": "被同伴擊斃的。",
    "金库已打开。": "金庫已打開。",
    "金库打开了。黑账本、尾款、快艇钥匙都在里面。": "金庫打開了。黑帳本、尾款、快艇鑰匙都在裡面。",
    "正在撬金库 …… {0} 秒（待在原地别走开）": "正在撬金庫 …… {0} 秒（待在原地別走開）",
    "撬锁中断：你离开了金库门。": "撬鎖中斷：你離開了金庫門。",
    "按 E 离开": "按 E 離開",
    "按 E 离开拍卖行": "按 E 離開拍賣行",
    "离开：{0}": "離開：{0}",
    "进入：{0}": "進入：{0}",
    "黑潮帮的账房先生": "黑潮幫的帳房先生",
    "黑潮帮枪手": "黑潮幫槍手",
    "雷的枪手": "雷的槍手",
    "收尾": "收尾",
    "病房": "病房",
    "大劫案：黑潮拍卖夜": "大劫案：黑潮拍賣夜",
    "黑吃黑": "黑吃黑",
    "宣战": "宣戰",
    "逆潮": "逆潮",
    "新任务「收尾」 · 雷去黑潮帮的秘密码头收尾款": "新任務「收尾」 · 雷去黑潮幫的秘密碼頭收尾款",
    "新任务「病房」 · 亚瑟醒了，去北城医院看看他": "新任務「病房」 · 亞瑟醒了，去北城醫院看看他",
    "新任务「大劫案：黑潮拍卖夜」 · 混进拍卖夜，撬开黑潮商会金库": "新任務「大劫案：黑潮拍賣夜」 · 混進拍賣夜，撬開黑潮商會金庫",
    "新任务「黑吃黑」 · 雷卷走尾款，黑潮帮不会善罢甘休": "新任務「黑吃黑」 · 雷捲走尾款，黑潮幫不會善罷甘休",
    "新任务「宣战」 · 雷把约翰和妮娜引开，点名要亚瑟一个人去": "新任務「宣戰」 · 雷把約翰和妮娜引開，點名要亞瑟一個人去",
    "新任务「逆潮」 · 约翰和妮娜杀向旧码头，把亚瑟带回来": "新任務「逆潮」 · 約翰和妮娜殺向舊碼頭，把亞瑟帶回來",
    "去镇南旧码头找黑潮帮接头人": "去鎮南舊碼頭找黑潮幫接頭人",
    "镇南 · 东码头货栈后方的秘密泊位": "鎮南 · 東碼頭貨棧後方的秘密泊位",
    "和黑潮帮接头人说话": "和黑潮幫接頭人說話",
    "按 E 和黑潮帮接头人说话": "按 E 和黑潮幫接頭人說話",
    "击退黑潮帮的灭口枪手": "擊退黑潮幫的滅口槍手",
    "搜刮接头人的箱子": "搜刮接頭人的箱子",
    "按 E 搜刮木箱": "按 E 搜刮木箱",
    "雷，尾款带来了。商会说，今晚得把账清干净。": "雷，尾款帶來了。商會說，今晚得把帳清乾淨。",
    "钱呢？": "錢呢？",
    "在商会金库。假护照、快艇钥匙，还有你的尾款，全锁在一起。": "在商會金庫。假護照、快艇鑰匙，還有你的尾款，全鎖在一起。",
    "不过……老板说，死人不用拿钱。": "不過……老闆說，死人不用拿錢。",
    "黑潮帮想灭口！": "黑潮幫想滅口！",
    "箱子里的账本写着：尾款、假护照、快艇钥匙，全在黑潮商会金库。": "箱子裡的帳本寫著：尾款、假護照、快艇鑰匙，全在黑潮商會金庫。",
    "拍卖夜开库。想要，就自己来拿。": "拍賣夜開庫。想要，就自己來拿。",
    "去南洋克顿医院探望亚瑟": "去南洋克頓醫院探望亞瑟",
    "北城东侧 · 跟着蓝色导航光柱走": "北城東側 · 跟著藍色導航光柱走",
    "进医院病房，和陈医生、亚瑟谈谈": "進醫院病房，和陳醫生、亞瑟談談",
    "医院内 · 柜台右侧的病房": "醫院內 · 櫃台右側的病房",
    "按 E 和陈医生、亚瑟交谈": "按 E 和陳醫生、亞瑟交談",
    "他醒了。但肺里的伤没有好，别让他太激动。": "他醒了。但肺裡的傷沒有好，別讓他太激動。",
    "雷……拿走了尾款？": "雷……拿走了尾款？",
    "他还会回来拿快艇钥匙和假护照。拍卖夜，商会金库会开。": "他還會回來拿快艇鑰匙和假護照。拍賣夜，商會金庫會開。",
    "金库里还有黑潮帮的黑账本。拿到它，就能断掉雷的退路。": "金庫裡還有黑潮幫的黑帳本。拿到它，就能斷掉雷的退路。",
    "今晚动手。三个人，够了吗？": "今晚動手。三個人，夠了嗎？",
    "四个人。我的命还撑得住。": "四個人。我的命還撐得住。",
    "……好。拍卖行门口见。": "……好。拍賣行門口見。",
    "去潮汐拍卖行，混进黑潮拍卖夜": "去潮汐拍賣行，混進黑潮拍賣夜",
    "镇北 · 潮汐拍卖行门口 · 按 E 入场": "鎮北 · 潮汐拍賣行門口 · 按 E 入場",
    "按 E 混入黑潮拍卖夜": "按 E 混入黑潮拍賣夜",
    "控制拍卖大厅": "控制拍賣大廳",
    "走到大厅中央的服务台，按 E 控制全场": "走到大廳中央的服務台，按 E 控制全場",
    "按 E 控制拍卖大厅": "按 E 控制拍賣大廳",
    "派对结束了，诸位。把值钱的东西都留在原地。": "派對結束了，諸位。把值錢的東西都留在原地。",
    "是约翰那伙人！叫守卫！": "是約翰那夥人！叫守衛！",
    "雷也来了！他从后门进去了！": "雷也來了！他從後門進去了！",
    "各自拿各自的那份。别挡路。": "各自拿各自的那份。別擋路。",
    "清理大厅守卫": "清理大廳守衛",
    "撬开黑潮商会金库": "撬開黑潮商會金庫",
    "走到大厅左后方的金库门前，按 E 撬锁并留在原地": "走到大廳左後方的金庫門前，按 E 撬鎖並留在原地",
    "按 E 撬开金库（留在原地 3 秒）": "按 E 撬開金庫（留在原地 3 秒）",
    "拿取黑账本、尾款与快艇钥匙": "拿取黑帳本、尾款與快艇鑰匙",
    "金库门口 · 按下 E 拿东西": "金庫門口 · 按下 E 拿東西",
    "按 E 拿取黑账本、尾款与快艇钥匙": "按 E 拿取黑帳本、尾款與快艇鑰匙",
    "东西到手。黑潮帮的援兵也到了——三方混战，杀出去！": "東西到手。黑潮幫的援兵也到了——三方混戰，殺出去！",
    "把账本带出去！别让它落在雷手里！": "把帳本帶出去！別讓它落在雷手裡！",
    "尾款和钥匙归我。黑账本，你们留着。": "尾款和鑰匙歸我。黑帳本，你們留著。",
    "杀出重围": "殺出重圍",
    "带着东西离开拍卖行": "帶著東西離開拍賣行",
    "走到大门前按 E 离开": "走到大門前按 E 離開",
    "去东码头货栈和黑潮帮账房对质": "去東碼頭貨棧和黑潮幫帳房對質",
    "镇东南 · 东码头货栈门口": "鎮東南 · 東碼頭貨棧門口",
    "按 E 和黑潮帮账房对质": "按 E 和黑潮幫帳房對質",
    "雷！尾款和快艇钥匙是商会的！你敢黑吃黑？": "雷！尾款和快艇鑰匙是商會的！你敢黑吃黑？",
    "账本已经在约翰手里了。你们现在追我，是不是太晚了？": "帳本已經在約翰手裡了。你們現在追我，是不是太晚了？",
    "给我开枪！把尾款带回去！": "給我開槍！把尾款帶回去！",
    "击退黑潮帮追兵": "擊退黑潮幫追兵",
    "把尾款搬上快艇": "把尾款搬上快艇",
    "镇南旧泊位 · 码头尽头": "鎮南舊泊位 · 碼頭盡頭",
    "按 E 把尾款和钥匙搬上快艇": "按 E 把尾款和鑰匙搬上快艇",
    "尾款、钥匙，都在我手上。": "尾款、鑰匙，都在我手上。",
    "亚瑟还躺在医院？正好。走之前，先把旧账清掉。": "亞瑟還躺在醫院？正好。走之前，先把舊帳清掉。",
    "切换成约翰或妮娜，回医院查看黑账本": "切換成約翰或妮娜，回醫院查看黑帳本",
    "按 1 2 3 4 或 Tab 切换主角 · 雷靠近同伴会被攻击": "按 1 2 3 4 或 Tab 切換主角 · 雷靠近同伴會被攻擊",
    "雷卷走了尾款和快艇钥匙。账本上写着——拍卖夜之后，他要去找亚瑟。": "雷捲走了尾款和快艇鑰匙。帳本上寫著——拍賣夜之後，他要去找亞瑟。",
    "他还没离岛。他想先解决亚瑟。": "他還沒離島。他想先解決亞瑟。",
    "那就别等他动手。": "那就別等他動手。",
    "在医院门口和妮娜商量": "在醫院門口和妮娜商量",
    "按 E 和妮娜商量对策": "按 E 和妮娜商量對策",
    "去约翰家门口，看看雷留下了什么": "去約翰家門口，看看雷留下了什麼",
    "镇南 · 约翰家门口": "鎮南 · 約翰家門口",
    "按 E 查看门口的信封": "按 E 查看門口的信封",
    "妮娜拾起门缝里的信封：一张旧码头夜景照片，背面写着——「明晚潮水最高，亚瑟一个人来。约翰，你去北岸货仓就知道我有没有说真话。」": "妮娜拾起門縫裡的信封：一張舊碼頭夜景照片，背面寫著——「明晚潮水最高，亞瑟一個人來。約翰，你去北岸貨倉就知道我有沒有說真話。」",
    "他把我们支开。亚瑟有危险。": "他把我們支開。亞瑟有危險。",
    "先去北岸货仓看看。如果雷真的在那里，亚瑟那边也许还来得及。": "先去北岸貨倉看看。如果雷真的在那裡，亞瑟那邊也許還來得及。",
    "去北岸旧货仓搜查雷的踪迹": "去北岸舊貨倉搜查雷的蹤跡",
    "北城西侧 · 空置货仓": "北城西側 · 空置貨倉",
    "按 E 搜查空的交货点": "按 E 搜查空的交貨點",
    "空箱子，窃听器还在闪。这里没有人。": "空箱子，竊聽器還在閃。這裡沒有人。",
    "对讲机里传来雷的声音：「约翰，妮娜。你们来晚了。」": "對講機裡傳來雷的聲音：「約翰，妮娜。你們來晚了。」",
    "「今晚我要见的是亚瑟。你们，别碍事。」": "「今晚我要見的是亞瑟。你們，別礙事。」",
    "回亚瑟家看看": "回亞瑟家看看",
    "克顿镇南排 · 亚瑟家门口": "克頓鎮南排 · 亞瑟家門口",
    "按 E 走进亚瑟家": "按 E 走進亞瑟家",
    "屋里空无一人。桌上压着一张字条：「我的账，我自己去算。——亚瑟」": "屋裡空無一人。桌上壓著一張字條：「我的帳，我自己去算。——亞瑟」",
    "这个老傻瓜。": "這個老傻瓜。",
    "赶往镇南旧码头": "趕往鎮南舊碼頭",
    "镇南 · 旧码头仓库外": "鎮南 · 舊碼頭倉庫外",
    "夜色沉沉。亚瑟一个人走进旧码头仓库。": "夜色沉沉。亞瑟一個人走進舊碼頭倉庫。",
    "门，在身后关上了。": "門，在身後關上了。",
    "去镇南栈桥和妮娜会合": "去鎮南棧橋和妮娜會合",
    "镇南 · 潮汐号旁的栈桥": "鎮南 · 潮汐號旁的棧橋",
    "和妮娜商量怎么救亚瑟": "和妮娜商量怎麼救亞瑟",
    "按 E 和妮娜商量": "按 E 和妮娜商量",
    "亚瑟一个人去了旧码头。雷就是要把我们分开。": "亞瑟一個人去了舊碼頭。雷就是要把我們分開。",
    "那就别让他如愿。我把雷的人引到栈桥，你来开路。": "那就別讓他如願。我把雷的人引到棧橋，你來開路。",
    "走。把亚瑟带回来。": "走。把亞瑟帶回來。",
    "击退栈桥上的雷的手下": "擊退棧橋上的雷的手下",
    "杀到东码头货栈后门": "殺到東碼頭貨棧後門",
    "镇东南 · 东码头货栈后门": "鎮東南 · 東碼頭貨棧後門",
    "按 E 推开仓库后门": "按 E 推開倉庫後門",
    "仓库里传来对讲机的沙沙声。": "倉庫裡傳來對講機的沙沙聲。",
    "「约翰，妮娜。你们还是赶上了。」": "「約翰，妮娜。你們還是趕上了。」",
    "「亚瑟在我手上。想要他活着——明天潮水最高的时候，来旧码头找我。」": "「亞瑟在我手上。想要他活著——明天潮水最高的時候，來舊碼頭找我。」",
    "「他故意留亚瑟一命，是要把我们引进下一章。」": "「他故意留亞瑟一命，是要把我們引進下一章。」",
    "「那就去把他带回来。」": "「那就去把他帶回來。」",
    "你在黑潮商会金库里。": "你在黑潮商會金庫裡。",
    "打开地图（M）可以设置导航点。": "打開地圖（M）可以設定導航點。",
    "黑潮商会明晚办「潮汐拍卖夜」，金库就在拍卖行楼下。黑账本、雷的尾款、快艇钥匙，全在里面。": "黑潮商會明晚辦「潮汐拍賣夜」，金庫就在拍賣行樓下。黑賬本、雷的尾款、快艇鑰匙，全在裡面。",
    "按 Alt / 十字键下换人 · 用约翰、妮娜或亚瑟前往；雷靠近会被同伴追杀": "按 Alt / 十字鍵下換人 · 用約翰、妮娜或亞瑟前往；雷靠近會被同伴追殺",
    "按 Alt / 十字键下换成约翰、妮娜或亚瑟 · 控制雷靠近会被同伴追杀": "按 Alt / 十字鍵下換成約翰、妮娜或亞瑟 · 控制雷靠近會被同伴追殺",
    "肺癌，中期。毒气灼伤了他的肺。他命大，但以后不能再像从前那样拼命了。": "肺癌，中期。毒氣灼傷了他的肺。他命大，但以後不能再像從前那樣拚命了。",
    "「亚瑟·摩根：今晚潮水退的时候，旧码头见。只准你一个人来。——雷」": "「亞瑟·摩根：今晚潮水退的時候，舊碼頭見。只准你一個人來。——雷」",
    "屋裡空無一人。桌上壓著一張字條：「我的帳，我自己去算。——亞瑟」": "屋裡空無一人。桌上壓著一張字條：「我的帳，我自己去算。——亞瑟」",
    "雷捲走了尾款和快艇鑰匙。帳本上寫著——拍賣夜之後，他要去找亞瑟。": "雷捲走了尾款和快艇鑰匙。帳本上寫著——拍賣夜之後，他要去找亞瑟。",
    "新任务「大劫案：黑潮拍賣夜」 · 拍卖行门口按 E 混进拍卖夜": "新任務「大劫案：黑潮拍賣夜」 · 拍賣行門口按 E 混進拍賣夜",
    "今晚的货已经进了商会金库。你那份——老板说，留给你自己来拿。": "今晚的貨已經進了商會金庫。你那份——老闆說，留給你自己來拿。",
    "箱子裡的帳本寫著：尾款、假護照、快艇鑰匙，全在黑潮商會金庫。": "箱子裡的帳本寫著：尾款、假護照、快艇鑰匙，全在黑潮商會金庫。",
    "拍卖行门口 · 按 E 混进拍卖夜（随时可切换四位主角）": "拍賣行門口 · 按 E 混進拍賣夜（隨時可切換四位主角）",
    "新任务「病房」 · 换成约翰、妮娜或亚瑟，去医院看望亚瑟": "新任務「病房」 · 換成約翰、妮娜或亞瑟，去醫院看望亞瑟",
    "大厅已控制 · 左后方金库门前按 E，留在原地 3 秒": "大廳已控制 · 左後方金庫門前按 E，留在原地 3 秒",
    "信纸上有黑潮的印记。太明显了……像是故意要我们看见。": "信紙上有黑潮的印記。太明顯了……像是故意要我們看見。",
    "金庫裡還有黑潮幫的黑帳本。拿到它，就能斷掉雷的退路。": "金庫裡還有黑潮幫的黑帳本。拿到它，就能斷掉雷的退路。",
    "雷的人在旧栈桥后面设了卡。他们没打算让我们活着离开。": "雷的人在舊棧橋後面設了卡。他們沒打算讓我們活著離開。",
    "「我去了。别跟来。要是明天我还没回来——去找雷。」": "「我去了。別跟來。要是明天我還沒回來——去找雷。」",
    "东码头的货栈是他们的退路。拿下后门，就能逼雷出来。": "東碼頭的貨棧是他們的退路。拿下後門，就能逼雷出來。",
    "尾款、假护照、快艇钥匙……全锁在黑潮商会的金库里。": "尾款、假護照、快艇鑰匙……全鎖在黑潮商會的金庫裡。",
    "帳本已經在約翰手裡了。你們現在追我，是不是太晚了？": "帳本已經在約翰手裡了。你們現在追我，是不是太晚了？",
    "第三章之后 · 雷带着尾款赴约，黑潮帮约他今晚结账": "第三章之後 · 雷帶著尾款赴約，黑潮幫約他今晚結賬",
    "雷是同伴的敌人！控制约翰、妮娜或亚瑟才能推进任务。": "雷是同伴的敵人！控制約翰、妮娜或亞瑟才能推進任務。",
    "亚瑟在我手上。明天潮水最高的时候，来旧码头找我。": "亞瑟在我手上。明天潮水最高的時候，來舊碼頭找我。",
    "镇上 · 拍卖行门口 · 明晚就是「潮汐拍卖夜」": "鎮上 · 拍賣行門口 · 明晚就是「潮汐拍賣夜」",
    "新任务「逆潮」 · 约上妮娜，去旧码头找雷算账": "新任務「逆潮」 · 約上妮娜，去舊碼頭找雷算賬",
    "新任务「黑吃黑」 · 去东码头货栈找黑潮帮算账": "新任務「黑吃黑」 · 去東碼頭貨棧找黑潮幫算賬",
    "金库已打开 · 拿上黑账本、雷的尾款和快艇钥匙": "金庫已打開 · 拿上黑賬本、雷的尾款和快艇鑰匙",
    "钱和钥匙归我。账本在约翰手里——你们去找他要。": "錢和鑰匙歸我。賬本在約翰手裡——你們去找他要。",
    "雷的帳還沒算完。亞瑟還活著——第五章，舊碼頭。": "雷的帳還沒算完。亞瑟還活著——第五章，舊碼頭。",
    "雷！你拿了钱还敢回来？账本的事，老板很不高兴。": "雷！你拿了錢還敢回來？賬本的事，老闆很不高興。",
    "亞瑟還躺在醫院？正好。走之前，先把舊帳清掉。": "亞瑟還躺在醫院？正好。走之前，先把舊賬清掉。",
    "他故意把地点选在北岸，好让我们离亚瑟远一点。": "他故意把地點選在北岸，好讓我們離亞瑟遠一點。",
    "金庫打開了。黑帳本、尾款、快艇鑰匙都在裡面。": "金庫打開了。黑賬本、尾款、快艇鑰匙都在裡面。",
    "雷与同伴敌对：换成约翰、妮娜或亚瑟才能继续。": "雷與同伴敵對：換成約翰、妮娜或亞瑟才能繼續。",
    "（咳……）死不了。黑潮的金库，比我的肺要紧。": "（咳……）死不了。黑潮的金庫，比我的肺要緊。",
    "他还会回来。亚瑟在病房里，他不会放过亚瑟。": "他還會回來。亞瑟在病房裡，他不會放過亞瑟。",
    "新任务「收尾」 · 去东码头泊位拿雷的尾款": "新任務「收尾」 · 去東碼頭泊位拿雷的尾款",
    "账本在我们手里。黑潮的账，够他们喝一壶了。": "賬本在我們手裡。黑潮的賬，夠他們喝一壺了。",
    "镇上 · 约翰家门口 · 门缝里塞着一封信": "鎮上 · 約翰家門口 · 門縫裡塞著一封信",
    "雷，尾款帶來了。商會說，今晚得把帳清乾淨。": "雷，尾款帶來了。商會說，今晚得把帳清乾淨。",
    "亚瑟在雷手上。明天潮水最高时，旧码头见。": "亞瑟在雷手上。明天潮水最高時，舊碼頭見。",
    "仓库的铁门半开着。里面，亚瑟慢慢踱着步。": "倉庫的鐵門半開著。裡面，亞瑟慢慢踱著步。",
    "黑账本到手。雷的尾款也在这——一分不少。": "黑賬本到手。雷的尾款也在這——一分不少。",
    "把妮娜也带上。我给你们准备了一场葬礼。": "把妮娜也帶上。我給你們準備了一場葬禮。",
    "新任务「宣战」 · 去约翰家看看那封信": "新任務「宣戰」 · 去約翰家看看那封信",
    "货栈后门空着。柜台上的对讲机忽然响了。": "貨棧後門空著。櫃檯上的對講機忽然響了。",
    "限购一支：本次已购买过亚瑟专属兴奋剂。": "限購一支：本次已購買過亞瑟專屬興奮劑。",
    "雷。你迟到了。尾款就在箱子里，自己点。": "雷。你遲到了。尾款就在箱子裡，自己點。",
    "雷带着尾款和快艇钥匙，反咬了黑潮帮一口": "雷帶著尾款和快艇鑰匙，反咬了黑潮幫一口",
    "顺便说一句，你们金库的警铃，是我关的。": "順便說一句，你們金庫的警鈴，是我關的。",
    "（咳……）我坐轮椅进去。金库，交给我。": "（咳……）我坐輪椅進去。金庫，交給我。",
    "你把我们卖了，现在还想来抢我们的活？": "你把我們賣了，現在還想來搶我們的活？",
    "病房里 · 约翰、妮娜和亚瑟都在等你": "病房裡 · 約翰、妮娜和亞瑟都在等你",
    "雷跑了？尾款和快艇钥匙都被他带走了？": "雷跑了？尾款和快艇鑰匙都被他帶走了？",
    "亚瑟·摩根还活着。他知道的太多了。": "亞瑟·摩根還活著。他知道的太多了。",
    "切換成約翰或妮娜，回醫院查看黑帳本": "切換成約翰或妮娜，回醫院查看黑賬本",
    "尾款和鑰匙歸我。黑帳本，你們留著。": "尾款和鑰匙歸我。黑賬本，你們留著。",
    "按 E 拿取黑帳本、尾款與快艇鑰匙": "按 E 拿取黑賬本、尾款與快艇鑰匙",
    "镇南 · 旧码头 · 潮水正在退去": "鎮南 · 舊碼頭 · 潮水正在退去",
    "黑潮拍卖夜 · 大厅服务台前按 E": "黑潮拍賣夜 · 大廳服務台前按 E",
    "各位贵宾，今晚的最后一件拍品——": "各位貴賓，今晚的最後一件拍品——",
    "同伴发现了雷——他们直接开火了！": "同伴發現了雷——他們直接開火了！",
    "大厅已清空 · 从正门离开拍卖行": "大廳已清空 · 從正門離開拍賣行",
    "快艇钥匙也拿了。雷的退路，没了。": "快艇鑰匙也拿了。雷的退路，沒了。",
    "把帳本帶出去！別讓它落在雷手裡！": "把賬本帶出去！別讓它落在雷手裡！",
    "明晚拍卖夜，黑潮的人都会聚在这。": "明晚拍賣夜，黑潮的人都會聚在這。",
    "正门走不通了，往正门出口杀出去！": "正門走不通了，往正門出口殺出去！",
    "约上妮娜 · 回旧码头找雷的手下": "約上妮娜 · 回舊碼頭找雷的手下",
    "镇南 · 亚瑟家门口 · 门没锁": "鎮南 · 亞瑟家門口 · 門沒鎖",
    "亚瑟需要静养。别让他再碰枪了。": "亞瑟需要靜養。別讓他再碰槍了。",
    "他们想黑吃黑。那我就自己去拿。": "他們想黑吃黑。那我就自己去拿。",
    "北边 · 雷可能在这里留了线索": "北邊 · 雷可能在這裡留了線索",
    "医院门口 · 按 E 告诉他们": "醫院門口 · 按 E 告訴他們",
    "开始撬金库……留在原地 3 秒": "開始撬金庫……留在原地 3 秒",
    "打開地圖（M）可以設定導航點。": "打開地圖（M）可以設定導航點。",
    "拍卖夜，半个黑潮帮都在大厅里。": "拍賣夜，半個黑潮幫都在大廳裡。",
    "按 E 把雷的事告诉约翰和妮娜": "按 E 把雷的事告訴約翰和妮娜",
    "金库里的东西，我一个人搬得动。": "金庫裡的東西，我一個人搬得動。",
    "黑潮的规矩，是先交货、再付钱。": "黑潮的規矩，是先交貨、再付錢。",
    "东码头南边 · 快艇停在泊位": "東碼頭南邊 · 快艇停在泊位",
    "去東碼頭貨棧和黑潮幫帳房對質": "去東碼頭貨棧和黑潮幫帳房對質",
    "在离岛之前，还有一件事要办。": "在離島之前，還有一件事要辦。",
    "快艇、尾款、钥匙，一样不少。": "快艇、尾款、鑰匙，一樣不少。",
    "我走内场后门，把出口控制住。": "我走內場後門，把出口控制住。",
    "来得好。正好试试新到手的枪。": "來得好。正好試試新到手的槍。",
    "（咳……）你出卖了我们，雷。": "（咳……）你出賣了我們，雷。",
    "（咳……）让他来。我就在这。": "（咳……）讓他來。我就在這。",
    "「亚瑟，别等他们。——雷」": "「亞瑟，別等他們。——雷」",
    "先下车，医院门口有同伴在等": "先下車，醫院門口有同伴在等",
    "医院门口 · 按 E 进入": "醫院門口 · 按 E 進入",
    "想黑吃黑？那就看谁先倒下。": "想黑吃黑？那就看誰先倒下。",
    "把钥匙放下。那是我的东西。": "把鑰匙放下。那是我的東西。",
    "拿取黑帳本、尾款與快艇鑰匙": "拿取黑賬本、尾款與快艇鑰匙",
    "旧码头空无一人，只有潮声。": "舊碼頭空無一人，只有潮聲。",
    "空的。但地上有新鲜的车辙。": "空的。但地上有新鮮的車轍。",
    "约翰家门口 · 门缝里的信": "約翰家門口 · 門縫裡的信",
    "那就趁拍卖夜，把金库搬空。": "那就趁拍賣夜，把金庫搬空。",
    "门没锁。桌上压着一张字条。": "門沒鎖。桌上壓著一張字條。",
    "雷的狗腿子。一个都别放跑。": "雷的狗腿子。一個都別放跑。",
    "先下车，货栈后门就在前面": "先下車，貨棧後門就在前面",
    "按 E 和黑潮幫帳房對質": "按 E 和黑潮幫帳房對質",
    "按 E 带赃物离开拍卖行": "按 E 帶贓物離開拍賣行",
    "按 E 进入南洋克顿医院": "按 E 進入南洋克頓醫院",
    "约翰。你比我猜的来得快。": "約翰。你比我猜的來得快。",
    "货栈后门 · 对讲机在响": "貨棧後門 · 對講機在響",
    "……他刚才还在金库里。": "……他剛才還在金庫裡。",
    "亚瑟家门口 · 门没锁": "亞瑟家門口 · 門沒鎖",
    "先下车，快艇停在泊位边": "先下車，快艇停在泊位邊",
    "把雷的事告诉约翰和妮娜": "把雷的事告訴約翰和妮娜",
    "按 E 等天黑的拍卖夜": "按 E 等天黑的拍賣夜",
    "警卫！小心二楼和两侧！": "警衛！小心二樓和兩側！",
    "雷。你还敢出现在这里。": "雷。你還敢出現在這裡。",
    "雷带着人从侧门退走了。": "雷帶著人從側門退走了。",
    "黑潮援兵冲进金库大厅！": "黑潮援兵衝進金庫大廳！",
    "（咳……）我坐轮椅去。": "（咳……）我坐輪椅去。",
    "……所以这是要灭口。": "……所以這是要滅口。",
    "你有本事就自己来拿。": "你有本事就自己來拿。",
    "先下车，医院门口有人": "先下車，醫院門口有人",
    "就是现在。控制大厅。": "就是現在。控制大廳。",
    "按 E 与陈医生交谈": "按 E 與陳醫生交談",
    "推进到东码头货栈后门": "推進到東碼頭貨棧後門",
    "泊位边的木箱被撬开了": "泊位邊的木箱被撬開了",
    "第四章完成 · 逆潮": "第四章完成 · 逆潮",
    "……明天。旧码头。": "……明天。舊碼頭。",
    "兴奋剂效果结束了。": "興奮劑效果結束了。",
    "去东码头泊位收尾款": "去東碼頭泊位收尾款",
    "回镇上去，亚瑟家。": "回鎮上去，亞瑟家。",
    "大厅警卫冲上来了！": "大廳警衛衝上來了！",
    "按 E 与妮娜交谈": "按 E 與妮娜交談",
    "按 E 搜查旧货仓": "按 E 搜查舊貨倉",
    "按 E 检查尾款箱": "按 E 檢查尾款箱",
    "按 E 触发对讲机": "按 E 觸發對講機",
    "旧码头 · 栈桥边": "舊碼頭 · 棧橋邊",
    "旧码头。现在就走。": "舊碼頭。現在就走。",
    "查看亚瑟留下的字条": "查看亞瑟留下的字條",
    "雷！把亚瑟交出来！": "雷！把亞瑟交出來！",
    "一起进，一起出。": "一起進，一起出。",
    "他要对亚瑟下手。": "他要對亞瑟下手。",
    "先找到亚瑟再说。": "先找到亞瑟再說。",
    "击退旧码头的枪手": "擊退舊碼頭的槍手",
    "去北岸旧货仓搜查": "去北岸舊貨倉搜查",
    "去黑潮拍卖行踩点": "去黑潮拍賣行踩點",
    "同伴们收起了枪。": "同伴們收起了槍。",
    "回医院找约翰他们": "回醫院找約翰他們",
    "把雷的事告诉同伴": "把雷的事告訴同伴",
    "按 E 查看字条": "按 E 查看字條",
    "旧货仓里空无一人": "舊貨倉裡空無一人",
    "谁也别单独行动。": "誰也別單獨行動。",
    "进入南洋克顿医院": "進入南洋克頓醫院",
    "那就一路打过去。": "那就一路打過去。",
    "门在身后关上了。": "門在身後關上了。",
    "雷的帳還沒算完。": "雷的帳還沒算完。",
    "黑潮幫的帳房先生": "黑潮幫的帳房先生",
    "东码头货栈后门": "東碼頭貨棧後門",
    "先下车再靠近。": "先下車再靠近。",
    "别怪我。动手！": "別怪我。動手！",
    "去医院看望亚瑟": "去醫院看望亞瑟",
    "去南泊位搬快艇": "去南泊位搬快艇",
    "搜查北岸旧货仓": "搜查北岸舊貨倉",
    "这个老混蛋……": "這個老混蛋……",
    "与陈医生交谈": "與陳醫生交談",
    "他不能出院。": "他不能出院。",
    "击退黑潮追兵": "擊退黑潮追兵",
    "别让他跑了。": "別讓他跑了。",
    "去东码头货栈": "去東碼頭貨棧",
    "带着赃物离开": "帶著贓物離開",
    "按 E 读信": "按 E 讀信",
    "金库打开了！": "金庫打開了！",
    "与妮娜会合": "與妮娜會合",
    "东码头泊位": "東碼頭泊位",
    "亚瑟？……": "亞瑟？……",
    "北岸旧货仓": "北岸舊貨倉",
    "拍卖行正门": "拍賣行正門",
    "搜查旧货仓": "搜查舊貨倉",
    "杀出拍卖行": "殺出拍賣行",
    "检查尾款箱": "檢查尾款箱",
    "赶去亚瑟家": "趕去亞瑟家",
    "黑潮拍卖行": "黑潮拍賣行",
    "做掉他！": "做掉他！",
    "去旧码头": "去舊碼頭",
    "去约翰家": "去約翰家",
    "拍卖大厅": "拍賣大廳",
    "搬空金库": "搬空金庫",
    "撬开金库": "撬開金庫",
    "约翰的家": "約翰的家",
    "读那封信": "讀那封信",
    "进入医院": "進入醫院",
    "逼雷现身": "逼雷現身",
    "金库大门": "金庫大門",
    "金库赃物": "金庫贓物",
    "黑潮管事": "黑潮管事",
    "南泊位": "南泊位",
    "拍卖师": "拍賣師",
    "旧码头": "舊碼頭",
    "空的。": "空的。",
    "雷呢？": "雷呢？",
    "字条": "字條",
    "读信": "讀信",
    "信": "信",
    "手柄：左摇杆移动，右摇杆视角，RT 开枪，A 上下车，X 跳跃，LB 奔跑，RB 死亡之眼，十字键下开切换轮盘（左右选人、松开即换），十字键左右直接换人。开枪、撞击、受击时手柄会震动。四位主角：约翰·摩根、雷·卡斯蒂略、妮娜·哈洛、亚瑟·摩根。": "手柄：左搖桿移動，右搖桿視角，RT 開槍，A 上下車，X 跳躍，LB 奔跑，RB 死亡之眼，十字鍵下開切換輪盤（左右選人、鬆開即換），十字鍵左右直接換人。開槍、撞擊、受擊時手柄會震動。四位主角：約翰·摩根、雷·卡斯蒂略、妮娜·哈洛、亞瑟·摩根。",
    "死亡之眼：开启后自动标记敌人，按开枪键自动瞄准标记射击；约翰可定身，亚瑟因肺癌削弱，与妮娜、雷相同": "死亡之眼：開啟後自動標記敵人，按開槍鍵自動瞄準標記射擊；約翰可定身，亞瑟因肺癌削弱，與妮娜、雷相同",
    "第六章": "第六章",
  };
  var CH4_E = {
    "第四章 · 逆潮": "CHAPTER 4 · AGAINST THE TIDE",
    "第四章 · 南洋克顿": "CHAPTER 4 · NANYANG CROYDON",
    "第四章「逆潮」开始 · 收尾": "Chapter 4 \"Against the Tide\" begins · Loose Ends",
    "第四章完成 · 亚瑟还活着": "Chapter 4 complete · Arthur is alive",
    "雷的账还没算完。亚瑟还活着——第五章，旧码头。": "Ray's debt is not settled yet. Arthur is alive — Chapter 5, the old dock.",
    "第四章未完成。": "Chapter 4 is unfinished.",
    "继续 · 第四章": "CONTINUE · CHAPTER 4",
    "逆潮 · 已解锁": "Against the Tide · Unlocked",
    "开始第四章": "Start Chapter 4",
    "第 四 章 完 成": "CHAPTER FOUR COMPLETE",
    "逆 潮": "AGAINST THE TIDE",
    "AGAINST THE TIDE · 潮水将至": "AGAINST THE TIDE · THE TIDE IS COMING",
    "第 二 天 · 夜": "THE NEXT NIGHT",
    "全篇共六章。第四章「逆潮」：雷黑吃黑捲走尾款，医院里的亚瑟醒来，四人各怀目的地闯进黑潮拍卖夜；约翰与妮娜追到栈桥，亚瑟只身赴约。": "Six chapters in total. Chapter 4 \"Against the Tide\": Ray double-crosses the syndicate and takes the payment; Arthur wakes in hospital; four people with different agendas walk into the Black Tide auction night; John and Nina reach the pier while Arthur goes to the meeting alone.",
    "<b>六 章</b>序章「结案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰烬」、第四章「逆潮」已开放。<br>第四章：收尾、病房、大劫案：黑潮拍卖夜、黑吃黑、宣战、逆潮 —— 雷黑吃黑，亚瑟隻身赴约。": "<b>SIX CHAPTERS</b>Prologue \"Case Closed\", Chapter 1 \"The Sinking\", Chapter 2 \"Below the Tide\", Chapter 3 \"Ashes\", and Chapter 4 \"Against the Tide\" are open.<br>Chapter 4: Loose Ends, The Ward, The Black Tide Auction, Double Cross, Declaration of War, and Against the Tide — Ray turns on the syndicate; Arthur goes to the meeting alone.",
    "WASD 移动 · Shift 跑 · 空格 跳 · 左键 开枪 · E 互动/上下车 · R 换弹 · <b>F</b> 切换武器 · <b>G</b> 收起/拔出 · <b>V</b> 死亡之眼 · 滚轮 换枪 · 按住 <b>Alt</b>/<b>Q</b> 切换主角 · <b>Tab</b> 快切 · <b>M</b> 地图 · Esc 暂停": "WASD Move · Shift Sprint · Space Jump · LMB Shoot · E Interact / Vehicle · R Reload · <b>F</b> Switch Weapon · <b>G</b> Holster / Draw · <b>V</b> Dead Eye · Wheel Cycle Guns · Hold <b>Alt</b>/<b>Q</b> Switch Hero · <b>Tab</b> Quick Switch · <b>M</b> Map · Esc Pause",
    "死亡之眼（慢时间并自动标记敌人，开枪键自动瞄准射击；消耗生命值下方的橙色条）": "Dead Eye (slows time, marks enemies automatically, fire button shoots marked targets; drains the orange bar below health)",
    "手柄：左摇杆移动，右摇杆视角，RT 开枪，RB 死亡之眼，A 上下车，X 跳跃，LB 奔跑，十字键下开切换轮盘（左右选人、松开即换），十字键左右直接换人。开枪、撞击、受击时手柄会震动。四位主角：约翰·摩根、雷·卡斯蒂略、妮娜·哈洛、亚瑟·摩根。": "Gamepad: left stick moves, right stick looks, RT fires, RB activates Dead Eye, A enters and exits vehicles, X jumps, LB sprints, D-pad down opens the character wheel (left/right picks, release to switch), D-pad left/right switches directly. The pad rumbles when you fire, crash or take hits. Four protagonists: John Morgan, Ray Castillo, Nina Harlow, Arthur Morgan.",
    "死亡之眼": "Dead Eye",
    "体力": "Stamina",
    "生命": "Health",
    "护甲": "Armor",
    "体力条": "Stamina",
    "医院": "Hospital",
    "南洋克顿医院": "Nanyang Croydon Hospital",
    "北城 · 医药用品 · 可进入": "North City · Medical supplies · Enterable",
    "海风便利店": "Sea Breeze Store",
    "镇南 · 24H 便利店": "South Town · 24H Store",
    "黑潮商会 · 拍卖夜": "Black Tide Syndicate · Auction Night",
    "黑潮商会": "Black Tide Syndicate",
    "黑潮帮": "Black Tide",
    "医药用品 · 补药与兴奋剂": "Medical Supplies · Tonics & Stimulants",
    "医药用品": "Medical Supplies",
    "神奇补药": "Miracle Tonic",
    "立即将生命、体力、死亡之眼与护甲全部回满，并解除力竭。": "Instantly restores Health, Stamina, Dead Eye and Armor to full, and clears exhaustion.",
    "普通小补药": "Small Tonic",
    "随机把生命、体力、死亡之眼或护甲中的一项回满。": "Randomly restores one of Health, Stamina, Dead Eye or Armor to full.",
    "普通兴奋剂": "Standard Stimulant",
    "所有数值回到最强状态并解除力竭；20 秒内受到的伤害降低 30%。": "Restores every stat to its peak and clears exhaustion; reduces damage taken by 30% for 20 seconds.",
    "亚瑟专属兴奋剂": "Arthur-Only Stimulant",
    "仅亚瑟可购买。所有数值回满并解除力竭；30 秒内伤害降低 45%、死亡之眼消耗减半、移动加快。": "Arthur only. Restores every stat and clears exhaustion; for 30 seconds damage taken is reduced by 45%, Dead Eye drains half as fast, and movement is faster.",
    "仅亚瑟": "Arthur only",
    "限购一支": "One per visit",
    "购买": "Buy",
    "钱不够，{0}要 ${1}。": "Not enough money — {0} costs ${1}.",
    "已购买并使用：{0}": "Purchased and used: {0}",
    "只有亚瑟本人可以购买这支专属兴奋剂。": "Only Arthur can buy this stimulant.",
    "神奇补药下肚 · 生命、体力、死亡之眼与护甲全部回满": "Miracle tonic taken · Health, Stamina, Dead Eye and Armor restored",
    "普通小补药起效 · {0}回满": "Small tonic works · {0} restored",
    "普通兴奋剂起效 · 全部数值回到最强状态（20 秒减伤）": "Standard stimulant works · all stats at peak (20s damage reduction)",
    "亚瑟专属兴奋剂起效 · 全部数值回满 · 30 秒强效增益": "Arthur's stimulant works · all stats restored · 30s strong buff",
    "按 E 购买医药用品（神奇补药 / 小补药 / 兴奋剂）": "Press E to buy medical supplies (Miracle Tonic / Small Tonic / Stimulant)",
    "按 E 购买神奇补药等医药用品": "Press E to buy Miracle Tonics and other medical supplies",
    "按 E 与陈医生交谈（病房）": "Press E to talk to Dr. Chen (ward)",
    "病房里很安静。陈医生正在查看亚瑟的病历。": "The ward is quiet. Dr. Chen is checking Arthur's chart.",
    "陈医生": "Dr. Chen",
    "亚瑟·摩根": "Arthur Morgan",
    "约翰·摩根": "John Morgan",
    "妮娜·哈洛": "Nina Harlow",
    "雷·卡斯蒂略": "Ray Castillo",
    "阿泰": "Ah Tai",
    "黑潮帮接头人 阿泰": "Black Tide contact, Ah Tai",
    "雷的账还没算完。": "Ray's debt is not settled yet.",
    "力竭！接下来 4 分钟内无法奔跑，先休息一下。": "Exhausted! You cannot sprint for the next 4 minutes. Rest first.",
    "力竭中 · 还需 {0} 秒才能继续奔跑": "Exhausted · {0}s until you can sprint again",
    "休息够了，可以继续奔跑。": "Rested enough. You can sprint again.",
    "先下车再使用死亡之眼。": "Get out of the vehicle before using Dead Eye.",
    "死亡之眼已耗尽，吃补药或兴奋剂可以恢复。": "Dead Eye is empty. Tonics or stimulants can restore it.",
    "死亡之眼 · 慢时间启动 · 按左键 / RT 自动射击标记目标": "Dead Eye · time slowed · press Fire to shoot marked targets",
    "死亡之眼 · 开启（约 5 秒）": "Dead Eye · active (about 5 seconds)",
    "没有可标记的敌人。": "No enemies to mark.",
    "死亡之眼：没有可射击的目标。": "Dead Eye: no targets to shoot.",
    "死亡之眼：先拔出枪。": "Dead Eye: draw a gun first.",
    "死亡之眼：没有弹药。": "Dead Eye: out of ammo.",
    "死亡之眼 · 约翰的标记会定住敌人 3 秒": "Dead Eye · John's mark roots enemies for 3 seconds",
    "死亡之眼 · 亚瑟肺癌削弱：不再定身，与其他同伴相同": "Dead Eye · Arthur's lung cancer weakens it: no rooting, same as the other allies",
    "使命完成": "Mission Complete",
    "任务完成：{0}  +${1}": "Mission complete: {0}  +${1}",
    "新任务": "New Mission",
    "剩余敌人 {0} 名": "{0} enemies remaining",
    "按 E 下车迎战": "Press E to get out and fight",
    "先下车": "Get out first",
    "同伴发现了雷——开火追杀！": "Your allies spotted Ray — opening fire!",
    "操作雷时不能接同伴的任务点——切回同伴再继续。": "You cannot use an ally mission point as Ray — switch back to an ally.",
    "雷负伤从后门逃走了。": "Ray escapes through the back door, wounded.",
    "雷从后门潜进拍卖夜——目标：金库里的尾款。": "Ray slips in through the back door — target: his payment in the vault.",
    "切换成约翰或妮娜再继续。": "Switch to John or Nina to continue.",
    "切换成同伴后，雷会以敌人的身份出现。": "Switch to an ally and Ray appears as an enemy.",
    "雷·卡斯蒂略，你还敢来医院？": "Ray Castillo, you dare show your face here?",
    "叛徒，站住。": "Traitor. Stop right there.",
    "雷……你走不了了。": "Ray... you are not walking away.",
    "被同伴击毙的。": "Shot by your former allies.",
    "金库已打开。": "The vault is open.",
    "金库打开了。黑账本、尾款、快艇钥匙都在里面。": "The vault is open. The black ledger, the payment and the speedboat keys are all inside.",
    "正在撬金库 …… {0} 秒（待在原地别走开）": "Cracking the vault... {0}s (stay right here)",
    "撬锁中断：你离开了金库门。": "Lockpicking interrupted: you left the vault door.",
    "按 E 离开": "Press E to leave",
    "按 E 离开拍卖行": "Press E to leave the auction house",
    "离开：{0}": "Leaving: {0}",
    "进入：{0}": "Entering: {0}",
    "黑潮帮的账房先生": "Black Tide bookkeeper",
    "黑潮帮枪手": "Black Tide gunman",
    "雷的枪手": "Ray's gunman",
    "收尾": "Loose Ends",
    "病房": "The Ward",
    "大劫案：黑潮拍卖夜": "The Black Tide Auction",
    "黑吃黑": "Double Cross",
    "宣战": "Declaration of War",
    "逆潮": "Against the Tide",
    "新任务「收尾」 · 雷去黑潮帮的秘密码头收尾款": "New mission \"Loose Ends\" · Ray goes to the Black Tide's secret dock to collect his payment",
    "新任务「病房」 · 亚瑟醒了，去北城医院看看他": "New mission \"The Ward\" · Arthur is awake; visit him at the north hospital",
    "新任务「大劫案：黑潮拍卖夜」 · 混进拍卖夜，撬开黑潮商会金库": "New mission \"The Black Tide Auction\" · Infiltrate auction night and crack the Black Tide vault",
    "新任务「黑吃黑」 · 雷卷走尾款，黑潮帮不会善罢甘休": "New mission \"Double Cross\" · Ray takes the payment; the Black Tide will not let it go",
    "新任务「宣战」 · 雷把约翰和妮娜引开，点名要亚瑟一个人去": "New mission \"Declaration of War\" · Ray lures John and Nina away and summons Arthur alone",
    "新任务「逆潮」 · 约翰和妮娜杀向旧码头，把亚瑟带回来": "New mission \"Against the Tide\" · John and Nina fight to the old dock to bring Arthur back",
    "去镇南旧码头找黑潮帮接头人": "Meet the Black Tide contact at the old south dock",
    "镇南 · 东码头货栈后方的秘密泊位": "South Town · Secret berth behind the east dock warehouse",
    "和黑潮帮接头人说话": "Talk to the Black Tide contact",
    "按 E 和黑潮帮接头人说话": "Press E to talk to the Black Tide contact",
    "击退黑潮帮的灭口枪手": "Fight off the Black Tide hitmen",
    "搜刮接头人的箱子": "Search the contact's crate",
    "按 E 搜刮木箱": "Press E to search the crate",
    "雷，尾款带来了。商会说，今晚得把账清干净。": "Ray. You brought the balance. The syndicate says tonight we clean the books.",
    "钱呢？": "Where is the money?",
    "在商会金库。假护照、快艇钥匙，还有你的尾款，全锁在一起。": "In the syndicate vault. Fake passports, speedboat keys, your balance — all locked together.",
    "不过……老板说，死人不用拿钱。": "Except... the boss says dead men do not need to get paid.",
    "黑潮帮想灭口！": "The Black Tide is silencing me!",
    "箱子里的账本写着：尾款、假护照、快艇钥匙，全在黑潮商会金库。": "The ledger in the crate reads: balance, fake passports and speedboat keys are all in the Black Tide vault.",
    "拍卖夜开库。想要，就自己来拿。": "The vault opens on auction night. Come and take it yourself.",
    "去南洋克顿医院探望亚瑟": "Visit Arthur at Nanyang Croydon Hospital",
    "北城东侧 · 跟着蓝色导航光柱走": "East North City · Follow the blue navigation beam",
    "进医院病房，和陈医生、亚瑟谈谈": "Enter the ward and talk to Dr. Chen and Arthur",
    "医院内 · 柜台右侧的病房": "Inside the hospital · Ward to the right of reception",
    "按 E 和陈医生、亚瑟交谈": "Press E to talk to Dr. Chen and Arthur",
    "他醒了。但肺里的伤没有好，别让他太激动。": "He is awake. But the damage in his lungs has not healed. Do not excite him.",
    "雷……拿走了尾款？": "Ray... took the payment?",
    "他还会回来拿快艇钥匙和假护照。拍卖夜，商会金库会开。": "He will come back for the speedboat keys and passports. On auction night, the vault opens.",
    "金库里还有黑潮帮的黑账本。拿到它，就能断掉雷的退路。": "The vault also holds the Black Tide black ledger. With it, we can cut off Ray's escape.",
    "今晚动手。三个人，够了吗？": "We move tonight. Three enough?",
    "四个人。我的命还撑得住。": "Four. I can still hold my own.",
    "……好。拍卖行门口见。": "...Fine. Meet at the auction house.",
    "去潮汐拍卖行，混进黑潮拍卖夜": "Go to the Tide Auction House and infiltrate the Black Tide auction night",
    "镇北 · 潮汐拍卖行门口 · 按 E 入场": "North Town · Tide Auction House entrance · Press E to enter",
    "按 E 混入黑潮拍卖夜": "Press E to enter the Black Tide auction night",
    "控制拍卖大厅": "Secure the auction hall",
    "走到大厅中央的服务台，按 E 控制全场": "Go to the service desk in the hall and press E to take control",
    "按 E 控制拍卖大厅": "Press E to secure the auction hall",
    "派对结束了，诸位。把值钱的东西都留在原地。": "Party is over, everyone. Leave everything valuable where it is.",
    "是约翰那伙人！叫守卫！": "It's John's crew! Guards!",
    "雷也来了！他从后门进去了！": "Ray is here too! He went in through the back door!",
    "各自拿各自的那份。别挡路。": "Everyone takes their own share. Stay out of my way.",
    "清理大厅守卫": "Clear the hall guards",
    "撬开黑潮商会金库": "Crack the Black Tide Syndicate vault",
    "走到大厅左后方的金库门前，按 E 撬锁并留在原地": "Go to the vault door at the back-left of the hall, press E to crack it, and stay put",
    "按 E 撬开金库（留在原地 3 秒）": "Press E to crack the vault (stay put for 3s)",
    "拿取黑账本、尾款与快艇钥匙": "Take the black ledger, payment and speedboat keys",
    "金库门口 · 按下 E 拿东西": "At the vault door · Press E to take everything",
    "按 E 拿取黑账本、尾款与快艇钥匙": "Press E to take the black ledger, payment and speedboat keys",
    "东西到手。黑潮帮的援兵也到了——三方混战，杀出去！": "Got it. Black Tide reinforcements are here too — three-way firefight! Fight your way out!",
    "把账本带出去！别让它落在雷手里！": "Get the ledger out! Do not let Ray take it!",
    "尾款和钥匙归我。黑账本，你们留着。": "The payment and keys are mine. You can keep the ledger.",
    "杀出重围": "Fight your way out",
    "带着东西离开拍卖行": "Leave the auction house with what you came for",
    "走到大门前按 E 离开": "Go to the front door and press E to leave",
    "去东码头货栈和黑潮帮账房对质": "Confront the Black Tide bookkeeper at the east dock warehouse",
    "镇东南 · 东码头货栈门口": "Southeast Town · East Dock Warehouse entrance",
    "按 E 和黑潮帮账房对质": "Press E to confront the Black Tide bookkeeper",
    "雷！尾款和快艇钥匙是商会的！你敢黑吃黑？": "Ray! The payment and speedboat keys belong to the syndicate! You dare double-cross us?",
    "账本已经在约翰手里了。你们现在追我，是不是太晚了？": "John already has the ledger. Isn't it a little late to chase me?",
    "给我开枪！把尾款带回去！": "Open fire! Bring the payment back!",
    "击退黑潮帮追兵": "Fight off the Black Tide pursuers",
    "把尾款搬上快艇": "Load the payment onto the speedboat",
    "镇南旧泊位 · 码头尽头": "Old South Berth · End of the dock",
    "按 E 把尾款和钥匙搬上快艇": "Press E to load the payment and keys onto the speedboat",
    "尾款、钥匙，都在我手上。": "The payment and keys are in my hands.",
    "亚瑟还躺在医院？正好。走之前，先把旧账清掉。": "Arthur is still in the hospital? Perfect. I'll settle an old debt before I leave.",
    "切换成约翰或妮娜，回医院查看黑账本": "Switch to John or Nina and return to the hospital to read the black ledger",
    "按 1 2 3 4 或 Tab 切换主角 · 雷靠近同伴会被攻击": "Press 1 2 3 4 or Tab to switch heroes · Ray is attacked near his former allies",
    "雷卷走了尾款和快艇钥匙。账本上写着——拍卖夜之后，他要去找亚瑟。": "Ray took the payment and speedboat keys. The ledger says that after auction night, he is going after Arthur.",
    "他还没离岛。他想先解决亚瑟。": "He has not left the island. He wants to settle Arthur first.",
    "那就别等他动手。": "Then we do not wait for him to make the first move.",
    "在医院门口和妮娜商量": "Talk with Nina outside the hospital",
    "按 E 和妮娜商量对策": "Press E to plan with Nina",
    "去约翰家门口，看看雷留下了什么": "Go to John's doorstep and see what Ray left behind",
    "镇南 · 约翰家门口": "South Town · John's doorstep",
    "按 E 查看门口的信封": "Press E to check the envelope at the door",
    "妮娜拾起门缝里的信封：一张旧码头夜景照片，背面写着——「明晚潮水最高，亚瑟一个人来。约翰，你去北岸货仓就知道我有没有说真话。」": "Nina picks up the envelope: an old photo of the dock at night. On the back: \"Tomorrow night, high tide. Arthur comes alone. John, check the north warehouse and see if I'm lying.\"",
    "他把我们支开。亚瑟有危险。": "He's splitting us up. Arthur is in danger.",
    "先去北岸货仓看看。如果雷真的在那里，亚瑟那边也许还来得及。": "Check the north warehouse first. If Ray really is there, we may still make it to Arthur in time.",
    "去北岸旧货仓搜查雷的踪迹": "Search the old north warehouse for Ray's trail",
    "北城西侧 · 空置货仓": "West North City · Abandoned warehouse",
    "按 E 搜查空的交货点": "Press E to search the empty drop point",
    "空箱子，窃听器还在闪。这里没有人。": "Empty crates, and a bug still blinking. No one here.",
    "对讲机里传来雷的声音：「约翰，妮娜。你们来晚了。」": "Ray's voice crackles from a radio: \"John. Nina. You're late.\"",
    "「今晚我要见的是亚瑟。你们，别碍事。」": "\"Tonight I'm meeting Arthur. Stay out of it.\"",
    "回亚瑟家看看": "Check Arthur's home",
    "克顿镇南排 · 亚瑟家门口": "South row, Croydon Town · Arthur's doorstep",
    "按 E 走进亚瑟家": "Press E to enter Arthur's home",
    "屋里空无一人。桌上压着一张字条：「我的账，我自己去算。——亚瑟」": "The house is empty. A note on the table reads: \"My debt. My business. — Arthur\"",
    "这个老傻瓜。": "That stubborn old fool.",
    "赶往镇南旧码头": "Race to the old south dock",
    "镇南 · 旧码头仓库外": "South Town · Outside the old dock warehouse",
    "夜色沉沉。亚瑟一个人走进旧码头仓库。": "Night settles in. Arthur walks alone into the old dock warehouse.",
    "门，在身后关上了。": "The door shuts behind him.",
    "去镇南栈桥和妮娜会合": "Meet Nina at the old south pier",
    "镇南 · 潮汐号旁的栈桥": "South Town · Pier by the Tide Vessel",
    "和妮娜商量怎么救亚瑟": "Plan Arthur's rescue with Nina",
    "按 E 和妮娜商量": "Press E to plan with Nina",
    "亚瑟一个人去了旧码头。雷就是要把我们分开。": "Arthur went to the old dock alone. Ray wanted to split us up.",
    "那就别让他如愿。我把雷的人引到栈桥，你来开路。": "Then let's deny him that. I'll draw Ray's men to the pier — you clear the way.",
    "走。把亚瑟带回来。": "Move. We're bringing Arthur home.",
    "击退栈桥上的雷的手下": "Fight off Ray's men on the pier",
    "杀到东码头货栈后门": "Push through to the rear of the east dock warehouse",
    "镇东南 · 东码头货栈后门": "Southeast Town · Rear door of the east dock warehouse",
    "按 E 推开仓库后门": "Press E to push open the rear warehouse door",
    "仓库里传来对讲机的沙沙声。": "Static hisses from a radio inside the warehouse.",
    "「约翰，妮娜。你们还是赶上了。」": "\"John. Nina. You made it after all.\"",
    "「亚瑟在我手上。想要他活着——明天潮水最高的时候，来旧码头找我。」": "\"Arthur is mine. If you want him alive — come to the old dock when the tide peaks tomorrow.\"",
    "「他故意留亚瑟一命，是要把我们引进下一章。」": "\"He kept Arthur alive on purpose — to pull us into the next chapter.\"",
    "「那就去把他带回来。」": "\"Then we go and bring him back.\"",
    "你在黑潮商会金库里。": "You are inside the Black Tide Syndicate vault.",
    "打开地图（M）可以设置导航点。": "Open the map (M) to set a navigation point.",
    "黑潮商会明晚办「潮汐拍卖夜」，金库就在拍卖行楼下。黑账本、雷的尾款、快艇钥匙，全在里面。": "The Black Tide Syndicate is holding its \"Tidal Auction Night\" tomorrow. The vault is right below the auction house. The black ledger, Ray's final payment and the speedboat key are all inside.",
    "按 Alt / 十字键下换人 · 用约翰、妮娜或亚瑟前往；雷靠近会被同伴追杀": "Alt / D-pad Down to switch · Go as John, Nina or Arthur; the others will hunt Ray if he comes near",
    "按 Alt / 十字键下换成约翰、妮娜或亚瑟 · 控制雷靠近会被同伴追杀": "Alt / D-pad Down to switch to John, Nina or Arthur · If you control Ray and get close, the others will hunt you",
    "肺癌，中期。毒气灼伤了他的肺。他命大，但以后不能再像从前那样拼命了。": "Lung cancer, stage two. The gas burned his lungs. He was lucky to survive, but he can never push himself like he used to.",
    "「亚瑟·摩根：今晚潮水退的时候，旧码头见。只准你一个人来。——雷」": "\"Arthur Morgan: When the tide goes out tonight, meet me at the old dock. Come alone. — Ray\"",
    "屋裡空無一人。桌上壓著一張字條：「我的帳，我自己去算。——亞瑟」": "The house is empty. A note is weighted down on the table: \"My debt is mine to settle. — Arthur\"",
    "雷捲走了尾款和快艇鑰匙。帳本上寫著——拍賣夜之後，他要去找亞瑟。": "Ray took the final payment and the speedboat key. The ledger says he's going after Arthur after the auction night.",
    "新任务「大劫案：黑潮拍賣夜」 · 拍卖行门口按 E 混进拍卖夜": "New mission \"The Big Heist: Black Tide Auction Night\" · Press E at the auction house entrance to slip in",
    "今晚的货已经进了商会金库。你那份——老板说，留给你自己来拿。": "Tonight's goods are already in the syndicate vault. Your cut — the boss says you can come get it yourself.",
    "箱子裡的帳本寫著：尾款、假護照、快艇鑰匙，全在黑潮商會金庫。": "The ledger in the crate reads: final payment, forged passports and speedboat key, all in the Black Tide Syndicate vault.",
    "拍卖行门口 · 按 E 混进拍卖夜（随时可切换四位主角）": "Auction house entrance · Press E to slip into auction night (switch freely between all four)",
    "新任务「病房」 · 换成约翰、妮娜或亚瑟，去医院看望亚瑟": "New mission \"The Ward\" · Switch to John, Nina or Arthur and visit Arthur at the hospital",
    "大厅已控制 · 左后方金库门前按 E，留在原地 3 秒": "Lobby secured · Press E at the vault door in the back left, then stay put for 3 seconds",
    "信纸上有黑潮的印记。太明显了……像是故意要我们看见。": "The letter bears the Black Tide mark. Almost too obvious... as if they wanted us to see it.",
    "金庫裡還有黑潮幫的黑帳本。拿到它，就能斷掉雷的退路。": "The black ledger is still in the vault. Take it and Ray has no way out.",
    "雷的人在旧栈桥后面设了卡。他们没打算让我们活着离开。": "Ray's men have set up a roadblock behind the old pier. They don't intend to let us leave alive.",
    "「我去了。别跟来。要是明天我还没回来——去找雷。」": "\"I've gone. Don't follow. If I'm not back by tomorrow — find Ray.\"",
    "东码头的货栈是他们的退路。拿下后门，就能逼雷出来。": "The East Dock warehouse is their way out. Take the back door and Ray will be forced into the open.",
    "尾款、假护照、快艇钥匙……全锁在黑潮商会的金库里。": "Final payment, forged passports, speedboat key... all locked in the Black Tide Syndicate vault.",
    "帳本已經在約翰手裡了。你們現在追我，是不是太晚了？": "John already has the ledger. Aren't you a little late chasing me now?",
    "第三章之后 · 雷带着尾款赴约，黑潮帮约他今晚结账": "After Chapter 3 · Ray takes the payment to the meet; Black Tide wants him to settle up tonight",
    "雷是同伴的敌人！控制约翰、妮娜或亚瑟才能推进任务。": "Ray is the others' enemy! Control John, Nina or Arthur to advance the mission.",
    "亚瑟在我手上。明天潮水最高的时候，来旧码头找我。": "I have Arthur. Come find me at the old dock tomorrow at high tide.",
    "镇上 · 拍卖行门口 · 明晚就是「潮汐拍卖夜」": "Town · Outside the auction house · Tomorrow night is \"Tidal Auction Night\"",
    "新任务「逆潮」 · 约上妮娜，去旧码头找雷算账": "New mission \"Against the Tide\" · Take Nina to the old dock and settle with Ray",
    "新任务「黑吃黑」 · 去东码头货栈找黑潮帮算账": "New mission \"Double Cross\" · Head to the East Dock warehouse to settle with Black Tide",
    "金库已打开 · 拿上黑账本、雷的尾款和快艇钥匙": "Vault open · Take the black ledger, Ray's final payment and the speedboat key",
    "钱和钥匙归我。账本在约翰手里——你们去找他要。": "The money and keys are mine. John has the ledger — take it up with him.",
    "雷的帳還沒算完。亞瑟還活著——第五章，舊碼頭。": "Ray's debt is not settled yet. Arthur is alive — Chapter 5, the old dock.",
    "雷！你拿了钱还敢回来？账本的事，老板很不高兴。": "Ray! You took the money and you dare come back? The boss is very unhappy about the ledger.",
    "亞瑟還躺在醫院？正好。走之前，先把舊帳清掉。": "Arthur's still in hospital? Good. Before we go, settle the old score.",
    "他故意把地点选在北岸，好让我们离亚瑟远一点。": "He deliberately chose the north shore to keep us far from Arthur.",
    "金庫打開了。黑帳本、尾款、快艇鑰匙都在裡面。": "The vault is open. The black ledger, the final payment and the speedboat key are all inside.",
    "雷与同伴敌对：换成约翰、妮娜或亚瑟才能继续。": "Ray is hostile to the others: switch to John, Nina or Arthur to continue.",
    "（咳……）死不了。黑潮的金库，比我的肺要紧。": "(Cough...) I won't die. Black Tide's vault matters more than my lungs.",
    "他还会回来。亚瑟在病房里，他不会放过亚瑟。": "He'll be back. Arthur's in the ward — Ray won't spare him.",
    "新任务「收尾」 · 去东码头泊位拿雷的尾款": "New mission \"Loose Ends\" · Go to the East Dock berth to collect Ray's final payment",
    "账本在我们手里。黑潮的账，够他们喝一壶了。": "We have the ledger. Black Tide has a lot to answer for now.",
    "镇上 · 约翰家门口 · 门缝里塞着一封信": "Town · Outside John's home · A letter is stuffed under the door",
    "雷，尾款帶來了。商會說，今晚得把帳清乾淨。": "Ray, you brought the payment. The syndicate says the books get settled tonight.",
    "亚瑟在雷手上。明天潮水最高时，旧码头见。": "Ray has Arthur. Old dock, tomorrow at high tide.",
    "仓库的铁门半开着。里面，亚瑟慢慢踱着步。": "The warehouse's iron door is half open. Inside, Arthur paces slowly.",
    "黑账本到手。雷的尾款也在这——一分不少。": "The black ledger is ours. Ray's payment is here too — every cent.",
    "把妮娜也带上。我给你们准备了一场葬礼。": "Bring Nina too. I've prepared a funeral for you both.",
    "新任务「宣战」 · 去约翰家看看那封信": "New mission \"Declaration of War\" · Go to John's home and read the letter",
    "货栈后门空着。柜台上的对讲机忽然响了。": "The warehouse back door is unguarded. The radio on the counter crackles to life.",
    "限购一支：本次已购买过亚瑟专属兴奋剂。": "Limit one: you have already bought Arthur's stimulant this visit.",
    "雷。你迟到了。尾款就在箱子里，自己点。": "Ray. You're late. The payment is in the case — count it yourself.",
    "雷带着尾款和快艇钥匙，反咬了黑潮帮一口": "Ray grabbed the payment and speedboat key, turning on Black Tide",
    "顺便说一句，你们金库的警铃，是我关的。": "By the way, I'm the one who disabled your vault alarm.",
    "（咳……）我坐轮椅进去。金库，交给我。": "(Cough...) I'll go in by wheelchair. Leave the vault to me.",
    "你把我们卖了，现在还想来抢我们的活？": "You sold us out, and now you want to take our score?",
    "病房里 · 约翰、妮娜和亚瑟都在等你": "In the ward · John, Nina and Arthur are waiting for you",
    "雷跑了？尾款和快艇钥匙都被他带走了？": "Ray ran? He took the payment and the speedboat key?",
    "亚瑟·摩根还活着。他知道的太多了。": "Arthur Morgan is alive. He knows too much.",
    "切換成約翰或妮娜，回醫院查看黑帳本": "Switch to John or Nina and return to the hospital to check the black ledger",
    "尾款和鑰匙歸我。黑帳本，你們留著。": "The payment and keys are mine. Keep the black ledger.",
    "按 E 拿取黑帳本、尾款與快艇鑰匙": "Press E to take the black ledger, final payment and speedboat key",
    "镇南 · 旧码头 · 潮水正在退去": "South Town · Old Dock · The tide is going out",
    "黑潮拍卖夜 · 大厅服务台前按 E": "Black Tide Auction Night · Press E at the lobby desk",
    "各位贵宾，今晚的最后一件拍品——": "Ladies and gentlemen, tonight's final lot—",
    "同伴发现了雷——他们直接开火了！": "The others have spotted Ray — they're opening fire!",
    "大厅已清空 · 从正门离开拍卖行": "Lobby cleared · Leave the auction house through the front door",
    "快艇钥匙也拿了。雷的退路，没了。": "Speedboat key taken. Ray's escape route is gone.",
    "把帳本帶出去！別讓它落在雷手裡！": "Get the ledger out! Don't let Ray get his hands on it!",
    "明晚拍卖夜，黑潮的人都会聚在这。": "At auction night tomorrow, all of Black Tide will gather here.",
    "正门走不通了，往正门出口杀出去！": "The front door's blocked — fight your way out through the main exit!",
    "约上妮娜 · 回旧码头找雷的手下": "Take Nina · Head back to the old dock for Ray's men",
    "镇南 · 亚瑟家门口 · 门没锁": "South Town · Outside Arthur's home · The door is unlocked",
    "亚瑟需要静养。别让他再碰枪了。": "Arthur needs rest. Don't let him pick up a gun again.",
    "他们想黑吃黑。那我就自己去拿。": "They want to double-cross me. Then I'll take it myself.",
    "北边 · 雷可能在这里留了线索": "North · Ray may have left clues here",
    "医院门口 · 按 E 告诉他们": "Hospital entrance · Press E to tell them",
    "开始撬金库……留在原地 3 秒": "Cracking the vault... stay where you are for 3 seconds",
    "打開地圖（M）可以設定導航點。": "Open the map (M) to set a waypoint.",
    "拍卖夜，半个黑潮帮都在大厅里。": "On auction night, half of Black Tide will be in the lobby.",
    "按 E 把雷的事告诉约翰和妮娜": "Press E to tell John and Nina about Ray",
    "金库里的东西，我一个人搬得动。": "I can carry what's in the vault on my own.",
    "黑潮的规矩，是先交货、再付钱。": "Black Tide's rule: goods first, payment after.",
    "东码头南边 · 快艇停在泊位": "South of East Dock · Speedboat at the berth",
    "去東碼頭貨棧和黑潮幫帳房對質": "Go to the East Dock warehouse and confront Black Tide's bookkeeper",
    "在离岛之前，还有一件事要办。": "Before leaving the island, there's one more thing to do.",
    "快艇、尾款、钥匙，一样不少。": "Speedboat, final payment, keys — nothing missing.",
    "我走内场后门，把出口控制住。": "I'll take the back door from inside and hold the exit.",
    "来得好。正好试试新到手的枪。": "Good timing. Let's test this new gun.",
    "（咳……）你出卖了我们，雷。": "(Cough...) You sold us out, Ray.",
    "（咳……）让他来。我就在这。": "(Cough...) Let him come. I'm right here.",
    "「亚瑟，别等他们。——雷」": "\"Arthur, don't wait for them. — Ray\"",
    "先下车，医院门口有同伴在等": "Get out of the car — your partner is waiting at the hospital entrance",
    "医院门口 · 按 E 进入": "Hospital entrance · Press E to enter",
    "想黑吃黑？那就看谁先倒下。": "Double-cross me? Let's see who drops first.",
    "把钥匙放下。那是我的东西。": "Put the key down. That's mine.",
    "拿取黑帳本、尾款與快艇鑰匙": "Take the black ledger, final payment and speedboat key",
    "旧码头空无一人，只有潮声。": "The old dock is empty; only the tide makes a sound.",
    "空的。但地上有新鲜的车辙。": "Empty. But there are fresh tire tracks on the ground.",
    "约翰家门口 · 门缝里的信": "Outside John's home · The letter in the door",
    "那就趁拍卖夜，把金库搬空。": "Then let's empty the vault on auction night.",
    "门没锁。桌上压着一张字条。": "The door's unlocked. A note is weighted down on the table.",
    "雷的狗腿子。一个都别放跑。": "Ray's thugs. Don't let a single one go.",
    "先下车，货栈后门就在前面": "Get out of the car — the warehouse back door is just ahead",
    "按 E 和黑潮幫帳房對質": "Press E to confront Black Tide's bookkeeper",
    "按 E 带赃物离开拍卖行": "Press E to leave the auction house with the loot",
    "按 E 进入南洋克顿医院": "Press E to enter Nanyang Croydon Hospital",
    "约翰。你比我猜的来得快。": "John. You're faster than I figured.",
    "货栈后门 · 对讲机在响": "Warehouse back door · The radio is crackling",
    "……他刚才还在金库里。": "...He was just in the vault.",
    "亚瑟家门口 · 门没锁": "Outside Arthur's home · The door is unlocked",
    "先下车，快艇停在泊位边": "Get out of the car — the speedboat is at the berth",
    "把雷的事告诉约翰和妮娜": "Tell John and Nina about Ray",
    "按 E 等天黑的拍卖夜": "Press E to wait for auction night",
    "警卫！小心二楼和两侧！": "Guards! Watch the balcony and the flanks!",
    "雷。你还敢出现在这里。": "Ray. You dare show your face here.",
    "雷带着人从侧门退走了。": "Ray pulled his men out through the side door.",
    "黑潮援兵冲进金库大厅！": "Black Tide reinforcements storm the vault lobby!",
    "（咳……）我坐轮椅去。": "(Cough...) I'll go in the wheelchair.",
    "……所以这是要灭口。": "...So this is a hit.",
    "你有本事就自己来拿。": "Come and take it if you can.",
    "先下车，医院门口有人": "Get out of the car — someone's at the hospital entrance",
    "就是现在。控制大厅。": "Now. Take the lobby.",
    "按 E 与陈医生交谈": "Press E to talk to Dr. Chen",
    "推进到东码头货栈后门": "Advance to the East Dock warehouse back door",
    "泊位边的木箱被撬开了": "The crate by the berth has been pried open",
    "第四章完成 · 逆潮": "Chapter 4 complete · Against the Tide",
    "……明天。旧码头。": "...Tomorrow. Old dock.",
    "兴奋剂效果结束了。": "The stimulant has worn off.",
    "去东码头泊位收尾款": "Go to the East Dock berth to collect the final payment",
    "回镇上去，亚瑟家。": "Back to town — Arthur's place.",
    "大厅警卫冲上来了！": "Lobby guards are rushing in!",
    "按 E 与妮娜交谈": "Press E to talk to Nina",
    "按 E 搜查旧货仓": "Press E to search the old warehouse",
    "按 E 检查尾款箱": "Press E to check the payment case",
    "按 E 触发对讲机": "Press E to trigger the radio",
    "旧码头 · 栈桥边": "Old Dock · By the pier",
    "旧码头。现在就走。": "Old dock. We go now.",
    "查看亚瑟留下的字条": "Read the note Arthur left",
    "雷！把亚瑟交出来！": "Ray! Hand Arthur over!",
    "一起进，一起出。": "We go in together, we come out together.",
    "他要对亚瑟下手。": "He's going to make his move on Arthur.",
    "先找到亚瑟再说。": "Find Arthur first.",
    "击退旧码头的枪手": "Drive off the gunmen at the old dock",
    "去北岸旧货仓搜查": "Search the old warehouse on the north shore",
    "去黑潮拍卖行踩点": "Scout the Black Tide auction house",
    "同伴们收起了枪。": "The others lower their weapons.",
    "回医院找约翰他们": "Go back to the hospital and find John and the others",
    "把雷的事告诉同伴": "Tell the others about Ray",
    "按 E 查看字条": "Press E to read the note",
    "旧货仓里空无一人": "The old warehouse is empty",
    "谁也别单独行动。": "Nobody goes alone.",
    "进入南洋克顿医院": "Enter Nanyang Croydon Hospital",
    "那就一路打过去。": "Then we fight our way through.",
    "门在身后关上了。": "The door closes behind you.",
    "雷的帳還沒算完。": "Ray's debt is not settled yet.",
    "黑潮幫的帳房先生": "Black Tide Bookkeeper",
    "东码头货栈后门": "East Dock Warehouse Back Door",
    "先下车再靠近。": "Get out of the car first.",
    "别怪我。动手！": "Don't blame me. Take him down!",
    "去医院看望亚瑟": "Visit Arthur at the hospital",
    "去南泊位搬快艇": "Go to the south berth to move the speedboat",
    "搜查北岸旧货仓": "Search the old north-shore warehouse",
    "这个老混蛋……": "That old bastard...",
    "与陈医生交谈": "Talk to Dr. Chen",
    "他不能出院。": "He can't be discharged.",
    "击退黑潮追兵": "Fight off Black Tide's pursuers",
    "别让他跑了。": "Don't let him get away.",
    "去东码头货栈": "Go to the East Dock warehouse",
    "带着赃物离开": "Leave with the loot",
    "按 E 读信": "Press E to read the letter",
    "金库打开了！": "The vault is open!",
    "与妮娜会合": "Meet up with Nina",
    "东码头泊位": "East Dock Berth",
    "亚瑟？……": "Arthur?...",
    "北岸旧货仓": "North Shore Old Warehouse",
    "拍卖行正门": "Auction House Main Entrance",
    "搜查旧货仓": "Search the old warehouse",
    "杀出拍卖行": "Fight out of the auction house",
    "检查尾款箱": "Check the payment case",
    "赶去亚瑟家": "Head to Arthur's home",
    "黑潮拍卖行": "Black Tide Auction House",
    "做掉他！": "Kill him!",
    "去旧码头": "Go to the old dock",
    "去约翰家": "Go to John's home",
    "拍卖大厅": "Auction Lobby",
    "搬空金库": "Empty the vault",
    "撬开金库": "Crack the vault",
    "约翰的家": "John's Home",
    "读那封信": "Read the letter",
    "进入医院": "Enter the hospital",
    "逼雷现身": "Force Ray out",
    "金库大门": "Vault Door",
    "金库赃物": "Vault Loot",
    "黑潮管事": "Black Tide Overseer",
    "南泊位": "South Berth",
    "拍卖师": "Auctioneer",
    "旧码头": "Old Dock",
    "空的。": "Empty.",
    "雷呢？": "Where's Ray?",
    "字条": "Note",
    "读信": "Read Letter",
    "信": "Letter",
    "手柄：左摇杆移动，右摇杆视角，RT 开枪，A 上下车，X 跳跃，LB 奔跑，RB 死亡之眼，十字键下开切换轮盘（左右选人、松开即换），十字键左右直接换人。开枪、撞击、受击时手柄会震动。四位主角：约翰·摩根、雷·卡斯蒂略、妮娜·哈洛、亚瑟·摩根。": "Gamepad: left stick moves, right stick looks, RT fires, A enters and exits vehicles, X jumps, LB sprints, RB activates Dead Eye, D-pad down opens the character wheel (left/right picks, release to switch), D-pad left/right switches directly. The pad rumbles when you fire, crash or take hits. Four protagonists: John Morgan, Ray Castillo, Nina Harlow, Arthur Morgan.",
    "死亡之眼：开启后自动标记敌人，按开枪键自动瞄准标记射击；约翰可定身，亚瑟因肺癌削弱，与妮娜、雷相同": "Dead Eye: automatically marks enemies when active; fire to auto-aim at marked targets. John can root them; Arthur is weakened by lung cancer and works like Nina and Ray.",
    "第六章": "Chapter 6",
  };
  var CH4_ALIAS = {
    "WASD 移動 · Shift 跑 · 空格 跳 · 左鍵 開槍 · E 互動/上下車 · R 換彈 · <b>F</b> 切換武器 · <b>G</b> 收起/拔出 · <b>V</b> 死亡之眼 · 滾輪 換槍 · 按住 <b>Alt</b>/<b>Q</b> 切換主角 · <b>Tab</b> 快切 · <b>M</b> 地圖 · Esc 暫停": "WASD 移动 · Shift 跑 · 空格 跳 · 左键 开枪 · E 互动/上下车 · R 换弹 · <b>F</b> 切换武器 · <b>G</b> 收起/拔出 · <b>V</b> 死亡之眼 · 滚轮 换枪 · 按住 <b>Alt</b>/<b>Q</b> 切换主角 · <b>Tab</b> 快切 · <b>M</b> 地图 · Esc 暂停",
    "手柄：左搖桿移動，右搖桿視角，RT 開槍，RB 死亡之眼，A 上下車，X 跳躍，LB 奔跑，十字鍵下開切換輪盤（左右選人、鬆開即換），十字鍵左右直接換人。開槍、撞擊、受擊時手柄會震動。四位主角：約翰·摩根、雷·卡斯蒂略、妮娜·哈洛、亞瑟·摩根。": "手柄：左摇杆移动，右摇杆视角，RT 开枪，RB 死亡之眼，A 上下车，X 跳跃，LB 奔跑，十字键下开切换轮盘（左右选人、松开即换），十字键左右直接换人。开枪、撞击、受击时手柄会震动。四位主角：约翰·摩根、雷·卡斯蒂略、妮娜·哈洛、亚瑟·摩根。",
    "<b>六 章</b>序章「結案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰燼」、第四章「逆潮」已開放。<br>第四章：收尾、病房、大劫案：黑潮拍賣夜、黑吃黑、宣戰、逆潮 —— 雷黑吃黑，亞瑟隻身赴約。": "<b>六 章</b>序章「结案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰烬」、第四章「逆潮」已开放。<br>第四章：收尾、病房、大劫案：黑潮拍卖夜、黑吃黑、宣战、逆潮 —— 雷黑吃黑，亚瑟隻身赴约。",
    "全篇共六章。第四章「逆潮」：雷黑吃黑捲走尾款，醫院裡的亞瑟醒來，四人各懷目的地闖進黑潮拍賣夜；約翰與妮娜追到棧橋，亞瑟隻身赴約。": "全篇共六章。第四章「逆潮」：雷黑吃黑捲走尾款，医院里的亚瑟醒来，四人各怀目的地闯进黑潮拍卖夜；约翰与妮娜追到栈桥，亚瑟只身赴约。",
    "妮娜拾起門縫裡的信封：一張舊碼頭夜景照片，背面寫著——「明晚潮水最高，亞瑟一個人來。約翰，你去北岸貨倉就知道我有沒有說真話。」": "妮娜拾起门缝里的信封：一张旧码头夜景照片，背面写着——「明晚潮水最高，亚瑟一个人来。约翰，你去北岸货仓就知道我有没有说真话。」",
    "僅亞瑟可購買。所有數值回滿並解除力竭；30 秒內傷害降低 45%、死亡之眼消耗減半、移動加快。": "仅亚瑟可购买。所有数值回满并解除力竭；30 秒内伤害降低 45%、死亡之眼消耗减半、移动加快。",
    "死亡之眼（慢時間並自動標記敵人，開槍鍵自動瞄準射擊；消耗生命值下方的橙色條）": "死亡之眼（慢时间并自动标记敌人，开枪键自动瞄准射击；消耗生命值下方的橙色条）",
    "「亞瑟在我手上。想要他活著——明天潮水最高的時候，來舊碼頭找我。」": "「亚瑟在我手上。想要他活着——明天潮水最高的时候，来旧码头找我。」",
    "所有數值回到最強狀態並解除力竭；20 秒內受到的傷害降低 30%。": "所有数值回到最强状态并解除力竭；20 秒内受到的伤害降低 30%。",
    "按 1 2 3 4 或 Tab 切換主角 · 雷靠近同伴會被攻擊": "按 1 2 3 4 或 Tab 切换主角 · 雷靠近同伴会被攻击",
    "死亡之眼 · 慢時間啟動 · 按左鍵 / RT 自動射擊標記目標": "死亡之眼 · 慢时间启动 · 按左键 / RT 自动射击标记目标",
    "新任務「大劫案：黑潮拍賣夜」 · 混進拍賣夜，撬開黑潮商會金庫": "新任务「大劫案：黑潮拍卖夜」 · 混进拍卖夜，撬开黑潮商会金库",
    "亞瑟專屬興奮劑起效 · 全部數值回滿 · 30 秒強效增益": "亚瑟专属兴奋剂起效 · 全部数值回满 · 30 秒强效增益",
    "先去北岸貨倉看看。如果雷真的在那裡，亞瑟那邊也許還來得及。": "先去北岸货仓看看。如果雷真的在那里，亚瑟那边也许还来得及。",
    "新任務「宣戰」 · 雷把約翰和妮娜引開，點名要亞瑟一個人去": "新任务「宣战」 · 雷把约翰和妮娜引开，点名要亚瑟一个人去",
    "在商會金庫。假護照、快艇鑰匙，還有你的尾款，全鎖在一起。": "在商会金库。假护照、快艇钥匙，还有你的尾款，全锁在一起。",
    "按 E 購買醫藥用品（神奇補藥 / 小補藥 / 興奮劑）": "按 E 购买医药用品（神奇补药 / 小补药 / 兴奋剂）",
    "普通興奮劑起效 · 全部數值回到最強狀態（20 秒減傷）": "普通兴奋剂起效 · 全部数值回到最强状态（20 秒减伤）",
    "新任務「逆潮」 · 約翰和妮娜殺向舊碼頭，把亞瑟帶回來": "新任务「逆潮」 · 约翰和妮娜杀向旧码头，把亚瑟带回来",
    "立即將生命、體力、死亡之眼與護甲全部回滿，並解除力竭。": "立即将生命、体力、死亡之眼与护甲全部回满，并解除力竭。",
    "他還會回來拿快艇鑰匙和假護照。拍賣夜，商會金庫會開。": "他还会回来拿快艇钥匙和假护照。拍卖夜，商会金库会开。",
    "新任務「黑吃黑」 · 雷捲走尾款，黑潮幫不會善罷甘休": "新任务「黑吃黑」 · 雷卷走尾款，黑潮帮不会善罢甘休",
    "死亡之眼 · 亞瑟肺癌削弱：不再定身，與其他同伴相同": "死亡之眼 · 亚瑟肺癌削弱：不再定身，与其他同伴相同",
    "神奇補藥下肚 · 生命、體力、死亡之眼與護甲全部回滿": "神奇补药下肚 · 生命、体力、死亡之眼与护甲全部回满",
    "對講機裡傳來雷的聲音：「約翰，妮娜。你們來晚了。」": "对讲机里传来雷的声音：「约翰，妮娜。你们来晚了。」",
    "東西到手。黑潮幫的援兵也到了——三方混戰，殺出去！": "东西到手。黑潮帮的援兵也到了——三方混战，杀出去！",
    "走到大廳左後方的金庫門前，按 E 撬鎖並留在原地": "走到大厅左后方的金库门前，按 E 撬锁并留在原地",
    "AGAINST THE TIDE · 潮水將至": "AGAINST THE TIDE · 潮水将至",
    "力竭！接下來 4 分鐘內無法奔跑，先休息一下。": "力竭！接下来 4 分钟内无法奔跑，先休息一下。",
    "操作雷時不能接同伴的任務點——切回同伴再繼續。": "操作雷时不能接同伴的任务点——切回同伴再继续。",
    "新任務「收尾」 · 雷去黑潮幫的秘密碼頭收尾款": "新任务「收尾」 · 雷去黑潮帮的秘密码头收尾款",
    "新任務「病房」 · 亞瑟醒了，去北城醫院看看他": "新任务「病房」 · 亚瑟醒了，去北城医院看看他",
    "正在撬金庫 …… {0} 秒（待在原地別走開）": "正在撬金库 …… {0} 秒（待在原地别走开）",
    "那就別讓他如願。我把雷的人引到棧橋，你來開路。": "那就别让他如愿。我把雷的人引到栈桥，你来开路。",
    "隨機把生命、體力、死亡之眼或護甲中的一項回滿。": "随机把生命、体力、死亡之眼或护甲中的一项回满。",
    "「他故意留亞瑟一命，是要把我們引進下一章。」": "「他故意留亚瑟一命，是要把我们引进下一章。」",
    "亞瑟一個人去了舊碼頭。雷就是要把我們分開。": "亚瑟一个人去了旧码头。雷就是要把我们分开。",
    "死亡之眼 · 約翰的標記會定住敵人 3 秒": "死亡之眼 · 约翰的标记会定住敌人 3 秒",
    "派對結束了，諸位。把值錢的東西都留在原地。": "派对结束了，诸位。把值钱的东西都留在原地。",
    "鎮北 · 潮汐拍賣行門口 · 按 E 入場": "镇北 · 潮汐拍卖行门口 · 按 E 入场",
    "雷從後門潛進拍賣夜——目標：金庫裡的尾款。": "雷从后门潜进拍卖夜——目标：金库里的尾款。",
    "他醒了。但肺裡的傷沒有好，別讓他太激動。": "他醒了。但肺里的伤没有好，别让他太激动。",
    "力竭中 · 還需 {0} 秒才能繼續奔跑": "力竭中 · 还需 {0} 秒才能继续奔跑",
    "死亡之眼已耗盡，吃補藥或興奮劑可以恢復。": "死亡之眼已耗尽，吃补药或兴奋剂可以恢复。",
    "病房裡很安靜。陳醫生正在查看亞瑟的病歷。": "病房里很安静。陈医生正在查看亚瑟的病历。",
    "雷！尾款和快艇鑰匙是商會的！你敢黑吃黑？": "雷！尾款和快艇钥匙是商会的！你敢黑吃黑？",
    "「今晚我要見的是亞瑟。你們，別礙事。」": "「今晚我要见的是亚瑟。你们，别碍事。」",
    "走到大廳中央的服務台，按 E 控制全場": "走到大厅中央的服务台，按 E 控制全场",
    "切換成同伴後，雷會以敵人的身份出現。": "切换成同伴后，雷会以敌人的身份出现。",
    "只有亞瑟本人可以購買這支專屬興奮劑。": "只有亚瑟本人可以购买这支专属兴奋剂。",
    "夜色沉沉。亞瑟一個人走進舊碼頭倉庫。": "夜色沉沉。亚瑟一个人走进旧码头仓库。",
    "按 E 撬開金庫（留在原地 3 秒）": "按 E 撬开金库（留在原地 3 秒）",
    "空箱子，竊聽器還在閃。這裡沒有人。": "空箱子，窃听器还在闪。这里没有人。",
    "鎮南 · 東碼頭貨棧後方的秘密泊位": "镇南 · 东码头货栈后方的秘密泊位",
    "「約翰，妮娜。你們還是趕上了。」": "「约翰，妮娜。你们还是赶上了。」",
    "北城東側 · 跟著藍色導航光柱走": "北城东侧 · 跟着蓝色导航光柱走",
    "死亡之眼 · 開啟（約 5 秒）": "死亡之眼 · 开启（约 5 秒）",
    "不過……老闆說，死人不用拿錢。": "不过……老板说，死人不用拿钱。",
    "任務完成：{0}  +${1}": "任务完成：{0}  +${1}",
    "北城 · 醫藥用品 · 可進入": "北城 · 医药用品 · 可进入",
    "去約翰家門口，看看雷留下了什麼": "去约翰家门口，看看雷留下了什么",
    "拍賣夜開庫。想要，就自己來拿。": "拍卖夜开库。想要，就自己来拿。",
    "按 E 購買神奇補藥等醫藥用品": "按 E 购买神奇补药等医药用品",
    "普通小補藥起效 · {0}回滿": "普通小补药起效 · {0}回满",
    "進醫院病房，和陳醫生、亞瑟談談": "进医院病房，和陈医生、亚瑟谈谈",
    "金庫門口 · 按下 E 拿東西": "金库门口 · 按下 E 拿东西",
    "他還沒離島。他想先解決亞瑟。": "他还没离岛。他想先解决亚瑟。",
    "去潮汐拍賣行，混進黑潮拍賣夜": "去潮汐拍卖行，混进黑潮拍卖夜",
    "按 E 把尾款和鑰匙搬上快艇": "按 E 把尾款和钥匙搬上快艇",
    "按 E 與陳醫生交談（病房）": "按 E 与陈医生交谈（病房）",
    "死亡之眼：沒有可射擊的目標。": "死亡之眼：没有可射击的目标。",
    "第四章「逆潮」開始 · 收尾": "第四章「逆潮」开始 · 收尾",
    "錢不夠，{0}要 ${1}。": "钱不够，{0}要 ${1}。",
    "雷·卡斯蒂略，你還敢來醫院？": "雷·卡斯蒂略，你还敢来医院？",
    "今晚動手。三個人，夠了嗎？": "今晚动手。三个人，够了吗？",
    "他把我們支開。亞瑟有危險。": "他把我们支开。亚瑟有危险。",
    "倉庫裡傳來對講機的沙沙聲。": "仓库里传来对讲机的沙沙声。",
    "克頓鎮南排 · 亞瑟家門口": "克顿镇南排 · 亚瑟家门口",
    "去鎮南舊碼頭找黑潮幫接頭人": "去镇南旧码头找黑潮帮接头人",
    "各自拿各自的那份。別擋路。": "各自拿各自的那份。别挡路。",
    "同伴發現了雷——開火追殺！": "同伴发现了雷——开火追杀！",
    "按 E 和陳醫生、亞瑟交談": "按 E 和陈医生、亚瑟交谈",
    "按 E 和黑潮幫接頭人說話": "按 E 和黑潮帮接头人说话",
    "撬鎖中斷：你離開了金庫門。": "撬锁中断：你离开了金库门。",
    "第四章完成 · 亞瑟還活著": "第四章完成 · 亚瑟还活着",
    "醫藥用品 · 補藥與興奮劑": "医药用品 · 补药与兴奋剂",
    "醫院內 · 櫃台右側的病房": "医院内 · 柜台右侧的病房",
    "鎮東南 · 東碼頭貨棧後門": "镇东南 · 东码头货栈后门",
    "鎮東南 · 東碼頭貨棧門口": "镇东南 · 东码头货栈门口",
    "雷也來了！他從後門進去了！": "雷也来了！他从后门进去了！",
    "休息夠了，可以繼續奔跑。": "休息够了，可以继续奔跑。",
    "切換成約翰或妮娜再繼續。": "切换成约翰或妮娜再继续。",
    "去北岸舊貨倉搜查雷的蹤跡": "去北岸旧货仓搜查雷的踪迹",
    "四個人。我的命還撐得住。": "四个人。我的命还撑得住。",
    "尾款、鑰匙，都在我手上。": "尾款、钥匙，都在我手上。",
    "給我開槍！把尾款帶回去！": "给我开枪！把尾款带回去！",
    "鎮南 · 24H 便利店": "镇南 · 24H 便利店",
    "鎮南 · 潮汐號旁的棧橋": "镇南 · 潮汐号旁的栈桥",
    "鎮南舊泊位 · 碼頭盡頭": "镇南旧泊位 · 码头尽头",
    "……好。拍賣行門口見。": "……好。拍卖行门口见。",
    "「那就去把他帶回來。」": "「那就去把他带回来。」",
    "先下車再使用死亡之眼。": "先下车再使用死亡之眼。",
    "北城西側 · 空置貨倉": "北城西侧 · 空置货仓",
    "去南洋克頓醫院探望亞瑟": "去南洋克顿医院探望亚瑟",
    "按 E 和妮娜商量對策": "按 E 和妮娜商量对策",
    "按 E 搜查空的交貨點": "按 E 搜查空的交货点",
    "按 E 查看門口的信封": "按 E 查看门口的信封",
    "按 E 混入黑潮拍賣夜": "按 E 混入黑潮拍卖夜",
    "是約翰那夥人！叫守衛！": "是约翰那伙人！叫守卫！",
    "走到大門前按 E 離開": "走到大门前按 E 离开",
    "鎮南 · 舊碼頭倉庫外": "镇南 · 旧码头仓库外",
    "你在黑潮商會金庫裡。": "你在黑潮商会金库里。",
    "剩餘敵人 {0} 名": "剩余敌人 {0} 名",
    "去鎮南棧橋和妮娜會合": "去镇南栈桥和妮娜会合",
    "和妮娜商量怎麼救亞瑟": "和妮娜商量怎么救亚瑟",
    "在醫院門口和妮娜商量": "在医院门口和妮娜商量",
    "已購買並使用：{0}": "已购买并使用：{0}",
    "按 E 控制拍賣大廳": "按 E 控制拍卖大厅",
    "按 E 推開倉庫後門": "按 E 推开仓库后门",
    "擊退棧橋上的雷的手下": "击退栈桥上的雷的手下",
    "擊退黑潮幫的滅口槍手": "击退黑潮帮的灭口枪手",
    "死亡之眼：先拔出槍。": "死亡之眼：先拔出枪。",
    "死亡之眼：沒有彈藥。": "死亡之眼：没有弹药。",
    "第四章 · 南洋克頓": "第四章 · 南洋克顿",
    "鎮南 · 約翰家門口": "镇南 · 约翰家门口",
    "雷負傷從後門逃走了。": "雷负伤从后门逃走了。",
    "黑潮商會 · 拍賣夜": "黑潮商会 · 拍卖夜",
    "和黑潮幫接頭人說話": "和黑潮帮接头人说话",
    "大劫案：黑潮拍賣夜": "大劫案：黑潮拍卖夜",
    "帶著東西離開拍賣行": "带着东西离开拍卖行",
    "按 E 走進亞瑟家": "按 E 走进亚瑟家",
    "按 E 離開拍賣行": "按 E 离开拍卖行",
    "殺到東碼頭貨棧後門": "杀到东码头货栈后门",
    "沒有可標記的敵人。": "没有可标记的敌人。",
    "走。把亞瑟帶回來。": "走。把亚瑟带回来。",
    "門，在身後關上了。": "门，在身后关上了。",
    "黑潮幫接頭人 阿泰": "黑潮帮接头人 阿泰",
    "按 E 下車迎戰": "按 E 下车迎战",
    "搜刮接頭人的箱子": "搜刮接头人的箱子",
    "撬開黑潮商會金庫": "撬开黑潮商会金库",
    "繼續 · 第四章": "继续 · 第四章",
    "逆潮 · 已解鎖": "逆潮 · 已解锁",
    "那就別等他動手。": "那就别等他动手。",
    "亞瑟專屬興奮劑": "亚瑟专属兴奋剂",
    "擊退黑潮幫追兵": "击退黑潮帮追兵",
    "被同伴擊斃的。": "被同伴击毙的。",
    "趕往鎮南舊碼頭": "赶往镇南旧码头",
    "黑潮幫想滅口！": "黑潮帮想灭口！",
    "南洋克頓醫院": "南洋克顿医院",
    "回亞瑟家看看": "回亚瑟家看看",
    "按 E 離開": "按 E 离开",
    "控制拍賣大廳": "控制拍卖大厅",
    "清理大廳守衛": "清理大厅守卫",
    "這個老傻瓜。": "这个老傻瓜。",
    "進入：{0}": "进入：{0}",
    "金庫已打開。": "金库已打开。",
    "離開：{0}": "离开：{0}",
    "亞瑟·摩根": "亚瑟·摩根",
    "普通小補藥": "普通小补药",
    "普通興奮劑": "普通兴奋剂",
    "海風便利店": "海风便利店",
    "約翰·摩根": "约翰·摩根",
    "開始第四章": "开始第四章",
    "黑潮幫槍手": "黑潮帮枪手",
    "殺出重圍": "杀出重围",
    "神奇補藥": "神奇补药",
    "醫藥用品": "医药用品",
    "限購一支": "限购一支",
    "雷的槍手": "雷的枪手",
    "黑潮商會": "黑潮商会",
    "僅亞瑟": "仅亚瑟",
    "先下車": "先下车",
    "新任務": "新任务",
    "錢呢？": "钱呢？",
    "陳醫生": "陈医生",
    "體力條": "体力条",
    "黑潮幫": "黑潮帮",
    "宣戰": "宣战",
    "護甲": "护甲",
    "購買": "购买",
    "醫院": "医院",
    "體力": "体力"
  };
  var CH4_HANS = {
    "WASD 移動 · Shift 跑 · 空格 跳 · 左鍵 開槍 · E 互動/上下車 · R 換彈 · <b>F</b> 切換武器 · <b>G</b> 收起/拔出 · <b>V</b> 死亡之眼 · 滾輪 換槍 · 按住 <b>Alt</b>/<b>Q</b> 切換主角 · <b>Tab</b> 快切 · <b>M</b> 地圖 · Esc 暫停": "WASD 移动 · Shift 跑 · 空格 跳 · 左键 开枪 · E 互动/上下车 · R 换弹 · <b>F</b> 切换武器 · <b>G</b> 收起/拔出 · <b>V</b> 死亡之眼 · 滚轮 换枪 · 按住 <b>Alt</b>/<b>Q</b> 切换主角 · <b>Tab</b> 快切 · <b>M</b> 地图 · Esc 暂停",
    "手柄：左搖桿移動，右搖桿視角，RT 開槍，RB 死亡之眼，A 上下車，X 跳躍，LB 奔跑，十字鍵下開切換輪盤（左右選人、鬆開即換），十字鍵左右直接換人。開槍、撞擊、受擊時手柄會震動。四位主角：約翰·摩根、雷·卡斯蒂略、妮娜·哈洛、亞瑟·摩根。": "手柄：左摇杆移动，右摇杆视角，RT 开枪，RB 死亡之眼，A 上下车，X 跳跃，LB 奔跑，十字键下开切换轮盘（左右选人、松开即换），十字键左右直接换人。开枪、撞击、受击时手柄会震动。四位主角：约翰·摩根、雷·卡斯蒂略、妮娜·哈洛、亚瑟·摩根。",
    "<b>六 章</b>序章「結案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰燼」、第四章「逆潮」已開放。<br>第四章：收尾、病房、大劫案：黑潮拍賣夜、黑吃黑、宣戰、逆潮 —— 雷黑吃黑，亞瑟只身赴約。": "<b>六 章</b>序章「结案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰烬」、第四章「逆潮」已开放。<br>第四章：收尾、病房、大劫案：黑潮拍卖夜、黑吃黑、宣战、逆潮 —— 雷黑吃黑，亚瑟只身赴约。",
    "全篇共六章。第四章「逆潮」：雷黑吃黑卷走尾款，醫院裡的亞瑟醒來，四人各懷目的地闖進黑潮拍賣夜；約翰與妮娜追到棧橋，亞瑟只身赴約。": "全篇共六章。第四章「逆潮」：雷黑吃黑卷走尾款，医院里的亚瑟醒来，四人各怀目的地闯进黑潮拍卖夜；约翰与妮娜追到栈桥，亚瑟只身赴约。",
    "妮娜拾起門縫裡的信封：一張舊碼頭夜景照片，背面寫着——「明晚潮水最高，亞瑟一個人來。約翰，你去北岸貨倉就知道我有沒有說真話。」": "妮娜拾起门缝里的信封：一张旧码头夜景照片，背面写着——「明晚潮水最高，亚瑟一个人来。约翰，你去北岸货仓就知道我有没有说真话。」",
    "僅亞瑟可購買。所有數值回滿並解除力竭；30 秒內傷害降低 45%、死亡之眼消耗減半、移動加快。": "仅亚瑟可购买。所有数值回满并解除力竭；30 秒内伤害降低 45%、死亡之眼消耗减半、移动加快。",
    "死亡之眼（慢時間並自動標記敵人，開槍鍵自動瞄準射擊；消耗生命值下方的橙色條）": "死亡之眼（慢时间并自动标记敌人，开枪键自动瞄准射击；消耗生命值下方的橙色条）",
    "「亞瑟在我手上。想要他活着——明天潮水最高的時候，來舊碼頭找我。」": "「亚瑟在我手上。想要他活着——明天潮水最高的时候，来旧码头找我。」",
    "所有數值回到最強狀態並解除力竭；20 秒內受到的傷害降低 30%。": "所有数值回到最强状态并解除力竭；20 秒内受到的伤害降低 30%。",
    "按 1 2 3 4 或 Tab 切換主角 · 雷靠近同伴會被攻擊": "按 1 2 3 4 或 Tab 切换主角 · 雷靠近同伴会被攻击",
    "死亡之眼 · 慢時間啟動 · 按左鍵 / RT 自動射擊標記目標": "死亡之眼 · 慢时间启动 · 按左键 / RT 自动射击标记目标",
    "新任務「大劫案：黑潮拍賣夜」 · 混進拍賣夜，撬開黑潮商會金庫": "新任务「大劫案：黑潮拍卖夜」 · 混进拍卖夜，撬开黑潮商会金库",
    "亞瑟專屬興奮劑起效 · 全部數值回滿 · 30 秒強效增益": "亚瑟专属兴奋剂起效 · 全部数值回满 · 30 秒强效增益",
    "先去北岸貨倉看看。如果雷真的在那裡，亞瑟那邊也許還來得及。": "先去北岸货仓看看。如果雷真的在那里，亚瑟那边也许还来得及。",
    "新任務「宣戰」 · 雷把約翰和妮娜引開，點名要亞瑟一個人去": "新任务「宣战」 · 雷把约翰和妮娜引开，点名要亚瑟一个人去",
    "在商會金庫。假護照、快艇鑰匙，還有你的尾款，全鎖在一起。": "在商会金库。假护照、快艇钥匙，还有你的尾款，全锁在一起。",
    "按 E 購買醫藥用品（神奇補藥 / 小補藥 / 興奮劑）": "按 E 购买医药用品（神奇补药 / 小补药 / 兴奋剂）",
    "普通興奮劑起效 · 全部數值回到最強狀態（20 秒減傷）": "普通兴奋剂起效 · 全部数值回到最强状态（20 秒减伤）",
    "新任務「逆潮」 · 約翰和妮娜殺向舊碼頭，把亞瑟帶回來": "新任务「逆潮」 · 约翰和妮娜杀向旧码头，把亚瑟带回来",
    "立即將生命、體力、死亡之眼與護甲全部回滿，並解除力竭。": "立即将生命、体力、死亡之眼与护甲全部回满，并解除力竭。",
    "他還會回來拿快艇鑰匙和假護照。拍賣夜，商會金庫會開。": "他还会回来拿快艇钥匙和假护照。拍卖夜，商会金库会开。",
    "新任務「黑吃黑」 · 雷卷走尾款，黑潮幫不會善罷甘休": "新任务「黑吃黑」 · 雷卷走尾款，黑潮帮不会善罢甘休",
    "死亡之眼 · 亞瑟肺癌削弱：不再定身，與其他同伴相同": "死亡之眼 · 亚瑟肺癌削弱：不再定身，与其他同伴相同",
    "神奇補藥下肚 · 生命、體力、死亡之眼與護甲全部回滿": "神奇补药下肚 · 生命、体力、死亡之眼与护甲全部回满",
    "對講機裡傳來雷的聲音：「約翰，妮娜。你們來晚了。」": "对讲机里传来雷的声音：「约翰，妮娜。你们来晚了。」",
    "東西到手。黑潮幫的援兵也到了——三方混戰，殺出去！": "东西到手。黑潮帮的援兵也到了——三方混战，杀出去！",
    "走到大廳左後方的金庫門前，按 E 撬鎖並留在原地": "走到大厅左后方的金库门前，按 E 撬锁并留在原地",
    "AGAINST THE TIDE · 潮水將至": "AGAINST THE TIDE · 潮水将至",
    "力竭！接下來 4 分鐘內無法奔跑，先休息一下。": "力竭！接下来 4 分钟内无法奔跑，先休息一下。",
    "操作雷時不能接同伴的任務點——切回同伴再繼續。": "操作雷时不能接同伴的任务点——切回同伴再继续。",
    "新任務「收尾」 · 雷去黑潮幫的秘密碼頭收尾款": "新任务「收尾」 · 雷去黑潮帮的秘密码头收尾款",
    "新任務「病房」 · 亞瑟醒了，去北城醫院看看他": "新任务「病房」 · 亚瑟醒了，去北城医院看看他",
    "正在撬金庫 …… {0} 秒（待在原地別走開）": "正在撬金库 …… {0} 秒（待在原地别走开）",
    "那就別讓他如願。我把雷的人引到棧橋，你來開路。": "那就别让他如愿。我把雷的人引到栈桥，你来开路。",
    "隨機把生命、體力、死亡之眼或護甲中的一項回滿。": "随机把生命、体力、死亡之眼或护甲中的一项回满。",
    "「他故意留亞瑟一命，是要把我們引進下一章。」": "「他故意留亚瑟一命，是要把我们引进下一章。」",
    "亞瑟一個人去了舊碼頭。雷就是要把我們分開。": "亚瑟一个人去了旧码头。雷就是要把我们分开。",
    "死亡之眼 · 約翰的標記會定住敵人 3 秒": "死亡之眼 · 约翰的标记会定住敌人 3 秒",
    "派對結束了，諸位。把值錢的東西都留在原地。": "派对结束了，诸位。把值钱的东西都留在原地。",
    "鎮北 · 潮汐拍賣行門口 · 按 E 入場": "镇北 · 潮汐拍卖行门口 · 按 E 入场",
    "雷從後門潛進拍賣夜——目標：金庫裡的尾款。": "雷从后门潜进拍卖夜——目标：金库里的尾款。",
    "他醒了。但肺裡的傷沒有好，別讓他太激動。": "他醒了。但肺里的伤没有好，别让他太激动。",
    "力竭中 · 還需 {0} 秒才能繼續奔跑": "力竭中 · 还需 {0} 秒才能继续奔跑",
    "死亡之眼已耗盡，吃補藥或興奮劑可以恢復。": "死亡之眼已耗尽，吃补药或兴奋剂可以恢复。",
    "病房裡很安靜。陳醫生正在查看亞瑟的病歷。": "病房里很安静。陈医生正在查看亚瑟的病历。",
    "雷！尾款和快艇鑰匙是商會的！你敢黑吃黑？": "雷！尾款和快艇钥匙是商会的！你敢黑吃黑？",
    "「今晚我要見的是亞瑟。你們，別礙事。」": "「今晚我要见的是亚瑟。你们，别碍事。」",
    "走到大廳中央的服務台，按 E 控制全場": "走到大厅中央的服务台，按 E 控制全场",
    "切換成同伴後，雷會以敵人的身份出現。": "切换成同伴后，雷会以敌人的身份出现。",
    "只有亞瑟本人可以購買這支專屬興奮劑。": "只有亚瑟本人可以购买这支专属兴奋剂。",
    "夜色沉沉。亞瑟一個人走進舊碼頭倉庫。": "夜色沉沉。亚瑟一个人走进旧码头仓库。",
    "按 E 撬開金庫（留在原地 3 秒）": "按 E 撬开金库（留在原地 3 秒）",
    "空箱子，竊聽器還在閃。這裡沒有人。": "空箱子，窃听器还在闪。这里没有人。",
    "鎮南 · 東碼頭貨棧後方的秘密泊位": "镇南 · 东码头货栈后方的秘密泊位",
    "「約翰，妮娜。你們還是趕上了。」": "「约翰，妮娜。你们还是赶上了。」",
    "北城東側 · 跟着藍色導航光柱走": "北城东侧 · 跟着蓝色导航光柱走",
    "死亡之眼 · 開啟（約 5 秒）": "死亡之眼 · 开启（约 5 秒）",
    "不過……老闆說，死人不用拿錢。": "不过……老板说，死人不用拿钱。",
    "任務完成：{0}  +${1}": "任务完成：{0}  +${1}",
    "北城 · 醫藥用品 · 可進入": "北城 · 医药用品 · 可进入",
    "去約翰家門口，看看雷留下了什麼": "去约翰家门口，看看雷留下了什么",
    "拍賣夜開庫。想要，就自己來拿。": "拍卖夜开库。想要，就自己来拿。",
    "按 E 購買神奇補藥等醫藥用品": "按 E 购买神奇补药等医药用品",
    "普通小補藥起效 · {0}回滿": "普通小补药起效 · {0}回满",
    "進醫院病房，和陳醫生、亞瑟談談": "进医院病房，和陈医生、亚瑟谈谈",
    "金庫門口 · 按下 E 拿東西": "金库门口 · 按下 E 拿东西",
    "他還沒離島。他想先解決亞瑟。": "他还没离岛。他想先解决亚瑟。",
    "去潮汐拍賣行，混進黑潮拍賣夜": "去潮汐拍卖行，混进黑潮拍卖夜",
    "按 E 把尾款和鑰匙搬上快艇": "按 E 把尾款和钥匙搬上快艇",
    "按 E 與陳醫生交談（病房）": "按 E 与陈医生交谈（病房）",
    "死亡之眼：沒有可射擊的目標。": "死亡之眼：没有可射击的目标。",
    "第四章「逆潮」開始 · 收尾": "第四章「逆潮」开始 · 收尾",
    "錢不夠，{0}要 ${1}。": "钱不够，{0}要 ${1}。",
    "雷·卡斯蒂略，你還敢來醫院？": "雷·卡斯蒂略，你还敢来医院？",
    "今晚動手。三個人，夠了嗎？": "今晚动手。三个人，够了吗？",
    "他把我們支開。亞瑟有危險。": "他把我们支开。亚瑟有危险。",
    "倉庫裡傳來對講機的沙沙聲。": "仓库里传来对讲机的沙沙声。",
    "克頓鎮南排 · 亞瑟家門口": "克顿镇南排 · 亚瑟家门口",
    "去鎮南舊碼頭找黑潮幫接頭人": "去镇南旧码头找黑潮帮接头人",
    "各自拿各自的那份。別擋路。": "各自拿各自的那份。别挡路。",
    "同伴發現了雷——開火追殺！": "同伴发现了雷——开火追杀！",
    "按 E 和陳醫生、亞瑟交談": "按 E 和陈医生、亚瑟交谈",
    "按 E 和黑潮幫接頭人說話": "按 E 和黑潮帮接头人说话",
    "撬鎖中斷：你離開了金庫門。": "撬锁中断：你离开了金库门。",
    "第四章完成 · 亞瑟還活着": "第四章完成 · 亚瑟还活着",
    "醫藥用品 · 補藥與興奮劑": "医药用品 · 补药与兴奋剂",
    "醫院內 · 櫃台右側的病房": "医院内 · 柜台右侧的病房",
    "鎮東南 · 東碼頭貨棧後門": "镇东南 · 东码头货栈后门",
    "鎮東南 · 東碼頭貨棧門口": "镇东南 · 东码头货栈门口",
    "雷也來了！他從後門進去了！": "雷也来了！他从后门进去了！",
    "休息夠了，可以繼續奔跑。": "休息够了，可以继续奔跑。",
    "切換成約翰或妮娜再繼續。": "切换成约翰或妮娜再继续。",
    "去北岸舊貨倉搜查雷的蹤跡": "去北岸旧货仓搜查雷的踪迹",
    "四個人。我的命還撐得住。": "四个人。我的命还撑得住。",
    "尾款、鑰匙，都在我手上。": "尾款、钥匙，都在我手上。",
    "給我開槍！把尾款帶回去！": "给我开枪！把尾款带回去！",
    "鎮南 · 24H 便利店": "镇南 · 24H 便利店",
    "鎮南 · 潮汐號旁的棧橋": "镇南 · 潮汐号旁的栈桥",
    "鎮南舊泊位 · 碼頭盡頭": "镇南旧泊位 · 码头尽头",
    "……好。拍賣行門口見。": "……好。拍卖行门口见。",
    "「那就去把他帶回來。」": "「那就去把他带回来。」",
    "先下車再使用死亡之眼。": "先下车再使用死亡之眼。",
    "北城西側 · 空置貨倉": "北城西侧 · 空置货仓",
    "去南洋克頓醫院探望亞瑟": "去南洋克顿医院探望亚瑟",
    "按 E 和妮娜商量對策": "按 E 和妮娜商量对策",
    "按 E 搜查空的交貨點": "按 E 搜查空的交货点",
    "按 E 查看門口的信封": "按 E 查看门口的信封",
    "按 E 混入黑潮拍賣夜": "按 E 混入黑潮拍卖夜",
    "是約翰那夥人！叫守衛！": "是约翰那伙人！叫守卫！",
    "走到大門前按 E 離開": "走到大门前按 E 离开",
    "鎮南 · 舊碼頭倉庫外": "镇南 · 旧码头仓库外",
    "你在黑潮商會金庫裡。": "你在黑潮商会金库里。",
    "剩餘敵人 {0} 名": "剩余敌人 {0} 名",
    "去鎮南棧橋和妮娜會合": "去镇南栈桥和妮娜会合",
    "和妮娜商量怎麼救亞瑟": "和妮娜商量怎么救亚瑟",
    "在醫院門口和妮娜商量": "在医院门口和妮娜商量",
    "已購買並使用：{0}": "已购买并使用：{0}",
    "按 E 控制拍賣大廳": "按 E 控制拍卖大厅",
    "按 E 推開倉庫後門": "按 E 推开仓库后门",
    "擊退棧橋上的雷的手下": "击退栈桥上的雷的手下",
    "擊退黑潮幫的滅口槍手": "击退黑潮帮的灭口枪手",
    "死亡之眼：先拔出槍。": "死亡之眼：先拔出枪。",
    "死亡之眼：沒有彈藥。": "死亡之眼：没有弹药。",
    "第四章 · 南洋克頓": "第四章 · 南洋克顿",
    "鎮南 · 約翰家門口": "镇南 · 约翰家门口",
    "雷負傷從後門逃走了。": "雷负伤从后门逃走了。",
    "黑潮商會 · 拍賣夜": "黑潮商会 · 拍卖夜",
    "和黑潮幫接頭人說話": "和黑潮帮接头人说话",
    "大劫案：黑潮拍賣夜": "大劫案：黑潮拍卖夜",
    "帶着東西離開拍賣行": "带着东西离开拍卖行",
    "按 E 走進亞瑟家": "按 E 走进亚瑟家",
    "按 E 離開拍賣行": "按 E 离开拍卖行",
    "殺到東碼頭貨棧後門": "杀到东码头货栈后门",
    "沒有可標記的敵人。": "没有可标记的敌人。",
    "走。把亞瑟帶回來。": "走。把亚瑟带回来。",
    "門，在身後關上了。": "门，在身后关上了。",
    "黑潮幫接頭人 阿泰": "黑潮帮接头人 阿泰",
    "按 E 下車迎戰": "按 E 下车迎战",
    "搜刮接頭人的箱子": "搜刮接头人的箱子",
    "撬開黑潮商會金庫": "撬开黑潮商会金库",
    "繼續 · 第四章": "继续 · 第四章",
    "逆潮 · 已解鎖": "逆潮 · 已解锁",
    "那就別等他動手。": "那就别等他动手。",
    "亞瑟專屬興奮劑": "亚瑟专属兴奋剂",
    "擊退黑潮幫追兵": "击退黑潮帮追兵",
    "被同伴擊斃的。": "被同伴击毙的。",
    "趕往鎮南舊碼頭": "赶往镇南旧码头",
    "黑潮幫想滅口！": "黑潮帮想灭口！",
    "南洋克頓醫院": "南洋克顿医院",
    "回亞瑟家看看": "回亚瑟家看看",
    "按 E 離開": "按 E 离开",
    "控制拍賣大廳": "控制拍卖大厅",
    "清理大廳守衛": "清理大厅守卫",
    "這個老傻瓜。": "这个老傻瓜。",
    "進入：{0}": "进入：{0}",
    "金庫已打開。": "金库已打开。",
    "離開：{0}": "离开：{0}",
    "亞瑟·摩根": "亚瑟·摩根",
    "普通小補藥": "普通小补药",
    "普通興奮劑": "普通兴奋剂",
    "海風便利店": "海风便利店",
    "約翰·摩根": "约翰·摩根",
    "開始第四章": "开始第四章",
    "黑潮幫槍手": "黑潮帮枪手",
    "殺出重圍": "杀出重围",
    "神奇補藥": "神奇补药",
    "醫藥用品": "医药用品",
    "限購一支": "限购一支",
    "雷的槍手": "雷的枪手",
    "黑潮商會": "黑潮商会",
    "僅亞瑟": "仅亚瑟",
    "先下車": "先下车",
    "新任務": "新任务",
    "錢呢？": "钱呢？",
    "陳醫生": "陈医生",
    "體力條": "体力条",
    "黑潮幫": "黑潮帮",
    "宣戰": "宣战",
    "護甲": "护甲",
    "購買": "购买",
    "醫院": "医院",
    "體力": "体力",
    "屋裡空無一人。桌上壓着一張字條：「我的帳，我自己去算。——亞瑟」": "屋里空无一人。桌上压着一张字条：「我的帐，我自己去算。——亚瑟」",
    "雷卷走了尾款和快艇鑰匙。帳本上寫着——拍賣夜之後，他要去找亞瑟。": "雷卷走了尾款和快艇钥匙。帐本上写着——拍卖夜之后，他要去找亚瑟。",
    "新任务「大劫案：黑潮拍賣夜」 · 拍卖行门口按 E 混进拍卖夜": "新任务「大劫案：黑潮拍卖夜」 · 拍卖行门口按 E 混进拍卖夜",
    "箱子裡的帳本寫着：尾款、假護照、快艇鑰匙，全在黑潮商會金庫。": "箱子里的帐本写着：尾款、假护照、快艇钥匙，全在黑潮商会金库。",
    "金庫裡還有黑潮幫的黑帳本。拿到它，就能斷掉雷的退路。": "金库里还有黑潮帮的黑帐本。拿到它，就能断掉雷的退路。",
    "帳本已經在約翰手裡了。你們現在追我，是不是太晚了？": "帐本已经在约翰手里了。你们现在追我，是不是太晚了？",
    "雷的帳還沒算完。亞瑟還活着——第五章，舊碼頭。": "雷的帐还没算完。亚瑟还活着——第五章，旧码头。",
    "亞瑟還躺在醫院？正好。走之前，先把舊帳清掉。": "亚瑟还躺在医院？正好。走之前，先把旧帐清掉。",
    "金庫打開了。黑帳本、尾款、快艇鑰匙都在裡面。": "金库打开了。黑帐本、尾款、快艇钥匙都在里面。",
    "雷，尾款帶來了。商會說，今晚得把帳清乾淨。": "雷，尾款带来了。商会说，今晚得把帐清干净。",
    "切換成約翰或妮娜，回醫院查看黑帳本": "切换成约翰或妮娜，回医院查看黑帐本",
    "尾款和鑰匙歸我。黑帳本，你們留着。": "尾款和钥匙归我。黑帐本，你们留着。",
    "按 E 拿取黑帳本、尾款與快艇鑰匙": "按 E 拿取黑帐本、尾款与快艇钥匙",
    "把帳本帶出去！別讓它落在雷手裡！": "把帐本带出去！别让它落在雷手里！",
    "打開地圖（M）可以設定導航點。": "打开地图（M）可以设定导航点。",
    "去東碼頭貨棧和黑潮幫帳房對質": "去东码头货栈和黑潮帮帐房对质",
    "拿取黑帳本、尾款與快艇鑰匙": "拿取黑帐本、尾款与快艇钥匙",
    "按 E 和黑潮幫帳房對質": "按 E 和黑潮帮帐房对质",
    "雷的帳還沒算完。": "雷的帐还没算完。",
    "黑潮幫的帳房先生": "黑潮帮的帐房先生",
    "全篇共六章。第四章「逆潮」：雷黑吃黑捲走尾款，医院里的亚瑟醒来，四人各怀目的地闯进黑潮拍卖夜；约翰与妮娜追到栈桥，亚瑟只身赴约。": "全篇共六章。第四章「逆潮」：雷黑吃黑卷走尾款，医院里的亚瑟醒来，四人各怀目的地闯进黑潮拍卖夜；约翰与妮娜追到栈桥，亚瑟只身赴约。",
    "<b>六 章</b>序章「结案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰烬」、第四章「逆潮」已开放。<br>第四章：收尾、病房、大劫案：黑潮拍卖夜、黑吃黑、宣战、逆潮 —— 雷黑吃黑，亚瑟隻身赴约。": "<b>六 章</b>序章「结案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰烬」、第四章「逆潮」已开放。<br>第四章：收尾、病房、大劫案：黑潮拍卖夜、黑吃黑、宣战、逆潮 —— 雷黑吃黑，亚瑟只身赴约。",
    "屋裡空無一人。桌上壓著一張字條：「我的帳，我自己去算。——亞瑟」": "屋里空无一人。桌上压着一张字条：「我的帐，我自己去算。——亚瑟」",
    "雷捲走了尾款和快艇鑰匙。帳本上寫著——拍賣夜之後，他要去找亞瑟。": "雷卷走了尾款和快艇钥匙。帐本上写着——拍卖夜之后，他要去找亚瑟。",
    "箱子裡的帳本寫著：尾款、假護照、快艇鑰匙，全在黑潮商會金庫。": "箱子里的帐本写着：尾款、假护照、快艇钥匙，全在黑潮商会金库。",
    "雷的帳還沒算完。亞瑟還活著——第五章，舊碼頭。": "雷的帐还没算完。亚瑟还活着——第五章，旧码头。",
    "尾款和鑰匙歸我。黑帳本，你們留著。": "尾款和钥匙归我。黑帐本，你们留着。",
  };
  for (var _k in CH4_H) I18N.hant[_k] = CH4_H[_k];
  for (var _k2 in CH4_E) I18N.en[_k2] = CH4_E[_k2];
  for (var _a in CH4_ALIAS) {
    var _ak = CH4_ALIAS[_a];
    if (Object.prototype.hasOwnProperty.call(I18N.hant, _ak) && !Object.prototype.hasOwnProperty.call(I18N.hant, _a)) I18N.hant[_a] = I18N.hant[_ak];
    if (Object.prototype.hasOwnProperty.call(I18N.en, _ak) && !Object.prototype.hasOwnProperty.call(I18N.en, _a)) I18N.en[_a] = I18N.en[_ak];
  }
  I18N.hans = I18N.hans || {};
  for (var _h in CH4_HANS) I18N.hans[_h] = CH4_HANS[_h];
  for (var _k2 in CH4_E) I18N.en[_k2] = CH4_E[_k2];
  MENU_META_SRC = '<b>六 章</b>序章「结案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰烬」、第四章「逆潮」已开放。<br>第四章：收尾、病房、大劫案：黑潮拍卖夜、黑吃黑、宣战、逆潮 —— 雷黑吃黑，亚瑟隻身赴约。';
  /* ---------------- 狀態 ---------------- */
  var CH4 = {
    active: false, done: false, mi: 0, si: 0, hold: 0, stT: 0, endT: -1, lastAlive: -1,
    pendingEnter: false, pendingHook: null, pendingFns: [], timers: [],
    freeze: false, cracking: false, crackT: 0, vaultOpen: false, loot: false,
    waveRefs: [], hunters: [], hunterKind: '', heroTick: -1,
    exT: 0, buffT: 0, buffDmg: 1, buffDe: 1, buffSpd: 1,
    de: { on: false, energy: 100, marks: [], scanT: 0, toastT: -99, tex: null },
    armyBuys: 0, arthurBuyT: 0, allyPoint: null, allyLabel: '', noHunt: false
  };
  window.CH4 = CH4;
  var CH4_MISSIONS = null;
  var CH4_ITEMS = {
    miracle: { name: '神奇补药', icon: '補', price: 95, color: '#8ad8ff', desc: '立即将生命、体力、死亡之眼与护甲全部回满，并解除力竭。' },
    minipill: { name: '普通小补药', icon: '藥', price: 28, color: '#b8e08a', desc: '随机把生命、体力、死亡之眼或护甲中的一项回满。' },
    stim: { name: '普通兴奋剂', icon: '興', price: 120, color: '#ffb04a', desc: '所有数值回到最强状态并解除力竭；20 秒内受到的伤害降低 30%。' },
    arthur_stim: { name: '亚瑟专属兴奋剂', icon: '亞', price: 160, color: '#ff7a5a', desc: '仅亚瑟可购买。所有数值回满并解除力竭；30 秒内伤害降低 45%、死亡之眼消耗减半、移动加快。', arthurOnly: true }
  };

  function ch4Now() { return (typeof playedTime === 'number') ? playedTime : 0; }
  function ch4RawDt() { return (typeof window.__ch4RawDt === 'number' && window.__ch4RawDt > 0 && window.__ch4RawDt < 0.2) ? window.__ch4RawDt : 0.016; }
  function ch4Hero() { return HEROES[player.heroIndex] || HEROES[0]; }
  function ch4HeroIs(id) { return ch4Hero().id === id; }
  function ch4P() { return { x: player.pos.x, z: player.pos.z }; }
  function ch4Dist(x, z) { return Math.hypot(player.pos.x - x, player.pos.z - z); }
  function ch4Px(x, z) { return { x: x, z: z }; }

  /* ---------------- 數值 / 體力 / 增益 ---------------- */
  function ch4ClampHero() {
    if (typeof player.stamina !== 'number') player.stamina = 100;
    player.stamina = Math.max(0, Math.min(100, player.stamina));
    player.deadEye = Math.max(0, Math.min(100, player.deadEye === undefined ? CH4.de.energy : player.deadEye));
    CH4.de.energy = Math.max(0, Math.min(100, CH4.de.energy));
  }
  function ch4UpdateVitalsUI() {
    var hp = $('hp'), de = $('de'), st = $('st'), ar = $('ar');
    if (hp) hp.firstElementChild.style.width = Math.max(0, player.hp) + '%';
    if (ar) ar.firstElementChild.style.width = Math.max(0, player.armor) + '%';
    if (de) {
      de.firstElementChild.style.width = Math.max(0, CH4.de.energy) + '%';
      de.classList.toggle('on', !!CH4.de.on);
    }
    if (st) {
      var stv = (typeof player.stamina === 'number') ? player.stamina : 100;
      st.firstElementChild.style.width = stv + '%';
      st.classList.toggle('low', CH4.exT > 0 || stv <= 0.5);
    }
  }
  function ch4CanSprint() {
    if (!player || !player.alive || player.inCar) return false;
    if (CH4.exT > 0) return false;
    return (typeof player.stamina !== 'number' ? 100 : player.stamina) > 0.5;
  }
  function ch4SprintTick(dt, wantsRun, moving) {
    if (!player || !player.alive) return;
    if (typeof player.stamina !== 'number') player.stamina = 100;
    var rdt = ch4RawDt();
    if (wantsRun && moving) {
      if (CH4.exT > 0 || player.stamina <= 0.5) {
        player.stamina = 0;
        if (ch4Now() - (CH4.exToastT || -99) > 2.4) {
          CH4.exToastT = ch4Now();
          if (CH4.exT > 0) toast('力竭中 · 还需 {0} 秒才能继续奔跑', Math.ceil(CH4.exT));
        }
      } else {
        player.stamina -= rdt * 13;
        if (player.stamina <= 0) {
          player.stamina = 0;
          CH4.exT = 240;
          player.staminaOutT = true;
          toast('力竭！接下来 4 分钟内无法奔跑，先休息一下。');
          if (typeof rumble === 'function') rumble(0.5, 0.4, 160);
        }
      }
    } else {
      if (CH4.exT > 0) {
        CH4.exT -= rdt;
        if (CH4.exT <= 0) {
          CH4.exT = 0;
          player.stamina = 100;
          toast('休息够了，可以继续奔跑。');
        }
      } else if (player.stamina < 100) {
        player.stamina = Math.min(100, player.stamina + rdt * 5.5);
      }
    }
    ch4UpdateVitalsUI();
  }
  function ch4DamageMul() { return (CH4.buffT > 0) ? CH4.buffDmg : 1; }
  function ch4MoveMul() { return (CH4.buffT > 0) ? CH4.buffSpd : 1; }
  function ch4FullVitals(clearEx) {
    player.hp = 100; player.armor = 100;
    player.stamina = 100;
    if (clearEx !== false) CH4.exT = 0;
    CH4.de.energy = 100; player.deadEye = 100;
    ch4UpdateVitalsUI();
  }
  function ch4BuyItem(id) {
    var it = CH4_ITEMS[id];
    if (!it) return false;
    initAudio();
    if (it.arthurOnly && !ch4HeroIs('arthur')) {
      toast('只有亚瑟本人可以购买这支专属兴奋剂。');
      sfxClick();
      return false;
    }
    if (it.arthurOnly && CH4.arthurBuyT > 0) {
      toast('限购一支：本次已购买过亚瑟专属兴奋剂。');
      sfxClick();
      return false;
    }
    if (player.money < it.price) {
      toast('钱不够，{0}要 ${1}。', it.name, it.price);
      sfxClick();
      return false;
    }
    player.money -= it.price;
    updateCashUI();
    if (id === 'miracle') {
      ch4FullVitals(true);
      toast('神奇补药下肚 · 生命、体力、死亡之眼与护甲全部回满');
    } else if (id === 'minipill') {
      var pick = ['生命', '体力', '死亡之眼', '护甲'][Math.floor(Math.random() * 4)];
      if (pick === '生命') player.hp = 100;
      else if (pick === '护甲') player.armor = 100;
      else if (pick === '体力') { player.stamina = 100; CH4.exT = 0; }
      else { CH4.de.energy = 100; player.deadEye = 100; }
      ch4UpdateVitalsUI();
      toast('普通小补药起效 · {0}回满', pick);
    } else if (id === 'stim') {
      ch4FullVitals(true);
      CH4.buffT = 20; CH4.buffDmg = 0.7; CH4.buffDe = 1; CH4.buffSpd = 1;
      toast('普通兴奋剂起效 · 全部数值回到最强状态（20 秒减伤）');
    } else if (id === 'arthur_stim') {
      ch4FullVitals(true);
      CH4.buffT = 30; CH4.buffDmg = 0.55; CH4.buffDe = 0.5; CH4.buffSpd = 1.1;
      CH4.arthurBuyT = 1;
      toast('亚瑟专属兴奋剂起效 · 全部数值回满 · 30 秒强效增益');
    }
    sfxClick(); rumble(0.25, 0.3, 90);
    return true;
  }
  window.ch4BuyItem = ch4BuyItem;

  /* ---------------- 死亡之眼 ---------------- */
  function ch4MarkTex() {
    if (CH4.de.tex) return CH4.de.tex;
    var c = mkCanvas(128, 128), x = c.getContext('2d');
    x.clearRect(0, 0, 128, 128);
    x.strokeStyle = '#ff7a2a'; x.lineWidth = 15; x.lineCap = 'round';
    x.shadowColor = '#ff4a1a'; x.shadowBlur = 14;
    x.beginPath(); x.moveTo(24, 24); x.lineTo(104, 104); x.moveTo(104, 24); x.lineTo(24, 104); x.stroke();
    x.strokeStyle = '#ffe0a8'; x.lineWidth = 4; x.shadowBlur = 0;
    x.beginPath(); x.moveTo(28, 28); x.lineTo(100, 100); x.moveTo(100, 28); x.lineTo(28, 100); x.stroke();
    var t = new THREE.CanvasTexture(c);
    if (THREE.sRGBEncoding !== undefined) t.encoding = THREE.sRGBEncoding;
    CH4.de.tex = t; return t;
  }
  function ch4RemoveMark(mk) {
    if (!mk) return;
    if (mk.sp) {
      if (mk.sp.parent) mk.sp.parent.remove(mk.sp);
      if (mk.sp.material) mk.sp.material.dispose();
    }
    var i = CH4.de.marks.indexOf(mk);
    if (i >= 0) CH4.de.marks.splice(i, 1);
  }
  function ch4ClearMarks() {
    for (var i = CH4.de.marks.length - 1; i >= 0; i--) ch4RemoveMark(CH4.de.marks[i]);
    CH4.de.marks.length = 0;
  }
  function ch4LosEnemy(e) {
    var dx = e.pos.x - player.pos.x, dz = e.pos.z - player.pos.z;
    var d = Math.hypot(dx, dz) || 1;
    if (d > 52) return false;
    var dir = new THREE.Vector3(dx / d, 0, dz / d);
    var origin = new THREE.Vector3(player.pos.x, 1.3, player.pos.z);
    for (var b = 0; b < colliders.length; b++) {
      var ht = rayBox(origin, dir, colliders[b], d - 0.5);
      if (ht > 0 && ht < d - 0.6) return false;
    }
    return true;
  }
  function ch4MarkEnemy(e) {
    for (var i = 0; i < CH4.de.marks.length; i++) if (CH4.de.marks[i].e === e) return true;
    if (!ch4LosEnemy(e)) return false;
    var mat = new THREE.SpriteMaterial({ map: ch4MarkTex(), color: 0xffffff, transparent: true, depthTest: false, depthWrite: false });
    var sp = new THREE.Sprite(mat);
    sp.scale.set(0.62, 0.62, 1);
    sp.position.set(e.pos.x, (e.pos.y || 0.34) + 2.42, e.pos.z);
    sp.renderOrder = 999;
    scene.add(sp);
    CH4.de.marks.push({ e: e, sp: sp });
    return true;
  }
  function ch4DeScan(force) {
    var marks = 0;
    for (var i = 0; i < CH4.de.marks.length; i++) {
      var mk = CH4.de.marks[i];
      if (!mk.e || mk.e.dead) { ch4RemoveMark(mk); i--; } else marks++;
    }
    if (marks >= 6) return marks;
    for (var j = 0; j < enemies.length && marks < 6; j++) {
      var e = enemies[j];
      if (!e || e.dead) continue;
      if (!e.mesh || !e.mesh.parent) continue;
      if (ch4MarkEnemy(e)) marks++;
    }
    return marks;
  }
  function ch4ToggleDeadEye() {
    if (typeof running !== 'undefined' && !running) return false;
    if (!player || !player.alive) return false;
    if (CH4.freeze) return false;
    if (CH4.de.on) { ch4DeadEyeOff(); return false; }
    if (player.inCar) { toast('先下车再使用死亡之眼。'); return false; }
    ch4ClampHero();
    if (CH4.de.energy < 6) { toast('死亡之眼已耗尽，吃补药或兴奋剂可以恢复。'); return false; }
    var n = ch4DeScan(true);
    if (!n) { toast('没有可标记的敌人。'); return false; }
    CH4.de.on = true;
    CH4.de.scanT = 0;
    CH4.de.toastT = ch4Now();
    initAudio(); sfxClick();
    if (typeof rumble === 'function') rumble(0.45, 0.3, 140);
    if (ch4HeroIs('john')) toast('死亡之眼 · 约翰的标记会定住敌人 3 秒');
    else if (ch4HeroIs('arthur')) toast('死亡之眼 · 亚瑟肺癌削弱：不再定身，与其他同伴相同');
    else toast('死亡之眼 · 开启（约 5 秒）');
    ch4UpdateVitalsUI();
    return true;
  }
  function ch4DeadEyeOff(silent) {
    if (!CH4.de.on) { ch4ClearMarks(); return; }
    CH4.de.on = false;
    ch4ClearMarks();
    ch4UpdateVitalsUI();
    if (!silent && typeof sfxClick === 'function') sfxClick();
  }
  function ch4DeadEyeFire() {
    if (!CH4.de.on) return false;
    if (!player.alive) return true;
    if (player.fireCd > 0 || player.reloading > 0) return true;
    var W = (typeof g11CurrentDef === 'function') ? g11CurrentDef() : null;
    if (!W || W.kind !== 'gun') {
      var back = (player.lastGun && player.owned && player.owned[player.lastGun]) ? player.lastGun : 'pistol';
      if (typeof g11SelectWeapon === 'function' && player.owned && player.owned[back]) g11SelectWeapon(back, true);
      W = (typeof g11CurrentDef === 'function') ? g11CurrentDef() : null;
      if (!W || W.kind !== 'gun') { toast('死亡之眼：先拔出枪。'); return true; }
    }
    if (player.mag <= 0) {
      if (player.ammo > 0) { if (typeof reload === 'function') reload(); }
      else toast('死亡之眼：没有弹药。');
      return true;
    }
    ch4DeScan(false);
    var tgt = null;
    for (var i = 0; i < CH4.de.marks.length; i++) {
      var mk = CH4.de.marks[i];
      if (mk.e && !mk.e.dead && mk.e.mesh && mk.e.mesh.parent) { tgt = mk.e; break; }
    }
    if (!tgt) { toast('死亡之眼：没有可射击的目标。'); ch4DeadEyeOff(true); return true; }
    player.mag--;
    player.fireCd = 0.16;
    player.recoil = 1;
    if (typeof updateAmmoUI === 'function') updateAmmoUI();
    if (typeof g11SaveCurrent === 'function') g11SaveCurrent();
    initAudio(); if (typeof sfxShot === 'function') sfxShot(0.92);
    if (typeof rumble === 'function') rumble(0.62, 0.36, 95);
    if (typeof camPitch === 'number') camPitch = Math.max(-1.2, camPitch + 0.018);
    var mz = new THREE.Vector3(player.pos.x, 1.25, player.pos.z);
    try { if (player.mesh && player.mesh.userData.muzzle) player.mesh.userData.muzzle.getWorldPosition(mz); } catch (err) {}
    var tp = new THREE.Vector3(tgt.pos.x, 1.15, tgt.pos.z);
    if (typeof spawnFlash === 'function') spawnFlash(mz);
    if (typeof spawnTracer === 'function') spawnTracer(mz, tp.clone());
    var dmg = Math.round(((W && W.dmg) || 34) * 1.6);
    tgt.hp -= dmg;
    tgt.flash = 0.2;
    if (ch4HeroIs('john')) {
      tgt.ch4Root = Math.max(tgt.ch4Root || 0, 3.0);
    } else {
      var mk2 = null;
      for (var k = 0; k < CH4.de.marks.length; k++) if (CH4.de.marks[k].e === tgt) { mk2 = CH4.de.marks[k]; break; }
      ch4RemoveMark(mk2);
    }
    if (tgt.hp <= 0) {
      var mk3 = null;
      for (var m = 0; m < CH4.de.marks.length; m++) if (CH4.de.marks[m].e === tgt) { mk3 = CH4.de.marks[m]; break; }
      ch4RemoveMark(mk3);
      if (typeof killEnemy === 'function') killEnemy(tgt);
    }
    var left = 0;
    for (var j = 0; j < CH4.de.marks.length; j++) if (CH4.de.marks[j].e && !CH4.de.marks[j].e.dead) left++;
    if (left <= 0) ch4DeadEyeOff(true);
    return true;
  }
  function ch4DeTick(sdt, rdt) {
    if (!player || !player.alive) { if (CH4.de.on) ch4DeadEyeOff(true); return; }
    if (CH4.de.on) {
      CH4.de.energy -= rdt * 17 / Math.max(0.25, CH4.buffDe);
      player.deadEye = CH4.de.energy;
      if (CH4.de.energy <= 0) {
        CH4.de.energy = 0;
        ch4DeadEyeOff(true);
        toast('死亡之眼已耗尽，吃补药或兴奋剂可以恢复。');
      } else {
        CH4.de.scanT -= rdt;
        if (CH4.de.scanT <= 0) { CH4.de.scanT = 0.35; ch4DeScan(false); }
        for (var i = CH4.de.marks.length - 1; i >= 0; i--) {
          var mk = CH4.de.marks[i];
          if (!mk.e || mk.e.dead || !mk.e.mesh || !mk.e.mesh.parent) { ch4RemoveMark(mk); continue; }
          mk.sp.position.set(mk.e.pos.x, (mk.e.pos.y || 0.34) + 2.42, mk.e.pos.z);
          mk.sp.material.rotation += rdt * 0.6;
        }
      }
    } else {
      if (CH4.de.energy < 100) {
        CH4.de.energy = Math.min(100, CH4.de.energy + rdt * 2.2);
        player.deadEye = CH4.de.energy;
      }
      if (CH4.de.marks.length) ch4ClearMarks();
    }
    ch4UpdateVitalsUI();
  }
  function ch4TimeScale() {
    if (typeof CH4 !== 'undefined' && CH4.de && CH4.de.on) return 0.28;
    return 1;
  }
  window.ch4TimeScale = ch4TimeScale;
  window.ch4ToggleDeadEye = ch4ToggleDeadEye;
  window.ch4DeadEyeFire = ch4DeadEyeFire;
  window.ch4SprintTick = ch4SprintTick;
  window.ch4SprintAllowed = ch4CanSprint;
  window.ch4DamageMul = ch4DamageMul;
  window.ch4MoveMul = ch4MoveMul;
  window.ch4UpdateVitalsUI = ch4UpdateVitalsUI;

  /* ---------------- 醫藥用品商店 UI ---------------- */
  function renderPharmacy() {
    var tabs = $('shopTabs'), grid = $('shopGrid');
    tabs.style.display = 'flex'; tabs.innerHTML = '';
    var b0 = document.createElement('button');
    b0.textContent = L('医药用品'); b0.className = 'on'; tabs.appendChild(b0);
    grid.innerHTML = '';
    var order = ['miracle', 'minipill', 'stim', 'arthur_stim'];
    for (var i = 0; i < order.length; i++) {
      (function (id) {
        var it = CH4_ITEMS[id];
        var enabled = !(it.arthurOnly && !ch4HeroIs('arthur'));
        var d = document.createElement('div');
        d.className = 'fit' + (it.arthurOnly ? ' own' : '');
        var btnTxt = !enabled ? L('仅亚瑟') : L('购买');
        d.innerHTML = '<div class="swatch wsw" style="border-color:' + it.color + '"><b style="font-size:20px;color:' + it.color + '">' + it.icon + '</b><span>' + L('医药用品').toUpperCase() + '</span></div>' +
          '<div class="fn">' + L(it.name) + '</div><div class="fd">' + L(it.desc) + '</div>' +
          '<div class="fp" style="color:' + (enabled ? '#e8a24a' : '#77706a') + '">$ ' + it.price + '<small>' + (it.arthurOnly ? L('仅亚瑟') : '') + '</small></div>' +
          '<button class="fb ' + (enabled ? 'buy' : '') + '"' + (enabled ? '' : ' disabled') + '>' + btnTxt + '</button>';
        d.querySelector('.fb').addEventListener('click', function () {
          initAudio();
          if (!enabled) { toast('只有亚瑟本人可以购买这支专属兴奋剂。'); return; }
          ch4BuyItem(id);
          renderShop();
        });
        grid.appendChild(d);
      })(order[i]);
    }
    $('shopMoney').textContent = '$ ' + player.money.toLocaleString('en-US');
  }
  var _origRenderShop = window.renderShop;
  window.renderShop = function () {
    if (shopState.open && shopState.mode === 'pharmacy') { renderPharmacy(); return; }
    return _origRenderShop.apply(this, arguments);
  };
  var _origShopTitleText = window.shopTitleText;
  window.shopTitleText = function () {
    if (shopState.mode === 'pharmacy') return L('医药用品 · 补药与兴奋剂');
    return _origShopTitleText.apply(this, arguments);
  };

  /* ---------------- 新醫療 / 商店 / 大劫案場景建模 ---------------- */
  function ch4TexWindow(kind) {
    var c = mkCanvas(512, 256), x = c.getContext('2d');
    if (kind === 'hospital') {
      var g = x.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, '#f4fbfa'); g.addColorStop(0.6, '#cfe8e6'); g.addColorStop(1, '#7ea8a8');
      x.fillStyle = g; x.fillRect(0, 0, 512, 256);
      x.fillStyle = '#2a8a7a'; x.fillRect(0, 0, 512, 48);
      x.fillStyle = '#f0fffc'; x.font = '700 30px ' + SIGN_FONT; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('NANYANG CROYDON HOSPITAL', 256, 24);
      x.fillStyle = '#e8f4f2'; x.fillRect(210, 100, 92, 90); x.fillRect(210, 232, 92, 32); x.fillRect(210, 196, 92, 28);
      x.fillStyle = '#c83838'; x.fillRect(238, 112, 36, 78); x.fillRect(222, 132, 68, 36);
      x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(350, 92, 96, 110);
      x.strokeStyle = '#2a6a62'; x.lineWidth = 6; x.strokeRect(350, 92, 96, 110);
      x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.moveTo(20, 0); x.lineTo(110, 0); x.lineTo(30, 256); x.lineTo(-60, 256); x.closePath(); x.fill();
    } else {
      x.fillStyle = '#eef6ee'; x.fillRect(0, 0, 512, 256);
      x.fillStyle = '#2a6a8a'; x.fillRect(0, 0, 512, 52);
      x.fillStyle = '#fff'; x.font = '800 36px ' + SIGN_FONT; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('24H · SEA BREEZE', 256, 27);
      for (var r = 0; r < 3; r++) {
        x.fillStyle = '#c8d8d0'; x.fillRect(20, 78 + r * 56, 472, 6);
        for (var k = 0; k < 20; k++) {
          x.fillStyle = ['#e85a4a', '#f2b83a', '#4a8ae8', '#5ac878', '#e87ac0', '#f2f2e8'][(k + r + 2) % 6];
          x.fillRect(28 + k * 24, 44 + 78 + r * 56 - 28, 16, 28);
        }
      }
    }
    x.strokeStyle = '#1c2422'; x.lineWidth = 14; x.strokeRect(0, 0, 512, 256);
    var t = new THREE.CanvasTexture(c);
    if (THREE.sRGBEncoding !== undefined) t.encoding = THREE.sRGBEncoding;
    return t;
  }

  function ch4HospScene() {
    if (CH4.hold > 0 || CH4.freeze) return;
    if (!(chapter === 4 && CH4.active && !CH4.done && CH4.mi === 1 && CH4.si === 2)) {
      initAudio(); sfxClick();
      say('陈医生', '亚瑟需要静养。别让他再碰枪了。', 4200);
      return;
    }
    CH4.freeze = true; initAudio(); sfxClick();
    if (typeof clearNavPoint === 'function') clearNavPoint();
    var lines = [
      ['陈医生', '肺癌，中期。毒气灼伤了他的肺。他命大，但以后不能再像从前那样拼命了。', 5800],
      ['亚瑟·摩根', '（咳……）死不了。黑潮的金库，比我的肺要紧。', 4400],
      ['妮娜·哈洛', '黑潮商会明晚办「潮汐拍卖夜」，金库就在拍卖行楼下。黑账本、雷的尾款、快艇钥匙，全在里面。', 5800],
      ['约翰·摩根', '那就趁拍卖夜，把金库搬空。', 3200],
      ['陈医生', '他不能出院。', 2200],
      ['亚瑟·摩根', '（咳……）我坐轮椅去。', 2800]
    ];
    var total = ch4Lines(lines);
    ch4HoldAnd(total / 1000 + 0.45, function () { CH4.freeze = false; ch4Advance(); });
  }
  function ch4HospitalPointAct() {
    if (chapter === 4 && CH4.active && !CH4.done && CH4.mi === 1 && CH4.si === 2 && CH4.hold <= 0) {
      ch4HospScene();
      return;
    }
    initAudio(); sfxClick();
    say('陈医生', '病房里很安静。陈医生正在查看亚瑟的病历。', 5200);
  }

  function ch4BuildHospital(idx) {
    var def = { id: 'ch4hosp', title: '南洋克顿医院', w: 24, d: 16, h: 4.0, kind: 'shop' };
    var d = def.d, h = def.h, w = def.w;
    var it = g10NewInterior(def, idx);
    g10Shell(it, {
      floorTex: g10TTile(5, 3.4, '#d8e6e2', '#b8cec8'), wallTex: g10TWall(4, 2, false), wallColor: 0xcfe0dc,
      wain: 0x3e6660, rail: 0x24423c, ceil: 0x9fb4b0, door: 0x2e4a44, ceilZ: 1.6,
      lights: [
        { x: 0, z: 1.6, y: 3.55, c: 0xf0fbff, i: 2.1, dist: 16 },
        { x: 0, z: -4.2, y: 3.5, c: 0xecf8ff, i: 2.0, dist: 14 },
        { x: 7.2, z: -2.6, y: 3.3, c: 0xe0f4ff, i: 1.2, dist: 10 },
        { x: -6.8, z: 2.0, y: 3.3, c: 0xf4fcff, i: 0.9, dist: 9 }
      ]
    });
    var g = it.group;
    /* 櫃台 + 護士 */
    g10Counter(it, 0, -3.9, 8.0, 1.2, 1.1, 0x3a6a66, 0xc8d8d4);
    g10AddNpc(it, { skin: 0xe0b48c, hair: 0x2a1a16, hairStyle: 'bun', female: true, coat: 0xe8f0ee, shirt: 0x7ab8b0, pants: 0x3a5a56, accent: 0x2a8a7a, coatStyle: 'jacket' }, 0, -5.05, 0, 'clerk');
    g10B(g, 0.5, 0.08, 0.38, g10Mat({ color: 0xe8f0ee, r: 0.8 }), 1.6, 1.16, -3.9, 0.15);
    g10B(g, 0.5, 0.08, 0.38, g10Mat({ color: 0xd8e4e0, r: 0.8 }), 1.74, 1.22, -3.88, -0.1);
    /* 醫院招牌 */
    var hs = texSignBoard('南洋克顿医院', 'NANYANG CROYDON HOSPITAL', '#8affd8');
    g10B(g, 9.2, 2.2, 0.12, g10Mat({ color: 0x14201e, r: 0.5, env: 0.3 }), 0, 3.15, -d / 2 + 0.2, 0, true);
    g10Pl(g, 8.9, 1.9, g10Basic(0xffffff, hs), 0, 3.15, -d / 2 + 0.28, 0);
    /* 右側病房：三張病床 + 隔簾 */
    var beds = [-5.4, -2.6, 0.2];
    beds.forEach(function (bz, bi) {
      g10B(g, 0.96, 0.5, 2.05, g10Mat({ color: 0x4a5a5a, r: 0.5, m: 0.3 }), 8.9, 0.25, bz, 0);
      g10B(g, 0.9, 0.16, 1.9, g10Mat({ color: 0xf0f4f0, r: 0.85 }), 8.9, 0.58, bz, 0);
      g10B(g, 0.78, 0.1, 0.42, g10Mat({ color: 0xdce8f0, r: 0.9 }), 8.9, 0.71, bz - 0.7, 0);
      g10B(g, 0.88, 0.08, 1.1, g10Mat({ color: bi === 1 ? 0x6a9aa8 : 0x8ab8b0, r: 0.9 }), 8.9, 0.69, bz + 0.34, 0);
      g10B(g, 0.08, 0.92, 2.0, g10Mat({ color: 0x9ab0aa, r: 0.7, m: 0.2 }), 9.6, 0.9, bz, 0, true);
      g10Col(it, 8.9, bz, 0.55, 1.05);
      if (bi < 2) {
        g10Cy(g, 0.03, 0.03, 3.1, 8, g10Mat({ color: 0x7a8a88, r: 0.4, m: 0.5 }), 7.7, 1.55, bz - 1.05);
        g10B(g, 0.04, 2.0, 1.85, g10Mat({ color: 0xa8d4cc, r: 0.9, trans: true, op: 0.42 }), 7.7, 1.7, bz - 1.05, 0, true);
      }
    });
    /* 陳醫生與亞瑟（病房） */
    g10AddNpc(it, { skin: 0xd0a47c, hair: 0x3a3a3a, hairStyle: 'short', coat: 0xeef4f2, shirt: 0x6a9a94, pants: 0x3a4442, accent: 0x2a7a6a, coatStyle: 'long', beard: 0.25 }, 5.9, -3.2, 0.8, 'idle');
    g10AddNpc(it, { skin: 0xbe8e68, hair: 0x3a2a1c, hairStyle: 'rough', coat: 0xb8b0a0, shirt: 0xdce4e0, pants: 0x4a5a62, accent: 0x8a2f2a, coatStyle: 'shirt', beard: 0.8 }, 7.4, -1.8, Math.PI * 0.55, 'idle');
    /* 走廊長椅（左側） */
    [-4.7, -2.7].forEach(function (bz) {
      g10B(g, 0.62, 0.12, 1.8, g10Mat({ color: 0x3e6a66, r: 0.6 }), -8.7, 0.52, bz, 0);
      g10B(g, 0.12, 0.62, 1.8, g10Mat({ color: 0x2a504c, r: 0.6 }), -9.02, 0.9, bz, 0);
      [-0.7, 0.7].forEach(function (dz2) { g10B(g, 0.46, 0.44, 0.1, g10Mat({ color: 0x263e3a, r: 0.6 }), -8.7, 0.24, bz + dz2, 0); });
      g10Col(it, -8.7, bz, 0.45, 1.0);
    });
    /* 走廊扶手、告示牌、盆栽 */
    g10B(g, 0.06, 0.08, 10.0, g10Mat({ color: 0xc8d8d4, r: 0.4, m: 0.4 }), -w / 2 + 0.16, 1.15, 1.2, 0, true);
    g10B(g, 2.4, 1.3, 0.08, g10Mat({ color: 0x1c2a28, r: 0.5 }), -7.2, 2.2, -d / 2 + 0.18, 0, true);
    if (!G10T.hospBoard) G10T.hospBoard = g10TBoard(['OUTPATIENT', 'PHARMACY', 'WARD 2F'], '#12302c', '#a8ffe0', 512, 300);
    g10Pl(g, 2.2, 1.15, g10Mat({ map: G10T.hospBoard, r: 0.6 }), -7.2, 2.2, -d / 2 + 0.24, 0);
    g10Plant(it, -9.4, 5.8, 1.05);
    g10Plant(it, 9.6, 5.8, 1.05);
    /* 交互點 */
    g10Point(it, 0, -2.35, 2.0, '按 E 购买医药用品（神奇补药 / 小补药 / 兴奋剂）', function () { initAudio(); sfxClick(); openShop('pharmacy', null, null); }, { color: '#ff9a6a' });
    it.points.push({ x: 5.9, z: -2.1, r: 2.7, hint: '按 E 与陈医生交谈（病房）', act: ch4HospitalPointAct, color: '#8ad8ff' });
    return it;
  }

  function ch4BuildStore2(idx) {
    var def = { id: 'ch4store', title: '海风便利店', w: 18, d: 12, h: 3.2, kind: 'shop' };
    var d = def.d, h = def.h, w = def.w;
    var it = g10NewInterior(def, idx);
    g10Shell(it, {
      floorTex: g10TTile(5, 3.2, '#aebfc4', '#8aa2a8'), wallTex: g10TWall(3.6, 1.8, false), wallColor: 0xc4d4d6, wain: 0x2c4a5a, rail: 0x1a303a,
      ceil: 0x6c7a80, door: 0x263a44, ceilZ: 1.4,
      lights: [{ x: 0, z: 0, y: 2.85, c: 0xf2faff, i: 1.1, dist: 14 }, { x: 0, z: 3.8, y: 2.8, c: 0xf2faff, i: 0.55, dist: 9 }, { x: -5.0, z: -3.2, y: 2.8, c: 0xe4f2ff, i: 0.5, dist: 9 }]
    });
    var g = it.group;
    [-3.5, 0, 3.5].forEach(function (lx) { g10B(g, 0.24, 0.05, 4.4, g10Basic(0xd8f0f2), lx, h - 0.06, -0.6, 0, true); });
    [-6.0, -3.8].forEach(function (sx, i) { g10ShelfUnit(it, sx, -2.3, 3.6, 1.55, 0.72, Math.PI / 2, 0x456a7a, i === 1 ? 'bottles' : 'snacks'); });
    var coolX = [-6.2, -4.6, -3.0, -1.4];
    coolX.forEach(function (cx, ci) {
      g10B(g, 1.5, 2.35, 0.6, g10Mat({ color: 0x26323c, r: 0.4, m: 0.45, env: 0.6 }), cx, 1.175, -d / 2 + 0.5, 0);
      g10Pl(g, 1.32, 1.86, g10Basic(ci % 2 ? 0xd8f0ff : 0xc4e6ff), cx, 1.22, -d / 2 + 0.82, 0);
      for (var r = 0; r < 4; r++) for (var k = 0; k < 6; k++) {
        g10Cy(g, 0.05, 0.055, 0.22, 8, g10Mat({ color: [0xd83a2a, 0x2a6ad8, 0x2a9a5a, 0xe8b830, 0x8a3a9a, 0xe87a3a][(k + r + ci) % 6], r: 0.25, env: 0.6 }), cx - 0.5 + k * 0.2, 0.52 + r * 0.42, -d / 2 + 0.86);
      }
      g10B(g, 1.3, 1.9, 0.05, g10Mat({ color: 0x1a2228, r: 0.4, m: 0.5 }), cx - 0.64, 1.22, -d / 2 + 0.9, 0, true);
    });
    g10Col(it, -3.8, -d / 2 + 0.62, 3.2, 0.4);
    g10Counter(it, 5.2, 2.2, 3.2, 0.9, 1.0, 0x2f4a5a, 0x7e8e94);
    g10B(g, 0.42, 0.34, 0.4, g10Mat({ color: 0x2a2e32, r: 0.4, m: 0.4, env: 0.6 }), 5.8, 1.18, 2.2, 0);
    g10B(g, 0.28, 0.2, 0.03, g10Basic(0x8affd8), 5.8, 1.42, 2.12, 0, true);
    g10AddNpc(it, { skin: 0xd8ac84, hair: 0x2a1c14, hairStyle: 'short', coat: 0x2a6a8a, shirt: 0xf0ece0, pants: 0x23282c, accent: 0xf2c040, coatStyle: 'jacket', hat: 'cap', hatColor: 0x1e4a6a }, 5.2, 3.45, Math.PI, 'clerk');
    g10ShelfUnit(it, 5.2, d / 2 - 0.62, 3.4, 1.9, 0.3, Math.PI, 0x3a4a54, 'snacks');
    /* 冰櫃 */
    g10B(g, 1.5, 0.78, 0.9, g10Mat({ color: 0xb8c6ca, r: 0.35, m: 0.3, env: 0.7 }), -6.7, 0.39, 2.8, 0);
    g10B(g, 1.34, 0.04, 0.74, g10Basic(0xbfe8ff), -6.7, 0.8, 2.8, 0, true);
    g10B(g, 1.4, 0.1, 0.8, g10Mat({ color: 0x3a7ab8, r: 0.4, m: 0.2 }), -6.7, 0.86, 2.8, 0);
    g10Col(it, -6.7, 2.8, 0.8, 0.5);
    /* 醫藥用品小貨架（右側） */
    g10ShelfUnit(it, 8.0, -1.8, 2.4, 1.6, 0.42, -Math.PI / 2, 0x6a7a80, 'bottles');
    if (!G10T.seaBoard) G10T.seaBoard = g10TBoard(['SEA BREEZE 24H', 'MEDICAL · DRINKS · SNACKS'], '#124a62', '#eafff8', 512, 200);
    g10Pl(g, 3.6, 1.4, g10Mat({ map: G10T.seaBoard, r: 0.7 }), -1.6, 2.2, -d / 2 + 0.14, 0);
    g10Plant(it, 7.6, 4.9, 0.9);
    g10Point(it, 2.1, 0.2, 2.1, '按 E 购买神奇补药等医药用品', function () { initAudio(); sfxClick(); openShop('pharmacy', null, null); }, { color: '#ff9a6a' });
    it.points.push({ x: -5.8, z: 1.1, r: 2.0, hint: '按 E 买一瓶冰水（$5 · 解酒）', act: function () { g10Sober(); }, color: '#8ad8ff' });
    it.points.push({ x: 3.6, z: 0.8, r: 1.8, hint: '按 E 买急救包（$25 · 回满生命）', act: function () { g10BuyMedkit(); }, color: '#ffb04a' });
    return it;
  }

  function ch4HeistGeneric(which) {
    initAudio(); sfxClick();
    if (which === 'lobby') say('旁白', '派对结束了，诸位。把值钱的东西都留在原地。', 4200);
    else if (which === 'vault') say('旁白', '金库已打开。', 3000);
    else say('旁白', '你在黑潮商会金库里。', 3600);
  }

  function ch4BuildHeist(idx) {
    var def = { id: 'ch4vault', title: '黑潮商会 · 拍卖夜', w: 26, d: 20, h: 5.2, kind: 'shop' };
    var d = def.d, h = def.h, w = def.w;
    var it = g10NewInterior(def, idx);
    g10Shell(it, {
      floorTex: g10TMarble(4, 3, '#3a3632', '#14110e'), wallTex: g10TWall(4.4, 2.2, false), wallColor: 0x2e3a38,
      wain: 0x14100c, rail: 0xc9a25e, ceil: 0x16120e, door: 0x1c1410, ceilZ: 2.0, spawn: { x: 0, z: 8.2 },
      exitHint: '按 E 离开拍卖行', exitColor: '#ffcf70',
      lights: [
        { x: 0, z: 5.0, y: 4.5, c: 0xffd9a0, i: 2.1, dist: 18 },
        { x: 0, z: -3.2, y: 4.4, c: 0xffe2b0, i: 2.5, dist: 20 },
        { x: -8.4, z: -5.6, y: 3.7, c: 0xffb060, i: 1.6, dist: 11 },
        { x: 8.2, z: -1.6, y: 4.0, c: 0x8cb8ff, i: 1.15, dist: 12 }
      ]
    });
    var g = it.group;
    var gold = g10Mat({ color: 0xc9a25e, r: 0.28, m: 0.85, env: 0.95 });
    var darkWood = g10Mat({ color: 0x241a14, r: 0.55, env: 0.3 });
    var steel = g10Mat({ color: 0x3a4048, r: 0.35, m: 0.75, env: 0.8 });
    var steelL = g10Mat({ color: 0x7a8490, r: 0.28, m: 0.85, env: 0.95 });
    /* 舞台與拍賣台 */
    g10B(g, 12.0, 0.36, 4.0, darkWood, 0, 0.18, -7.7, 0);
    g10Col(it, 0, -7.7, 6.0, 2.0);
    g10B(g, 2.6, 0.34, 1.4, g10Mat({ color: 0x3a2416, r: 0.5 }), 0, 0.55, -7.6, 0);
    g10B(g, 1.8, 1.05, 0.72, g10Mat({ color: 0x5a3a22, r: 0.5 }), 0, 1.2, -7.8, 0);
    g10Cy(g, 0.03, 0.03, 0.38, 8, darkWood, 0.85, 1.52, -7.6);
    g10B(g, 0.56, 0.2, 0.4, g10Mat({ color: 0xb8bcc4, r: 0.25, m: 0.85, env: 1 }), -0.8, 1.25, -7.6, 0.2);
    g10AddNpc(it, { skin: 0xd0a47c, hair: 0x3a2a1c, hairStyle: 'slick', coat: 0x16181e, shirt: 0xe8e2d4, pants: 0x12141a, accent: 0xc9a25e, coatStyle: 'suit', hat: 'fedora', hatColor: 0x16181e }, 0, -8.9, 0, 'auctioneer');
    /* 黑潮商會大招牌 */
    var bs = texSignBoard('黑潮商会', 'BLACK TIDE SYNDICATE', '#ffcf70');
    g10B(g, 11.8, 2.35, 0.14, g10Mat({ color: 0x100c0a, r: 0.45, env: 0.35 }), 0, 4.15, -d / 2 + 0.22, 0, true);
    g10Pl(g, 11.4, 2.05, g10Basic(0xffffff, bs), 0, 4.15, -d / 2 + 0.31, 0);
    /* 黑金旗幟 */
    [-1, 1].forEach(function (s) {
      g10B(g, 1.35, 3.1, 0.05, g10Mat({ color: 0x120e0c, r: 0.7 }), s * 7.8, 3.2, -d / 2 + 0.3, 0, true);
      g10B(g, 0.62, 0.62, 0.07, gold, s * 7.8, 3.5, -d / 2 + 0.34, 0, true);
      g10Cy(g, 0.64, 0.64, 0.06, 22, gold, s * 7.8, 3.5, -d / 2 + 0.37, Math.PI / 2);
    });
    /* 大理石柱 */
    [-1, 1].forEach(function (s) {
      [-2.0, 3.4].forEach(function (cz) {
        g10Cy(g, 0.42, 0.46, 0.24, 18, g10Mat({ color: 0x1c1814, r: 0.5 }), s * 10.6, 0.12, cz);
        g10Cy(g, 0.34, 0.34, 4.4, 18, g10Mat({ color: 0x4a4640, r: 0.32, env: 0.5 }), s * 10.6, 2.45, cz);
        g10Cy(g, 0.48, 0.48, 0.2, 18, gold, s * 10.6, 4.66, cz);
        g10Col(it, s * 10.6, cz, 0.5, 0.5);
      });
    });
    /* 大廳中央服務台 */
    g10Counter(it, 0, 2.6, 4.6, 1.1, 1.05, 0x2a2420, 0x8a7a5a);
    g10B(g, 0.5, 0.36, 0.42, g10Mat({ color: 0x2a2e32, r: 0.4, m: 0.4, env: 0.6 }), 1.2, 1.24, 2.6, 0);
    g10B(g, 0.3, 0.2, 0.03, g10Basic(0xffcf70), 1.2, 1.48, 2.52, 0, true);
    /* 拍賣展示台（兩側） */
    [[-6.6, -1.4, 0xc9a25e], [-6.6, 1.2, 0x5a7a8a], [6.6, -1.4, 0x8a3a2a], [6.6, 1.2, 0xd8d0c0]].forEach(function (p, i) {
      g10B(g, 0.9, 0.92, 0.9, darkWood, p[0], 0.46, p[1], 0);
      g10B(g, 0.84, 0.62, 0.84, g10Mat({ color: 0xcfe4f0, r: 0.05, m: 0.4, env: 1, trans: true, op: 0.2 }), p[0], 1.24, p[1], 0, true);
      g10Cy(g, 0.1, 0.19, 0.44, 14, g10Mat({ color: p[2], r: 0.3, m: 0.25, env: 0.7 }), p[0], 1.14, p[1]);
      g10Col(it, p[0], p[1], 0.5, 0.5);
    });
    /* 金庫門（左後牆） */
    g10B(g, 4.4, 4.0, 0.5, steel, -9.3, 2.0, -d / 2 + 0.35, 0, true);
    g10B(g, 4.7, 0.24, 0.62, steelL, -9.3, 4.08, -d / 2 + 0.4, 0, true);
    g10B(g, 4.7, 0.24, 0.62, steelL, -9.3, 0.12, -d / 2 + 0.4, 0, true);
    [-1, 1].forEach(function (s) { g10B(g, 0.24, 4.0, 0.62, steelL, -9.3 + s * 2.28, 2.0, -d / 2 + 0.4, 0, true); });
    var vd = g10Cy(g, 1.35, 1.35, 0.36, 30, steelL, -9.3, 2.1, -d / 2 + 0.74, Math.PI / 2);
    vd.receiveShadow = true;
    g10Cy(g, 1.05, 1.05, 0.1, 30, steel, -9.3, 2.1, -d / 2 + 0.96, Math.PI / 2);
    var wheel = new THREE.Group(); wheel.position.set(-9.3, 2.1, -d / 2 + 1.08); g.add(wheel);
    var wh = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 10, 28), gold); wheel.add(wh);
    for (var sp = 0; sp < 4; sp++) { var spk = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.06), gold); spk.rotation.z = sp * Math.PI / 4; wheel.add(spk); }
    var hub = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.14, 14), gold); hub.rotation.x = Math.PI / 2; wheel.add(hub);
    it.vaultWheel = wheel;
    var vs = texSignBoard('金库', 'BLACK TIDE VAULT', '#ffcf70');
    g10B(g, 2.6, 0.66, 0.1, g10Mat({ color: 0x10100e, r: 0.5 }), -9.3, 4.55, -d / 2 + 0.55, 0, true);
    g10Pl(g, 2.48, 0.6, g10Basic(0xffffff, vs), -9.3, 4.55, -d / 2 + 0.62, 0);
    /* 金庫前贓物箱 */
    g10B(g, 1.1, 0.6, 0.7, g10Mat({ color: 0x4a3a22, r: 0.8, env: 0.15 }), -9.0, 0.3, -8.15, 0.12);
    g10B(g, 1.0, 0.48, 0.64, g10Mat({ color: 0x3a2e1c, r: 0.8 }), -9.05, 0.84, -8.15, -0.08);
    g10Col(it, -9.0, -8.15, 0.62, 0.46);
    /* 右側金條 / 保險箱陳列 */
    g10B(g, 1.5, 0.9, 0.9, g10Mat({ color: 0x24201a, r: 0.5, env: 0.3 }), 8.4, 0.45, -6.6, 0);
    for (var gi = 0; gi < 5; gi++) g10B(g, 0.26, 0.11, 0.13, gold, 7.95 + gi * 0.22, 0.96, -6.66, 0.05 * (gi % 2));
    g10Col(it, 8.4, -6.6, 0.85, 0.55);
    g10Plant(it, -11.2, 6.6, 1.2);
    g10Plant(it, 11.2, 6.6, 1.2);
    /* 交互點（供小地圖與非任務時の互動） */
    it.points.push({ x: 0, z: 4.0, r: 2.4, hint: '按 E 控制拍卖大厅', act: function () { ch4HeistGeneric('lobby'); }, color: '#ffcf70' });
    it.points.push({ x: -9.0, z: -6.6, r: 2.3, hint: '按 E 撬开金库（留在原地 3 秒）', act: function () { ch4HeistGeneric('vault'); }, color: '#8ad8ff' });
    it.points.push({ x: -9.0, z: -8.2, r: 2.0, hint: '按 E 拿取黑账本、尾款与快艇钥匙', act: function () { ch4HeistGeneric('loot'); }, color: '#ff9a6a' });
    return it;
  }

  /* ---------------- G10 構建掛鉤：醫院 / 鎮上便利店 / 大劫案場景 ---------------- */
  if (typeof G10_NORTH !== 'undefined') {
    var _hasHosp = false;
    for (var _ni = 0; _ni < G10_NORTH.length; _ni++) if (G10_NORTH[_ni].id === 'ch4hosp') _hasHosp = true;
    if (!_hasHosp) {
      G10_NORTH.push({ id: 'ch4hosp', title: '南洋克顿医院', x: 124, z: 124, w: 28, d: 18, h: 13.5, wall: 1, wallTint: 0xe4ece8, trim: 0x285a54, door: 0x1e4640, accent: 0x2a8a7a, awn: 0x1f6a60, window: 'hospitalCh4', sign: '南洋克顿医院', sub: 'NANYANG CROYDON HOSPITAL', signColor: '#8affd8', short: '医院', poiKind: 'hospital', poiSub: '北城 · 医药用品 · 可进入', color: '#8affd8' });
    }
  }
  var _origG10Build = window.g10Build;
  window.g10Build = function () {
    if (G10.built) return;
    TEX.windows = TEX.windows || {};
    TEX.windows.hospitalCh4 = ch4TexWindow('hospital');
    TEX.windows.storeCh4 = ch4TexWindow('store');
    _origG10Build.apply(this, arguments);
    /* 興建鎮南「海風便利店」外觀 */
    try {
      var sb = makeTownBuilding({ w: 16, d: 14, h: 8.0, wall: 2, wallTint: 0xd0e0e4, trim: 0x1e3a4a, door: 0x1c303c, accent: 0x2a7a9a, awn: 0x1f5f8a, window: 'storeCh4', sign: '海风便利店', sub: 'SEA BREEZE · 24H', signColor: '#8ad8ff', roof: 0x3a4a52, chimney: false });
      sb.position.set(65, 0.34, 222); sb.rotation.y = Math.PI; scene.add(sb);
      addCollider(65, 222, 8, 7);
      TOWN_RECTS.push({ x: 65, z: 222, w: 16, d: 14, kind: 'shop', color: '#8ad8ff' });
      POIS.push({ id: 'ch4store', kind: 'shop', x: 65, z: 213.7, name: '海风便利店', short: '便利店', sub: '镇南 · 24H 便利店', color: '#8ad8ff' });
      G10.doors.push({ interior: 'ch4store', x: 65, z: 213.7, r: 3.7 });
    } catch (err) { console.warn('ch4 store exterior', err); }
    /* 室內 */
    try { ch4BuildHospital(60); } catch (err2) { console.warn('ch4 hospital', err2); }
    try { ch4BuildStore2(61); } catch (err3) { console.warn('ch4 store', err3); }
    try { ch4BuildHeist(62); } catch (err4) { console.warn('ch4 heist', err4); }
    /* 夜貓便利店加設醫藥用品點 */
    try {
      var oldStore = G10.IT.store;
      if (oldStore) {
        oldStore.points.push({ x: 1.4, z: 0.4, r: 1.9, hint: '按 E 购买医药用品（神奇补药 / 小补药 / 兴奋剂）', act: function () { initAudio(); sfxClick(); openShop('pharmacy', null, null); }, color: '#ff9a6a' });
      }
    } catch (err5) { console.warn('ch4 store point', err5); }
  };

  /* =====================================================================
     第四章引擎：計時、鏡頭、同伴追殺、步驟工廠
     ===================================================================== */
  function ch4ClearTimers() { for (var i = 0; i < CH4.timers.length; i++) clearTimeout(CH4.timers[i]); CH4.timers.length = 0; }
  function ch4Later(fn, ms) {
    var id = setTimeout(function () {
      var i = CH4.timers.indexOf(id); if (i >= 0) CH4.timers.splice(i, 1);
      if (!CH4.active || CH4.done) return;
      try { fn(); } catch (err) { console.warn(err); }
    }, ms);
    CH4.timers.push(id); return id;
  }
  function ch4Lines(lines, startDelay, onDone) {
    var t = startDelay || 0;
    for (var i = 0; i < lines.length; i++) {
      (function (ln, at) { ch4Later(function () { say(ln[0], L(ln[1]), ln[2]); }, at); })(lines[i], t);
      t += lines[i][2];
    }
    if (onDone) ch4Later(onDone, t + 80);
    return t;
  }
  function ch4SetClock(h, m, quiet) { if (typeof g13SetTime === 'function') g13SetTime(h, 0, !!quiet); }
  function ch4ForceOnFoot() {
    if (player.inCar) {
      try { player.inCar.occupied = false; } catch (err) {}
      player.inCar = null;
      if (player.mesh) { player.mesh.visible = true; player.mesh.position.copy(player.pos); }
      player.vy = 0; player.onGround = true;
    }
  }
  function ch4ForceHero(idx) {
    if (player.heroIndex !== idx) { try { switchHero(idx, true); } catch (err) {} }
  }
  function ch4ExitInterior() {
    if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') {
      try { g10ExitNow(); } catch (err) {}
    }
  }
  function ch4ClearNpcs() {
    if (typeof clearNpcs === 'function') clearNpcs();
    if (CH4.tempNpcs) {
      for (var i = 0; i < CH4.tempNpcs.length; i++) {
        var m = CH4.tempNpcs[i];
        if (m && m.parent) m.parent.remove(m);
      }
      CH4.tempNpcs.length = 0;
    }
  }
  function ch4InteriorNpc(it, heroId, lx, lz, ry, cfg) {
    var mesh = heroId ? makeHero(heroById(heroId)) : makeNpc(cfg || {});
    mesh.position.set(lx, 0, lz); mesh.rotation.y = ry || 0;
    it.group.add(mesh);
    if (!CH4.tempNpcs) CH4.tempNpcs = [];
    CH4.tempNpcs.push(mesh);
    return mesh;
  }
  function ch4RemoveEnemySilent(e) {
    if (!e) return;
    if (e.ch4Mark) { try { ch4RemoveMark(e.ch4Mark); } catch (err) {} e.ch4Mark = null; }
    e.dead = true;
    if (e.mesh && e.mesh.parent) e.mesh.parent.remove(e.mesh);
    var idx = enemies.indexOf(e);
    if (idx >= 0) enemies.splice(idx, 1);
  }
  function ch4ClearEnemies() {
    for (var i = enemies.length - 1; i >= 0; i--) {
      if (enemies[i] && enemies[i].ch4Temp) ch4RemoveEnemySilent(enemies[i]);
    }
    CH4.hunters.length = 0; CH4.rayEnemy = null; CH4.waveRefs.length = 0;
  }
  function ch4ClearMyEnemies() {
    for (var i = enemies.length - 1; i >= 0; i--) {
      var e = enemies[i];
      if (!e) continue;
      if (e.ch4Hunter || e.ch4RayEnemy || e.ch4Temp) ch4RemoveEnemySilent(e);
    }
    CH4.hunters.length = 0; CH4.rayEnemy = null; CH4.waveRefs.length = 0;
  }
  function ch4ClearHunters() {
    for (var i = CH4.hunters.length - 1; i >= 0; i--) {
      var e = CH4.hunters[i];
      var ei = enemies.indexOf(e);
      if (ei >= 0) enemies.splice(ei, 1);
      if (e.ch4Mark) { try { ch4RemoveMark(e.ch4Mark); } catch (err) {} e.ch4Mark = null; }
      e.dead = true; e.ch4Hunter = false;
      if (e.mesh && e.mesh.parent) e.mesh.parent.remove(e.mesh);
    }
    CH4.hunters.length = 0; CH4.nextHuntT = 0; CH4.huntSaid = false;
  }
  function ch4ClearRayEnemy() {
    if (CH4.rayEnemy) {
      ch4RemoveEnemySilent(CH4.rayEnemy);
      CH4.rayEnemy = null;
    }
  }
  function ch4AliveCount() {
    var n = 0;
    for (var i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      if (e && !e.dead && !e.ch4Hunter && !e.ch4RayEnemy) n++;
    }
    return n;
  }
  function ch4HuntMsg() {
    var t = ch4Now();
    if (t - (CH4.huntMsgT || -99) < 4.2) return;
    CH4.huntMsgT = t;
    toast('雷是同伴的敌人！控制约翰、妮娜或亚瑟才能推进任务。');
  }
  function ch4HuntSpots(n) {
    var spots = [];
    if (typeof g10Active === 'function' && g10Active() && G10.active) {
      var it = G10.active;
      var loc = [[-it.w / 2 + 2.2, it.d / 2 - 2.6], [it.w / 2 - 2.2, it.d / 2 - 2.6], [0, -it.d / 2 + 2.6]];
      for (var i = 0; i < n; i++) {
        var p = loc[i % loc.length];
        spots.push({ x: it.ox + p[0] + (i >= 3 ? 1.6 : 0), z: it.oz + p[1] });
      }
      return spots;
    }
    var px = player.pos.x, pz = player.pos.z;
    var angs = [0.35, 2.45, -1.15, 3.9], ds = [6.2, 6.8, 5.8, 7.0];
    for (var j = 0; j < n; j++) {
      var a = angs[j % angs.length], dd = ds[j % ds.length];
      spots.push({ x: px + Math.cos(a) * dd, z: pz + Math.sin(a) * dd });
    }
    return spots;
  }
  function ch4SpawnHunters(count) {
    if (CH4.hunters.length) return;
    var cfgs = [
      { id: 'john', name: '约翰·摩根', coat: 0x8a2f2a, skin: 0xc89a72, line: '雷。你还敢出现在这里。' },
      { id: 'nina', name: '妮娜·哈洛', coat: 0x27404e, skin: 0xd0a47c, line: '别让他跑了。' },
      { id: 'arthur', name: '亚瑟·摩根', coat: 0x6a5a44, skin: 0xbe8e68, line: '（咳……）你出卖了我们，雷。' }
    ];
    var spots = ch4HuntSpots(count || 3);
    var list = [];
    for (var i = 0; i < spots.length; i++) {
      var c = cfgs[i % cfgs.length];
      var e = spawnEnemy(spots[i].x, spots[i].z, 140, { coat: c.coat, skin: c.skin });
      e.ch4Hunter = true; e.ch4HunterId = c.id; e.hp = 140; e.fireCd = 0.8 + i * 0.25;
      e.mesh.scale.set(1.02, 1.02, 1.02);
      list.push(e);
    }
    CH4.hunters = list;
    CH4.nextHuntT = ch4Now() + 14;
    if (!CH4.huntSaid) {
      CH4.huntSaid = true;
      toast('同伴发现了雷——他们直接开火了！');
      ch4Later(function () { if (CH4.active && CH4.hunters.length && ch4HeroIs('ray')) say('约翰·摩根', '你把我们卖了，现在还想来抢我们的活？', 3600); }, 260);
    }
  }
  function ch4RayAsEnemy() {
    if (CH4.rayEnemy) return CH4.rayEnemy;
    var it = G10.IT.ch4vault;
    if (!it) return null;
    var e = spawnEnemy(it.ox - 10.2, it.oz - 0.6, 160, { coat: 0x1c1c22, skin: 0xb98e6a });
    e.ch4RayEnemy = true; e.hp = 160;
    e.mesh.scale.set(1.04, 1.04, 1.04);
    CH4.rayEnemy = e;
    return e;
  }
  function ch4HuntTick(dt) {
    /* 清理已死亡或已被移除的 hunter */
    var alive = [];
    for (var i = 0; i < CH4.hunters.length; i++) {
      var h = CH4.hunters[i];
      if (h && !h.dead && enemies.indexOf(h) >= 0) alive.push(h);
    }
    CH4.hunters = alive;
    if (ch4HeroIs('ray')) {
      if (!CH4.hunters.length) {
        var threat = ch4RayThreat();
        if (threat && (!CH4.huntSaid || ch4Now() >= (CH4.nextHuntT || 0))) {
          ch4SpawnHunters(CH4.huntSaid ? 2 : 3);
        }
      }
    } else if (CH4.hunters.length) {
      CH4.calmT = (CH4.calmT || 0) + dt;
      if (CH4.calmT > 2.6) {
        ch4ClearHunters();
        CH4.huntSaid = false; CH4.calmT = 0;
        toast('同伴们收起了枪。');
      }
    } else { CH4.calmT = 0; }
  }

  /* ---------------- 步驟工廠 ---------------- */
  function ch4EnsureStep() {
    var m = CH4_MISSIONS && CH4_MISSIONS[CH4.mi];
    return (m && m.steps[CH4.si]) || null;
  }
  function ch4SetAlly(opt) {
    if (opt.companion) {
      CH4.allyPoint = { x: opt.x, z: opt.z, r: opt.r || 4.2, interior: opt.iid || '' };
      CH4.allyLabel = opt.nav || opt.title || '';
    } else {
      CH4.allyPoint = null; CH4.allyLabel = '';
    }
  }
  function ch4GoStep(opt) {
    return {
      companion: !!opt.companion,
      enter: function () {
        CH4.freeze = false;
        ch4SetAlly(opt);
        if (opt.nav && !opt.iid) setNavPoint(opt.x, opt.z, opt.nav, opt.navKind || 'mission');
        else if (typeof clearNavPoint === 'function') clearNavPoint();
        setObjective(opt.title, opt.sub);
        if (opt.onEnter) opt.onEnter();
        if (opt.carToast && player.inCar) {
          ch4Later(function () {
            var st = ch4EnsureStep(); if (CH4.active && !CH4.done && st === this && player.inCar) toast(opt.carToast);
          }.bind(this), 900);
        }
      },
      update: function () {
        var r = opt.r || 4.2;
        if (opt.companion && ch4HeroIs('ray')) {
          if (ch4Dist(opt.x, opt.z) < r + 1.6) ch4HuntMsg();
          return false;
        }
        if (ch4Dist(opt.x, opt.z) < r) {
          if (player.inCar && !opt.byCar) {
            if (ch4Now() - (CH4.carMsgT || -99) > 3) { CH4.carMsgT = ch4Now(); toast(opt.carToast || '先下车再靠近。'); }
            return false;
          }
          if (opt.onArrive) opt.onArrive();
          return true;
        }
        return false;
      }
    };
  }
  function ch4TalkStep(opt) {
    var st = {
      companion: !!opt.companion,
      enter: function () {
        CH4.freeze = false;
        ch4SetAlly(opt);
        if (opt.nav && !opt.iid) setNavPoint(opt.x, opt.z, opt.nav, opt.navKind || 'mission');
        else if (typeof clearNavPoint === 'function') clearNavPoint();
        setObjective(opt.obj || opt.title, opt.sub);
        if (opt.onEnter) opt.onEnter();
      },
      hint: opt.hint,
      can: function () {
        if (player.inCar) return false;
        if (CH4.hold > 0 || CH4.freeze) return false;
        return ch4Dist(opt.x, opt.z) < (opt.r || 4.6);
      },
      interact: function () { if (opt.onInteract) opt.onInteract(); },
      update: function () {
        if (opt.companion && ch4HeroIs('ray')) {
          if (ch4Dist(opt.x, opt.z) < (opt.r || 4.6) + 0.6) ch4HuntMsg();
        }
        if (opt.update) return opt.update();
        return false;
      }
    };
    return st;
  }
  /* 室內互動步驟（拍賣夜金庫大廳） */
  function ch4InteriorStep(opt) {
    var st = {
      companion: !!opt.companion,
      enter: function () {
        CH4.freeze = false;
        ch4SetAlly(opt);
        var it = G10.IT[opt.iid];
        if (it) setNavPoint(it.ox + opt.lx, it.oz + opt.lz, opt.nav || opt.title, 'mission');
        setObjective(opt.title, opt.sub);
        if (opt.onEnter) opt.onEnter();
      },
      update: function () {
        if (opt.companion && ch4HeroIs('ray')) {
          var it0 = G10.IT[opt.iid];
          if (it0 && dist2(player.pos.x, player.pos.z, it0.ox + opt.lx, it0.oz + opt.lz) < (opt.r || 2.6) + 1.0) ch4HuntMsg();
        }
        if (opt.update) return opt.update();
        return false;
      }
    };
    return st;
  }
  function ch4WaveStep(opt) {
    return {
      companion: !!opt.companion,
      enter: function () {
        CH4.lastAlive = -1; CH4.freeze = false;
        ch4SetAlly(opt);
        if (typeof clearNavPoint === 'function') clearNavPoint();
        ch4ClearNpcs();
        if (!opt.pre) {
          for (var i = 0; i < opt.spots.length; i++) {
            var e = spawnEnemy(opt.spots[i][0], opt.spots[i][1], opt.hp || 105, opt.opts || {});
            e.ch4Temp = true;
            if (opt.bossIdx === i) { e.boss = true; e.hp = (opt.hp || 105) + 45; }
          }
          setObjective(opt.title, L('剩余敌人 {0} 名', opt.spots.length));
        } else {
          setObjective(opt.title, L('剩余敌人 {0} 名', ch4AliveCount()));
        }
        if (opt.onEnter) opt.onEnter();
        if (player.inCar) {
          ch4Later(function () { if (CH4.active && !CH4.done && player.inCar) toast('按 E 下车迎战'); }, 900);
        }
      },
      update: function () {
        if (opt.companion && ch4HeroIs('ray')) { ch4HuntMsg(); return false; }
        var n = ch4AliveCount();
        if (n !== CH4.lastAlive) {
          CH4.lastAlive = n;
          if (n > 0) setObjective(opt.title, L('剩余敌人 {0} 名', n));
        }
        if (n === 0 && opt.onClear) opt.onClear();
        return n === 0;
      }
    };
  }
  function ch4Advance() {
    var m = CH4_MISSIONS && CH4_MISSIONS[CH4.mi];
    if (!m) return;
    CH4.si++;
    if (CH4.si >= m.steps.length) { ch4MissionDone(); return; }
    if (CH4.hold > 0) CH4.pendingEnter = true; else ch4EnterStep();
  }
  function ch4EnterStep() {
    var m = CH4_MISSIONS && CH4_MISSIONS[CH4.mi];
    var st = m && m.steps[CH4.si];
    if (!st) return;
    CH4.stT = 0; CH4.lastAlive = -1;
    CH4.noHunt = !st.companion;
    if (!st.companion) { ch4ClearHunters(); CH4.huntSaid = false; }
    var dd0 = $('dialog'); if (dd0) dd0.classList.remove('on');
    if (st.enter) { try { st.enter(); } catch (err) { console.warn('CH4 enter step', CH4.mi, CH4.si, err); } }
  }
  function ch4MissionDone() {
    if (!CH4_MISSIONS) return;
    var m = CH4_MISSIONS[CH4.mi];
    if (!m) return;
    if (m.reward) { player.money += m.reward; if (typeof updateCashUI === 'function') updateCashUI(); }
    toast(L('任务完成：{0}  +${1}', L(m.title), m.reward || 0));
    CH4.mi++; CH4.si = 0;
    if (CH4.mi >= CH4_MISSIONS.length) { ch4Finale(); return; }
    var nm = CH4_MISSIONS[CH4.mi];
    CH4.pendingHook = nm.hook || nm.title;
    CH4.hold = Math.max(CH4.hold, 1.0);
    CH4.pendingEnter = true;
  }
  function ch4OnHoldEnd() {
    var p = CH4.pendingEnter; CH4.pendingEnter = false;
    if (p) ch4EnterStep();
    if (CH4.pendingFns.length) {
      var fns = CH4.pendingFns.slice(); CH4.pendingFns.length = 0;
      for (var i = 0; i < fns.length; i++) { try { fns[i](); } catch (err) { console.warn(err); } }
    }
    if (CH4.pendingHook) {
      var h = CH4.pendingHook; CH4.pendingHook = null;
      var miAt = CH4.mi;
      ch4Later(function () { if (CH4.active && CH4.mi === miAt) say('新任务', L(h), 5000); }, 460);
    }
  }
  function ch4HoldAnd(sec, fn) {
    CH4.hold = Math.max(CH4.hold, sec);
    if (fn) CH4.pendingFns.push(fn);
  }

  /* ---------------- 大劫案輔助 ---------------- */
  function ch4SpawnHeistGuards(spots, hp) {
    var it = G10.IT.ch4vault; if (!it) return;
    var coats = [0x14181e, 0x1e2228, 0x181c20, 0x24201c, 0x101418];
    for (var i = 0; i < spots.length; i++) {
      var e = spawnEnemy(it.ox + spots[i][0], it.oz + spots[i][1], hp || 100, { coat: coats[i % coats.length], skin: 0xb98e6a });
      e.ch4Temp = true; e.fireCd = 0.9 + i * 0.18;
    }
  }
  function ch4EnterHeist() {
    if (G10.active || typeof g10Enter !== 'function') return;
    if (!(chapter === 4 && CH4.active && !CH4.done && CH4.mi === 2 && CH4.si === 0)) return;
    initAudio(); sfxClick();
    g10Enter('ch4vault');
  }
  function ch4HeistLobbyScene() {
    if (CH4.hold > 0 || CH4.freeze) return;
    CH4.freeze = true;
    if (typeof clearNavPoint === 'function') clearNavPoint();
    initAudio(); sfxClick();
    var lines = [
      ['约翰·摩根', '拍卖夜，半个黑潮帮都在大厅里。', 3200],
      ['拍卖师', '各位贵宾，今晚的最后一件拍品——', 3400],
      ['约翰·摩根', '就是现在。控制大厅。', 2800]
    ];
    var total = ch4Lines(lines);
    ch4HoldAnd(total / 1000 + 0.35, function () {
      CH4.freeze = false;
      ch4SpawnHeistGuards([[5.4, 4.2], [-6.0, 3.6], [7.0, -2.2], [-7.2, -2.4]], 100);
      toast('大厅警卫冲上来了！');
      ch4Advance();
    });
  }
  function ch4HeistVaultCrack() {
    if (CH4.cracking || CH4.vaultOpen || CH4.hold > 0) return;
    CH4.cracking = true; CH4.crackT = 3.0;
    if (typeof clearNavPoint === 'function') clearNavPoint();
    initAudio(); sfxClick();
    if (typeof rumble === 'function') rumble(0.35, 0.3, 110);
    toast('开始撬金库……留在原地 3 秒');
  }
  function ch4HeistLootScene() {
    if (CH4.hold > 0 || CH4.freeze) return;
    CH4.freeze = true;
    CH4.loot = true;
    if (typeof clearNavPoint === 'function') clearNavPoint();
    initAudio(); sfxClick();
    var lines = [
      ['妮娜·哈洛', '黑账本到手。雷的尾款也在这——一分不少。', 3800],
      ['约翰·摩根', '快艇钥匙也拿了。雷的退路，没了。', 3400],
      ['雷·卡斯蒂略', '把钥匙放下。那是我的东西。', 3000],
      ['约翰·摩根', '你有本事就自己来拿。', 3000]
    ];
    var total = ch4Lines(lines);
    ch4HoldAnd(total / 1000 + 0.35, function () {
      CH4.freeze = false;
      ch4SpawnHeistGuards([[0, -3.0], [-6.4, -3.4], [6.2, -3.6], [-2.6, 6.2], [4.0, 6.4]], 110);
      toast('黑潮援兵冲进金库大厅！');
      ch4Advance();
    });
  }

  /* ---------------- 六個任務 ---------------- */
  function ch4BuildMissions() {
    var M = [];

    /* ---------- 任務一：收尾 ---------- */
    M.push({
      title: '收尾', hook: '新任务「收尾」 · 去东码头泊位拿雷的尾款', reward: 350,
      steps: [
        ch4GoStep({
          x: 62, z: 258, r: 4.6, nav: '东码头泊位', navKind: 'mission',
          title: '去东码头泊位收尾款', sub: '第三章之后 · 雷带着尾款赴约，黑潮帮约他今晚结账',
          onEnter: function () {
            ch4ClearMyEnemies(); ch4ClearHunters(); ch4ClearNpcs(); ch4ExitInterior();
            ch4ForceHero(1); ch4SetClock(23.0, 0, true);
            CH4.huntSaid = false;
            setNpc('ch4_atai', null, 66.4, 258.2, -Math.PI / 2, { skin: 0xb98e6a, hair: 0x1c1614, hairStyle: 'short', coat: 0x1c2026, shirt: 0xd8d0c0, pants: 0x16181c, accent: 0x3a7a8a, coatStyle: 'jacket', hat: 'fedora', hatColor: 0x16181c, beard: 0.35 });
          },
          onArrive: function () {
            ch4ForceOnFoot(); ch4ForceHero(1); CH4.freeze = true;
            if (typeof clearNavPoint === 'function') clearNavPoint();
            var lines = [
              ['阿泰', '雷。你迟到了。尾款就在箱子里，自己点。', 3600],
              ['雷·卡斯蒂略', '黑潮的规矩，是先交货、再付钱。', 3300],
              ['阿泰', '今晚的货已经进了商会金库。你那份——老板说，留给你自己来拿。', 4600],
              ['雷·卡斯蒂略', '……所以这是要灭口。', 2800],
              ['阿泰', '别怪我。动手！', 2400]
            ];
            var total = ch4Lines(lines);
            CH4.hold = total / 1000 + 0.45;
          }
        }),
        ch4WaveStep({
          title: '杀出重围', hp: 95,
          spots: [[72.5, 260.0], [70.0, 252.5], [56.5, 260.0], [74.0, 255.0]],
          onEnter: function () {
            CH4.freeze = false;
            ch4Later(function () { say('雷·卡斯蒂略', '想黑吃黑？那就看谁先倒下。', 3400); }, 350);
          }
        }),
        ch4TalkStep({
          x: 62, z: 260.4, r: 4.0, title: '检查尾款箱', obj: '检查尾款箱', sub: '泊位边的木箱被撬开了',
          hint: '按 E 检查尾款箱',
          onInteract: function () {
            if (CH4.hold > 0 || CH4.freeze) return;
            CH4.freeze = true; initAudio(); sfxClick();
            var lines = [
              ['雷·卡斯蒂略', '空的。', 2400],
              ['雷·卡斯蒂略', '尾款、假护照、快艇钥匙……全锁在黑潮商会的金库里。', 4400],
              ['雷·卡斯蒂略', '他们想黑吃黑。那我就自己去拿。', 3400]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.35, function () { CH4.freeze = false; ch4Advance(); });
          }
        })
      ]
    });

    /* ---------- 任務二：病房 ---------- */
    M.push({
      title: '病房', hook: '新任务「病房」 · 换成约翰、妮娜或亚瑟，去医院看望亚瑟', reward: 400,
      steps: [
        ch4GoStep({
          x: 124, z: 134.5, r: 4.6, nav: '南洋克顿医院', navKind: 'hospital', companion: true,
          title: '去医院看望亚瑟', sub: '按 Alt / 十字键下换人 · 用约翰、妮娜或亚瑟前往；雷靠近会被同伴追杀',
          carToast: '先下车，医院门口有同伴在等',
          onEnter: function () {
            ch4ClearMyEnemies(); ch4ClearNpcs(); ch4ExitInterior();
            ch4SetClock(10.5, 1, true); CH4.huntSaid = false;
            if (ch4HeroIs('ray')) ch4Later(function () { if (CH4.active && CH4.mi === 1 && ch4HeroIs('ray')) toast('雷与同伴敌对：换成约翰、妮娜或亚瑟才能继续。'); }, 900);
          }
        }),
        ch4TalkStep({
          x: 124, z: 134.5, r: 4.9, companion: true,
          title: '进入医院', obj: '进入南洋克顿医院', sub: '医院门口 · 按 E 进入',
          hint: '按 E 进入南洋克顿医院',
          onInteract: function () { initAudio(); sfxClick(); if (typeof g10Enter === 'function') g10Enter('ch4hosp'); },
          update: function () { return !!(typeof g10Active === 'function' && g10Active() && G10.active && G10.active.id === 'ch4hosp'); }
        }),
        {
          companion: true, iid: 'ch4hosp', ilx: 5.9, ilz: -2.1, ir: 3.0, ihint: '按 E 与陈医生交谈',
          enter: function () {
            CH4.freeze = false;
            ch4SetAlly({ companion: true, x: 0, z: 0 });
            var it = G10.IT.ch4hosp;
            if (it) {
              setNavPoint(it.ox + 5.9, it.oz - 2.1, '病房', 'mission');
              CH4.allyPoint = { x: it.ox + 5.9, z: it.oz - 2.1, r: 3.0, interior: 'ch4hosp' };
              CH4.allyLabel = '病房';
            }
            setObjective('与陈医生交谈', '病房里 · 约翰、妮娜和亚瑟都在等你');
          },
          update: function () {},
          onInteract: function () { ch4HospScene(); }
        },
        ch4TalkStep({
          x: 12, z: 189.6, r: 5.0, nav: '黑潮拍卖行', companion: true,
          title: '去黑潮拍卖行踩点', obj: '去黑潮拍卖行踩点', sub: '镇上 · 拍卖行门口 · 明晚就是「潮汐拍卖夜」',
          hint: '按 E 等天黑的拍卖夜',
          onEnter: function () {
            ch4ExitInterior(); ch4ClearNpcs(); ch4SetClock(18.0, 1, true);
            setNpc('ch4_john', 'john', 8.4, 188.0, 0.4);
            setNpc('ch4_nina', 'nina', 15.6, 188.0, -0.4);
            setNpc('ch4_arthur', 'arthur', 12.0, 187.6, 0);
          },
          onInteract: function () {
            if (CH4.hold > 0 || CH4.freeze) return;
            CH4.freeze = true; initAudio(); sfxClick();
            var lines = [
              ['约翰·摩根', '明晚拍卖夜，黑潮的人都会聚在这。', 3400],
              ['妮娜·哈洛', '我走内场后门，把出口控制住。', 3200],
              ['亚瑟·摩根', '（咳……）我坐轮椅进去。金库，交给我。', 4000],
              ['约翰·摩根', '一起进，一起出。', 2800]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.4, function () { CH4.freeze = false; ch4Advance(); });
          }
        })
      ]
    });

    /* ---------- 任務三：大劫案：黑潮拍賣夜 ---------- */
    M.push({
      title: '大劫案：黑潮拍卖夜', hook: '新任务「大劫案：黑潮拍賣夜」 · 拍卖行门口按 E 混进拍卖夜', reward: 1500,
      steps: [
        {
          companion: false,
          enter: function () {
            CH4.freeze = false; CH4.cracking = false; CH4.crackT = 0; CH4.vaultOpen = false; CH4.loot = false;
            ch4ClearMyEnemies(); ch4ClearHunters(); ch4ClearNpcs(); ch4ExitInterior();
            CH4.huntSaid = false;
            CH4.rayEnemy = null;
            ch4SetClock(20.5, 2, true);
            setNavPoint(12, 189.6, '黑潮拍卖行', 'mission');
            setObjective('大劫案：黑潮拍卖夜', '拍卖行门口 · 按 E 混进拍卖夜（随时可切换四位主角）');
            CH4.allyPoint = null;
          },
          update: function () {
            return !!(typeof g10Active === 'function' && g10Active() && G10.active && G10.active.id === 'ch4vault');
          }
        },
        {
          companion: true, iid: 'ch4vault', ilx: 0, ilz: 4.0, ir: 2.9, ihint: '按 E 控制拍卖大厅',
          enter: function () {
            CH4.freeze = false;
            var it = G10.IT.ch4vault;
            if (it) setNavPoint(it.ox, it.oz + 4.0, '拍卖大厅', 'mission');
            setObjective('控制拍卖大厅', '黑潮拍卖夜 · 大厅服务台前按 E');
            CH4.allyPoint = null;
            ch4Later(function () {
              if (!CH4.active || CH4.done || CH4.mi !== 2 || CH4.si !== 1) return;
              if (!(typeof g10Active === 'function' && g10Active() && G10.active && G10.active.id === 'ch4vault')) return;
              if (!ch4HeroIs('ray')) {
                var had = !!CH4.rayEnemy;
                var re = ch4RayAsEnemy();
                if (re && !had) say('雷·卡斯蒂略', '金库里的东西，我一个人搬得动。', 4000);
              }
            }, 1900);
          },
          onInteract: function () { ch4HeistLobbyScene(); }
        },
        ch4WaveStep({
          pre: true, companion: true, title: '控制拍卖大厅',
          onEnter: function () {
            CH4.freeze = false;
            ch4Later(function () { if (CH4.active && CH4.mi === 2 && CH4.si === 2) say('妮娜·哈洛', '警卫！小心二楼和两侧！', 3200); }, 300);
          }
        }),
        {
          companion: true, iid: 'ch4vault', ilx: -9.0, ilz: -6.6, ir: 2.7, ihint: '按 E 撬开金库（留在原地 3 秒）',
          enter: function () {
            CH4.freeze = false;
            var it = G10.IT.ch4vault;
            if (it) setNavPoint(it.ox - 9.0, it.oz - 6.6, '金库大门', 'mission');
            setObjective('撬开金库', '大厅已控制 · 左后方金库门前按 E，留在原地 3 秒');
          },
          onInteract: function () { ch4HeistVaultCrack(); },
          update: function () {}
        },
        {
          companion: true, iid: 'ch4vault', ilx: -9.0, ilz: -8.2, ir: 2.9, ihint: '按 E 拿取黑账本、尾款与快艇钥匙',
          enter: function () {
            CH4.freeze = false;
            var it = G10.IT.ch4vault;
            if (it) setNavPoint(it.ox - 9.0, it.oz - 8.2, '金库赃物', 'mission');
            setObjective('搬空金库', '金库已打开 · 拿上黑账本、雷的尾款和快艇钥匙');
          },
          onInteract: function () { ch4HeistLootScene(); },
          update: function () {}
        },
        ch4WaveStep({
          pre: true, companion: true, title: '杀出拍卖行',
          onEnter: function () {
            CH4.freeze = false;
            ch4Later(function () { if (CH4.active && CH4.mi === 2 && CH4.si === 5) say('妮娜·哈洛', '正门走不通了，往正门出口杀出去！', 3400); }, 300);
          }
        }),
        {
          companion: true, iid: 'ch4vault', ilx: 0, ilz: 8.3, ir: 2.3, ihint: '按 E 带赃物离开拍卖行',
          enter: function () {
            CH4.freeze = false;
            var it = G10.IT.ch4vault;
            if (it) setNavPoint(it.ox, it.oz + 8.4, '拍卖行正门', 'mission');
            setObjective('带着赃物离开', '大厅已清空 · 从正门离开拍卖行');
          },
          onInteract: function () {
            if (CH4.hold > 0 || CH4.freeze) return;
            CH4.freeze = true; initAudio(); sfxClick();
            var lines = [
              ['约翰·摩根', '账本在我们手里。黑潮的账，够他们喝一壶了。', 3600],
              ['妮娜·哈洛', '雷呢？', 2200],
              ['约翰·摩根', '……他刚才还在金库里。', 3200]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.4, function () {
              CH4.freeze = false; ch4ExitInterior(); ch4ClearRayEnemy(); ch4Advance();
            });
          },
          update: function () {}
        }
      ]
    });

    /* ---------- 任務四：黑吃黑 ---------- */
    M.push({
      title: '黑吃黑', hook: '新任务「黑吃黑」 · 去东码头货栈找黑潮帮算账', reward: 500,
      steps: [
        ch4GoStep({
          x: 62, z: 234.6, r: 4.9, nav: '东码头货栈', navKind: 'mission',
          title: '去东码头货栈', sub: '雷带着尾款和快艇钥匙，反咬了黑潮帮一口',
          onEnter: function () {
            ch4ClearMyEnemies(); ch4ClearHunters(); ch4ClearNpcs(); ch4ExitInterior();
            ch4SetClock(21.5, 2, true); CH4.huntSaid = false;
            setNpc('ch4_boss', null, 62, 235.8, Math.PI, { skin: 0xb08560, hair: 0x141414, hairStyle: 'short', coat: 0x14161a, shirt: 0xd0d0c8, pants: 0x101216, accent: 0xc9a25e, coatStyle: 'suit', hat: 'fedora', hatColor: 0x121418, beard: 0.4 });
          },
          onArrive: function () {
            ch4ForceOnFoot(); CH4.freeze = true;
            if (typeof clearNavPoint === 'function') clearNavPoint();
            var lines = [
              ['黑潮管事', '雷！你拿了钱还敢回来？账本的事，老板很不高兴。', 4200],
              ['雷·卡斯蒂略', '钱和钥匙归我。账本在约翰手里——你们去找他要。', 3600],
              ['雷·卡斯蒂略', '顺便说一句，你们金库的警铃，是我关的。', 3400],
              ['黑潮管事', '做掉他！', 2200]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.45, function () { CH4.freeze = false; ch4Advance(); });
          }
        }),
        ch4WaveStep({
          title: '击退黑潮追兵', hp: 105,
          spots: [[56.0, 230.2], [68.0, 230.2], [52.5, 236.0], [72.0, 236.0], [62.0, 226.5]],
          onEnter: function () {
            CH4.freeze = false;
            ch4Later(function () { say('雷·卡斯蒂略', '来得好。正好试试新到手的枪。', 3000); }, 300);
          }
        }),
        ch4GoStep({
          x: 78, z: 258, r: 4.6, nav: '南泊位', navKind: 'mission',
          title: '去南泊位搬快艇', sub: '东码头南边 · 快艇停在泊位',
          carToast: '先下车，快艇停在泊位边',
          onArrive: function () {
            ch4ForceOnFoot(); CH4.freeze = true;
            if (typeof clearNavPoint === 'function') clearNavPoint();
            var lines = [
              ['雷·卡斯蒂略', '快艇、尾款、钥匙，一样不少。', 3200],
              ['雷·卡斯蒂略', '在离岛之前，还有一件事要办。', 3000],
              ['雷·卡斯蒂略', '亚瑟·摩根还活着。他知道的太多了。', 3800]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.4, function () { CH4.freeze = false; ch4Advance(); });
          }
        }),
        ch4GoStep({
          x: 124, z: 134.5, r: 4.9, nav: '南洋克顿医院', navKind: 'hospital', companion: true,
          title: '回医院找约翰他们', sub: '按 Alt / 十字键下换成约翰、妮娜或亚瑟 · 控制雷靠近会被同伴追杀',
          carToast: '先下车，医院门口有人',
          onEnter: function () {
            ch4ClearNpcs(); ch4ClearMyEnemies(); CH4.huntSaid = false; ch4SetClock(22.0, 2, true);
            setNpc('ch4_john', 'john', 120.4, 134.0, 0.5);
            setNpc('ch4_nina', 'nina', 127.6, 134.0, -0.5);
            if (ch4HeroIs('ray')) ch4Later(function () { if (CH4.active && CH4.mi === 3 && ch4HeroIs('ray')) toast('雷与同伴敌对：换成约翰、妮娜或亚瑟才能继续。'); }, 900);
          }
        }),
        ch4TalkStep({
          x: 124, z: 134.5, r: 5.2, companion: true,
          title: '把雷的事告诉同伴', obj: '把雷的事告诉约翰和妮娜', sub: '医院门口 · 按 E 告诉他们',
          hint: '按 E 把雷的事告诉约翰和妮娜',
          onInteract: function () {
            if (CH4.hold > 0 || CH4.freeze) return;
            CH4.freeze = true; initAudio(); sfxClick();
            var lines = [
              ['约翰·摩根', '雷跑了？尾款和快艇钥匙都被他带走了？', 3800],
              ['妮娜·哈洛', '他还会回来。亚瑟在病房里，他不会放过亚瑟。', 4000],
              ['亚瑟·摩根', '（咳……）让他来。我就在这。', 3800],
              ['约翰·摩根', '谁也别单独行动。', 2800]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.4, function () { CH4.freeze = false; ch4Advance(); });
          }
        })
      ]
    });

    /* ---------- 任務五：宣戰 ---------- */
    M.push({
      title: '宣战', hook: '新任务「宣战」 · 去约翰家看看那封信', reward: 450,
      steps: [
        ch4GoStep({
          x: -48, z: 213.7, r: 4.2, nav: '约翰的家', companion: true,
          title: '去约翰家', sub: '镇上 · 约翰家门口 · 门缝里塞着一封信',
          onEnter: function () {
            ch4ClearMyEnemies(); ch4ClearNpcs(); ch4ExitInterior();
            ch4SetClock(9.0, 3, true); CH4.huntSaid = false;
          }
        }),
        ch4TalkStep({
          x: -48, z: 213.7, r: 4.6, companion: true,
          title: '读信', obj: '读那封信', sub: '约翰家门口 · 门缝里的信',
          hint: '按 E 读信',
          onInteract: function () {
            if (CH4.hold > 0 || CH4.freeze) return;
            CH4.freeze = true; initAudio(); sfxClick();
            var lines = [
              ['信', '「亚瑟·摩根：今晚潮水退的时候，旧码头见。只准你一个人来。——雷」', 5600],
              ['约翰·摩根', '他要对亚瑟下手。', 2800],
              ['妮娜·哈洛', '信纸上有黑潮的印记。太明显了……像是故意要我们看见。', 4400],
              ['约翰·摩根', '先找到亚瑟再说。', 3000]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.4, function () { CH4.freeze = false; ch4Advance(); });
          }
        }),
        ch4GoStep({
          x: -118, z: 158, r: 4.6, nav: '北岸旧货仓', companion: true,
          title: '去北岸旧货仓搜查', sub: '北边 · 雷可能在这里留了线索',
          onEnter: function () { ch4SetClock(17.5, 3, true); }
        }),
        ch4TalkStep({
          x: -118, z: 158, r: 4.8, companion: true,
          title: '搜查旧货仓', obj: '搜查北岸旧货仓', sub: '旧货仓里空无一人',
          hint: '按 E 搜查旧货仓',
          onInteract: function () {
            if (CH4.hold > 0 || CH4.freeze) return;
            CH4.freeze = true; initAudio(); sfxClick();
            var lines = [
              ['妮娜·哈洛', '空的。但地上有新鲜的车辙。', 3200],
              ['约翰·摩根', '他故意把地点选在北岸，好让我们离亚瑟远一点。', 4000],
              ['字条', '「亚瑟，别等他们。——雷」', 3200],
              ['约翰·摩根', '回镇上去，亚瑟家。', 2800]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.4, function () { CH4.freeze = false; ch4Advance(); });
          }
        }),
        ch4GoStep({
          x: 42, z: 213.7, r: 4.2, nav: '亚瑟的家', companion: true,
          title: '赶去亚瑟家', sub: '镇南 · 亚瑟家门口 · 门没锁',
          onEnter: function () { ch4SetClock(19.5, 3, true); }
        }),
        ch4TalkStep({
          x: 42, z: 213.7, r: 4.6, companion: true,
          title: '查看亚瑟留下的字条', obj: '查看亚瑟留下的字条', sub: '亚瑟家门口 · 门没锁',
          hint: '按 E 查看字条',
          onInteract: function () {
            if (CH4.hold > 0 || CH4.freeze) return;
            CH4.freeze = true; initAudio(); sfxClick();
            var lines = [
              ['旁白', '门没锁。桌上压着一张字条。', 3400],
              ['字条', '「我去了。别跟来。要是明天我还没回来——去找雷。」', 4800],
              ['约翰·摩根', '这个老混蛋……', 2400],
              ['妮娜·哈洛', '旧码头。现在就走。', 2600]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.4, function () { CH4.freeze = false; ch4Advance(); });
          }
        }),
        ch4GoStep({
          x: 16, z: 243, r: 5.2, nav: '旧码头', companion: true,
          title: '去旧码头', sub: '镇南 · 旧码头 · 潮水正在退去',
          onEnter: function () { ch4SetClock(21.0, 3, true); },
          onArrive: function () {
            ch4ForceOnFoot(); CH4.freeze = true;
            if (typeof clearNavPoint === 'function') clearNavPoint();
            var lines = [
              ['旁白', '旧码头空无一人，只有潮声。', 3400],
              ['旁白', '仓库的铁门半开着。里面，亚瑟慢慢踱着步。', 4200],
              ['旁白', '门在身后关上了。', 3000],
              ['约翰·摩根', '亚瑟？……', 2400]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.45, function () { CH4.freeze = false; ch4Advance(); });
          }
        })
      ]
    });

    /* ---------- 任務六：逆潮 ---------- */
    M.push({
      title: '逆潮', hook: '新任务「逆潮」 · 约上妮娜，去旧码头找雷算账', reward: 700,
      steps: [
        ch4GoStep({
          x: 16, z: 243, r: 5.4, nav: '旧码头', companion: true,
          title: '逆潮', sub: '约上妮娜 · 回旧码头找雷的手下',
          onEnter: function () {
            ch4ClearMyEnemies(); ch4ClearNpcs(); ch4ClearHunters(); ch4ExitInterior();
            ch4SetClock(22.0, 3, true); CH4.huntSaid = false;
            setNpc('ch4_nina', 'nina', 18.0, 243.0, -0.7);
          },
          onArrive: function () { ch4ForceOnFoot(); }
        }),
        ch4TalkStep({
          x: 18, z: 243.5, r: 5.6, companion: true,
          title: '与妮娜会合', obj: '与妮娜会合', sub: '旧码头 · 栈桥边',
          hint: '按 E 与妮娜交谈',
          onInteract: function () {
            if (CH4.hold > 0 || CH4.freeze) return;
            CH4.freeze = true; initAudio(); sfxClick();
            var lines = [
              ['妮娜·哈洛', '雷的人在旧栈桥后面设了卡。他们没打算让我们活着离开。', 4400],
              ['约翰·摩根', '那就一路打过去。', 2600],
              ['妮娜·哈洛', '东码头的货栈是他们的退路。拿下后门，就能逼雷出来。', 4400]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.4, function () { CH4.freeze = false; ch4Advance(); });
          }
        }),
        ch4WaveStep({
          title: '击退旧码头的枪手', hp: 110, companion: true,
          spots: [[6.0, 236.0], [26.0, 236.0], [8.0, 252.0], [24.0, 252.0], [16.0, 232.0]],
          onEnter: function () {
            CH4.freeze = false;
            ch4Later(function () { if (CH4.active && CH4.mi === 5 && CH4.si === 2) say('约翰·摩根', '雷的狗腿子。一个都别放跑。', 3200); }, 300);
          }
        }),
        ch4GoStep({
          x: 62, z: 234.6, r: 4.9, nav: '东码头货栈后门', companion: true,
          title: '推进到东码头货栈后门', sub: '镇东南 · 东码头货栈后门',
          carToast: '先下车，货栈后门就在前面',
          onEnter: function () { ch4ClearNpcs(); }
        }),
        ch4TalkStep({
          x: 62, z: 234.6, r: 5.2, companion: true,
          title: '逼雷现身', obj: '逼雷现身', sub: '货栈后门 · 对讲机在响',
          hint: '按 E 触发对讲机',
          onInteract: function () {
            if (CH4.hold > 0 || CH4.freeze) return;
            CH4.freeze = true; initAudio(); sfxClick();
            if (typeof clearNavPoint === 'function') clearNavPoint();
            var lines = [
              ['旁白', '货栈后门空着。柜台上的对讲机忽然响了。', 4000],
              ['雷·卡斯蒂略', '约翰。你比我猜的来得快。', 3400],
              ['约翰·摩根', '雷！把亚瑟交出来！', 3000],
              ['雷·卡斯蒂略', '亚瑟在我手上。明天潮水最高的时候，来旧码头找我。', 4800],
              ['雷·卡斯蒂略', '把妮娜也带上。我给你们准备了一场葬礼。', 4400],
              ['妮娜·哈洛', '……明天。旧码头。', 2800]
            ];
            var total = ch4Lines(lines);
            ch4HoldAnd(total / 1000 + 0.5, function () { CH4.freeze = false; ch4Advance(); });
          }
        })
      ]
    });

    CH4_MISSIONS = M;
    return M;
  }

  /* =====================================================================
     第四章每幀更新、互動與生命週期
     ===================================================================== */
  function ch4RayThreat() {
    if (!ch4HeroIs('ray')) return false;
    if (typeof g10Active === 'function' && g10Active() && G10.active) {
      if (G10.active.id === 'ch4hosp') return true;
      if (G10.active.id === 'ch4vault') {
        var st0 = ch4EnsureStep();
        return !!(st0 && st0.companion);
      }
      return false;
    }
    if (ch4Dist(124, 134.5) < 11.5) return true;
    if (typeof HOMES !== 'undefined') {
      for (var i = 0; i < HOMES.length; i++) {
        var hm = HOMES[i];
        if (!hm || hm.hero === 'ray') continue;
        if (ch4Dist(hm.x, hm.doorZ) < 9.8) return true;
      }
    }
    if (CH4.allyPoint) {
      var ap = CH4.allyPoint;
      if (!ap.interior && ch4Dist(ap.x, ap.z) < (ap.r || 4.2) + 5.5) return true;
    }
    return false;
  }
  function ch4Update(dt) {
    if (!player || !player.alive) { if (CH4.de.on) ch4DeadEyeOff(true); return; }
    var rdt = ch4RawDt();
    ch4DeTick(dt, rdt);
    if (CH4.buffT > 0) {
      CH4.buffT -= rdt;
      if (CH4.buffT <= 0) {
        CH4.buffT = 0; CH4.buffDmg = 1; CH4.buffDe = 1; CH4.buffSpd = 1;
        toast('兴奋剂效果结束了。');
      }
    }
    ch4ClampHero();
    ch4UpdateVitalsUI();
    if (!CH4.active || CH4.done) return;
    CH4.stT += dt;
    ch4HuntTick(dt);
    if (CH4.rayEnemy) {
      if (CH4.rayEnemy.dead || enemies.indexOf(CH4.rayEnemy) < 0) CH4.rayEnemy = null;
      else if (CH4.rayEnemy.hp <= 35) {
        ch4ClearRayEnemy();
        toast('雷带着人从侧门退走了。');
      }
    }
    if (CH4.hold > 0) {
      CH4.hold -= dt;
      if (CH4.hold <= 0) { CH4.hold = 0; ch4OnHoldEnd(); }
      return;
    }
    if (CH4.endT > 0) {
      CH4.endT -= dt;
      if (CH4.endT <= 0) { CH4.endT = -1; ch4Finale(); }
      return;
    }
    if (CH4.cracking) {
      CH4.crackT -= dt;
      var vit = (typeof G10 !== 'undefined' && G10.IT) ? G10.IT.ch4vault : null;
      if (vit && vit.vaultWheel) vit.vaultWheel.rotation.z += dt * 3.2;
      if (CH4.crackT <= 0) {
        CH4.cracking = false; CH4.crackT = 0; CH4.vaultOpen = true; CH4.freeze = false;
        toast('金库打开了！');
        if (typeof rumble === 'function') rumble(0.5, 0.5, 90);
        if (typeof sfxClick === 'function') sfxClick();
        ch4Advance();
      }
      return;
    }
    var m = CH4_MISSIONS && CH4_MISSIONS[CH4.mi];
    var st = m && m.steps[CH4.si];
    if (!st) return;
    if (st.update) {
      var done = false;
      try { done = st.update(dt); } catch (err) { console.warn('CH4 update step', CH4.mi, CH4.si, err); }
      if (done) ch4Advance();
    }
  }
  function ch4HintText() {
    if (chapter !== 4 || !CH4.active || CH4.done) return '';
    if (CH4.hold > 0 || CH4.freeze || CH4.cracking) return '';
    var st = ch4EnsureStep(); if (!st) return '';
    var inside = (typeof g10Active === 'function' && g10Active() && G10.active) ? G10.active : null;
    if (st.iid) {
      if (!inside || inside.id !== st.iid) return '';
      if (st.companion && ch4HeroIs('ray')) return '';
      if (ch4Dist(inside.ox + st.ilx, inside.oz + st.ilz) < (st.ir || 2.6)) return st.ihint || '';
      return '';
    }
    if (inside) return '';
    if (st.hint && st.can && st.can()) return st.hint;
    return '';
  }
  function ch4TryInteract() {
    if (chapter !== 4 || !CH4.active || CH4.done) return false;
    if (CH4.hold > 0 || CH4.freeze || CH4.cracking) return true;
    var st = ch4EnsureStep(); if (!st) return false;
    var inside = (typeof g10Active === 'function' && g10Active() && G10.active) ? G10.active : null;
    if (st.iid) {
      if (!inside || inside.id !== st.iid) return false;
      var tx = inside.ox + st.ilx, tz = inside.oz + st.ilz;
      if (st.companion && ch4HeroIs('ray')) {
        if (ch4Dist(tx, tz) < (st.ir || 2.6) + 0.8) ch4HuntMsg();
        return true;
      }
      if (ch4Dist(tx, tz) < (st.ir || 2.6)) {
        if (st.onInteract) st.onInteract();
        return true;
      }
      return false;
    }
    if (inside) return false;
    if (st.hint && st.can && st.can()) {
      if (st.interact) st.interact();
      return true;
    }
    return false;
  }
  function ch4Reset() {
    CH4.active = false; CH4.done = false; CH4.mi = 0; CH4.si = 0; CH4.hold = 0; CH4.stT = 0; CH4.endT = -1; CH4.lastAlive = -1;
    CH4.pendingEnter = false; CH4.pendingHook = null; CH4.pendingFns.length = 0;
    CH4.freeze = false; CH4.cracking = false; CH4.crackT = 0; CH4.vaultOpen = false; CH4.loot = false;
    CH4.exT = 0; CH4.buffT = 0; CH4.buffDmg = 1; CH4.buffDe = 1; CH4.buffSpd = 1;
    CH4.allyPoint = null; CH4.allyLabel = ''; CH4.noHunt = false; CH4.huntSaid = false; CH4.nextHuntT = 0;
    CH4.de.on = false; CH4.de.energy = 100; CH4.de.scanT = 0; CH4.de.toastT = -99;
    if (typeof player === 'object' && player) { player.stamina = 100; player.deadEye = 100; player.hp = 100; player.armor = 0; }
    ch4ClearTimers(); ch4ClearMarks(); ch4ClearHunters(); ch4ClearMyEnemies(); ch4ClearNpcs();
    CH4.rayEnemy = null;
    var dd = $('dialog'); if (dd) dd.classList.remove('on');
    if (typeof clearNavPoint === 'function') clearNavPoint();
    var ch = $('chapter'); if (ch) ch.textContent = chapterLabel();
    ch4ClampHero(); ch4UpdateVitalsUI();
  }
  function ch4Begin() {
    if (!CH4_MISSIONS) ch4BuildMissions();
    CH4.active = true; CH4.done = false; CH4.mi = 0; CH4.si = 0; CH4.hold = 0; CH4.stT = 0; CH4.endT = -1;
    CH4.pendingEnter = false; CH4.pendingHook = null; CH4.pendingFns.length = 0;
    CH4.freeze = false; CH4.cracking = false; CH4.crackT = 0; CH4.vaultOpen = false; CH4.loot = false;
    CH4.exT = 0; CH4.buffT = 0; CH4.buffDmg = 1; CH4.buffDe = 1; CH4.buffSpd = 1;
    CH4.allyPoint = null; CH4.noHunt = false; CH4.huntSaid = false; CH4.nextHuntT = 0;
    CH4.de.on = false; CH4.de.energy = 100; CH4.de.scanT = 0;
    ch4ClearTimers(); ch4ClearMarks(); ch4ClearHunters(); ch4ClearMyEnemies(); ch4ClearNpcs();
    if (typeof player === 'object' && player) { player.stamina = 100; player.deadEye = 100; }
    var dd = $('dialog'); if (dd) dd.classList.remove('on');
    $('chapter').textContent = chapterLabel();
    ch4ForceHero(1);
    ch4EnterStep();
    setTimeout(function () { if (running && chapter === 4 && CH4.active && !CH4.done) toast('第四章「逆潮」开始 · 收尾'); }, 1400);
  }
  function ch4Restart() {
    if (!CH4_MISSIONS) ch4BuildMissions();
    CH4.active = true; CH4.done = false; CH4.si = 0; CH4.hold = 0.8; CH4.stT = 0; CH4.endT = -1;
    CH4.pendingEnter = true; CH4.pendingHook = null; CH4.pendingFns.length = 0;
    CH4.freeze = false; CH4.cracking = false; CH4.crackT = 0; CH4.vaultOpen = false; CH4.loot = false;
    CH4.exT = 0; CH4.buffT = 0; CH4.buffDmg = 1; CH4.buffDe = 1; CH4.buffSpd = 1;
    CH4.allyPoint = null; CH4.noHunt = false; CH4.huntSaid = false; CH4.nextHuntT = 0;
    CH4.de.on = false; CH4.de.energy = 100; CH4.de.scanT = 0;
    ch4ClearTimers(); ch4ClearMarks(); ch4ClearHunters(); ch4ClearMyEnemies(); ch4ClearNpcs();
    if (typeof player === 'object' && player) { player.stamina = 100; player.deadEye = 100; player.hp = 100; }
    var dd = $('dialog'); if (dd) dd.classList.remove('on');
    if (typeof clearNavPoint === 'function') clearNavPoint();
    $('chapter').textContent = chapterLabel();
    if (CH4.mi === 0) ch4ForceHero(1);
    else if (CH4.mi === 2) { if (ch4HeroIs('ray')) ch4ForceHero(0); }
    else { var st = ch4EnsureStep(); if (st && st.companion && ch4HeroIs('ray')) ch4ForceHero(0); }
    ch4ClampHero(); ch4UpdateVitalsUI();
  }
  function ch4Finale() {
    if (CH4.done) return;
    CH4.done = true; CH4.active = false; CH4.freeze = false; CH4.hold = 0; CH4.endT = -1;
    CH4.cracking = false;
    ch4ClearTimers(); ch4ClearNpcs(); ch4ClearMyEnemies(); ch4ClearHunters(); ch4ClearMarks();
    CH4.de.on = false; CH4.rayEnemy = null;
    if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') { try { g10ExitNow(); } catch (err) {} }
    var dd = $('dialog'); if (dd) dd.classList.remove('on');
    if (typeof clearNavPoint === 'function') clearNavPoint();
    if (typeof hideHint === 'function') hideHint();
    wanted = 0; if (typeof updateStarsUI === 'function') updateStarsUI();
    if (typeof updateSiren === 'function') updateSiren(false);
    $('chapter').textContent = chapterLabel();
    setObjective('第四章完成 · 逆潮', '亚瑟在雷手上。明天潮水最高时，旧码头见。');
    playedTime = (Date.now() - startTime) / 1000;
    if ($('statTime')) $('statTime').textContent = fmtTime(playedTime);
    if ($('statKill')) $('statKill').textContent = kills;
    if ($('statWant')) $('statWant').textContent = Math.floor(wanted);
    setEndcard('第 四 章 完 成', '逆 潮', 'AGAINST THE TIDE · 潮水将至');
    $('nextChapter').style.display = 'none';
    $('endcard').classList.add('on');
    if (document.pointerLockElement) document.exitPointerLock();
    running = false;
    if (typeof sfxClick === 'function') sfxClick();
  }

  /* ---------------- 對外掛鉤 ---------------- */
  window.CH4 = CH4;
  window.ch4Reset = ch4Reset;
  window.ch4Begin = ch4Begin;
  window.ch4Restart = ch4Restart;
  window.ch4Update = ch4Update;
  window.ch4HintText = ch4HintText;
  window.ch4TryInteract = ch4TryInteract;
  window.ch4OpenPharmacy = function () { initAudio(); sfxClick(); openShop('pharmacy', null, null); };
  window.ch4EnterHeist = ch4EnterHeist;
  window.ch4BlockG10Hint = function () {
    if (chapter !== 4 || !CH4.active || CH4.done) return false;
    var st = ch4EnsureStep();
    if (!st || !st.companion) return false;
    if (!(typeof g10Active === 'function' && g10Active() && G10.active && st.iid && G10.active.id === st.iid)) return false;
    return ch4HeroIs('ray');
  };
  window.ch4OnHeroSwitch = function () {
    if (chapter !== 4 || !CH4.active || CH4.done) return;
    var insideVault = !!(typeof g10Active === 'function' && g10Active() && G10.active && G10.active.id === 'ch4vault');
    if (!insideVault || CH4.mi !== 2 || CH4.si < 1 || CH4.si > 5) return;
    if (ch4HeroIs('ray')) {
      ch4ClearRayEnemy();
    } else if (!CH4.rayEnemy) {
      var re = ch4RayAsEnemy();
      if (re && CH4.si === 1) say('雷·卡斯蒂略', '金库里的东西，我一个人搬得动。', 4000);
    }
  };
  window.ch4BuyItemRaw = ch4BuyItem;
  if (typeof G === 'object' && G) {
    G.ch4 = {
      state: function () {
        var inside = (typeof g10Active === 'function' && g10Active() && G10.active) ? G10.active.id : null;
        var alive = 0; for (var i = 0; i < enemies.length; i++) if (enemies[i] && !enemies[i].dead) alive++;
        return {
          active: CH4.active, done: CH4.done, mi: CH4.mi, si: CH4.si, hold: CH4.hold, freeze: CH4.freeze,
          cracking: CH4.cracking, crackT: CH4.crackT, vaultOpen: CH4.vaultOpen, loot: CH4.loot,
          hero: ch4Hero().id, inside: inside, alive: alive, hunters: CH4.hunters.length, huntSaid: !!CH4.huntSaid,
          rayEnemy: !!CH4.rayEnemy, exT: CH4.exT, buffT: CH4.buffT, buffDmg: CH4.buffDmg, buffDe: CH4.buffDe, buffSpd: CH4.buffSpd,
          deOn: CH4.de.on, deEnergy: CH4.de.energy, marks: CH4.de.marks.length, stamina: player.stamina,
          interiors: { hospital: !!(G10.IT && G10.IT.ch4hosp), store: !!(G10.IT && G10.IT.ch4store), vault: !!(G10.IT && G10.IT.ch4vault) },
          doors: (G10.doors || []).filter(function (d) { return d.interior === 'ch4hosp' || d.interior === 'ch4store'; }).map(function (d) { return d.interior + '@' + d.x + ',' + d.z; }),
          ally: CH4.allyPoint
        };
      },
      jump: function (mi, si) {
        if (!CH4_MISSIONS) ch4BuildMissions();
        if (!CH4.active) { CH4.active = true; CH4.done = false; $('chapter').textContent = chapterLabel(); }
        ch4ClearTimers(); ch4ClearMarks(); ch4ClearHunters(); ch4ClearMyEnemies(); ch4ClearNpcs();
        if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') g10ExitNow();
        var dd = $('dialog'); if (dd) dd.classList.remove('on');
        CH4.mi = Math.max(0, Math.min(CH4_MISSIONS.length - 1, mi || 0));
        CH4.si = Math.max(0, Math.min(CH4_MISSIONS[CH4.mi].steps.length - 1, si || 0));
        CH4.hold = 0; CH4.endT = -1; CH4.pendingEnter = false; CH4.pendingHook = null; CH4.pendingFns.length = 0;
        CH4.done = false; CH4.freeze = false; CH4.cracking = false; CH4.crackT = 0; CH4.vaultOpen = false; CH4.loot = false;
        CH4.huntSaid = false; CH4.nextHuntT = 0;
        ch4EnterStep();
        return CH4.mi + '/' + CH4.si;
      },
      skipHold: function () { if (CH4.hold > 0) { CH4.hold = 0.001; ch4OnHoldEnd(); } else if (CH4.endT > 0) { CH4.endT = 0; ch4Finale(); } },
      advance: function () { ch4Advance(); },
      complete: function () { ch4MissionDone(); },
      finish: function () { ch4Finale(); },
      enterStep: function () { ch4EnterStep(); },
      clearTimers: function () { ch4ClearTimers(); var dd = $('dialog'); if (dd) dd.classList.remove('on'); },
      missions: function () { if (!CH4_MISSIONS) ch4BuildMissions(); return CH4_MISSIONS.map(function (m) { return { title: m.title, steps: m.steps.length, reward: m.reward }; }); },
      setPlayer: function (x, z) {
        if (player.inCar) { try { player.inCar.occupied = false; } catch (e) {} player.inCar = null; }
        if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') g10ExitNow();
        player.pos.x = x; player.pos.z = z; player.pos.y = groundYAt(x, z);
        if (player.mesh) { player.mesh.position.copy(player.pos); player.mesh.visible = true; }
      },
      setInteriorPlayer: function (lx, lz) {
        if (!(typeof g10Active === 'function' && g10Active() && G10.active)) return 'not-inside';
        player.pos.x = G10.active.ox + lx; player.pos.z = G10.active.oz + lz; player.pos.y = 0;
        if (player.mesh) player.mesh.position.copy(player.pos);
        return G10.active.id + '@' + lx.toFixed(1) + ',' + lz.toFixed(1);
      },
      setHero: function (i) { ch4ForceHero(i); return ch4Hero().id; },
      enterInterior: function (id) { if (typeof g10Enter === 'function') g10Enter(id); return id; },
      exitInterior: function () { ch4ExitInterior(); },
      openPharmacy: function () { window.ch4OpenPharmacy(); },
      buy: function (id) { return ch4BuyItem(id); },
      items: function () { return CH4_ITEMS; },
      fullVitals: function (clearEx) { ch4FullVitals(clearEx); return { hp: player.hp, armor: player.armor, stamina: player.stamina, de: CH4.de.energy, exT: CH4.exT }; },
      setStamina: function (v) { player.stamina = Math.max(0, Math.min(100, +v || 0)); ch4UpdateVitalsUI(); return player.stamina; },
      setExhaust: function (sec) { CH4.exT = Math.max(0, +sec || 0); ch4UpdateVitalsUI(); return CH4.exT; },
      tick: function (dt) { window.__ch4RawDt = dt || 0.016; ch4Update(dt || 0.016); return G.ch4.state(); },
      deOn: function () { return ch4ToggleDeadEye(); },
      spawnEnemy: function (x, z, hp) { var e = spawnEnemy(x, z, hp || 90, { coat: 0x2a2a2e }); e.ch4Temp = true; return enemies.length; },
      spawnHunters: function (n) { ch4ClearHunters(); ch4SpawnHunters(n || 3); return CH4.hunters.length; },
      spawnRayEnemy: function () { var e = ch4RayAsEnemy(); return !!e; },
      enterHeist: function () { ch4EnterHeist(); },
      hospScene: function () { ch4HospScene(); },
      lobbyScene: function () { ch4HeistLobbyScene(); },
      lootScene: function () { ch4HeistLootScene(); },
      rayEnemy: function () { return CH4.rayEnemy; },
      refs: function () { return { CH4_ITEMS: CH4_ITEMS, ch4SpawnHunters: ch4SpawnHunters, ch4FullVitals: ch4FullVitals }; }
    };
  }
})();


/* =====================================================================
   第四章：敵人定身（約翰死亡之眼標記）與外圍掛鉤
   ===================================================================== */
(function () {
  'use strict';
  if (typeof window.updateEnemies !== 'function') return;
  var _origUpdateEnemies = window.updateEnemies;
  window.updateEnemies = function (dt) {
    var rooted = [];
    for (var i = 0; i < enemies.length; i++) {
      var e = enemies[i];
      if (e && !e.dead && e.ch4Root > 0) { rooted.push({ e: e, x: e.pos.x, z: e.pos.z }); e.fireCd = 999; }
    }
    _origUpdateEnemies(dt);
    for (var j = 0; j < rooted.length; j++) {
      var r = rooted[j], en = r.e;
      if (en.dead) continue;
      en.pos.x = r.x; en.pos.z = r.z;
      if (en.mesh) en.mesh.position.set(r.x, (typeof groundYAt === 'function' ? groundYAt(r.x, r.z) : 0.34), r.z);
      en.fireCd = 0.55;
      en.ch4Root = Math.max(0, en.ch4Root - dt);
    }
  };
})();
