/* =====================================================================
   第五章「葬潮」：6 個共同任務 + 好結局 4 任務 / 壞結局 4 任務（每輪 10 個）
   共同：潮約 → 水牢 → 黑賬 → 兄弟 → 最後一劑 → 兩條路
   好結局「最後的日出」：斷後 → 封港 → 日出之前 → 最後的日出
   壞結局「你沒有贏」：雙行大劫案 → 殺出北城 → 帶著錢走 → 你沒有贏
   ===================================================================== */
(function () {
  'use strict';

  /* ---------------- 多語言（鍵 = 簡體原文） ---------------- */
  var CH5_H = {
    /* 章節選單 / 標題 */
    '葬潮': '葬潮',
    '第五章 · 葬潮': '第五章 · 葬潮',
    '第五章 · 南洋克顿': '第五章 · 南洋克頓',
    '第 三 天 · 满潮': '第 三 天 · 滿潮',
    '葬 潮': '葬 潮',
    '葬潮 · 已解锁': '葬潮 · 已解鎖',
    '开始第五章': '開始第五章',
    '全篇共六章。第五章「葬潮」：隔天满潮，约翰与妮娜杀进旧码头水牢救出亚瑟；每轮十个任务——从东码头货栈的黑账，到海风便利店最后一剂药；三个人、两间银行，或是一个人拖住整个黑湖帮——两条路，两个结局。': '全篇共六章。第五章「葬潮」：隔天滿潮，約翰與妮娜殺進舊碼頭水牢救出亞瑟；每輪十個任務——從東碼頭貨棧的黑賬，到海風便利店最後一劑藥；三個人、兩間銀行，或是一個人拖住整個黑湖幫——兩條路，兩個結局。',
    '<b>六 章</b>序章「结案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰烬」、第四章「逆潮」、第五章「葬潮」已开放。<br>第五章：潮约、水牢、黑帐、兄弟、最后一剂、两条路、断后、封港、日出之前、最后的日出；或双行大劫案、杀出北城、带着钱走、你没有赢。': '<b>六 章</b>序章「結案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰燼」、第四章「逆潮」、第五章「葬潮」已開放。<br>第五章：潮約、水牢、黑賬、兄弟、最後一劑、兩條路、斷後、封港、日出之前、最後的日出；或雙行大劫案、殺出北城、帶著錢走、你沒有贏。',
    '第五章未完成。': '第五章未完成。',
    '第五章不能用雷——他是敌人。': '第五章不能用雷——他是敵人。',
    '亚瑟还关在水牢里，先把他救出来。': '亞瑟還關在水牢裡，先把他救出來。',
    '现在不能切换到这名角色。': '現在不能切換到這名角色。',

    /* 任務名 */
    '潮约': '潮約',
    '水牢': '水牢',
    '兄弟': '兄弟',
    '两条路': '兩條路',
    '断后': '斷後',
    '日出之前': '日出之前',
    '最后的日出': '最後的日出',
    '双行大劫案': '雙行大劫案',
    '带着钱走': '帶著錢走',
    '你没有赢': '你沒有贏',

    /* Hooks */
    '新任务「潮约」 · 隔天满潮，去旧码头找雷要人': '新任務「潮約」 · 隔天滿潮，去舊碼頭找雷要人',
    '新任务「水牢」 · 潜进旧码头水牢，把亚瑟救出来': '新任務「水牢」 · 潛進舊碼頭水牢，把亞瑟救出來',
    '新任务「兄弟」 · 带亚瑟回他家，黑湖帮追来了': '新任務「兄弟」 · 帶亞瑟回他家，黑湖幫追來了',
    '新任务「两条路」 · 在亚瑟家做出选择——断后，还是抢银行': '新任務「兩條路」 · 在亞瑟家做出選擇——斷後，還是搶銀行',
    '新任务「断后」 · 让约翰和妮娜离开，亚瑟留在旧码头拖住黑湖帮': '新任務「斷後」 · 讓約翰和妮娜離開，亞瑟留在舊碼頭拖住黑湖幫',
    '新任务「日出之前」 · 击退黑湖帮最后一批枪手': '新任務「日出之前」 · 擊退黑湖幫最後一批槍手',
    '新任务「最后的日出」 · 雷来了。这会是亚瑟人生中最后一次日出': '新任務「最後的日出」 · 雷來了。這會是亞瑟人生中最後一次日出',
    '新任务「双行大劫案」 · 三个人，两间银行，把黑湖帮的黑钱全端走': '新任務「雙行大劫案」 · 三個人，兩間銀行，把黑湖幫的黑錢全端走',
    '新任务「带着钱走」 · 带钱去旧码头，上船离开南洋克顿': '新任務「帶著錢走」 · 帶錢去舊碼頭，上船離開南洋克頓',
    '新任务「你没有赢」 · 雷不会让你带着钱走': '新任務「你沒有贏」 · 雷不會讓你帶著錢走',

    /* 地點 / 導航 */
    '旧码头': '舊碼頭',
    '旧码头水牢': '舊碼頭水牢',
    '旧码头水牢 · 码头货仓': '舊碼頭水牢 · 碼頭貨倉',
    '旧码头 · 接应船': '舊碼頭 · 接應船',
    '南洋商业银行': '南洋商業銀行',
    '克顿储蓄银行': '克頓儲蓄銀行',
    '镇北 · 第二间银行': '鎮北 · 第二間銀行',
    '亚瑟的家': '亞瑟的家',
    '北城 · 第一间银行': '北城 · 第一間銀行',
    '旧码头东侧 · 按 E 打开水闸控制箱': '舊碼頭東側 · 按 E 打開水閘控制箱',
    '旧码头东侧货仓 · 按 E 进入': '舊碼頭東側貨倉 · 按 E 進入',
    '从正门离开 · 回旧码头': '從正門離開 · 回舊碼頭',
    '镇南 · 亚瑟家门口 · 带亚瑟回去处理伤口': '鎮南 · 亞瑟家門口 · 帶亞瑟回去處理傷口',
    '镇南 · 旧码头栈桥': '鎮南 · 舊碼頭棧橋',
    '隔天满潮 · 旧码头 · 跟着蓝色导航光柱走': '隔天滿潮 · 舊碼頭 · 跟著藍色導航光柱走',
    '镇南 · 接应船停在栈桥边': '鎮南 · 接應船停在棧橋邊',

    /* 通用目標 / 提示 */
    '按 E 打开水闸控制箱': '按 E 打開水閘控制箱',
    '按 E 进入旧码头水牢': '按 E 進入舊碼頭水牢',
    '按 E 打开水牢铁门': '按 E 打開水牢鐵門',
    '按 E 离开水牢': '按 E 離開水牢',
    '按 E 决定接下来怎么走': '按 E 決定接下來怎麼走',
    '按 E 出发去抢银行': '按 E 出發去搶銀行',
    '按 E 进入南洋商业银行': '按 E 進入南洋商業銀行',
    '按 E 控制银行柜台': '按 E 控制銀行櫃檯',
    '按 E 撬开金库（留在原地 3 秒）': '按 E 撬開金庫（留在原地 3 秒）',
    '按 E 搬空银行金库': '按 E 搬空銀行金庫',
    '按 E 离开南洋商业银行': '按 E 離開南洋商業銀行',
    '按 E 进入克顿储蓄银行': '按 E 進入克頓儲蓄銀行',
    '按 E 离开克顿储蓄银行': '按 E 離開克頓儲蓄銀行',
    '按 E 带着钱离开银行': '按 E 帶著錢離開銀行',
    '按 E 让约翰和妮娜带钱上船': '按 E 讓約翰和妮娜帶錢上船',
    '抵达旧码头': '抵達舊碼頭',
    '清除码头入口的黑湖帮枪手': '清除碼頭入口的黑湖幫槍手',
    '查看水闸控制箱': '查看水閘控制箱',
    '进入旧码头水牢': '進入舊碼頭水牢',
    '清理水牢守卫': '清理水牢守衛',
    '打开水牢铁门': '打開水牢鐵門',
    '离开水牢': '離開水牢',
    '去亚瑟家': '去亞瑟家',
    '击退黑湖帮追兵': '擊退黑湖幫追兵',
    '两条路': '兩條路',
    '断后': '斷後',
    '拖住黑湖帮': '拖住黑湖幫',
    '守住旧码头': '守住舊碼頭',
    '日出之前': '日出之前',
    '黑湖帮的最后一搏': '黑湖幫的最後一搏',
    '最后的日出': '最後的日出',
    '去南洋商业银行': '去南洋商業銀行',
    '清理银行守卫': '清理銀行守衛',
    '打开银行金库': '打開銀行金庫',
    '搬空银行金库': '搬空銀行金庫',
    '去克顿储蓄银行': '去克頓儲蓄銀行',
    '带着钱去旧码头': '帶著錢去舊碼頭',
    '掩护约翰和妮娜上船': '掩護約翰和妮娜上船',
    '打倒雷': '打倒雷',
    '谁也打不倒谁——继续开火！': '誰也打不倒誰——繼續開火！',
    '剩余敌人 {0} 名': '剩餘敵人 {0} 名',
    '水牢 · 剩余敌人 {0} 名': '水牢 · 剩餘敵人 {0} 名',
    '旧码头 · 剩余敌人 {0} 名': '舊碼頭 · 剩餘敵人 {0} 名',
    '银行 · 剩余敌人 {0} 名': '銀行 · 剩餘敵人 {0} 名',
    '谁也打不倒谁——继续开火！（命中 {0}）': '誰也打不倒誰——繼續開火！（命中 {0}）',
    '水牢最里面 · 亚瑟被困在铁栅栏后面': '水牢最裡面 · 亞瑟被困在鐵柵欄後面',
    '旧码头 · 黑湖帮最后一批枪手': '舊碼頭 · 黑湖幫最後一批槍手',
    '旧码头栈桥 · 按 E': '舊碼頭棧橋 · 按 E',
    '留下断后，让约翰他们走': '留下斷後，讓約翰他們走',
    '三个人，两间银行，干完就走': '三個人，兩間銀行，幹完就走',
    '任务完成：{0}  +${1}': '任務完成：{0}  +${1}',
    '亚瑟救出来了。': '亞瑟救出來了。',
    '黑湖帮的枪手倒下了。': '黑湖幫的槍手倒下了。',
    '银行金库打开了！': '銀行金庫打開了！',
    '你走开了，撬锁中断。': '你走開了，撬鎖中斷。',
    '开始撬金库 …… 留在原地别走开': '開始撬金庫 …… 留在原地別走開',
    '雷不会倒下——继续开火！': '雷不會倒下——繼續開火！',
    '雷的攻击被挡下了——你没有扣血！': '雷的攻擊被擋下了——你沒有扣血！',

    /* 對話：任務 1 */
    '约翰·摩根': '約翰·摩根',
    '妮娜·哈洛': '妮娜·哈洛',
    '亚瑟·摩根': '亞瑟·摩根',
    '雷·卡斯蒂略': '雷·卡斯蒂略',
    '旁白': '旁白',
    '潮水最高的时候。雷选了今天。': '潮水最高的時候。雷選了今天。',
    '旧码头的水闸全开着。亚瑟如果在里面，撑不了多久。': '舊碼頭的水閘全開著。亞瑟如果在裡面，撐不了多久。',
    '黑湖帮把入口封死了。先把门口的枪手清掉。': '黑湖幫把入口封死了。先把門口的槍手清掉。',
    '水闸开了。货仓底下就是水牢。': '水閘開了。貨倉底下就是水牢。',
    '亚瑟，撑住。我们来了。': '亞瑟，撐住。我們來了。',

    /* 對話：任務 2 */
    '货仓的门开着。水声从底下传上来。': '貨倉的門開著。水聲從底下傳上來。',
    '下面就是水牢。': '下面就是水牢。',
    '……你们来得真慢。': '……你們來得真慢。',
    '还能走吗？': '還能走嗎？',
    '（咳）死不了。雷开了水闸，想把我们一起沉在这里。': '（咳）死不了。雷開了水閘，想把我們一起沉在這裡。',
    '先出去。': '先出去。',
    '雷呢？': '雷呢？',
    '跑了。但他还在南洋克顿。': '跑了。但他還在南洋克頓。',

    /* 對話：任務 3 */
    '黑湖帮把整条街都翻了一遍。他们在找账本。': '黑湖幫把整條街都翻了一遍。他們在找賬本。',
    '（咳）账本在拍卖夜就丢了。他们现在怕的是——银行里那两本黑账。': '（咳）賬本在拍賣夜就丟了。他們現在怕的是——銀行裡那兩本黑賬。',
    '两间银行。一间在北城，一间在镇北。里面存着黑湖帮这些年的黑钱。': '兩間銀行。一間在北城，一間在鎮北。裡面存著黑湖幫這些年的黑錢。',
    '雷不会放过我们。天亮之前，得做个了断。': '雷不會放過我們。天亮之前，得做個了斷。',

    /* 選擇模態 */
    '黑湖帮不会善罢甘休。亚瑟已经撑不了多久了。': '黑湖幫不會善罷甘休。亞瑟已經撐不了多久了。',
    '第五章 · 葬潮 · 两条路': '第五章 · 葬潮 · 兩條路',
    '留下断后': '留下斷後',
    '好结局 · 最后的日出': '好結局 · 最後的日出',
    '让约翰和妮娜带着证据离开，亚瑟一个人留在旧码头拖住黑湖帮。': '讓約翰和妮娜帶著證據離開，亞瑟一個人留在舊碼頭拖住黑湖幫。',
    '干完两票': '幹完兩票',
    '坏结局 · 你没有赢': '壞結局 · 你沒有贏',
    '叫上约翰和妮娜，三个人把两间银行一起端了，带着钱离开南洋克顿。': '叫上約翰和妮娜，三個人把兩間銀行一起端了，帶著錢離開南洋克頓。',
    '选择之后，这一轮就只能走这条路。': '選擇之後，這一輪就只能走這條路。',
    '你一个人留下？不行。': '你一個人留下？不行。',
    '（咳）你们两个带着账本走。黑湖帮要的是我。': '（咳）你們兩個帶著賬本走。黑湖幫要的是我。',
    '我们在码头等你。': '我們在碼頭等你。',
    '别回头。': '別回頭。',
    '两间银行，三个人。': '兩間銀行，三個人。',
    '北城的南洋商业银行，镇北的克顿储蓄银行。今晚一起端。': '北城的南洋商業銀行，鎮北的克頓儲蓄銀行。今晚一起端。',
    '（咳）雷不在。手脚快一点。': '（咳）雷不在。手腳快一點。',
    '这一票干完，我们离开南洋克顿。': '這一票幹完，我們離開南洋克頓。',

    /* 好結局對話 */
    '我们一起走。': '我們一起走。',
    '船坐不下这么多人。（咳）带妮娜走。': '船坐不下這麼多人。（咳）帶妮娜走。',
    '你撑不了多久。': '你撐不了多久。',
    '那就让我撑到日出。': '那就讓我撐到日出。',
    '约翰和妮娜上了船。黑湖帮的人从码头两头涌了上来。': '約翰和妮娜上了船。黑湖幫的人從碼頭兩頭湧了上来。',
    '亚瑟！你以为他们跑得掉？': '亞瑟！你以為他們跑得掉？',
    '（咳）……来得好。': '（咳）……來得好。',
    '约翰走了。妮娜也走了。': '約翰走了。妮娜也走了。',
    '（咳）……那你来晚了。': '（咳）……那你來晚了。',
    '不。我来得刚刚好。': '不。我來得剛剛好。',
    '雷一步一步走了过来。': '雷一步一步走了過來。',
    '约翰走了。': '約翰走了。',
    '（咳）……': '（咳）……',
    '你留下来，就是为了替他们挡路？': '你留下來，就是為了替他們擋路？',
    '是为了让他们走得了。': '是為了讓他們走得了。',
    '……那就别站着了。': '……那就別站著了。',
    '雷猛地把亚瑟扑倒在地。': '雷猛地把亞瑟撲倒在地。',
    '雷把亚瑟扑倒在旧码头边。': '雷把亞瑟撲倒在舊碼頭邊。',
    '亚瑟仰躺着。潮水退去，天边开始发亮。': '亞瑟仰躺著。潮水退去，天邊開始發亮。',
    '（咳）……约翰。活下去。': '（咳）……約翰。活下去。',
    '太阳从海平线升起。这是亚瑟人生中最后一次日出。': '太陽從海平線升起。這是亞瑟人生中最後一次日出。',
    '亚瑟安静地死了。潮水吞没了旧码头。': '亞瑟安靜地死了。潮水吞沒了舊碼頭。',

    /* 壞結局對話 */
    '就是现在。进去。': '就是現在。進去。',
    '全部趴下！这是抢劫！': '全部趴下！這是搶劫！',
    '守卫来了——小心！': '守衛來了——小心！',
    '金库空了。': '金庫空了。',
    '下一间。': '下一間。',
    '第二间。动作快。': '第二間。動作快。',
    '两间银行，一毛不剩。': '兩間銀行，一毛不剩。',
    '黑湖帮的底裤都给我们扒了。': '黑湖幫的底褲都給我們扒了。',
    '（咳）走。带着钱离开南洋克顿。': '（咳）走。帶著錢離開南洋克頓。',
    '船在栈桥。钱搬上去，我们就走。': '船在棧橋。錢搬上去，我們就走。',
    '等等——太安静了。': '等等——太安靜了。',
    '亚瑟。': '亞瑟。',
    '雷从集装箱后面走了出来。': '雷從集裝箱後面走了出來。',
    '雷！': '雷！',
    '（咳）……带钱上船。我来处理他。': '（咳）……帶錢上船。我來處理他。',
    '一起走！': '一起走！',
    '（咳）……把船开走。我很快就来。': '（咳）……把船開走。我很快就來。',
    '亚瑟——': '亞瑟——',
    '约翰和妮娜上了船。亚瑟转过身，雷已经到了身后。': '約翰和妮娜上了船。亞瑟轉過身，雷已經到了身後。',
    '你让他们走了。': '你讓他們走了。',
    '雷扑倒了亚瑟。': '雷撲倒了亞瑟。',
    '钱呢？': '錢呢？',
    '……带走了。': '……帶走了。',
    '你总是替别人挡。': '你總是替別人擋。',
    '（咳）……习惯了。': '（咳）……習慣了。',
    '亚瑟撑着地爬起来，手已经握住了枪。': '亞瑟撐著地爬起來，手已經握住了槍。',
    '雷再一次扑倒了亚瑟。': '雷再一次撲倒了亞瑟。',
    '亚瑟用两只手撑起自己的身体。': '亞瑟用兩隻手撐起自己的身體。',
    '你没有赢。': '你沒有贏。',
    '约翰赢了。': '約翰贏了。',
    '……': '……',
    '枪声响起。旧码头安静了下来。': '槍聲響起。舊碼頭安靜了下來。',

    /* 結算 */
    '第 五 章 完 成': '第 五 章 完 成',
    '最 后 的 日 出': '最 後 的 日 出',
    '你 没 有 赢': '你 沒 有 贏',
    'GOOD ENDING · 葬潮': 'GOOD ENDING · 葬潮',
    'BAD ENDING · 葬潮': 'BAD ENDING · 葬潮',
    '第五章完成 · 最后的日出': '第五章完成 · 最後的日出',
    '亚瑟安静地走了。雷的账，留到第六章。': '亞瑟安靜地走了。雷的賬，留到第六章。',
    '第五章完成 · 你没有赢': '第五章完成 · 你沒有贏',
    '亚瑟死了。约翰和妮娜带着钱离开了。': '亞瑟死了。約翰和妮娜帶著錢離開了。',
    '第五章「葬潮」完成。': '第五章「葬潮」完成。',

    /* 加長版：新任務名／hooks */
    '黑帐': '黑賬',
    '最后一剂': '最後一劑',
    '封港': '封港',
    '杀出北城': '殺出北城',
    '新任务「黑帐」 · 去东码头货栈，把黑湖帮的黑账抄本抢出来': '新任務「黑賬」 · 去東碼頭貨棧，把黑湖幫的黑賬抄本搶出來',
    '新任务「最后一剂」 · 去海风便利店给亚瑟拿止咳药，黑湖帮追来了': '新任務「最後一劑」 · 去海風便利店給亞瑟拿止咳藥，黑湖幫追來了',
    '新任务「封港」 · 用炸药炸断栈桥，挡住黑湖帮的增援船': '新任務「封港」 · 用炸藥炸斷棧橋，擋住黑湖幫的增援船',
    '新任务「杀出北城」 · 冲过封锁线，从北城杀出一条血路': '新任務「殺出北城」 · 衝過封鎖線，從北城殺出一條血路',

    /* 加長版：地點／目標／提示 */
    '东码头货栈': '東碼頭貨棧',
    '海风便利店': '海風便利店',
    '镇南 · 给亚瑟拿止咳药': '鎮南 · 給亞瑟拿止咳藥',
    '东码头货栈 · 黑湖帮的账房': '東碼頭貨棧 · 黑湖幫的賬房',
    '东码头货栈 · 柜台': '東碼頭貨棧 · 櫃檯',
    '海风便利店 · 药品货架': '海風便利店 · 藥品貨架',
    '北城 · 两间银行之间的街道': '北城 · 兩間銀行之間的街道',
    '北城封锁线': '北城封鎖線',
    '栈桥西侧 · 安放炸药（1/3）': '棧橋西側 · 安放炸藥（1/3）',
    '栈桥东侧 · 安放炸药（2/3）': '棧橋東側 · 安放炸藥（2/3）',
    '码头入口 · 安放炸药（3/3）': '碼頭入口 · 安放炸藥（3/3）',
    '旧码头 · 把黑湖帮的增援挡在外海': '舊碼頭 · 把黑湖幫的增援擋在外海',
    '按 E 进入东码头货栈': '按 E 進入東碼頭貨棧',
    '按 E 翻找柜台后的黑账': '按 E 翻找櫃檯後的黑賬',
    '按 E 离开货栈': '按 E 離開貨棧',
    '按 E 进入海风便利店': '按 E 進入海風便利店',
    '按 E 给亚瑟拿止咳药': '按 E 給亞瑟拿止咳藥',
    '按 E 离开便利店': '按 E 離開便利店',
    '按 E 在栈桥西侧安放炸药': '按 E 在棧橋西側安放炸藥',
    '按 E 在栈桥东侧安放炸药': '按 E 在棧橋東側安放炸藥',
    '按 E 在码头入口安放炸药': '按 E 在碼頭入口安放炸藥',
    '按 E 引爆炸药': '按 E 引爆炸藥',
    '清理货栈外的黑湖帮枪手': '清理貨棧外的黑湖幫槍手',
    '进入东码头货栈': '進入東碼頭貨棧',
    '清理货栈守卫': '清理貨棧守衛',
    '拿到黑湖帮的黑账': '拿到黑湖幫的黑賬',
    '离开东码头货栈': '離開東碼頭貨棧',
    '去海风便利店': '去海風便利店',
    '进入海风便利店': '進入海風便利店',
    '给亚瑟拿药': '給亞瑟拿藥',
    '离开海风便利店': '離開海風便利店',
    '击退便利店外的伏兵': '擊退便利店外的伏兵',
    '冲过北城封锁线': '衝過北城封鎖線',
    '突破北城封锁线': '突破北城封鎖線',
    '把炸药装到栈桥上': '把炸藥裝到棧橋上',
    '挡住登岸的黑湖帮': '擋住登岸的黑湖幫',
    '引爆栈桥炸药': '引爆棧橋炸藥',
    '东码头货栈 · 剩余敌人 {0} 名': '東碼頭貨棧 · 剩餘敵人 {0} 名',
    '北城封锁线 · 剩余敌人 {0} 名': '北城封鎖線 · 剩餘敵人 {0} 名',
    '炸药已安放（1/3）': '炸藥已安放（1/3）',
    '炸药已安放（2/3）': '炸藥已安放（2/3）',
    '炸药已安放（3/3）': '炸藥已安放（3/3）',

    /* 加長版：對話「黑帐」 */
    '东码头货栈。拍卖夜丢失的那批账，被黑湖帮搬到了这里。': '東碼頭貨棧。拍賣夜丟失的那批賬，被黑湖幫搬到了這裡。',
    '雷把水牢的人手都调过去了。账本一定就在里面。': '雷把水牢的人手都調過去了。賬本一定就在裡面。',
    '先清掉门口的枪手，再从正门进去。': '先清掉門口的槍手，再從正門進去。',
    '（咳）门口干净了。进去。': '（咳）門口乾淨了。進去。',
    '柜台底下压着一本浸过水的黑皮账本。': '櫃檯底下壓著一本浸過水的黑皮賬本。',
    '两间银行的金库密码、换班时间……全记在上面。': '兩間銀行的金庫密碼、換班時間……全記在上面。',
    '一本在北城，一本在镇北。黑湖帮把钱全塞进了银行。': '一本在北城，一本在鎮北。黑湖幫把錢全塞進了銀行。',
    '（咳）拿走。回镇上再说。': '（咳）拿走。回鎮上再說。',

    /* 加長版：對話「最后一剂」 */
    '亚瑟，你咳了一整天了。脸色不对。': '亞瑟，你咳了一整天了。臉色不對。',
    '（咳）……老毛病。便利店里有止咳药。': '（咳）……老毛病。便利店裡有止咳藥。',
    '快去快回。黑湖帮的眼线满街都是。': '快去快回。黑湖幫的眼線滿街都是。',
    '亚瑟接过药，和水一口吞了下去。咳嗽总算压住了。': '亞瑟接過藥，和水一口吞了下去。咳嗽總算壓住了。',
    '（喘）……舒服多了。': '（喘）……舒服多了。',
    '这些只能顶一阵。你的肺撑不了太久。': '這些只能頂一陣。你的肺撐不了太久。',
    '够用了。今晚还有正事。': '夠用了。今晚還有正事。',
    '黑湖帮跟到这儿来了？他们怎么知道我们在这儿？': '黑湖幫跟到這兒來了？他們怎麼知道我們在這兒？',
    '整座镇子都是他们的眼线。先回亚瑟家——今晚只能选一条路。': '整座鎮子都是他們的眼線。先回亞瑟家——今晚只能選一條路。',

    /* 加長版：對話「封港」 */
    '海面上传来引擎声。黑湖帮的增援船正往旧码头靠。': '海面上傳來引擎聲。黑湖幫的增援船正往舊碼頭靠。',
    '（咳）……不能让他们全上岸。': '（咳）……不能讓他們全上岸。',
    '把剩下的炸药装到栈桥上。一次送他们下海。': '把剩下的炸藥裝到棧橋上。一次送他們下海。',
    '都齐了。（咳）……退后。': '都齊了。（咳）……退後。',
    '亚瑟按下起爆器。栈桥在火光里断成两截。': '亞瑟按下起爆器。棧橋在火光裡斷成兩截。',
    '黑湖帮的增援船，被火海挡在了外海。': '黑湖幫的增援船，被火海擋在了外海。',
    '（咳）……现在，只剩岸上的了。': '（咳）……現在，只剩岸上的了。',

    /* 加長版：對話「杀出北城」 */
    '两间银行的金库都空了。可北城的警报，也响了。': '兩間銀行的金庫都空了。可北城的警報，也響了。',
    '警笛——还有黑湖帮的人。他们把银行街两头封死了。': '警笛——還有黑湖幫的人。他們把銀行街兩頭封死了。',
    '想带着钱去旧码头，就得先冲过那道封锁线。': '想帶著錢去舊碼頭，就得先衝過那道封鎖線。',
    '（咳）那就别停。': '（咳）那就別停。',
    '黑湖帮在银行街中间架起了路障。': '黑湖幫在銀行街中間架起了路障。',
    '封锁线破了！趁现在——': '封鎖線破了！趁現在——',
    '还没完。他们的人从北面压过来了。': '還沒完。他們的人從北面壓過來了。',
    '（咳）……走。去旧码头。': '（咳）……走。去舊碼頭。',
    '北城待不下去了。带着钱，上船。': '北城待不下去了。帶著錢，上船。',
    '趁他们还没重新合围，快走。': '趁他們還沒重新合圍，快走。',

    '黑湖帮': '黑湖幫'
  };

  var CH5_E = {
    '葬潮': 'BURIAL TIDE',
    '第五章 · 葬潮': 'Chapter 5 · Burial Tide',
    '第五章 · 南洋克顿': 'Chapter 5 · Nanyang Croydon',
    '第 三 天 · 满潮': 'DAY 3 · HIGH TIDE',
    '葬 潮': 'BURIAL TIDE',
    '葬潮 · 已解锁': 'Burial Tide · Unlocked',
    '开始第五章': 'Start Chapter 5',
    '全篇共六章。第五章「葬潮」：隔天满潮，约翰与妮娜杀进旧码头水牢救出亚瑟；每轮十个任务——从东码头货栈的黑账，到海风便利店最后一剂药；三个人、两间银行，或是一个人拖住整个黑湖帮——两条路，两个结局。': 'Six chapters in total. Chapter 5 "Burial Tide": at high tide the next day, John and Nina storm the old dock lockup to free Arthur; ten missions per run — from the black ledger at the East Dock warehouse to one last dose of medicine at Sea Breeze Store; three people and two banks, or one man holding off the entire Black Lake Gang — two paths, two endings.',
    '<b>六 章</b>序章「结案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰烬」、第四章「逆潮」、第五章「葬潮」已开放。<br>第五章：潮约、水牢、黑帐、兄弟、最后一剂、两条路、断后、封港、日出之前、最后的日出；或双行大劫案、杀出北城、带着钱走、你没有赢。': '<b>SIX CHAPTERS</b> Prologue, Ch.1 "Shipwreck", Ch.2 "Beneath the Tide", Ch.3 "Ashes", Ch.4 "Against the Tide" and Ch.5 "Burial Tide" are open.<br>Chapter 5: The Tide Pact, The Lockup, The Black Ledger, Brothers, The Last Dose, Two Roads, Rearguard, Seal the Dock, Before Sunrise, The Last Sunrise — or The Double Bank Job, Breakout from North City, Run with the Money, You Didn\'t Win.',
    '第五章未完成。': 'Chapter 5 incomplete.',
    '第五章不能用雷——他是敌人。': 'Ray cannot be used in Chapter 5 — he is the enemy.',
    '亚瑟还关在水牢里，先把他救出来。': 'Arthur is still locked up. Rescue him first.',
    '现在不能切换到这名角色。': 'That character is not available right now.',

    '潮约': 'The Tide Pact',
    '水牢': 'The Lockup',
    '兄弟': 'Brothers',
    '两条路': 'Two Roads',
    '断后': 'Rearguard',
    '日出之前': 'Before Sunrise',
    '最后的日出': 'The Last Sunrise',
    '双行大劫案': 'The Double Bank Job',
    '带着钱走': 'Run with the Money',
    '你没有赢': 'You Didn\'t Win',

    '新任务「潮约」 · 隔天满潮，去旧码头找雷要人': 'New mission "The Tide Pact" · High tide the next day — go to the old dock and demand Arthur from Ray',
    '新任务「水牢」 · 潜进旧码头水牢，把亚瑟救出来': 'New mission "The Lockup" · Enter the old dock lockup and rescue Arthur',
    '新任务「兄弟」 · 带亚瑟回他家，黑湖帮追来了': 'New mission "Brothers" · Take Arthur home — the Black Lake Gang is coming',
    '新任务「两条路」 · 在亚瑟家做出选择——断后，还是抢银行': 'New mission "Two Roads" · At Arthur\'s house, choose: hold the dock, or rob the banks',
    '新任务「断后」 · 让约翰和妮娜离开，亚瑟留在旧码头拖住黑湖帮': 'New mission "Rearguard" · Let John and Nina go; Arthur stays at the old dock to hold off the Black Lake Gang',
    '新任务「日出之前」 · 击退黑湖帮最后一批枪手': 'New mission "Before Sunrise" · Repel the last Black Lake gunmen',
    '新任务「最后的日出」 · 雷来了。这会是亚瑟人生中最后一次日出': 'New mission "The Last Sunrise" · Ray is here. This will be Arthur\'s last sunrise',
    '新任务「双行大劫案」 · 三个人，两间银行，把黑湖帮的黑钱全端走': 'New mission "The Double Bank Job" · Three people, two banks — take every cent of the Black Lake Gang\'s dirty money',
    '新任务「带着钱走」 · 带钱去旧码头，上船离开南洋克顿': 'New mission "Run with the Money" · Take the money to the old dock and leave Nanyang Croydon by boat',
    '新任务「你没有赢」 · 雷不会让你带着钱走': 'New mission "You Didn\'t Win" · Ray won\'t let you leave with the money',

    '旧码头': 'Old Dock',
    '旧码头水牢': 'Old Dock Lockup',
    '旧码头水牢 · 码头货仓': 'Old Dock Lockup · Warehouse',
    '旧码头 · 接应船': 'Old Dock · Escape Boat',
    '南洋商业银行': 'Nanyang Commercial Bank',
    '克顿储蓄银行': 'Croydon Savings Bank',
    '镇北 · 第二间银行': 'North Town · Second Bank',
    '亚瑟的家': 'Arthur\'s House',
    '北城 · 第一间银行': 'North City · First Bank',
    '旧码头东侧 · 按 E 打开水闸控制箱': 'East side of the old dock · Press E to open the sluice control box',
    '旧码头东侧货仓 · 按 E 进入': 'Warehouse on the east side of the old dock · Press E to enter',
    '从正门离开 · 回旧码头': 'Leave through the front door · back to the old dock',
    '镇南 · 亚瑟家门口 · 带亚瑟回去处理伤口': 'South Town · Arthur\'s front door · bring Arthur home and tend his wounds',
    '镇南 · 旧码头栈桥': 'South Town · Old Dock pier',
    '隔天满潮 · 旧码头 · 跟着蓝色导航光柱走': 'High tide the next day · Old Dock · follow the blue nav beam',
    '镇南 · 接应船停在栈桥边': 'South Town · the escape boat waits at the pier',

    '按 E 打开水闸控制箱': 'Press E to open the sluice control box',
    '按 E 进入旧码头水牢': 'Press E to enter the Old Dock Lockup',
    '按 E 打开水牢铁门': 'Press E to open the cell gate',
    '按 E 离开水牢': 'Press E to leave the lockup',
    '按 E 决定接下来怎么走': 'Press E to decide what happens next',
    '按 E 出发去抢银行': 'Press E to set out for the banks',
    '按 E 进入南洋商业银行': 'Press E to enter Nanyang Commercial Bank',
    '按 E 控制银行柜台': 'Press E to take the bank counter',
    '按 E 撬开金库（留在原地 3 秒）': 'Press E to crack the vault (stay put for 3 seconds)',
    '按 E 搬空银行金库': 'Press E to empty the vault',
    '按 E 离开南洋商业银行': 'Press E to leave Nanyang Commercial Bank',
    '按 E 进入克顿储蓄银行': 'Press E to enter Croydon Savings Bank',
    '按 E 离开克顿储蓄银行': 'Press E to leave Croydon Savings Bank',
    '按 E 带着钱离开银行': 'Press E to leave the bank with the money',
    '按 E 让约翰和妮娜带钱上船': 'Press E to send John and Nina aboard with the money',
    '抵达旧码头': 'Reach the Old Dock',
    '清除码头入口的黑湖帮枪手': 'Take out the Black Lake gunmen at the dock entrance',
    '查看水闸控制箱': 'Check the sluice control box',
    '进入旧码头水牢': 'Enter the Old Dock Lockup',
    '清理水牢守卫': 'Clear the lockup guards',
    '打开水牢铁门': 'Open the cell gate',
    '离开水牢': 'Leave the lockup',
    '去亚瑟家': 'Go to Arthur\'s house',
    '击退黑湖帮追兵': 'Repel the Black Lake pursuers',
    '两条路': 'Two Roads',
    '断后': 'Rearguard',
    '拖住黑湖帮': 'Hold off the Black Lake Gang',
    '守住旧码头': 'Hold the Old Dock',
    '日出之前': 'Before Sunrise',
    '黑湖帮的最后一搏': 'The Black Lake Gang\'s Last Stand',
    '最后的日出': 'The Last Sunrise',
    '去南洋商业银行': 'Go to Nanyang Commercial Bank',
    '清理银行守卫': 'Clear the bank guards',
    '打开银行金库': 'Crack the bank vault',
    '搬空银行金库': 'Empty the bank vault',
    '去克顿储蓄银行': 'Go to Croydon Savings Bank',
    '带着钱去旧码头': 'Take the money to the Old Dock',
    '掩护约翰和妮娜上船': 'Cover John and Nina as they board',
    '打倒雷': 'Take down Ray',
    '谁也打不倒谁——继续开火！': 'Neither of you goes down — keep firing!',
    '剩余敌人 {0} 名': '{0} enemies left',
    '水牢 · 剩余敌人 {0} 名': 'Lockup · {0} enemies left',
    '旧码头 · 剩余敌人 {0} 名': 'Old Dock · {0} enemies left',
    '银行 · 剩余敌人 {0} 名': 'Bank · {0} enemies left',
    '谁也打不倒谁——继续开火！（命中 {0}）': 'Neither of you goes down — keep firing! (Hits {0})',
    '水牢最里面 · 亚瑟被困在铁栅栏后面': 'At the back of the lockup · Arthur is behind the bars',
    '旧码头 · 黑湖帮最后一批枪手': 'Old Dock · the Black Lake Gang\'s last gunmen',
    '旧码头栈桥 · 按 E': 'Old Dock pier · Press E',
    '留下断后，让约翰他们走': 'Stay behind and hold them off so John can get away',
    '三个人，两间银行，干完就走': 'Three people, two banks, then we leave',
    '任务完成：{0}  +${1}': 'Mission complete: {0}  +${1}',
    '亚瑟救出来了。': 'Arthur is free.',
    '黑湖帮的枪手倒下了。': 'The Black Lake gunmen are down.',
    '银行金库打开了！': 'The vault is open!',
    '你走开了，撬锁中断。': 'You moved away. Cracking interrupted.',
    '开始撬金库 …… 留在原地别走开': 'Cracking the vault... stay right where you are',
    '雷不会倒下——继续开火！': 'Ray won\'t go down — keep firing!',
    '雷的攻击被挡下了——你没有扣血！': 'Ray\'s shots are blocked — you lost no health!',

    '约翰·摩根': 'John Morgan',
    '妮娜·哈洛': 'Nina Harlow',
    '亚瑟·摩根': 'Arthur Morgan',
    '雷·卡斯蒂略': 'Ray Castillo',
    '旁白': 'Narration',
    '潮水最高的时候。雷选了今天。': 'High tide. Ray chose today.',
    '旧码头的水闸全开着。亚瑟如果在里面，撑不了多久。': 'The old dock sluices are wide open. If Arthur is in there, he won\'t last long.',
    '黑湖帮把入口封死了。先把门口的枪手清掉。': 'The Black Lake Gang sealed the entrance. Clear the gunmen out front first.',
    '水闸开了。货仓底下就是水牢。': 'The sluice is open. The lockup is under the warehouse.',
    '亚瑟，撑住。我们来了。': 'Hold on, Arthur. We\'re coming.',

    '货仓的门开着。水声从底下传上来。': 'The warehouse door is open. Water echoes up from below.',
    '下面就是水牢。': 'The lockup is down there.',
    '……你们来得真慢。': '...Took you long enough.',
    '还能走吗？': 'Can you walk?',
    '（咳）死不了。雷开了水闸，想把我们一起沉在这里。': '(cough) Not dead yet. Ray opened the sluices to sink us all down here.',
    '先出去。': 'Let\'s get out first.',
    '雷呢？': 'Where\'s Ray?',
    '跑了。但他还在南洋克顿。': 'Ran. But he\'s still in Nanyang Croydon.',

    '黑湖帮把整条街都翻了一遍。他们在找账本。': 'The Black Lake Gang turned the whole street upside down. They\'re looking for the ledger.',
    '（咳）账本在拍卖夜就丢了。他们现在怕的是——银行里那两本黑账。': '(cough) We lost the ledger at the auction. What scares them now are the two black books in the banks.',
    '两间银行。一间在北城，一间在镇北。里面存着黑湖帮这些年的黑钱。': 'Two banks. One in North City, one in North Town. They hold the Black Lake Gang\'s dirty money.',
    '雷不会放过我们。天亮之前，得做个了断。': 'Ray won\'t let us go. Before dawn, we end this.',

    '黑湖帮不会善罢甘休。亚瑟已经撑不了多久了。': 'The Black Lake Gang won\'t let this go. Arthur doesn\'t have much left in him.',
    '第五章 · 葬潮 · 两条路': 'Chapter 5 · Burial Tide · Two Roads',
    '留下断后': 'Stay Behind',
    '好结局 · 最后的日出': 'Good Ending · The Last Sunrise',
    '让约翰和妮娜带着证据离开，亚瑟一个人留在旧码头拖住黑湖帮。': 'Let John and Nina leave with the evidence while Arthur stays at the old dock to hold off the Black Lake Gang.',
    '干完两票': 'Do Both Jobs',
    '坏结局 · 你没有赢': 'Bad Ending · You Didn\'t Win',
    '叫上约翰和妮娜，三个人把两间银行一起端了，带着钱离开南洋克顿。': 'Call John and Nina: three people take down both banks and leave Nanyang Croydon with the money.',
    '选择之后，这一轮就只能走这条路。': 'Once chosen, this run follows that road.',
    '你一个人留下？不行。': 'You\'re staying alone? No.',
    '（咳）你们两个带着账本走。黑湖帮要的是我。': '(cough) You two take the ledger and go. The Black Lake Gang wants me.',
    '我们在码头等你。': 'We\'ll wait for you at the dock.',
    '别回头。': 'Don\'t look back.',
    '两间银行，三个人。': 'Two banks, three people.',
    '北城的南洋商业银行，镇北的克顿储蓄银行。今晚一起端。': 'Nanyang Commercial in North City, Croydon Savings in North Town. We take both tonight.',
    '（咳）雷不在。手脚快一点。': '(cough) Ray isn\'t there. Move fast.',
    '这一票干完，我们离开南洋克顿。': 'After this job, we leave Nanyang Croydon.',

    '我们一起走。': 'We all leave together.',
    '船坐不下这么多人。（咳）带妮娜走。': 'The boat can\'t take everyone. (cough) Take Nina and go.',
    '你撑不了多久。': 'You won\'t last.',
    '那就让我撑到日出。': 'Then let me last until sunrise.',
    '约翰和妮娜上了船。黑湖帮的人从码头两头涌了上来。': 'John and Nina board the boat. Black Lake gunmen pour in from both ends of the dock.',
    '亚瑟！你以为他们跑得掉？': 'Arthur! You think they can get away?',
    '（咳）……来得好。': '(cough) ...Right on time.',
    '约翰走了。妮娜也走了。': 'John\'s gone. Nina too.',
    '（咳）……那你来晚了。': '(cough) ...Then you\'re too late.',
    '不。我来得刚刚好。': 'No. I\'m right on time.',
    '雷一步一步走了过来。': 'Ray walks over, one step at a time.',
    '约翰走了。': 'John\'s gone.',
    '（咳）……': '(cough) ...',
    '你留下来，就是为了替他们挡路？': 'You stayed behind just to block the road for them?',
    '是为了让他们走得了。': 'To make sure they could leave.',
    '……那就别站着了。': '...Then don\'t bother standing.',
    '雷猛地把亚瑟扑倒在地。': 'Ray tackles Arthur to the ground.',
    '雷把亚瑟扑倒在旧码头边。': 'Ray tackles Arthur down at the edge of the old dock.',
    '亚瑟仰躺着。潮水退去，天边开始发亮。': 'Arthur lies on his back. The tide draws back and the horizon begins to glow.',
    '（咳）……约翰。活下去。': '(cough) ...John. Live.',
    '太阳从海平线升起。这是亚瑟人生中最后一次日出。': 'The sun rises over the horizon. It is the last sunrise of Arthur\'s life.',
    '亚瑟安静地死了。潮水吞没了旧码头。': 'Arthur dies quietly. The tide swallows the old dock.',

    '就是现在。进去。': 'Now. Move in.',
    '全部趴下！这是抢劫！': 'Everyone on the floor! This is a robbery!',
    '守卫来了——小心！': 'Guards incoming — watch out!',
    '金库空了。': 'The vault is empty.',
    '下一间。': 'Next bank.',
    '第二间。动作快。': 'Second bank. Move fast.',
    '两间银行，一毛不剩。': 'Two banks, cleaned out to the last cent.',
    '黑湖帮的底裤都给我们扒了。': 'We took the Black Lake Gang down to their underwear.',
    '（咳）走。带着钱离开南洋克顿。': '(cough) Move. Take the money and leave Nanyang Croydon.',
    '船在栈桥。钱搬上去，我们就走。': 'The boat\'s at the pier. Load the money and we go.',
    '等等——太安静了。': 'Wait — it\'s too quiet.',
    '亚瑟。': 'Arthur.',
    '雷从集装箱后面走了出来。': 'Ray steps out from behind a container.',
    '雷！': 'Ray!',
    '（咳）……带钱上船。我来处理他。': '(cough) ...Get the money on the boat. I\'ll handle him.',
    '一起走！': 'Come with us!',
    '（咳）……把船开走。我很快就来。': '(cough) ...Get the boat moving. I\'ll be right behind you.',
    '亚瑟——': 'Arthur—',
    '约翰和妮娜上了船。亚瑟转过身，雷已经到了身后。': 'John and Nina board the boat. Arthur turns — Ray is already behind him.',
    '你让他们走了。': 'You let them go.',
    '雷扑倒了亚瑟。': 'Ray tackles Arthur down.',
    '钱呢？': 'Where\'s the money?',
    '……带走了。': '...Gone with them.',
    '你总是替别人挡。': 'You always step in front for someone else.',
    '（咳）……习惯了。': '(cough) ...Habit.',
    '亚瑟撑着地爬起来，手已经握住了枪。': 'Arthur pushes himself up, already gripping his gun.',
    '雷再一次扑倒了亚瑟。': 'Ray tackles Arthur down again.',
    '亚瑟用两只手撑起自己的身体。': 'Arthur props himself up on both hands.',
    '你没有赢。': 'You didn\'t win.',
    '约翰赢了。': 'John won.',
    '……': '...',
    '枪声响起。旧码头安静了下来。': 'A gunshot. The old dock falls silent.',

    '第 五 章 完 成': 'CHAPTER FIVE COMPLETE',
    '最 后 的 日 出': 'THE LAST SUNRISE',
    '你 没 有 赢': 'YOU DIDN\'T WIN',
    'GOOD ENDING · 葬潮': 'GOOD ENDING · BURIAL TIDE',
    'BAD ENDING · 葬潮': 'BAD ENDING · BURIAL TIDE',
    '第五章完成 · 最后的日出': 'Chapter 5 Complete · The Last Sunrise',
    '亚瑟安静地走了。雷的账，留到第六章。': 'Arthur is gone in peace. Ray\'s reckoning waits in Chapter 6.',
    '第五章完成 · 你没有赢': 'Chapter 5 Complete · You Didn\'t Win',
    '亚瑟死了。约翰和妮娜带着钱离开了。': 'Arthur is dead. John and Nina got away with the money.',
    '第五章「葬潮」完成。': 'Chapter 5 "Burial Tide" complete.',

    '黑帐': 'The Black Ledger',
    '最后一剂': 'The Last Dose',
    '封港': 'Seal the Dock',
    '杀出北城': 'Breakout from North City',
    '新任务「黑帐」 · 去东码头货栈，把黑湖帮的黑账抄本抢出来': 'New mission "The Black Ledger" · Head to the East Dock warehouse and seize the Black Lake Gang\'s ledger copy',
    '新任务「最后一剂」 · 去海风便利店给亚瑟拿止咳药，黑湖帮追来了': 'New mission "The Last Dose" · Get Arthur\'s cough medicine at Sea Breeze Store — the Black Lake Gang follows',
    '新任务「封港」 · 用炸药炸断栈桥，挡住黑湖帮的增援船': 'New mission "Seal the Dock" · Blow the pier to block the Black Lake Gang\'s reinforcements',
    '新任务「杀出北城」 · 冲过封锁线，从北城杀出一条血路': 'New mission "Breakout from North City" · Smash through the blockade and fight your way out of North City',

    '东码头货栈': 'East Dock Warehouse',
    '海风便利店': 'Sea Breeze Store',
    '镇南 · 给亚瑟拿止咳药': 'South Town · pick up cough medicine for Arthur',
    '东码头货栈 · 黑湖帮的账房': 'East Dock Warehouse · Black Lake counting house',
    '东码头货栈 · 柜台': 'East Dock Warehouse · Counter',
    '海风便利店 · 药品货架': 'Sea Breeze Store · Medicine shelf',
    '北城 · 两间银行之间的街道': 'North City · street between the two banks',
    '北城封锁线': 'North City Blockade',
    '栈桥西侧 · 安放炸药（1/3）': 'West pier · Plant the charge (1/3)',
    '栈桥东侧 · 安放炸药（2/3）': 'East pier · Plant the charge (2/3)',
    '码头入口 · 安放炸药（3/3）': 'Dock entrance · Plant the charge (3/3)',
    '旧码头 · 把黑湖帮的增援挡在外海': 'Old Dock · keep the Black Lake reinforcements out at sea',
    '按 E 进入东码头货栈': 'Press E to enter the East Dock Warehouse',
    '按 E 翻找柜台后的黑账': 'Press E to search behind the counter for the black ledger',
    '按 E 离开货栈': 'Press E to leave the warehouse',
    '按 E 进入海风便利店': 'Press E to enter Sea Breeze Store',
    '按 E 给亚瑟拿止咳药': 'Press E to take Arthur\'s cough medicine',
    '按 E 离开便利店': 'Press E to leave the store',
    '按 E 在栈桥西侧安放炸药': 'Press E to plant a charge on the west pier',
    '按 E 在栈桥东侧安放炸药': 'Press E to plant a charge on the east pier',
    '按 E 在码头入口安放炸药': 'Press E to plant a charge at the dock entrance',
    '按 E 引爆炸药': 'Press E to detonate the charges',
    '清理货栈外的黑湖帮枪手': 'Take out the Black Lake gunmen outside the warehouse',
    '进入东码头货栈': 'Enter the East Dock Warehouse',
    '清理货栈守卫': 'Clear the warehouse guards',
    '拿到黑湖帮的黑账': 'Grab the Black Lake ledger',
    '离开东码头货栈': 'Leave the East Dock Warehouse',
    '去海风便利店': 'Go to Sea Breeze Store',
    '进入海风便利店': 'Enter Sea Breeze Store',
    '给亚瑟拿药': 'Get medicine for Arthur',
    '离开海风便利店': 'Leave Sea Breeze Store',
    '击退便利店外的伏兵': 'Repel the ambush outside the store',
    '冲过北城封锁线': 'Break through the North City blockade',
    '突破北城封锁线': 'Break the North City blockade',
    '把炸药装到栈桥上': 'Plant charges on the pier',
    '挡住登岸的黑湖帮': 'Hold back the Black Lake landing party',
    '引爆栈桥炸药': 'Detonate the pier charges',
    '东码头货栈 · 剩余敌人 {0} 名': 'East Dock Warehouse · {0} enemies left',
    '北城封锁线 · 剩余敌人 {0} 名': 'North City Blockade · {0} enemies left',
    '炸药已安放（1/3）': 'Charge planted (1/3)',
    '炸药已安放（2/3）': 'Charge planted (2/3)',
    '炸药已安放（3/3）': 'Charge planted (3/3)',

    '东码头货栈。拍卖夜丢失的那批账，被黑湖帮搬到了这里。': 'East Dock Warehouse. The books lost on auction night were moved here by the Black Lake Gang.',
    '雷把水牢的人手都调过去了。账本一定就在里面。': 'Ray pulled the lockup guards over here. The ledger must be inside.',
    '先清掉门口的枪手，再从正门进去。': 'Clear the gunmen out front first, then go in through the front door.',
    '（咳）门口干净了。进去。': '(cough) Front is clear. Let\'s go in.',
    '柜台底下压着一本浸过水的黑皮账本。': 'A water-stained black ledger is wedged under the counter.',
    '两间银行的金库密码、换班时间……全记在上面。': 'Vault codes, guard rotations... both banks are in here.',
    '一本在北城，一本在镇北。黑湖帮把钱全塞进了银行。': 'One in North City, one in North Town. The Black Lake Gang has stashed all its money in the banks.',
    '（咳）拿走。回镇上再说。': '(cough) Take it. We\'ll talk back in town.',

    '亚瑟，你咳了一整天了。脸色不对。': 'Arthur, you\'ve been coughing all day. You look terrible.',
    '（咳）……老毛病。便利店里有止咳药。': '(cough) ...Old trouble. The store has cough medicine.',
    '快去快回。黑湖帮的眼线满街都是。': 'Make it quick. Black Lake eyes are all over the street.',
    '亚瑟接过药，和水一口吞了下去。咳嗽总算压住了。': 'Arthur takes the medicine and swallows it with water. The cough quiets down for now.',
    '（喘）……舒服多了。': '(breathing) ...Much better.',
    '这些只能顶一阵。你的肺撑不了太久。': 'That will only last so long. Your lungs can\'t take much more.',
    '够用了。今晚还有正事。': 'It\'s enough. We still have work tonight.',
    '黑湖帮跟到这儿来了？他们怎么知道我们在这儿？': 'The Black Lake Gang followed us here? How did they know?',
    '整座镇子都是他们的眼线。先回亚瑟家——今晚只能选一条路。': 'The whole town is their eyes. Back to Arthur\'s house — tonight we pick one road.',

    '海面上传来引擎声。黑湖帮的增援船正往旧码头靠。': 'Engines hum across the water. Black Lake reinforcements are heading for the old dock.',
    '（咳）……不能让他们全上岸。': '(cough) ...We can\'t let them all reach shore.',
    '把剩下的炸药装到栈桥上。一次送他们下海。': 'Plant the rest of the charges on the pier. Send them to the bottom in one go.',
    '都齐了。（咳）……退后。': 'All set. (cough) ...Stand back.',
    '亚瑟按下起爆器。栈桥在火光里断成两截。': 'Arthur hits the detonator. The pier breaks in two in a burst of fire.',
    '黑湖帮的增援船，被火海挡在了外海。': 'The Black Lake reinforcement boat is cut off from shore by a wall of flame.',
    '（咳）……现在，只剩岸上的了。': '(cough) ...Now only the ones on land are left.',

    '两间银行的金库都空了。可北城的警报，也响了。': 'Both bank vaults are empty. But the alarms across North City are screaming.',
    '警笛——还有黑湖帮的人。他们把银行街两头封死了。': 'Sirens — and Black Lake men. They\'ve sealed both ends of Bank Street.',
    '想带着钱去旧码头，就得先冲过那道封锁线。': 'If we want to reach the old dock with the money, we go through that blockade.',
    '（咳）那就别停。': '(cough) Then don\'t stop.',
    '黑湖帮在银行街中间架起了路障。': 'The Black Lake Gang has thrown up a roadblock in the middle of Bank Street.',
    '封锁线破了！趁现在——': 'Blockade\'s broken! Now —',
    '还没完。他们的人从北面压过来了。': 'Not yet. More of them are pushing down from the north.',
    '（咳）……走。去旧码头。': '(cough) ...Move. To the old dock.',
    '北城待不下去了。带着钱，上船。': 'North City is done for us. Take the money and get on the boat.',
    '趁他们还没重新合围，快走。': 'Before they close the net again. Move!',

    '黑湖帮': 'Black Lake Gang'
  };

  for (var _k in CH5_H) I18N.hant[_k] = CH5_H[_k];
  for (var _k2 in CH5_E) I18N.en[_k2] = CH5_E[_k2];

  /* ---------------- 狀態 ---------------- */
  var CH5 = {
    active: false, done: false, mi: 0, si: 0, hold: 0, stT: 0, endT: -1, lastAlive: -1,
    pendingEnter: false, pendingHook: null, timers: [],
    freeze: false, route: null, arthurFree: false, forceHero: null,
    waveRefs: [], waveDoneT: 0, exitPos: { x: 30, z: 243.4 },
    cracking: '', crackT: 0, cracked1: false, cracked2: false,
    choiceOpen: false, inDuel: false, duelRay: null, duelT: 0, duelHits: 0, noDamage: false, lastBlockFx: -10,
    finalMode: '', finalT: 0, finalStage: 0, finalSun: null, finalDone: false, endDelay: 0,
    lastDuelHits: -1, fadeColor: '#000'
  };
  window.CH5 = CH5;
  window.ch5HeroAllowed = ch5HeroAllowed;
  window.ch5BlockPlayerDamage = ch5BlockPlayerDamage;
  window.ch5ImmortalHit = ch5ImmortalHit;
  window.ch5HeroDenied = ch5HeroDenied;
  window.ch5CycleHeroIndex = ch5CycleHeroIndex;

  function ch5Hero() { return HEROES[player.heroIndex]; }
  function ch5HeroAllowed(idx) {
    if (chapter !== 5 || !CH5.active || CH5.done) return true;
    if (idx === 1) return false;
    if (idx === 3 && !CH5.arthurFree) return false;
    if (CH5.forceHero !== null && CH5.forceHero !== undefined) return idx === CH5.forceHero;
    return true;
  }
  function ch5HeroDenied(idx) {
    if (idx === 1) return '第五章不能用雷——他是敌人。';
    if (idx === 3 && !CH5.arthurFree) return '亚瑟还关在水牢里，先把他救出来。';
    return '现在不能切换到这名角色。';
  }
  function ch5FallbackHero() {
    if (ch5HeroAllowed(3)) return 3;
    if (ch5HeroAllowed(0)) return 0;
    return 2;
  }
  function ch5CycleHeroIndex(dir) {
    if (chapter !== 5 || !CH5.active || CH5.done) return (player.heroIndex + dir + HEROES.length) % HEROES.length;
    var n = HEROES.length, i = player.heroIndex;
    for (var k = 0; k < n; k++) {
      i = (i + dir + n) % n;
      if (ch5HeroAllowed(i)) return i;
    }
    return player.heroIndex;
  }
  function ch5ClampHero() {
    if (chapter !== 5 || !CH5.active || CH5.done) return;
    var want = (CH5.forceHero !== null && CH5.forceHero !== undefined) ? CH5.forceHero : -1;
    if (want >= 0 && ch5HeroAllowed(want)) {
      if (player.heroIndex !== want) switchHero(want, true);
      return;
    }
    if (!ch5HeroAllowed(player.heroIndex)) {
      var fb = ch5FallbackHero();
      if (fb !== player.heroIndex) switchHero(fb, true);
    }
  }
  function ch5SetForceHero(idx) {
    CH5.forceHero = idx;
    if (idx !== null && idx !== undefined && ch5HeroAllowed(idx) && player.heroIndex !== idx) switchHero(idx, true);
  }

  /* ---------------- 小工具 ---------------- */
  function ch5DtRaw() { return (typeof window.__ch4RawDt === 'number' && window.__ch4RawDt > 0) ? window.__ch4RawDt : (typeof window.__ch4RawDt === 'number' ? window.__ch4RawDt : 0.05); }
  function ch5AddT(fn, ms) {
    var id = setTimeout(function () {
      if (!CH5.active || CH5.done) return;
      try { fn(); } catch (e) { console.warn(e); }
    }, ms);
    CH5.timers.push(id); return id;
  }
  function ch5ClearTimers() {
    for (var i = 0; i < CH5.timers.length; i++) clearTimeout(CH5.timers[i]);
    CH5.timers.length = 0;
  }
  function ch5Overlay(id, color) {
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div'); el.id = id;
      el.style.cssText = 'position:fixed;inset:0;z-index:84;pointer-events:none;opacity:0;background:#000;transition:opacity 1.2s ease;';
      document.body.appendChild(el);
    }
    if (color) { el.style.background = color; CH5.fadeColor = color; }
    return el;
  }
  function ch5Fade(opacity, color, dur) {
    var el = ch5Overlay('ch5Fade', color || CH5.fadeColor);
    el.style.transition = 'opacity ' + (dur === undefined ? 1.2 : dur) + 's ease';
    el.style.opacity = String(opacity);
  }
  function ch5HideFade() { var el = document.getElementById('ch5Fade'); if (el) { el.style.transition = 'opacity .2s'; el.style.opacity = '0'; } }

  function ch5RawLine(who, text, ms) {
    var w = who === '旁白' ? L('旁白') : L(who);
    var d = document.getElementById('dialog');
    if (!d) return;
    d.querySelector('.who').textContent = w;
    d.querySelector('.say').textContent = L(text);
    d.classList.add('on');
    say._last = [who, text, ms];
    clearTimeout(say._t);
    say._t = setTimeout(function () { d.classList.remove('on'); }, ms || 3600);
  }
  function ch5Lines(lines) {
    var t = 0;
    for (var i = 0; i < lines.length; i++) {
      (function (ln, at) {
        ch5AddT(function () { ch5RawLine(ln[0], ln[1], ln[2] || 3600); }, at);
      })(lines[i], t);
      t += lines[i][2] || 3600;
    }
    return t;
  }

  function ch5ClearEnemies() {
    for (var i = enemies.length - 1; i >= 0; i--) {
      var e = enemies[i]; if (!e) continue;
      try { if (e.mesh && e.mesh.parent) scene.remove(e.mesh); } catch (err) {}
      e.dead = true; enemies.splice(i, 1);
    }
    CH5.waveRefs.length = 0; CH5.duelRay = null; CH5.inDuel = false; CH5.lastAlive = -1;
  }
  function ch5ClearNpcs() {
    if (typeof clearNpcs === 'function') clearNpcs();
  }
  function ch5ForceOnFoot() {
    if (player.inCar) { try { exitCar(); } catch (err) {} }
    player.inCar = null;
    player.mesh.visible = true;
  }
  function ch5PlacePlayer(x, z, yaw) {
    if (typeof g10Active === 'function' && g10Active()) { try { g10ExitNow(); } catch (err) {} }
    ch5ForceOnFoot();
    player.pos.x = x; player.pos.z = z; player.pos.y = groundYAt(x, z);
    player.vy = 0; player.onGround = true; player.fireCd = 0;
    player.yaw = (yaw === undefined ? 0 : yaw);
    player.mesh.position.copy(player.pos); player.mesh.rotation.set(0, player.yaw, 0);
    player.mesh.visible = true;
    camYaw = player.yaw + Math.PI; camPitch = -0.12;
    if (typeof syncHeroNpcs === 'function') syncHeroNpcs();
  }
  function ch5ExitInteriorTo(x, z, yaw) {
    var was = (typeof g10Active === 'function' && g10Active());
    if (was && typeof g10ExitNow === 'function') { try { g10ExitNow(); } catch (err) {} }
    ch5PlacePlayer(x, z, yaw === undefined ? 0 : yaw);
    if (typeof G10 !== 'undefined' && G10) G10.enterCd = 0.7;
    CH5.freeze = false; CH5.hold = 0;
    hideHint();
  }
  function ch5SpawnEnemies(spots, hp, bossIdx, it) {
    var list = [], coats = [0x18222c, 0x20242a, 0x2a2220, 0x16262a, 0x24202c];
    for (var i = 0; i < spots.length; i++) {
      var sx = spots[i][0], sz = spots[i][1];
      if (it) { sx += it.ox; sz += it.oz; }
      var e = spawnEnemy(sx, sz, hp || 100, { coat: coats[i % coats.length], skin: [0xa8764f, 0xc99872, 0x8d5f3c][i % 3] });
      e.ch5Temp = true;
      if (i === bossIdx) { e.hp += 70; e.maxHp = e.hp; e.boss = true; try { e.mesh.scale.set(1.08, 1.08, 1.08); } catch (err) {} }
      CH5.waveRefs.push(e); list.push(e);
    }
    return list;
  }
  function ch5Alive() {
    var n = 0;
    for (var i = 0; i < CH5.waveRefs.length; i++) {
      var e = CH5.waveRefs[i]; if (e && !e.dead && enemies.indexOf(e) >= 0) n++;
    }
    return n;
  }
  function ch5Inside(id) {
    return (typeof G10 !== 'undefined' && G10 && G10.active && (!id || G10.active.id === id));
  }
  function ch5HoldAnd(sec, fn) {
    if (sec > CH5.hold) CH5.hold = sec;
    if (fn) CH5._pendingFns = (CH5._pendingFns || []).concat([fn]);
  }
  function ch5OnHoldEnd() {
    var fns = CH5._pendingFns || []; CH5._pendingFns = [];
    CH5.freeze = false;
    for (var i = 0; i < fns.length; i++) { try { fns[i](); } catch (err) { console.warn(err); } }
    if (CH5.pendingEnter) { CH5.pendingEnter = false; ch5EnterStep(); }
  }
  function ch5HintText(text) {
    if (!CH5.active || CH5.done || CH5.freeze || CH5.hold > 0 || CH5.finalMode || CH5.endDelay > 0) return false;
    var h = document.getElementById('hint'); if (!h) return false;
    h.textContent = L(text); h.classList.add('on'); return true;
  }

  /* ---------------- 任務步驟工廠 ---------------- */
  function ch5GoStep(opt) {
    return {
      enter: function () {
        CH5.freeze = false;
        if (opt.forceHero !== undefined) ch5SetForceHero(opt.forceHero);
        if (opt.nav) setNavPoint(opt.nav[0], opt.nav[1], opt.navLabel || '旧码头', opt.navKind || 'mission');
        if (opt.obj) setObjective(opt.obj, opt.sub || '');
        if (opt.onEnter) opt.onEnter();
      },
      update: function () {
        var dx = player.pos.x - opt.x, dz = player.pos.z - opt.z;
        if (Math.hypot(dx, dz) <= (opt.r || 4.6)) {
          if (opt.onArrive) {
            var handled = opt.onArrive();
            return handled === true;
          }
          return true;
        }
        return false;
      }
    };
  }

  function ch5TalkStep(opt) {
    return {
      enter: function () {
        CH5.freeze = false;
        if (opt.forceHero !== undefined) ch5SetForceHero(opt.forceHero);
        if (opt.nav) setNavPoint(opt.nav[0], opt.nav[1], opt.navLabel || '旧码头', opt.navKind || 'mission');
        setObjective(opt.obj || opt.title || '', opt.sub || '');
        if (opt.onEnter) opt.onEnter();
      },
      hint: function () { return (opt.can ? opt.can() : true) ? opt.hint : false; },
      interact: function () { if (opt.can && !opt.can()) return false; if (opt.onInteract) opt.onInteract(); return true; },
      update: function (dt) {
        if (opt.waitFor) return !!opt.waitFor();
        return false;
      }
    };
  }

  function ch5WaveStep(opt) {
    return {
      enter: function () {
        CH5.freeze = false; CH5.waveDoneT = 0; CH5.lastAlive = -1;
        if (opt.forceHero !== undefined) ch5SetForceHero(opt.forceHero);
        if (opt.nav) setNavPoint(opt.nav[0], opt.nav[1], opt.navLabel || '旧码头', opt.navKind || 'mission');
        if (!opt.pre) {
          ch5ClearEnemies(); CH5.waveRefs.length = 0;
          var it = opt.it ? G10.IT[opt.it] : null;
          ch5SpawnEnemies(opt.spots, opt.hp || 100, opt.bossIdx === undefined ? -1 : opt.bossIdx, it);
        }
        var n = ch5Alive();
        setObjective(opt.title, L(opt.subTpl || '剩余敌人 {0} 名', n));
        if (opt.onEnter) opt.onEnter();
      },
      update: function (dt) {
        var n = ch5Alive();
        if (n !== CH5.lastAlive) {
          CH5.lastAlive = n;
          if (n > 0) setObjective(opt.title, L(opt.subTpl || '剩余敌人 {0} 名', n));
        }
        if (n <= 0) {
          CH5.waveDoneT += dt;
          if (CH5.waveDoneT >= 0.85) {
            if (opt.onClear) opt.onClear();
            return true;
          }
        }
        return false;
      }
    };
  }

  function ch5InteriorTalkStep(opt) {
    return {
      iid: opt.iid,
      enter: function () {
        CH5.freeze = false;
        if (opt.forceHero !== undefined) ch5SetForceHero(opt.forceHero);
        if (opt.nav) setNavPoint(opt.nav[0], opt.nav[1], opt.navLabel || '旧码头', opt.navKind || 'mission');
        setObjective(opt.obj || '', opt.sub || '');
        if (opt.onEnter) opt.onEnter();
      },
      hint: function () {
        if (opt.iid && !ch5Inside(opt.iid)) return false;
        if (opt.can && !opt.can()) return false;
        var it = G10.IT[opt.iid]; if (!it) return false;
        if (Math.hypot(player.pos.x - (it.ox + opt.ilx), player.pos.z - (it.oz + opt.ilz)) > (opt.ir || 2.8)) return false;
        return opt.hint || '';
      },
      interact: function () {
        if (opt.iid && !ch5Inside(opt.iid)) return false;
        var it = G10.IT[opt.iid]; if (!it) return false;
        if (Math.hypot(player.pos.x - (it.ox + opt.ilx), player.pos.z - (it.oz + opt.ilz)) > (opt.ir || 2.8)) return false;
        if (opt.can && !opt.can()) return false;
        if (opt.onInteract) { opt.onInteract(); return true; }
        return false;
      },
      update: function (dt) {
        if (opt.waitFor) return !!opt.waitFor();
        return false;
      }
    };
  }

  function ch5EnterInteriorStep(opt) {
    return {
      iid: opt.iid,
      enter: function () {
        CH5.freeze = false;
        if (opt.forceHero !== undefined) ch5SetForceHero(opt.forceHero);
        if (opt.nav) setNavPoint(opt.nav[0], opt.nav[1], opt.navLabel || '', 'mission');
        setObjective(opt.obj || '', opt.sub || '');
        if (typeof G10 !== 'undefined' && G10) G10.enterCd = 0;
      },
      hint: function () {
        if (ch5Inside(opt.iid)) return false;
        if (Math.hypot(player.pos.x - opt.x, player.pos.z - opt.z) > (opt.r || 4.8)) return false;
        return opt.hint || '';
      },
      interact: function () {
        if (ch5Inside(opt.iid)) return false;
        if (Math.hypot(player.pos.x - opt.x, player.pos.z - opt.z) > (opt.r || 4.8)) return false;
        initAudio();
        if (opt.onBefore) opt.onBefore();
        G10.enterCd = 0;
        g10Enter(opt.iid);
        if (opt.onEnterAct) opt.onEnterAct();
        return true;
      },
      update: function () { return ch5Inside(opt.iid) && CH5.stT > 0.35; }
    };
  }

  function ch5CrackStep(opt) {
    return {
      iid: opt.iid,
      enter: function () {
        CH5.freeze = false; setObjective(opt.obj || '打开银行金库', opt.sub || '');
      },
      hint: function () {
        if (!ch5Inside(opt.iid)) return false;
        var it = G10.IT[opt.iid]; if (!it) return false;
        if (Math.hypot(player.pos.x - (it.ox + opt.ilx), player.pos.z - (it.oz + opt.ilz)) > (opt.ir || 3.0)) return false;
        return opt.hint || '';
      },
      interact: function () {
        if (!ch5Inside(opt.iid)) return false;
        var it = G10.IT[opt.iid]; if (!it) return false;
        if (Math.hypot(player.pos.x - (it.ox + opt.ilx), player.pos.z - (it.oz + opt.ilz)) > (opt.ir || 3.0)) return false;
        if (CH5.cracking) return false;
        CH5.cracking = opt.which; CH5.crackT = 3.0; CH5.crackX = it.ox + opt.ilx; CH5.crackZ = it.oz + opt.ilz;
        initAudio(); if (typeof sfxClick === 'function') sfxClick();
        if (typeof rumble === 'function') rumble(0.3, 0.3, 90);
        toast(L('开始撬金库 …… 留在原地别走开'));
        return true;
      },
      update: function () { return opt.which === 'bank1' ? CH5.cracked1 : CH5.cracked2; }
    };
  }

  function ch5StartDuel(x, z, title, hits, time) {
    CH5.inDuel = true; CH5.duelT = 0; CH5.duelHits = 0; CH5.lastDuelHits = -1; CH5.noDamage = true;
    CH5.duelRay = null;
    var e = spawnEnemy(x, z, 9999, { coat: 0x1c1c22, skin: 0xa8764f });
    e.ch5Temp = true; e.ch5Immortal = true; e.ch5Duel = true; e.ch5AnchorX = x; e.ch5AnchorZ = z;
    e.hp = 9999; e.maxHp = 9999; e.fireCd = 0.45;
    try { e.mesh.scale.set(1.05, 1.05, 1.05); } catch (err) {}
    CH5.waveRefs = [e]; CH5.duelRay = e;
    setObjective(title, L('谁也打不倒谁——继续开火！'));
    if (player.ammo < 60) player.ammo = 120;
    if (player.magMax) player.mag = player.magMax;
  }
  function ch5EndDuel() {
    CH5.inDuel = false; CH5.duelRay = null;
    for (var i = enemies.length - 1; i >= 0; i--) {
      var e = enemies[i]; if (e && e.ch5Duel) { try { if (e.mesh && e.mesh.parent) scene.remove(e.mesh); } catch (err) {} e.dead = true; enemies.splice(i, 1); }
    }
    CH5.waveRefs.length = 0; CH5.lastAlive = -1;
    if (typeof hideHint === 'function') hideHint();
  }
  function ch5DuelStep(opt) {
    return {
      enter: function () {
        CH5.freeze = false;
        if (opt.forceHero !== undefined) ch5SetForceHero(opt.forceHero);
        ch5ClearEnemies(); ch5ClearNpcs();
        if (opt.px !== undefined) ch5PlacePlayer(opt.px, opt.pz, opt.yaw || 0);
        ch5StartDuel(opt.rayX, opt.rayZ, opt.obj || '打倒雷', opt.hits || 8, opt.time || 14);
        CH5.duelNeed = opt.hits || 8; CH5.duelMax = opt.time || 14;
      },
      update: function (dt) {
        CH5.duelT += dt;
        if (CH5.duelRay && !CH5.duelRay.dead) {
          var e = CH5.duelRay;
          e.hp = 9999; e.pos.x = e.ch5AnchorX; e.pos.z = e.ch5AnchorZ; e.mesh.position.x = e.ch5AnchorX; e.mesh.position.z = e.ch5AnchorZ;
          if (e.fireCd > 0.65) e.fireCd = 0.65;
        }
        if (player.hp < 1) player.hp = 1;
        if (player.ammo < 40) player.ammo = 120;
        if (CH5.duelHits !== CH5.lastDuelHits) {
          CH5.lastDuelHits = CH5.duelHits;
          setObjective(opt.obj || '打倒雷', L('谁也打不倒谁——继续开火！（命中 {0}）', CH5.duelHits));
        }
        if (CH5.duelHits >= CH5.duelNeed || CH5.duelT >= CH5.duelMax) {
          ch5EndDuel();
          return true;
        }
        return false;
      }
    };
  }
  function ch5ImmortalHit(e) {
    if (!e || !e.ch5Immortal) return;
    if (CH5.lastDuelHits !== CH5.duelHits) {
      CH5.lastDuelHits = CH5.duelHits;
    }
    CH5.duelHits++;
    if (CH5.duelHits === 1) toast(L('雷不会倒下——继续开火！'));
  }
  function ch5BlockPlayerDamage(amount, reason) {
    if (chapter !== 5) return false;
    if (!CH5.noDamage && !CH5.finalMode) return false;
    if (player.hp < 1) player.hp = 1;
    if (CH5.inDuel && (playedTime - CH5.lastBlockFx) > 0.5) {
      CH5.lastBlockFx = playedTime;
      var f = document.getElementById('flash');
      if (f) { f.style.transition = 'opacity .06s'; f.style.opacity = '0.26'; setTimeout(function () { f.style.transition = 'opacity .28s'; f.style.opacity = '0'; }, 70); }
      if (typeof rumble === 'function') rumble(0.22, 0.2, 60);
    }
    return true;
  }

  /* ---------------- 任務表 ---------------- */
  var CH5_COMMON = [
    /* 1 潮约 */
    {
      title: '潮约', reward: 600,
      hook: '新任务「潮约」 · 隔天满潮，去旧码头找雷要人',
      steps: [
        ch5GoStep({
          x: 16, z: 243, r: 5.6, nav: [16, 243], navLabel: '旧码头',
          obj: '抵达旧码头', sub: '隔天满潮 · 旧码头 · 跟着蓝色导航光柱走', forceHero: 0,
          onEnter: function () {
            CH5.freeze = false; ch5ClearEnemies(); ch5ClearNpcs(); ch5ForceOnFoot();
            if (typeof g13SetTime === 'function') g13SetTime(6.15, 3, true);
            setNpc('ch5_nina', 'nina', 19.2, 242.2, -0.7);
          },
          onArrive: function () {
            CH5.freeze = true; CH5.arthurFree = false; CH5.route = null;
            setObjective('清除码头入口的黑湖帮枪手', '');
            var lines = [
              ['约翰·摩根', '潮水最高的时候。雷选了今天。', 3200],
              ['妮娜·哈洛', '旧码头的水闸全开着。亚瑟如果在里面，撑不了多久。', 4200],
              ['约翰·摩根', '黑湖帮把入口封死了。先把门口的枪手清掉。', 3800]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5WaveStep({
          title: '清除码头入口的黑湖帮枪手', subTpl: '旧码头 · 剩余敌人 {0} 名', hp: 72,
          spots: [[8, 246], [24, 247], [7, 238], [25, 238], [18, 236], [8, 256]],
          onEnter: function () { CH5.arthurFree = false; CH5.route = null; setNpcActive('ch5_nina', false); }
        }),
        ch5TalkStep({
          obj: '查看水闸控制箱', sub: '旧码头东侧 · 按 E 打开水闸控制箱',
          hint: '按 E 打开水闸控制箱',
          can: function () { return !ch5Inside() && Math.hypot(player.pos.x - 24.5, player.pos.z - 240.5) < 3.4; },
          onInteract: function () {
            CH5.freeze = true; hideHint();
            var lines = [
              ['约翰·摩根', '水闸开了。货仓底下就是水牢。', 3400],
              ['妮娜·哈洛', '亚瑟，撑住。我们来了。', 3200]
            ];
            var total = ch5Lines(lines);
            if (typeof sfxClick === 'function') sfxClick();
            if (typeof rumble === 'function') rumble(0.45, 0.4, 140);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
            ch5Advance();
          }
        })
      ]
    },
    /* 2 水牢 */
    {
      title: '水牢', reward: 800,
      hook: '新任务「水牢」 · 潜进旧码头水牢，把亚瑟救出来',
      steps: [
        ch5GoStep({
          x: 30, z: 242.5, r: 4.4, nav: [30, 242.5], navLabel: '旧码头水牢',
          obj: '进入旧码头水牢', sub: '旧码头东侧货仓 · 按 E 进入',
          onEnter: function () { ch5ClearNpcs(); CH5.freeze = false; },
          onArrive: function () {
            CH5.freeze = true;
            var lines = [
              ['旁白', '货仓的门开着。水声从底下传上来。', 3200],
              ['约翰·摩根', '下面就是水牢。', 2400]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.35, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5EnterInteriorStep({
          iid: 'ch5water', x: 30, z: 242.5, r: 4.6, hint: '按 E 进入旧码头水牢',
          obj: '进入旧码头水牢', sub: '旧码头东侧货仓 · 按 E 进入'
        }),
        (function () {
          var w = ch5WaveStep({
            title: '清理水牢守卫', subTpl: '水牢 · 剩余敌人 {0} 名', hp: 76, pre: true,
            onEnter: function () {
              var it = G10.IT.ch5water; ch5ClearEnemies(); CH5.waveRefs.length = 0;
              ch5SpawnEnemies([[-5.2, 2.0], [4.8, 0.6], [5.4, -2.4], [0.0, 3.4], [-5.6, 5.2]], 76, -1, it);
            }
          });
          return w;
        })(),
        ch5InteriorTalkStep({
          iid: 'ch5water', ilx: -6.8, ilz: -1.9, ir: 3.2,
          obj: '打开水牢铁门', sub: '水牢最里面 · 亚瑟被困在铁栅栏后面',
          hint: '按 E 打开水牢铁门',
          onInteract: function () {
            CH5.freeze = true; hideHint();
            var it = G10.IT.ch5water;
            if (it && it.arthurNpc) it.arthurNpc.mesh.visible = false;
            var lines = [
              ['亚瑟·摩根', '……你们来得真慢。', 3000],
              ['约翰·摩根', '还能走吗？', 2400],
              ['亚瑟·摩根', '（咳）死不了。雷开了水闸，想把我们一起沉在这里。', 4300],
              ['妮娜·哈洛', '先出去。', 2200],
              ['亚瑟·摩根', '雷呢？', 2200],
              ['约翰·摩根', '跑了。但他还在南洋克顿。', 3200]
            ];
            var total = ch5Lines(lines);
            if (typeof sfxCrash === 'function') sfxCrash(0.35);
            if (typeof rumble === 'function') rumble(0.5, 0.45, 170);
            ch5HoldAnd(total / 1000 + 0.5, function () {
              CH5.arthurFree = true; CH5.freeze = false;
              toast(L('亚瑟救出来了。'));
            });
            ch5Advance();
          }
        }),
        ch5InteriorTalkStep({
          iid: 'ch5water', ilx: 0, ilz: 6.1, ir: 2.7,
          obj: '离开水牢', sub: '从正门离开 · 回旧码头', hint: '按 E 离开水牢',
          waitFor: function () { return !ch5Inside('ch5water'); },
          onInteract: function () {
            ch5ExitInteriorTo(30, 243.4, 0);
          }
        })
      ]
    },
    /* 3 黑帐（加長版新增） */
    {
      title: '黑帐', reward: 700,
      hook: '新任务「黑帐」 · 去东码头货栈，把黑湖帮的黑账抄本抢出来',
      steps: [
        ch5GoStep({
          x: 62, z: 234.6, r: 5.0, nav: [62, 234.6], navLabel: '东码头货栈',
          obj: '清理货栈外的黑湖帮枪手', sub: '东码头货栈 · 黑湖帮的账房', forceHero: null,
          onEnter: function () {
            CH5.freeze = false; ch5ClearEnemies(); ch5ClearNpcs(); ch5ForceOnFoot(); CH5.arthurFree = true;
            if (typeof g13SetTime === 'function') g13SetTime(7.1, 3, true);
          },
          onArrive: function () {
            CH5.freeze = true;
            setObjective('清理货栈外的黑湖帮枪手', '东码头货栈 · 黑湖帮的账房');
            var lines = [
              ['旁白', '东码头货栈。拍卖夜丢失的那批账，被黑湖帮搬到了这里。', 3800],
              ['约翰·摩根', '雷把水牢的人手都调过去了。账本一定就在里面。', 3600],
              ['妮娜·哈洛', '先清掉门口的枪手，再从正门进去。', 3000]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
            return true;
          }
        }),
        ch5WaveStep({
          title: '清理货栈外的黑湖帮枪手', subTpl: '东码头货栈 · 剩余敌人 {0} 名', hp: 86, bossIdx: 3,
          spots: [[56.0, 230.2], [68.0, 230.2], [52.5, 234.2], [72.0, 234.2], [62.0, 232.2]],
          onClear: function () {
            CH5.freeze = true;
            var total = ch5Lines([['亚瑟·摩根', '（咳）门口干净了。进去。', 2600]]);
            ch5HoldAnd(total / 1000 + 0.3, function () { CH5.freeze = false; });
          }
        }),
        ch5EnterInteriorStep({
          iid: 'edock', x: 62, z: 234.6, r: 4.8, hint: '按 E 进入东码头货栈',
          obj: '进入东码头货栈', sub: '东码头货栈 · 黑湖帮的账房'
        }),
        (function () {
          var w = ch5WaveStep({
            title: '清理货栈守卫', subTpl: '东码头货栈 · 剩余敌人 {0} 名', hp: 88, pre: true,
            onEnter: function () {
              var it = G10.IT.edock; ch5ClearEnemies(); CH5.waveRefs.length = 0;
              ch5SpawnEnemies([[-5.5, 2.0], [5.2, 0.5], [1.5, -1.8], [-6.0, -2.4], [3.0, 4.2]], 88, 2, it);
            }
          });
          return w;
        })(),
        ch5InteriorTalkStep({
          iid: 'edock', ilx: 6.8, ilz: -2.8, ir: 3.0,
          obj: '拿到黑湖帮的黑账', sub: '东码头货栈 · 柜台',
          hint: '按 E 翻找柜台后的黑账',
          onInteract: function () {
            CH5.freeze = true; hideHint();
            var lines = [
              ['旁白', '柜台底下压着一本浸过水的黑皮账本。', 3000],
              ['妮娜·哈洛', '两间银行的金库密码、换班时间……全记在上面。', 3800],
              ['约翰·摩根', '一本在北城，一本在镇北。黑湖帮把钱全塞进了银行。', 4200],
              ['亚瑟·摩根', '（咳）拿走。回镇上再说。', 2800]
            ];
            var total = ch5Lines(lines);
            if (typeof sfxClick === 'function') sfxClick();
            if (typeof rumble === 'function') rumble(0.4, 0.35, 140);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5InteriorTalkStep({
          iid: 'edock', ilx: 0, ilz: 6.2, ir: 2.7,
          obj: '离开东码头货栈', sub: '从正门离开 · 回镇上',
          hint: '按 E 离开货栈',
          waitFor: function () { return !ch5Inside('edock'); },
          onInteract: function () {
            ch5ExitInteriorTo(62, 234.6, 0);
          }
        })
      ]
    },
    /* 4 兄弟 */
    {
      title: '兄弟', reward: 800,
      hook: '新任务「兄弟」 · 带亚瑟回他家，黑湖帮追来了',
      steps: [
        ch5GoStep({
          x: 42, z: 212.2, r: 4.6, nav: [42, 212.7], navLabel: '亚瑟的家',
          obj: '去亚瑟家', sub: '镇南 · 亚瑟家门口 · 带亚瑟回去处理伤口', forceHero: null,
          onEnter: function () {
            CH5.freeze = false; ch5ClearEnemies(); ch5ClearNpcs(); CH5.arthurFree = true;
            if (typeof g13SetTime === 'function') g13SetTime(8.4, 3, true);
          },
          onArrive: function () {
            CH5.freeze = true; setObjective('击退黑湖帮追兵', '');
            var lines = [
              ['约翰·摩根', '黑湖帮把整条街都翻了一遍。他们在找账本。', 3900],
              ['亚瑟·摩根', '（咳）账本在拍卖夜就丢了。他们现在怕的是——银行里那两本黑账。', 5000],
              ['妮娜·哈洛', '两间银行。一间在北城，一间在镇北。里面存着黑湖帮这些年的黑钱。', 4800],
              ['亚瑟·摩根', '雷不会放过我们。天亮之前，得做个了断。', 3800]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5WaveStep({
          title: '击退黑湖帮追兵', subTpl: '剩余敌人 {0} 名', hp: 88, bossIdx: 4,
          spots: [[31, 209], [53, 209], [36, 204], [49, 204], [42, 201]],
          onEnter: function () { setNavPoint(42, 207, '亚瑟的家', 'mission'); },
          onClear: function () {
            CH5.freeze = true;
            var total = ch5Lines([['旁白', '黑湖帮的追兵倒下了。', 2600]]);
            ch5HoldAnd(total / 1000 + 0.25, function () { CH5.freeze = false; });
          }
        })
      ]
    },
    /* 5 最后一剂（加長版新增） */
    {
      title: '最后一剂', reward: 600,
      hook: '新任务「最后一剂」 · 去海风便利店给亚瑟拿止咳药，黑湖帮追来了',
      steps: [
        ch5GoStep({
          x: 65, z: 213.7, r: 4.6, nav: [65, 213.7], navLabel: '海风便利店',
          obj: '去海风便利店', sub: '镇南 · 给亚瑟拿止咳药', forceHero: null,
          onEnter: function () {
            CH5.freeze = false; ch5ClearEnemies(); ch5ClearNpcs(); ch5ForceOnFoot(); CH5.arthurFree = true;
            if (typeof g13SetTime === 'function') g13SetTime(17.4, 4, true);
          },
          onArrive: function () {
            CH5.freeze = true;
            var lines = [
              ['妮娜·哈洛', '亚瑟，你咳了一整天了。脸色不对。', 3400],
              ['亚瑟·摩根', '（咳）……老毛病。便利店里有止咳药。', 3400],
              ['约翰·摩根', '快去快回。黑湖帮的眼线满街都是。', 3200]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
            return true;
          }
        }),
        ch5EnterInteriorStep({
          iid: 'ch4store', x: 65, z: 213.7, r: 4.8, hint: '按 E 进入海风便利店',
          obj: '进入海风便利店', sub: '镇南 · 给亚瑟拿止咳药'
        }),
        ch5InteriorTalkStep({
          iid: 'ch4store', ilx: 2.1, ilz: 0.2, ir: 2.4,
          obj: '给亚瑟拿药', sub: '海风便利店 · 药品货架',
          hint: '按 E 给亚瑟拿止咳药',
          onInteract: function () {
            CH5.freeze = true; hideHint();
            try {
              if (typeof G !== 'undefined' && G.ch4 && G.ch4.fullVitals) G.ch4.fullVitals(true);
              else { player.hp = 100; player.armor = 100; player.stamina = 100; }
            } catch (err) {}
            var lines = [
              ['旁白', '亚瑟接过药，和水一口吞了下去。咳嗽总算压住了。', 3600],
              ['亚瑟·摩根', '（喘）……舒服多了。', 2600],
              ['妮娜·哈洛', '这些只能顶一阵。你的肺撑不了太久。', 3600],
              ['亚瑟·摩根', '够用了。今晚还有正事。', 3000]
            ];
            var total = ch5Lines(lines);
            if (typeof sfxClick === 'function') sfxClick();
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5InteriorTalkStep({
          iid: 'ch4store', ilx: 0, ilz: 6.0, ir: 2.7,
          obj: '离开海风便利店', sub: '从正门离开 · 回镇南街上',
          hint: '按 E 离开便利店',
          waitFor: function () { return !ch5Inside('ch4store'); },
          onInteract: function () {
            ch5ExitInteriorTo(65, 213.7, 0);
          }
        }),
        ch5WaveStep({
          title: '击退便利店外的伏兵', subTpl: '剩余敌人 {0} 名', hp: 90, bossIdx: 2,
          spots: [[57.8, 210.2], [72.2, 210.2], [60.0, 205.8], [70.0, 205.8], [65.0, 203.8]],
          onEnter: function () { if (typeof g13SetTime === 'function') g13SetTime(17.55, 4, true); },
          onClear: function () {
            CH5.freeze = true;
            var lines = [
              ['约翰·摩根', '黑湖帮跟到这儿来了？他们怎么知道我们在这儿？', 3600],
              ['妮娜·哈洛', '整座镇子都是他们的眼线。先回亚瑟家——今晚只能选一条路。', 4200]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
          }
        })
      ]
    },
    /* 6 两条路（選擇分支） */
    {
      title: '两条路', reward: 0,
      hook: '新任务「两条路」 · 在亚瑟家做出选择——断后，还是抢银行',
      steps: [
        ch5TalkStep({
          obj: '两条路', sub: '回亚瑟家门口 · 按下 E 决定接下来怎么走',
          nav: [42, 212.7], navLabel: '亚瑟的家',
          hint: '按 E 决定接下来怎么走', forceHero: null,
          onEnter: function () { CH5.freeze = false; ch5ClearEnemies(); ch5ClearNpcs(); CH5.arthurFree = true; CH5.forceHero = null; },
          onInteract: function () { ch5OpenChoice(); }
        })
      ]
    }
  ];

  var CH5_GOOD = [
    /* 5 断后 */
    {
      title: '断后', reward: 900,
      hook: '新任务「断后」 · 让约翰和妮娜离开，亚瑟留在旧码头拖住黑湖帮',
      steps: [
        ch5GoStep({
          x: 16, z: 243, r: 5.6, nav: [16, 243], navLabel: '旧码头',
          obj: '断后', sub: '旧码头 · 让约翰和妮娜上船', forceHero: 3,
          onEnter: function () {
            CH5.freeze = false; ch5ClearEnemies(); ch5ClearNpcs(); ch5ForceOnFoot();
            if (typeof g13SetTime === 'function') g13SetTime(5.25, 4, true);
            setNpc('ch5_john', 'john', 12.6, 242.3, 0.7);
            setNpc('ch5_nina', 'nina', 19.2, 242.0, -0.7);
          },
          onArrive: function () {
            CH5.freeze = true; setObjective('拖住黑湖帮', '');
            var lines = [
              ['约翰·摩根', '我们一起走。', 2400],
              ['亚瑟·摩根', '船坐不下这么多人。（咳）带妮娜走。', 3900],
              ['妮娜·哈洛', '你撑不了多久。', 2500],
              ['亚瑟·摩根', '那就让我撑到日出。', 3000],
              ['旁白', '约翰和妮娜上了船。黑湖帮的人从码头两头涌了上来。', 4200]
            ];
            var total = ch5Lines(lines);
            if (typeof sfxClick === 'function') sfxClick();
            ch5HoldAnd(total / 1000 + 0.5, function () { CH5.freeze = false; ch5ClearNpcs(); });
            ch5Advance();
          }
        }),
        ch5WaveStep({
          title: '拖住黑湖帮', subTpl: '旧码头 · 剩余敌人 {0} 名', hp: 95,
          spots: [[6, 246], [26, 246], [8, 238], [24, 238], [16, 236], [6, 255]],
          nav: [16, 243], navLabel: '旧码头'
        }),
        ch5WaveStep({
          title: '守住旧码头', subTpl: '旧码头 · 剩余敌人 {0} 名', hp: 105, bossIdx: 6,
          spots: [[5, 244], [27, 244], [7, 237], [25, 237], [16, 256], [5, 252], [27, 252]],
          onClear: function () {
            CH5.freeze = true;
            var lines = [
              ['雷·卡斯蒂略', '亚瑟！你以为他们跑得掉？', 3600],
              ['亚瑟·摩根', '（咳）……来得好。', 2800]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
          }
        })
      ]
    },
    /* 7 封港（加長版新增：好結局） */
    {
      title: '封港', reward: 1000,
      hook: '新任务「封港」 · 用炸药炸断栈桥，挡住黑湖帮的增援船',
      steps: [
        {
          enter: function () {
            CH5.freeze = true; ch5SetForceHero(3);
            ch5ClearEnemies(); ch5ClearNpcs(); ch5ForceOnFoot();
            ch5PlacePlayer(16, 243, Math.PI);
            if (typeof g13SetTime === 'function') g13SetTime(5.42, 4, true);
            setObjective('把炸药装到栈桥上', '');
            var lines = [
              ['旁白', '海面上传来引擎声。黑湖帮的增援船正往旧码头靠。', 3600],
              ['亚瑟·摩根', '（咳）……不能让他们全上岸。', 2800],
              ['亚瑟·摩根', '把剩下的炸药装到栈桥上。一次送他们下海。', 3800]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.5, function () { CH5.freeze = false; });
            ch5Advance();
          }
        },
        ch5TalkStep({
          obj: '把炸药装到栈桥上', sub: '栈桥西侧 · 安放炸药（1/3）', hint: '按 E 在栈桥西侧安放炸药',
          can: function () { return !ch5Inside() && Math.hypot(player.pos.x - 9.2, player.pos.z - 246.8) < 3.3; },
          onInteract: function () {
            CH5.freeze = true; hideHint();
            if (typeof sfxClick === 'function') sfxClick();
            if (typeof rumble === 'function') rumble(0.3, 0.3, 90);
            toast(L('炸药已安放（1/3）'));
            ch5Advance();
          }
        }),
        ch5TalkStep({
          obj: '把炸药装到栈桥上', sub: '栈桥东侧 · 安放炸药（2/3）', hint: '按 E 在栈桥东侧安放炸药',
          can: function () { return !ch5Inside() && Math.hypot(player.pos.x - 23.2, player.pos.z - 246.8) < 3.3; },
          onInteract: function () {
            CH5.freeze = true; hideHint();
            if (typeof sfxClick === 'function') sfxClick();
            if (typeof rumble === 'function') rumble(0.3, 0.3, 90);
            toast(L('炸药已安放（2/3）'));
            ch5Advance();
          }
        }),
        ch5TalkStep({
          obj: '把炸药装到栈桥上', sub: '码头入口 · 安放炸药（3/3）', hint: '按 E 在码头入口安放炸药',
          can: function () { return !ch5Inside() && Math.hypot(player.pos.x - 16.0, player.pos.z - 238.0) < 3.4; },
          onInteract: function () {
            CH5.freeze = true; hideHint();
            if (typeof sfxClick === 'function') sfxClick();
            if (typeof rumble === 'function') rumble(0.3, 0.3, 90);
            toast(L('炸药已安放（3/3）'));
            ch5Advance();
          }
        }),
        ch5WaveStep({
          title: '挡住登岸的黑湖帮', subTpl: '旧码头 · 剩余敌人 {0} 名', hp: 108, bossIdx: 5,
          spots: [[5, 244], [27, 244], [8, 238], [24, 238], [16, 236], [31, 247]],
          nav: [16, 243], navLabel: '旧码头'
        }),
        ch5TalkStep({
          obj: '引爆栈桥炸药', sub: '旧码头 · 把黑湖帮的增援挡在外海', hint: '按 E 引爆炸药',
          can: function () { return !ch5Inside() && Math.hypot(player.pos.x - 16, player.pos.z - 241.0) < 3.8; },
          onInteract: function () {
            CH5.freeze = true; hideHint();
            var lines = [
              ['亚瑟·摩根', '都齐了。（咳）……退后。', 2600],
              ['旁白', '亚瑟按下起爆器。栈桥在火光里断成两截。', 3400],
              ['旁白', '黑湖帮的增援船，被火海挡在了外海。', 3200],
              ['亚瑟·摩根', '（咳）……现在，只剩岸上的了。', 3000]
            ];
            var total = ch5Lines(lines);
            ch5AddT(function () {
              if (typeof sfxCrash === 'function') sfxCrash(0.95);
              if (typeof rumble === 'function') rumble(1.0, 0.9, 520);
              var fl = document.getElementById('flash');
              if (fl) { fl.style.transition = 'opacity .08s'; fl.style.opacity = '0.85'; setTimeout(function () { fl.style.transition = 'opacity .6s'; fl.style.opacity = '0'; }, 170); }
            }, 2300);
            ch5AddT(function () {
              if (typeof sfxCrash === 'function') sfxCrash(0.6);
              if (typeof rumble === 'function') rumble(0.7, 0.7, 360);
            }, 2950);
            ch5HoldAnd(total / 1000 + 0.6, function () { CH5.freeze = false; });
            ch5Advance();
          }
        })
      ]
    },
    /* 8 日出之前 */
    {
      title: '日出之前', reward: 1000,
      hook: '新任务「日出之前」 · 击退黑湖帮最后一批枪手',
      steps: [
        ch5WaveStep({
          title: '黑湖帮的最后一搏', subTpl: '旧码头 · 剩余敌人 {0} 名', hp: 112, forceHero: 3,
          spots: [[6, 246], [26, 246], [7, 237], [25, 237], [16, 236], [16, 256]],
          nav: [16, 243], navLabel: '旧码头'
        }),
        ch5WaveStep({
          title: '黑湖帮的最后一搏', subTpl: '旧码头 · 剩余敌人 {0} 名', hp: 118, bossIdx: 5,
          spots: [[5, 244], [27, 244], [8, 238], [24, 238], [13, 256], [19, 256], [31, 247]],
          onClear: function () {
            CH5.freeze = true; ch5ClearNpcs();
            setNpc('ch5_ray', 'ray', 16, 236.4, 0);
            var lines = [
              ['雷·卡斯蒂略', '约翰走了。妮娜也走了。', 3200],
              ['亚瑟·摩根', '（咳）……那你来晚了。', 3200],
              ['雷·卡斯蒂略', '不。我来得刚刚好。', 3200],
              ['旁白', '雷一步一步走了过来。', 3200]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.5, function () { CH5.freeze = false; });
          }
        })
      ]
    },
    /* 7 最后的日出 */
    {
      title: '最后的日出', reward: 0,
      hook: '新任务「最后的日出」 · 雷来了。这会是亚瑟人生中最后一次日出',
      steps: [
        {
          enter: function () {
            CH5.freeze = true; CH5.noDamage = true; ch5SetForceHero(3);
            ch5ClearEnemies(); ch5ClearNpcs(); ch5ForceOnFoot();
            ch5PlacePlayer(16, 243, Math.PI);
            if (typeof g13SetTime === 'function') g13SetTime(5.5, 4, true);
            setNpc('ch5_ray', 'ray', 16, 245.6, Math.PI);
            var lines = [
              ['雷·卡斯蒂略', '约翰走了。', 2400],
              ['亚瑟·摩根', '（咳）……', 2200],
              ['雷·卡斯蒂略', '你留下来，就是为了替他们挡路？', 3700],
              ['亚瑟·摩根', '是为了让他们走得了。', 3000],
              ['雷·卡斯蒂略', '……那就别站着了。', 2800],
              ['旁白', '雷猛地把亚瑟扑倒在地。', 3400]
            ];
            var total = ch5Lines(lines);
            ch5AddT(function () {
              if (typeof sfxCrash === 'function') sfxCrash(0.7);
              if (typeof rumble === 'function') rumble(0.85, 0.7, 300);
            }, Math.max(300, total - 1300));
            ch5HoldAnd(total / 1000 + 0.5, function () { CH5.freeze = false; });
            ch5Advance();
          }
        },
        ch5DuelStep({
          obj: '打倒雷', hits: 9, time: 14, px: 16, pz: 243, yaw: Math.PI, rayX: 16, rayZ: 237.6
        }),
        {
          enter: function () {
            CH5.freeze = true; CH5.noDamage = true; ch5SetForceHero(3);
            ch5ClearEnemies(); ch5ClearNpcs(); ch5BeginSunrise();
            setObjective('最后的日出', '');
          },
          update: function (dt) {
            ch5FinalTick('sunrise', dt);
            return false;
          }
        }
      ]
    }
  ];

  var CH5_BAD = [
    /* 5 双行大劫案 */
    {
      title: '双行大劫案', reward: 1600,
      hook: '新任务「双行大劫案」 · 三个人，两间银行，把黑湖帮的黑钱全端走',
      steps: [
        ch5TalkStep({
          obj: '双行大劫案', sub: '亚瑟家门口 · 三个人，两间银行', nav: [42, 212.7], navLabel: '亚瑟的家',
          hint: '按 E 出发去抢银行', forceHero: null,
          onEnter: function () { CH5.freeze = false; ch5ClearEnemies(); ch5ClearNpcs(); CH5.arthurFree = true; },
          onInteract: function () {
            CH5.freeze = true; hideHint();
            var lines = [
              ['约翰·摩根', '两间银行，三个人。', 2600],
              ['妮娜·哈洛', '北城的南洋商业银行，镇北的克顿储蓄银行。今晚一起端。', 4400],
              ['亚瑟·摩根', '（咳）雷不在。手脚快一点。', 3000],
              ['约翰·摩根', '这一票干完，我们离开南洋克顿。', 3400]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5GoStep({
          x: -62, z: 134.5, r: 4.8, nav: [-62, 134.5], navLabel: '南洋商业银行',
          obj: '去南洋商业银行', sub: '北城 · 第一间银行',
          onEnter: function () {
            CH5.freeze = false; ch5ClearEnemies(); ch5ClearNpcs(); ch5ForceOnFoot();
            CH5.cracked1 = false; CH5.cracked2 = false; CH5.cracking = '';
            if (typeof g13SetTime === 'function') g13SetTime(21.2, 4, true);
          },
          onArrive: function () {
            CH5.freeze = true;
            var total = ch5Lines([['约翰·摩根', '就是现在。进去。', 2400]]);
            ch5HoldAnd(total / 1000 + 0.3, function () { CH5.freeze = false; });
            return true;
          }
        }),
        ch5EnterInteriorStep({
          iid: 'bank', x: -62, z: 134.5, r: 4.9, hint: '按 E 进入南洋商业银行',
          obj: '进入南洋商业银行', sub: '北城 · 第一间银行'
        }),
        ch5InteriorTalkStep({
          iid: 'bank', ilx: 1.4, ilz: -1.9, ir: 2.8,
          obj: '控制银行柜台', sub: '南洋商业银行 · 大堂柜台',
          hint: '按 E 控制银行柜台',
          onInteract: function () {
            CH5.freeze = true; hideHint();
            var it = G10.IT.bank; ch5ClearEnemies(); CH5.waveRefs.length = 0;
            ch5SpawnEnemies([[7.0, 4.4], [7.2, -1.0], [-6.8, 4.4], [0.2, 5.2]], 94, 2, it);
            var lines = [
              ['约翰·摩根', '全部趴下！这是抢劫！', 2800],
              ['妮娜·哈洛', '守卫来了——小心！', 2600]
            ];
            var total = ch5Lines(lines);
            if (typeof sfxCrash === 'function') sfxCrash(0.45);
            if (typeof rumble === 'function') rumble(0.5, 0.4, 150);
            ch5HoldAnd(total / 1000 + 0.35, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5WaveStep({
          title: '清理银行守卫', subTpl: '银行 · 剩余敌人 {0} 名', hp: 94, pre: true
        }),
        ch5CrackStep({
          iid: 'bank', ilx: -9.3, ilz: -5.9, ir: 3.0, which: 'bank1',
          obj: '打开银行金库', sub: '撬开金库门 · 留在原地 3 秒',
          hint: '按 E 撬开金库（留在原地 3 秒）'
        }),
        ch5InteriorTalkStep({
          iid: 'bank', ilx: -9.3, ilz: -5.9, ir: 3.2,
          obj: '搬空银行金库', sub: '南洋商业银行 · 金库',
          hint: '按 E 搬空银行金库',
          onInteract: function () {
            CH5.freeze = true; hideHint();
            player.money += 3200; updateCashUI();
            if (typeof sfxClick === 'function') sfxClick();
            if (typeof rumble === 'function') rumble(0.6, 0.45, 180);
            var lines = [['金库空了。', 0, 0]]; /* placeholder replaced below */
            var total = ch5Lines([['约翰·摩根', '金库空了。', 2400], ['妮娜·哈洛', '下一间。', 2200]]);
            ch5HoldAnd(total / 1000 + 0.35, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5InteriorTalkStep({
          iid: 'bank', ilx: 0, ilz: 6.2, ir: 2.6,
          obj: '离开南洋商业银行', sub: '带着第一间银行的金库钥匙离开',
          hint: '按 E 离开南洋商业银行',
          waitFor: function () { return !ch5Inside('bank'); },
          onInteract: function () {
            ch5ExitInteriorTo(-62, 134.5, 0);
            CH5.stT = 1;
          }
        }),
        ch5GoStep({
          x: -62, z: 167.5, r: 4.8, nav: [-62, 167.5], navLabel: '克顿储蓄银行',
          obj: '去克顿储蓄银行', sub: '镇北 · 第二间银行',
          onEnter: function () { CH5.freeze = false; ch5ClearNpcs(); },
          onArrive: function () {
            CH5.freeze = true;
            var total = ch5Lines([['妮娜·哈洛', '第二间。动作快。', 2400]]);
            ch5HoldAnd(total / 1000 + 0.3, function () { CH5.freeze = false; });
            return true;
          }
        }),
        ch5EnterInteriorStep({
          iid: 'ch5bank2', x: -62, z: 167.5, r: 4.9, hint: '按 E 进入克顿储蓄银行',
          obj: '进入克顿储蓄银行', sub: '镇北 · 第二间银行'
        }),
        ch5InteriorTalkStep({
          iid: 'ch5bank2', ilx: 1.2, ilz: -1.6, ir: 2.8,
          obj: '控制银行柜台', sub: '克顿储蓄银行 · 大堂柜台',
          hint: '按 E 控制银行柜台',
          onInteract: function () {
            CH5.freeze = true; hideHint();
            var it = G10.IT.ch5bank2; ch5ClearEnemies(); CH5.waveRefs.length = 0;
            ch5SpawnEnemies([[6.4, 4.4], [6.6, -0.8], [-6.4, 4.2], [0.4, 5.0], [-4.2, -0.8]], 102, 1, it);
            var lines = [
              ['约翰·摩根', '全部趴下！这是抢劫！', 2800],
              ['妮娜·哈洛', '守卫来了——小心！', 2600]
            ];
            var total = ch5Lines(lines);
            if (typeof sfxCrash === 'function') sfxCrash(0.45);
            if (typeof rumble === 'function') rumble(0.5, 0.4, 150);
            ch5HoldAnd(total / 1000 + 0.35, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5WaveStep({
          title: '清理银行守卫', subTpl: '银行 · 剩余敌人 {0} 名', hp: 102, pre: true
        }),
        ch5CrackStep({
          iid: 'ch5bank2', ilx: -7.3, ilz: -4.2, ir: 3.0, which: 'bank2',
          obj: '打开银行金库', sub: '撬开金库门 · 留在原地 3 秒',
          hint: '按 E 撬开金库（留在原地 3 秒）'
        }),
        ch5InteriorTalkStep({
          iid: 'ch5bank2', ilx: -7.3, ilz: -4.2, ir: 3.2,
          obj: '搬空银行金库', sub: '克顿储蓄银行 · 金库',
          hint: '按 E 搬空银行金库',
          onInteract: function () {
            CH5.freeze = true; hideHint();
            player.money += 3600; updateCashUI();
            if (typeof sfxClick === 'function') sfxClick();
            if (typeof rumble === 'function') rumble(0.6, 0.45, 180);
            var total = ch5Lines([
              ['约翰·摩根', '两间银行，一毛不剩。', 2800],
              ['妮娜·哈洛', '黑湖帮的底裤都给我们扒了。', 3600],
              ['亚瑟·摩根', '（咳）走。带着钱离开南洋克顿。', 3600]
            ]);
            ch5HoldAnd(total / 1000 + 0.35, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5InteriorTalkStep({
          iid: 'ch5bank2', ilx: 0, ilz: 6.2, ir: 2.6,
          obj: '离开克顿储蓄银行', sub: '两间银行，一毛不剩',
          hint: '按 E 带着钱离开银行',
          waitFor: function () { return !ch5Inside('ch5bank2'); },
          onInteract: function () {
            ch5ExitInteriorTo(-62, 167.5, 0);
            CH5.stT = 1;
          }
        })
      ]
    },
    /* 7 杀出北城（加長版新增：壞結局） */
    {
      title: '杀出北城', reward: 1200,
      hook: '新任务「杀出北城」 · 冲过封锁线，从北城杀出一条血路',
      steps: [
        {
          enter: function () {
            CH5.freeze = true; ch5SetForceHero(null);
            ch5ClearEnemies(); ch5ClearNpcs(); ch5ForceOnFoot();
            if (typeof g13SetTime === 'function') g13SetTime(23.8, 5, true);
            setObjective('冲过北城封锁线', '北城 · 两间银行之间的街道');
            var lines = [
              ['旁白', '两间银行的金库都空了。可北城的警报，也响了。', 3600],
              ['约翰·摩根', '警笛——还有黑湖帮的人。他们把银行街两头封死了。', 4200],
              ['妮娜·哈洛', '想带着钱去旧码头，就得先冲过那道封锁线。', 3800],
              ['亚瑟·摩根', '（咳）那就别停。', 2400]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.5, function () { CH5.freeze = false; });
            ch5Advance();
          }
        },
        ch5GoStep({
          x: -62, z: 143.5, r: 5.0, nav: [-62, 143.5], navLabel: '北城封锁线',
          obj: '冲过北城封锁线', sub: '北城 · 两间银行之间的街道', forceHero: null,
          onEnter: function () { CH5.freeze = false; ch5SetForceHero(null); ch5ClearNpcs(); },
          onArrive: function () {
            CH5.freeze = true;
            var total = ch5Lines([['旁白', '黑湖帮在银行街中间架起了路障。', 2800]]);
            ch5HoldAnd(total / 1000 + 0.3, function () { CH5.freeze = false; });
            return true;
          }
        }),
        ch5WaveStep({
          title: '突破北城封锁线', subTpl: '北城封锁线 · 剩余敌人 {0} 名', hp: 104, bossIdx: 5,
          spots: [[-72, 141], [-52, 141], [-68, 136.5], [-56, 136.5], [-64, 146], [-60, 146], [-74, 146]],
          onClear: function () {
            CH5.freeze = true;
            var lines = [
              ['约翰·摩根', '封锁线破了！趁现在——', 2600],
              ['妮娜·哈洛', '还没完。他们的人从北面压过来了。', 3200]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
          }
        }),
        ch5WaveStep({
          title: '杀出北城', subTpl: '北城封锁线 · 剩余敌人 {0} 名', hp: 112, bossIdx: 3,
          spots: [[-70, 139], [-54, 139], [-66, 146.5], [-58, 146.5], [-73, 143.5], [-51, 143.5], [-62, 136.2]],
          onClear: function () {
            CH5.freeze = true;
            var lines = [
              ['亚瑟·摩根', '（咳）……走。去旧码头。', 2800],
              ['约翰·摩根', '北城待不下去了。带着钱，上船。', 3200],
              ['妮娜·哈洛', '趁他们还没重新合围，快走。', 2800]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.4, function () { CH5.freeze = false; });
          }
        })
      ]
    },
    /* 8 带着钱走 */
    {
      title: '带着钱走', reward: 1000,
      hook: '新任务「带着钱走」 · 带钱去旧码头，上船离开南洋克顿',
      steps: [
        ch5GoStep({
          x: 16, z: 243, r: 5.6, nav: [16, 243], navLabel: '旧码头 · 接应船',
          obj: '带着钱去旧码头', sub: '镇南 · 接应船停在栈桥边', forceHero: 3,
          onEnter: function () {
            CH5.freeze = false; ch5ClearEnemies(); ch5ClearNpcs(); ch5ForceOnFoot();
            if (typeof g13SetTime === 'function') g13SetTime(4.75, 5, true);
            setNpc('ch5_john', 'john', 12.4, 243.4, 0.8);
            setNpc('ch5_nina', 'nina', 19.6, 243.0, -0.8);
          },
          onArrive: function () {
            CH5.freeze = true;
            var lines = [
              ['约翰·摩根', '船在栈桥。钱搬上去，我们就走。', 3200],
              ['妮娜·哈洛', '等等——太安静了。', 2600],
              ['雷·卡斯蒂略', '亚瑟。', 2200],
              ['旁白', '雷从集装箱后面走了出来。', 3000],
              ['约翰·摩根', '雷！', 1800],
              ['亚瑟·摩根', '（咳）……带钱上船。我来处理他。', 3400]
            ];
            ch5ClearNpcs(); setNpc('ch5_ray', 'ray', 22.5, 246.4, -2.3);
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.5, function () { CH5.freeze = false; });
            ch5Advance();
          }
        }),
        ch5TalkStep({
          obj: '掩护约翰和妮娜上船', sub: '旧码头栈桥 · 按 E',
          hint: '按 E 让约翰和妮娜带钱上船',
          can: function () { return !ch5Inside() && Math.hypot(player.pos.x - 18, player.pos.z - 243.5) < 5.4; },
          onInteract: function () {
            CH5.freeze = true; hideHint();
            var lines = [
              ['约翰·摩根', '一起走！', 2200],
              ['亚瑟·摩根', '（咳）……把船开走。我很快就来。', 3400],
              ['妮娜·哈洛', '亚瑟——', 2200],
              ['旁白', '约翰和妮娜上了船。亚瑟转过身，雷已经到了身后。', 4200],
              ['雷·卡斯蒂略', '你让他们走了。', 2800],
              ['旁白', '雷扑倒了亚瑟。', 3000]
            ];
            var total = ch5Lines(lines);
            ch5AddT(function () { if (typeof sfxCrash === 'function') sfxCrash(0.7); if (typeof rumble === 'function') rumble(0.85, 0.7, 300); }, Math.max(300, total - 1200));
            ch5HoldAnd(total / 1000 + 0.5, function () { CH5.freeze = false; });
            ch5Advance();
          }
        })
      ]
    },
    /* 7 你没有赢 */
    {
      title: '你没有赢', reward: 0,
      hook: '新任务「你没有赢」 · 雷不会让你带着钱走',
      steps: [
        {
          enter: function () {
            CH5.freeze = true; CH5.noDamage = true; ch5SetForceHero(3);
            ch5ClearEnemies(); ch5ClearNpcs(); ch5ForceOnFoot();
            ch5PlacePlayer(16, 243, Math.PI);
            setNpc('ch5_ray', 'ray', 16, 245.7, Math.PI);
            var lines = [
              ['雷·卡斯蒂略', '钱呢？', 2400],
              ['亚瑟·摩根', '……带走了。', 2400],
              ['雷·卡斯蒂略', '你总是替别人挡。', 3000],
              ['亚瑟·摩根', '（咳）……习惯了。', 2800],
              ['旁白', '亚瑟撑着地爬起来，手已经握住了枪。', 3600]
            ];
            var total = ch5Lines(lines);
            ch5HoldAnd(total / 1000 + 0.5, function () { CH5.freeze = false; });
            ch5Advance();
          }
        },
        ch5DuelStep({
          obj: '打倒雷', hits: 9, time: 14, px: 16, pz: 243, yaw: Math.PI, rayX: 16, rayZ: 237.6
        }),
        {
          enter: function () {
            CH5.freeze = true; CH5.noDamage = true; ch5SetForceHero(3);
            ch5ClearEnemies(); ch5ClearNpcs(); ch5BeginPushup();
            setObjective('你没有赢', '');
          },
          update: function (dt) {
            ch5FinalTick('pushup', dt);
            return false;
          }
        }
      ]
    }
  ];

  function ch5RouteBase() { return CH5_COMMON.length; }
  function ch5RouteArr() { return (CH5.route === 'bad') ? CH5_BAD : CH5_GOOD; }
  function ch5MissionAt(mi) {
    if (mi < 0) return null;
    var base = ch5RouteBase();
    if (mi < base) return CH5_COMMON[mi];
    if (!CH5.route) return null;
    var arr = ch5RouteArr();
    return arr[mi - base] || null;
  }
  function ch5CurStep() {
    var m = ch5MissionAt(CH5.mi); if (!m || CH5.si < 0 || CH5.si >= m.steps.length) return null;
    return m.steps[CH5.si];
  }
  function ch5EnterStep() {
    var st = ch5CurStep(); if (!st) return;
    CH5.stT = 0; CH5.waveDoneT = 0; CH5.lastAlive = -1;
    if (!st._holdEnter) { CH5.freeze = false; }
    if (st.enter) { try { st.enter(); } catch (err) { console.error('[ch5] enter step', CH5.mi, CH5.si, err); } }
  }
  function ch5Advance() {
    var m = ch5MissionAt(CH5.mi); if (!m) return;
    if (CH5.si + 1 >= m.steps.length) { ch5MissionDone(); return; }
    CH5.si++;
    if (CH5.hold > 0) { CH5.pendingEnter = true; }
    else { ch5EnterStep(); }
  }
  function ch5MissionDone() {
    var m = ch5MissionAt(CH5.mi); if (!m) return;
    if (m.reward) { player.money += m.reward; updateCashUI(); }
    if (typeof sfxClick === 'function') sfxClick();
    toast(L('任务完成：{0}  +${1}', m.title, m.reward || 0));
    CH5.mi++; CH5.si = 0;
    if (CH5.mi >= ch5RouteBase() + ch5RouteArr().length) { ch5ShowEndcard(CH5.route || 'good'); return; }
    if (window.GMUpdate && window.GMUpdate.autoSave) { try { window.GMUpdate.autoSave(); } catch (e) {} }
    var nm = ch5MissionAt(CH5.mi);
    CH5.pendingHook = nm ? (nm.hook || nm.title) : '';
    if (CH5.hold < 1.15) CH5.hold = 1.15;
    CH5.pendingEnter = true;
  }

  /* ---------------- 選擇模態 ---------------- */
  function ch5EnsureChoiceCss() {
    if (document.getElementById('ch5ChoiceCss')) return;
    var st = document.createElement('style'); st.id = 'ch5ChoiceCss';
    st.textContent =
      '#ch5Choice{position:fixed;inset:0;z-index:86;display:none;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 42%,rgba(34,24,15,.82),rgba(3,4,7,.94) 70%);backdrop-filter:blur(5px);font-family:inherit}' +
      '#ch5Choice.on{display:flex}' +
      '#ch5Choice .c5box{width:min(720px,92vw);border:1px solid rgba(226,170,96,.55);background:linear-gradient(160deg,rgba(26,21,17,.97),rgba(10,10,13,.98));box-shadow:0 24px 90px rgba(0,0,0,.7);padding:28px 30px 22px;color:#f2e8d6}' +
      '#ch5Choice .c5kick{font-size:10px;letter-spacing:.38em;color:#c8965c;margin-bottom:8px}' +
      '#ch5Choice h3{margin:0 0 8px;font-size:26px;letter-spacing:.18em;color:#fff2dc;font-weight:600}' +
      '#ch5Choice .c5desc{font-size:13px;line-height:1.75;color:#c9bba5;margin-bottom:18px}' +
      '#ch5Choice .c5opts{display:grid;grid-template-columns:1fr 1fr;gap:14px}' +
      '#ch5Choice .c5opt{text-align:left;border:1px solid rgba(200,150,92,.28);background:rgba(255,255,255,.025);padding:16px 16px 14px;color:#f2e8d6;cursor:pointer;transition:all .16s ease}' +
      '#ch5Choice .c5opt:hover{transform:translateY(-2px);border-color:rgba(255,206,130,.85);background:rgba(190,130,60,.10)}' +
      '#ch5Choice .c5opt.good:hover{box-shadow:0 8px 34px rgba(255,170,80,.16)}' +
      '#ch5Choice .c5opt.bad:hover{box-shadow:0 8px 34px rgba(190,50,50,.18);border-color:rgba(230,110,100,.85)}' +
      '#ch5Choice .c5tag{font-size:10px;letter-spacing:.2em;color:#c8965c;margin-bottom:7px}' +
      '#ch5Choice .c5opt.bad .c5tag{color:#d4776d}' +
      '#ch5Choice .c5name{font-size:18px;letter-spacing:.12em;color:#fff3df;margin-bottom:7px}' +
      '#ch5Choice .c5txt{font-size:12px;line-height:1.7;color:#c7b8a3}' +
      '#ch5Choice .c5note{margin-top:15px;font-size:11px;color:#8f8374;letter-spacing:.04em}' +
      '@media(max-width:680px){#ch5Choice .c5opts{grid-template-columns:1fr}}';
    document.head.appendChild(st);
  }
  function ch5OpenChoice() {
    if (CH5.choiceOpen || CH5.done) return;
    ch5EnsureChoiceCss();
    var m = document.getElementById('ch5Choice');
    if (!m) { m = document.createElement('div'); m.id = 'ch5Choice'; document.body.appendChild(m); }
    m.innerHTML =
      '<div class="c5box">' +
      '<div class="c5kick">' + L('第五章 · 葬潮 · 两条路') + '</div>' +
      '<h3>' + L('两条路') + '</h3>' +
      '<div class="c5desc">' + L('黑湖帮不会善罢甘休。亚瑟已经撑不了多久了。') + '</div>' +
      '<div class="c5opts">' +
      '<button class="c5opt" id="ch5PickGood" type="button"><div class="c5name">' + L('留下断后') + '</div><div class="c5txt">' + L('让约翰和妮娜带着证据离开，亚瑟一个人留在旧码头拖住黑湖帮。') + '</div></button>' +
      '<button class="c5opt" id="ch5PickBad" type="button"><div class="c5name">' + L('干完两票') + '</div><div class="c5txt">' + L('叫上约翰和妮娜，三个人把两间银行一起端了，带着钱离开南洋克顿。') + '</div></button>' +
      '</div>' +
      '<div class="c5note">' + L('选择之后，这一轮就只能走这条路。') + '</div>' +
      '</div>';
    m.classList.add('on');
    CH5.choiceOpen = true; CH5.freeze = true; hideHint();
    if (document.pointerLockElement) document.exitPointerLock();
    var b1 = document.getElementById('ch5PickGood'), b2 = document.getElementById('ch5PickBad');
    if (b1) b1.onclick = function () { window.ch5PickRoute('good'); };
    if (b2) b2.onclick = function () { window.ch5PickRoute('bad'); };
  }
  function ch5CloseChoice() {
    var m = document.getElementById('ch5Choice'); if (m) m.classList.remove('on');
    CH5.choiceOpen = false;
  }
  window.ch5PickRoute = function (route) {
    if (route !== 'good' && route !== 'bad') return false;
    if (CH5.choiceOpen) ch5CloseChoice();
    CH5.route = route || CH5.route;
    CH5.freeze = true; CH5.noDamage = false;
    initAudio(); if (typeof sfxClick === 'function') sfxClick();
    var lines = route === 'good' ? [
      ['约翰·摩根', '你一个人留下？不行。', 2800],
      ['亚瑟·摩根', '（咳）你们两个带着账本走。黑湖帮要的是我。', 4000],
      ['妮娜·哈洛', '我们在码头等你。', 2800],
      ['亚瑟·摩根', '别回头。', 2400]
    ] : [
      ['约翰·摩根', '两间银行，三个人。', 2600],
      ['亚瑟·摩根', '（咳）雷不在。手脚快一点。', 3000]
    ];
    var total = ch5Lines(lines);
    ch5HoldAnd(total / 1000 + 0.45, function () { CH5.freeze = false; });
    ch5Advance();
    return route;
  };

  /* ---------------- 開槍無敵 / 終局 ---------------- */
  function ch5Cine(on) {
    try {
      var st = document.getElementById('ch5CineCss');
      if (!st) {
        st = document.createElement('style'); st.id = 'ch5CineCss';
        st.textContent = 'body.ch5-cine #hud>*:not(#dialog):not(#flash){opacity:0!important;pointer-events:none!important}' +
          'body.ch5-cine #hint,body.ch5-cine #wheel,body.ch5-cine #toast{display:none!important}' +
          'body.ch5-cine #hud #dialog{opacity:1!important;pointer-events:none!important;bottom:30px!important}';
        document.head.appendChild(st);
      }
      document.body.classList.toggle('ch5-cine', !!on);
    } catch (err) {}
  }
  function ch5ClearSun() {
    if (CH5.finalSun) {
      try { scene.remove(CH5.finalSun); if (CH5.finalSun.material) { if (CH5.finalSun.material.map) CH5.finalSun.material.map.dispose(); CH5.finalSun.material.dispose(); } } catch (err) {}
      CH5.finalSun = null;
    }
  }
  function ch5MakeSun() {
    /* 日出交給 g13 的天空太陽，避免出現兩顆太陽 */
    ch5ClearSun();
    return null;
  }
  function ch5RigReset() {
    try {
      var pm = player.mesh && player.mesh.userData && player.mesh.userData.parts;
      if (!pm) return;
      ['armL', 'armR', 'elbowL', 'elbowR', 'legL', 'legR', 'kneeL', 'kneeR', 'torsoG', 'headG'].forEach(function (k) {
        if (pm[k] && pm[k].rotation) pm[k].rotation.set(0, 0, 0);
      });
      if (pm.torsoG) pm.torsoG.position.y = 0.95;
    } catch (err) {}
  }
  function ch5LayPlayer(x, z) {
    ch5ForceOnFoot();
    if (typeof g11SelectWeapon === 'function') { try { g11SelectWeapon('fists', true); } catch (err) {} }
    player.pos.x = x; player.pos.z = z; player.pos.y = groundYAt(x, z);
    player.mesh.visible = true;
    ch5RigReset();
    player.mesh.rotation.set(-Math.PI / 2, 0, 0);
    player.mesh.position.set(x, player.pos.y + 0.42, z + 0.82);
  }
  function ch5RestorePlayerMesh() {
    try {
      ch5RigReset();
      player.mesh.rotation.set(0, player.yaw || 0, 0);
      player.pos.y = groundYAt(player.pos.x, player.pos.z);
      player.mesh.position.copy(player.pos);
      player.mesh.visible = true;
    } catch (err) {}
  }
  function ch5BeginSunrise() {
    CH5.finalMode = 'sunrise'; CH5.finalT = 0; CH5.finalStage = 0; CH5.finalDone = false; CH5.endDelay = 0;
    CH5.noDamage = true; CH5.freeze = true; CH5.route = 'good';
    ch5ClearTimers(); ch5ClearSun();
    if (typeof clearNavPoint === 'function') clearNavPoint();
    if (typeof hideHint === 'function') hideHint();
    ch5Cine(true);
    ch5PlacePlayer(16, 243, Math.PI);
    ch5LayPlayer(16, 243);
    if (typeof g13SetTime === 'function') g13SetTime(5.78, 5, true);
    ch5MakeSun(); ch5Fade(0, '#fff2d8', 0.2);
    CH5.sunLines = [
      { t: 0.45, w: '旁白', s: '雷把亚瑟扑倒在旧码头边。', ms: 3000 },
      { t: 3.2, w: '旁白', s: '亚瑟仰躺着。潮水退去，天边开始发亮。', ms: 3800 },
      { t: 6.4, w: '亚瑟·摩根', s: '（咳）……约翰。活下去。', ms: 3200 },
      { t: 9.0, w: '旁白', s: '太阳从海平线升起。这是亚瑟人生中最后一次日出。', ms: 3800 }
    ];
    CH5.sunAcc = 0; CH5.sunFade = false;
  }
  function ch5BeginPushup() {
    CH5.finalMode = 'pushup'; CH5.finalT = 0; CH5.finalStage = 0; CH5.finalDone = false; CH5.endDelay = 0;
    CH5.noDamage = true; CH5.freeze = true; CH5.route = 'bad';
    ch5ClearTimers(); ch5ClearSun();
    if (typeof clearNavPoint === 'function') clearNavPoint();
    if (typeof hideHint === 'function') hideHint();
    ch5Cine(true);
    ch5PlacePlayer(16, 243, Math.PI);
    ch5LayPlayer(16, 243);
    setNpc('ch5_ray', 'ray', 17.55, 243.45, -1.95);
    if (typeof g13SetTime === 'function') g13SetTime(5.45, 5, true);
    ch5Fade(0, '#000', 0.2);
    CH5.badLines = [
      { t: 0.35, w: '旁白', s: '雷再一次扑倒了亚瑟。', ms: 3000 },
      { t: 2.1, w: '旁白', s: '亚瑟用两只手撑起自己的身体。', ms: 3300 },
      { t: 4.2, w: '亚瑟·摩根', s: '你没有赢。', ms: 2800 },
      { t: 6.4, w: '亚瑟·摩根', s: '约翰赢了。', ms: 2800 },
      { t: 8.3, w: '雷·卡斯蒂略', s: '……', ms: 1800 }
    ];
  }
  function ch5FinalTick(mode, dt) {
    CH5.finalT += dt;
    var p = player.pos;
    if (mode === 'sunrise') {
      var T = CH5.finalT, dur = 12.4;
      var k = Math.max(0, Math.min(1, T / dur));
      if (!CH5.sunFade) {
        CH5.sunAcc += dt;
        if (CH5.sunAcc >= 0.14) {
          CH5.sunAcc = 0;
          if (typeof g13SetTime === 'function') g13SetTime(5.78 + Math.pow(k, 1.8), 5, true);
        }
      }
      if (CH5.finalSun) {
        CH5.finalSun.position.set(p.x + 96 + 10 * k, 2.0 + 16.5 * k, p.z + 94);
        var sc = 27 + 9 * k; CH5.finalSun.scale.set(sc, sc, 1);
        CH5.finalSun.material.opacity = Math.min(0.98, 0.78 + 0.2 * k);
      }
      for (var i = 0; i < CH5.sunLines.length; i++) {
        if (CH5.finalStage <= i && T >= CH5.sunLines[i].t) {
          CH5.finalStage = i + 1;
          var ln = CH5.sunLines[i]; ch5RawLine(ln.w, ln.s, ln.ms);
        }
      }
      if (T >= 11.3 && !CH5.sunFade) {
        CH5.sunFade = true; CH5.sunAcc = 0;
        ch5Fade(0.96, '#fff2d8', 1.5);
      }
      if (T >= dur && !CH5.finalDone) {
        CH5.finalDone = true; CH5.endDelay = 1.75; CH5.finalMode = 'sunriseEnd';
      }
    } else if (mode === 'pushup') {
      var T2 = CH5.finalT;
      for (var j = 0; j < CH5.badLines.length; j++) {
        if (CH5.finalStage <= j && T2 >= CH5.badLines[j].t) {
          CH5.finalStage = j + 1;
          var b = CH5.badLines[j]; ch5RawLine(b.w, b.s, b.ms);
        }
      }
      if (T2 >= 2.0 && T2 < 9.1) {
        /* 亞瑟用雙手撐地坐起：腰往前挺身、雙臂往兩側撐住、右膝微曲 */
        var a = Math.max(0, Math.min(1, (T2 - 2.0) / 1.75));
        var e = a * a * (3 - 2 * a);
        var pm = player.mesh && player.mesh.userData && player.mesh.userData.parts;
        if (pm) {
          var strain = e * Math.sin(T2 * 2.7) * 0.012;
          var shake = e * Math.sin(T2 * 6.4) * 0.008;
          if (pm.torsoG) pm.torsoG.rotation.x = e * 0.98 + strain;
          if (pm.headG) pm.headG.rotation.x = -e * 0.26 + shake;
          if (pm.armL) { pm.armL.rotation.x = e * 0.56 + shake; pm.armL.rotation.z = -e * 0.42; }
          if (pm.armR) { pm.armR.rotation.x = e * 0.56 - shake; pm.armR.rotation.z = e * 0.42; }
          if (pm.elbowL) pm.elbowL.rotation.x = -e * 0.66;
          if (pm.elbowR) pm.elbowR.rotation.x = -e * 0.66;
          if (pm.legL) pm.legL.rotation.x = -e * 0.06;
          if (pm.kneeL) pm.kneeL.rotation.x = e * 0.12;
          if (pm.legR) pm.legR.rotation.x = -e * 0.50;
          if (pm.kneeR) pm.kneeR.rotation.x = e * 0.95;
        }
        player.mesh.rotation.set(-Math.PI / 2, 0, 0);
        player.mesh.position.set(p.x, p.y + 0.42 - e * 0.315, p.z + 0.82 - e * 0.15);
      }
      if (T2 >= 9.0 && !CH5.finalDone) {
        CH5.finalDone = true; CH5.finalMode = 'pushupEnd';
        ch5RawLine('旁白', '枪声响起。旧码头安静了下来。', 2700);
        if (typeof sfxShot === 'function') sfxShot(1.1);
        if (typeof rumble === 'function') rumble(0.6, 0.45, 200);
        var f = document.getElementById('flash');
        if (f) { f.style.transition = 'opacity .04s'; f.style.opacity = '0.55'; setTimeout(function () { f.style.opacity = '0'; }, 90); }
        CH5AddT(function () { ch5Fade(1, '#000', 0.5); }, 180);
        CH5.endDelay = 2.4;
      }
    }
  }
  function CH5AddT(fn, ms) { ch5AddT(fn, ms); }

  window.ch5Camera = function (dt) {
    if (!CH5.active) return;
    var p = player.pos;
    if (CH5.finalMode === 'sunrise' || CH5.finalMode === 'sunriseEnd') {
      var k = Math.max(0, Math.min(1, CH5.finalT / 12.4));
      camera.position.set(p.x - 4.3, 0.86 + 0.1 * k, p.z - 0.4);
      var lx = p.x + 2.2, ly = 1.0 + 0.85 * k, lz = p.z + 5.2;
      camera.lookAt(lx, ly, lz);
      player.mesh.visible = true;
      camera.fov = video.fov; camera.updateProjectionMatrix();
    } else if (CH5.finalMode === 'pushup' || CH5.finalMode === 'pushupEnd') {
      var k2 = Math.max(0, Math.min(1, (CH5.finalT - 1.4) / 1.8));
      camera.position.set(p.x - 1.35, p.y + 0.98 + 0.14 * k2, p.z + 1.72 - 0.12 * k2);
      camera.lookAt(p.x + 0.55, p.y + 0.42 + 0.05 * k2, p.z - 0.25);
      player.mesh.visible = true;
      camera.fov = video.fov; camera.updateProjectionMatrix();
    }
  };

  /* ---------------- 金庫撬鎖更新 ---------------- */
  function ch5UpdateCrack(dt) {
    if (!CH5.cracking) return;
    var it = G10.IT[CH5.cracking === 'bank1' ? 'bank' : 'ch5bank2'];
    if (!it || !ch5Inside(it.id)) { CH5.cracking = ''; return; }
    if (Math.hypot(player.pos.x - CH5.crackX, player.pos.z - CH5.crackZ) > 3.5) {
      CH5.cracking = ''; toast(L('你走开了，撬锁中断。')); return;
    }
    CH5.crackT -= dt;
    if (it.vaultWheel) it.vaultWheel.rotation.z += dt * 3.4;
    if (CH5.crackT <= 0) {
      var which = CH5.cracking; CH5.cracking = '';
      if (which === 'bank1') CH5.cracked1 = true; else CH5.cracked2 = true;
      if (typeof sfxCrash === 'function') sfxCrash(0.6);
      if (typeof rumble === 'function') rumble(0.8, 0.5, 240);
      toast(L('银行金库打开了！'));
    }
  }

  /* ---------------- 主更新 ---------------- */
  window.ch5Update = function (dt) {
    if (chapter !== 5 && !CH5.active) return;
    var rdt = ch5DtRaw();
    ch5ClampHero();
    if (!CH5.active || CH5.done) return;
    if (CH5.endDelay > 0) {
      CH5.endDelay -= rdt;
      if (CH5.endDelay <= 0) {
        CH5.endDelay = 0; CH5.finalMode = ''; CH5.freeze = false;
        var hadDuel = CH5.inDuel; CH5.inDuel = false;
        if (CH5.duelRay) CH5.duelRay = null;
        CH5.waveRefs.length = 0;
        ch5Advance();
      }
      return;
    }
    if (CH5.finalMode) {
      if (CH5.finalMode === 'sunrise' || CH5.finalMode === 'pushup') {
        ch5FinalTick(CH5.finalMode, rdt);
      }
      return;
    }
    if (CH5.choiceOpen) return;
    if (CH5.hold > 0) {
      CH5.hold -= rdt;
      if (CH5.hold <= 0) { CH5.hold = 0; ch5OnHoldEnd(); }
      return;
    }
    if (CH5.cracking) { ch5UpdateCrack(rdt); return; }
    if (CH5.inDuel && CH5.duelRay) {
      var de = CH5.duelRay;
      if (!de.dead) {
        de.hp = 9999; de.pos.x = de.ch5AnchorX; de.pos.z = de.ch5AnchorZ;
        de.mesh.position.x = de.ch5AnchorX; de.mesh.position.z = de.ch5AnchorZ;
      }
    }
    CH5.stT += rdt;
    if (CH5.inDuel) { CH5.duelT += rdt; if (CH5.duelRay && CH5.duelRay.fireCd > 0.65) CH5.duelRay.fireCd = 0.65; }
    var st = ch5CurStep(); if (!st) return;
    if (st.update) {
      var done = false;
      try { done = st.update(rdt); } catch (err) { console.error('[ch5] update step', err); }
      if (done) ch5Advance();
    }
  };

  /* ---------------- 互動 ---------------- */
  window.ch5TryInteract = function () {
    if (!CH5.active || CH5.done || CH5.freeze || CH5.hold > 0 || CH5.finalMode || CH5.endDelay > 0 || CH5.choiceOpen) return false;
    if (CH5.cracking) return true;
    var st = ch5CurStep(); if (!st) return false;
    if (st.interact) {
      var ok = false;
      try { ok = st.interact(); } catch (err) { console.error('[ch5] interact', err); }
      return !!ok;
    }
    return false;
  };
  window.ch5HintText = function () {
    if (!CH5.active || CH5.done || CH5.freeze || CH5.hold > 0 || CH5.finalMode || CH5.endDelay > 0 || CH5.choiceOpen) return false;
    if (CH5.cracking) {
      return ch5HintText2(L('按 E 撬开金库（留在原地 3 秒）'));
    }
    var st = ch5CurStep(); if (!st || !st.hint) return false;
    var t = st.hint();
    if (!t) return false;
    return ch5HintText2(L(t));
  };
  function ch5HintText2(text) {
    var h = document.getElementById('hint'); if (!h) return false;
    h.textContent = text; h.classList.add('on'); return true;
  }
  /* 兼容：舊有 hint 代碼呼叫 ch5HintText() 時是「取文字」；game.js 接入時直接用 window.ch5HintText 回傳字串 */
  function ch5CurHintString() {
    if (!CH5.active || CH5.done || CH5.freeze || CH5.hold > 0 || CH5.finalMode || CH5.endDelay > 0 || CH5.choiceOpen) return '';
    if (CH5.cracking) return L('按 E 撬开金库（留在原地 3 秒）');
    var st = ch5CurStep(); if (!st || !st.hint) return '';
    var t = st.hint(); return t ? L(t) : '';
  }
  window.ch5HintString = ch5CurHintString;

  /* ---------------- 終局 / 章節流程 ---------------- */
  function ch5ShowEndcard(route) {
    if (CH5.done) return;
    CH5.route = route || CH5.route || 'good';
    CH5.done = true; CH5.active = false; CH5.freeze = false; CH5.noDamage = false; CH5.choiceOpen = false;
    ch5ClearTimers(); ch5ClearEnemies(); ch5ClearNpcs(); ch5CloseChoice(); ch5ClearSun();
    ch5Cine(false);
    if (typeof ch5CurHintString === 'function') { var h = document.getElementById('hint'); if (h) h.classList.remove('on'); }
    if (typeof clearNavPoint === 'function') clearNavPoint();
    if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') { try { g10ExitNow(); } catch (err) {} }
    ch5RestorePlayerMesh();
    try { if (typeof clearInterval === 'function') { /* no-op */ } } catch (err) {}
    addWanted && typeof addWanted === 'function' && (typeof wanted !== 'undefined' && (wanted = 0));
    if (typeof updateStarsUI === 'function') updateStarsUI();
    var good = CH5.route === 'good';
    if (good) {
      setEndcard('第 五 章 完 成', '最 后 的 日 出', 'ENDING · 葬潮');
      setObjective('第五章完成 · 最后的日出', '亚瑟安静地走了。雷的账，留到第六章。');
    } else {
      setEndcard('第 五 章 完 成', '你 没 有 赢', 'ENDING · 葬潮');
      setObjective('第五章完成 · 你没有赢', '亚瑟死了。约翰和妮娜带着钱离开了。');
    }
    var nc = document.getElementById('nextChapter');
    if (nc) {
      if (typeof setNextChapter === 'function') setNextChapter('继续 · 第六章');
      else nc.textContent = L('继续 · 第六章');
      nc.style.display = 'inline-block';
    }
    var ec = document.getElementById('endcard'); if (ec) ec.classList.add('on');
    if (document.pointerLockElement) document.exitPointerLock();
    if (typeof running !== 'undefined') running = false;
    if (typeof sfxClick === 'function') sfxClick();
    toast(L('第五章「葬潮」完成。'));
    if (window.GMUpdate && window.GMUpdate.autoSave) { try { window.GMUpdate.autoSave(); } catch (e) {} }
    ch5Fade(0, CH5.fadeColor, 0.3);
  }

  window.ch5Reset = function () {
    CH5.active = false; CH5.done = false; CH5.mi = 0; CH5.si = 0; CH5.hold = 0; CH5.stT = 0;
    CH5.pendingEnter = false; CH5.pendingHook = null; CH5.freeze = false; CH5.route = null;
    CH5.arthurFree = false; CH5.forceHero = null; CH5.waveRefs = []; CH5.waveDoneT = 0;
    CH5.cracking = ''; CH5.crackT = 0; CH5.cracked1 = false; CH5.cracked2 = false;
    CH5.choiceOpen = false; CH5.inDuel = false; CH5.duelRay = null; CH5.duelT = 0; CH5.duelHits = 0; CH5.noDamage = false;
    CH5.finalMode = ''; CH5.finalT = 0; CH5.finalStage = 0; CH5.finalDone = false; CH5.endDelay = 0;
    CH5._pendingFns = [];
    ch5ClearTimers(); ch5ClearSun(); ch5CloseChoice(); ch5HideFade(); ch5RestorePlayerMesh();
    ch5Cine(false);
    if (typeof clearNavPoint === 'function') clearNavPoint();
    var h = document.getElementById('hint'); if (h) h.classList.remove('on');
    if (typeof clearNpcs === 'function') clearNpcs();
  };

  window.ch5Begin = function () {
    CH5.active = true; CH5.done = false; CH5.mi = 0; CH5.si = 0; CH5.hold = 0; CH5.freeze = false;
    CH5.route = null; CH5.arthurFree = false; CH5.forceHero = null; CH5.noDamage = false;
    CH5.pendingEnter = false; CH5.pendingHook = null; CH5.finalMode = ''; CH5.endDelay = 0; CH5.inDuel = false;
    CH5.choiceOpen = false; CH5.cracking = ''; CH5.cracked1 = false; CH5.cracked2 = false;
    ch5ClearTimers(); ch5ClearSun(); ch5CloseChoice(); ch5HideFade(); ch5RestorePlayerMesh();
    ch5Cine(false);
    if (typeof clearNavPoint === 'function') clearNavPoint();
    CH5.forceHero = null;
    if (player.heroIndex !== 0) switchHero(0, true);
    if (player.mesh) { player.mesh.visible = true; player.mesh.rotation.set(0, player.yaw || 0, 0); }
    if (typeof updateCashUI === 'function') updateCashUI();
    ch5EnterStep();
    ch5AddT(function () { toast(CH5.pendingHook || '新任务「潮约」 · 隔天满潮，去旧码头找雷要人'); }, 1500);
  };

  window.ch5Restart = function () {
    CH5.active = true; CH5.done = false; CH5.si = 0; CH5.hold = 1.0; CH5.freeze = false;
    CH5.pendingEnter = true; CH5.pendingHook = null; CH5.noDamage = false; CH5.inDuel = false; CH5.duelRay = null;
    CH5.finalMode = ''; CH5.finalT = 0; CH5.finalStage = 0; CH5.finalDone = false; CH5.endDelay = 0;
    CH5.choiceOpen = false; CH5.cracking = ''; CH5.cracked1 = false; CH5.cracked2 = false; CH5._pendingFns = [];
    ch5ClearTimers(); ch5ClearEnemies(); ch5ClearSun(); ch5CloseChoice(); ch5HideFade(); ch5RestorePlayerMesh();
    ch5Cine(false);
    if (CH5.mi >= 2) CH5.arthurFree = true;
    var m = ch5MissionAt(CH5.mi);
    CH5.pendingHook = m ? (m.hook || m.title) : '';
    if (typeof clearNpcs === 'function') clearNpcs();
    if (typeof clearNavPoint === 'function') clearNavPoint();
    if (typeof hideHint === 'function') hideHint();
  };

  /* ---------------- 第二間銀行 / 水牢室內 / 室外大樓 ---------------- */
  function ch5PropBox(it, x, y, z, w, h, d, color) {
    var m = g10Mat({ color: color, r: 0.72, env: 0.25 });
    var b = g10B(it.group, w, h, d, m, x, y, z, 0);
    b.castShadow = true; b.receiveShadow = true;
    g10Col(it, x, z, w / 2 + 0.02, d / 2 + 0.02);
    return b;
  }

  function ch5BuildWater(idx) {
    var def = { id: 'ch5water', title: '旧码头水牢', w: 22, d: 16, h: 4.2, kind: 'shop' };
    var it = g10NewInterior(def, idx);
    g10Shell(it, {
      floorTex: g10TTile(4, 3, '#263c46', '#182a32'), floorR: 0.42,
      wallTex: g10TWall(4, 2, false), wallColor: 0x7f98a2,
      wain: 0x23363e, rail: 0x4d6c76, ceil: 0x10181d, door: 0x162228, wainH: 1.25,
      ceilZ: 2.5, spawn: { x: 0, z: 6.2 },
      lights: [
        { x: 2.5, z: 2.2, y: 3.5, c: 0xffb56a, i: 1.35, dist: 14 },
        { x: -6.5, z: -1.0, y: 3.2, c: 0x7fd4ff, i: 1.0, dist: 11 },
        { x: 0, z: -5.2, y: 3.5, c: 0xffc98a, i: 0.8, dist: 11 }
      ],
      exitHint: '按 E 离开水牢', exitAct: function () { ch5ExitInteriorTo(30, 243.4, 0); },
      exitColor: '#7fd4ff'
    });
    /* 積水 */
    var waterMat = new THREE.MeshStandardMaterial({ color: 0x143846, roughness: 0.18, metalness: 0.35, transparent: true, opacity: 0.55 });
    var water = new THREE.Mesh(new THREE.PlaneGeometry(20.4, 14.2), waterMat);
    water.rotation.x = -Math.PI / 2; water.position.set(0, 0.035, 0); it.group.add(water);
    var w2 = water.clone(); w2.material = new THREE.MeshBasicMaterial({ color: 0x2c6e82, transparent: true, opacity: 0.09 }); w2.position.y = 0.07; it.group.add(w2);
    /* 鐵柵欄牢房（左後） */
    var barMat = new THREE.MeshStandardMaterial({ color: 0x66727a, roughness: 0.45, metalness: 0.8 });
    for (var i = 0; i < 11; i++) {
      var bx = -9.0 + i * 0.48;
      var bar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.0, 8), barMat);
      bar.position.set(bx, 1.55, -3.5); bar.castShadow = true; it.group.add(bar);
    }
    var rail = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.12, 0.12), barMat);
    rail.position.set(-6.6, 3.02, -3.5); it.group.add(rail);
    var rail2 = rail.clone(); rail2.position.y = 0.35; it.group.add(rail2);
    var sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.0, 4.2), barMat);
    sideBar.position.set(-9.1, 1.55, -5.45); it.group.add(sideBar);
    g10Col(it, -6.6, -3.5, 2.65, 0.18);
    /* 亞瑟（水牢內） */
    var ar = (typeof heroById === 'function' && heroById('arthur')) || { skin: 0xbe8e68, hair: 0x3a2a1c, hairStyle: 'rough', eye: 0x4a5e6a, lip: 0x8a5248, beard: 0.8, female: false, faceW: 1.02, coat: 0x5a4632, shirt: 0xb8aa92, pants: 0x2a2f3a, accent: 0x8a2f2a };
    var npc = g10AddNpc(it, ar, -6.8, -5.25, 0, 'idle');
    if (npc) { npc.phase = 0.4; it.arthurNpc = npc; }
    /* 小道具 */
    ch5PropBox(it, -8.4, 0.42, -5.8, 1.1, 0.8, 1.1, 0x1e323b);
    ch5PropBox(it, 8.4, 0.46, 4.2, 1.4, 0.9, 1.3, 0x26323a);
    ch5PropBox(it, 7.2, 0.38, -2.2, 1.1, 0.7, 1.1, 0x29343c);
    return it;
  }

  function ch5BuildBank2(idx) {
    var def = { id: 'ch5bank2', title: '克顿储蓄银行', w: 22, d: 16, h: 4.6, kind: 'bank' };
    var it = g10NewInterior(def, idx);
    g10Shell(it, {
      floorTex: g10TTile(5, 3.6, '#c9bda6', '#a99982'), floorR: 0.3,
      wallTex: g10TWall(4, 2, false), wallColor: 0x8e7b65,
      wain: 0x4b3726, rail: 0xd4b77a, ceil: 0x3b342d, door: 0x2e2218, wainH: 1.15,
      ceilZ: 2.7, spawn: { x: 0, z: 6.2 },
      lights: [
        { x: 0, z: 3.0, y: 3.9, c: 0xffd9a2, i: 1.55, dist: 16 },
        { x: -6.8, z: -4.2, y: 3.4, c: 0xffcf80, i: 1.15, dist: 12 },
        { x: 6.4, z: -3.6, y: 3.4, c: 0xffd7a0, i: 1.1, dist: 12 }
      ],
      exitHint: '按 E 离开克顿储蓄银行', exitColor: '#ffd76a'
    });
    var g = it.group;
    var matGold = g10Mat({ color: 0xcba44a, r: 0.32, m: 0.8, env: 0.8 });
    var matWood = g10Mat({ color: 0x4a2f1c, r: 0.55, env: 0.22 });
    var matSteel = g10Mat({ color: 0x59626a, r: 0.34, m: 0.85, env: 0.75 });
    var matMarble = g10Mat({ color: 0xd8cdb9, r: 0.28, env: 0.3 });
    /* 大理石柱 */
    [-9.2, 9.2].forEach(function (x) {
      [-4.6, 1.6].forEach(function (z) {
        var col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 3.9, 18), matMarble);
        col.position.set(x, 1.95, z); col.castShadow = true; col.receiveShadow = true; g.add(col);
        g10B(g, 1.1, 0.18, 1.1, matGold, x, 3.86, z, 0);
        g10B(g, 1.0, 0.16, 1.0, matGold, x, 0.08, z, 0);
        g10Col(it, x, z, 0.5, 0.5);
      });
    });
    /* 櫃檯 */
    g10Counter(it, 1.2, -3.6, 13.6, 1.3, 1.15, 0x4a2f1c, 0xd8cdb9);
    /* 招牌 */
    var bs = texSignBoard('克顿储蓄银行', 'CROYDON SAVINGS BANK', '#ffd76a');
    g10B(g, 10.2, 2.35, 0.14, g10Mat({ color: 0x1a2028, r: 0.5, env: 0.35 }), 1.2, 3.45, -7.7, 0, true);
    g10Pl(g, 9.8, 2.0, g10Basic(0xffffff, bs), 1.2, 3.45, -7.61, 0);
    /* 金庫（左後） */
    g10B(g, 2.8, 3.0, 0.55, matSteel, -7.3, 1.5, -7.5, 0, true);
    g10B(g, 3.1, 0.22, 0.68, matGold, -7.3, 3.08, -7.46, 0, true);
    g10B(g, 3.1, 0.22, 0.68, matGold, -7.3, 0.12, -7.46, 0, true);
    [-1, 1].forEach(function (s) { g10B(g, 0.22, 3.0, 0.68, matGold, -7.3 + s * 1.45, 1.5, -7.46, 0, true); });
    var vd = g10Cy(g, 1.04, 1.04, 0.3, 28, matSteel, -7.3, 1.57, -7.2, Math.PI / 2);
    vd.receiveShadow = true;
    g10Cy(g, 0.82, 0.82, 0.08, 28, matGold, -7.3, 1.57, -7.03, Math.PI / 2);
    var wheelG = new THREE.Group(); wheelG.position.set(-7.3, 1.57, -6.95); g.add(wheelG);
    wheelG.add(new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.05, 10, 26), matGold));
    for (var sp = 0; sp < 4; sp++) {
      var spk = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 0.05), matGold);
      spk.rotation.z = sp * Math.PI / 4; wheelG.add(spk);
    }
    var hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 14), matGold); hub.rotation.x = Math.PI / 2; wheelG.add(hub);
    it.vaultWheel = wheelG;
    g10Col(it, -7.3, -7.1, 1.4, 0.75);
    /* 櫃員 */
    var tellerCfg = [
      { skin: 0xd0a47c, hair: 0x241c16, hairStyle: 'slick', female: true, coat: 0x2a3440, shirt: 0xe8e4dc, pants: 0x1e242c, accent: 0x8a2f2a, coatStyle: 'suit' },
      { skin: 0xc4946c, hair: 0x1e1814, hairStyle: 'short', coat: 0x2e3a34, shirt: 0xe8e4dc, pants: 0x20262a, accent: 0x2a4a6a, coatStyle: 'suit' },
      { skin: 0xd8b08a, hair: 0x3a2a1c, hairStyle: 'long', female: true, coat: 0x3a2e3a, shirt: 0xe8e4dc, pants: 0x22202a, accent: 0x8a2f2a, coatStyle: 'jacket' }
    ];
    [3.8, -0.8, -4.6].forEach(function (wx, i) { var n = g10AddNpc(it, tellerCfg[i], wx, -4.85, 0, 'teller'); if (n) { n.teller = true; n.phase = 0.3 + i * 1.1; } });
    ch5PropBox(it, 8.4, 0.38, 5.2, 1.3, 0.8, 1.2, 0x3b2b20);
    ch5PropBox(it, -8.4, 0.38, 5.0, 1.2, 0.8, 1.1, 0x3b2b20);
    it.counterX = 1.2; it.counterZ = -3.6; it.vaultX = -7.3; it.vaultZ = -6.5;
    return it;
  }

  function ch5AddWorldBank() {
    try {
      var sb = makeTownBuilding({
        w: 22, d: 16, h: 11.8, wall: 1, wallTint: 0xd8cdbc, trim: 0x2b2d36, door: 0x1d1a18,
        accent: 0x9a7638, awn: 0x233445, window: 'bank', sign: '克顿储蓄银行', sub: 'CROYDON SAVINGS BANK',
        signColor: '#ffd76a', roof: 0x3f434c, chimney: false
      });
      sb.position.set(-62, 0.34, 158); scene.add(sb);
      addCollider(-62, 158, 11, 8);
      if (typeof TOWN_RECTS !== 'undefined') TOWN_RECTS.push({ x: -62, z: 158, w: 22, d: 16, kind: 'shop', color: '#ffd76a' });
      if (typeof POIS !== 'undefined') {
        POIS.push({ id: 'ch5bank2', kind: 'bank', x: -62, z: 167.5, name: '克顿储蓄银行', short: '储蓄银行', sub: '镇北 · 可进入 · 可抢', color: '#ffd76a' });
        POIS.push({ id: 'ch5water', kind: 'place', x: 30, z: 242.5, name: '旧码头水牢', short: '水牢', sub: '镇南 · 旧码头货仓', color: '#8ad8ff' });
      }
      if (G10 && G10.doors) G10.doors.push({ interior: 'ch5bank2', x: -62, z: 167.5, r: 3.9 });
    } catch (err) { console.warn('[ch5] world bank', err); }
  }

  /* 包裝 g10Build：先讓原版建好所有室內，再補上第二間銀行與水牢 */
  (function () {
    var orig = window.g10Build;
    window.g10Build = function () {
      if (orig) orig.apply(this, arguments);
      try {
        ch5AddWorldBank();
        var maxIdx = 0, used = {};
        for (var k in G10.IT) { used[G10.IT[k].ox] = 1; }
        var idx = 63;
        for (var j = 0; j < 12; j++) { idx = 63 + j; if (!used[2300 + idx * 70]) break; }
        if (!G10.IT.ch5water) ch5BuildWater(idx);
        if (!G10.IT.ch5bank2) ch5BuildBank2(idx + 1);
      } catch (err) { console.warn('[ch5] extend g10Build', err); }
    };
  })();

  /* 對外測試 / 除錯 API */
  G.ch5 = {
    state: function () {
      return {
        active: CH5.active, done: CH5.done, mi: CH5.mi, si: CH5.si, route: CH5.route,
        arthurFree: CH5.arthurFree, hold: CH5.hold, freeze: CH5.freeze, hero: player.heroIndex,
        inside: (G10 && G10.active) ? G10.active.id : '', alive: ch5Alive(), wave: CH5.waveRefs.length,
        duel: CH5.inDuel, duelHits: CH5.duelHits, duelT: CH5.duelT, choiceOpen: CH5.choiceOpen,
        finalMode: CH5.finalMode, finalT: CH5.finalT, cracking: CH5.cracking, crackT: CH5.crackT,
        cracked1: CH5.cracked1, cracked2: CH5.cracked2, endDelay: CH5.endDelay,
        title: (ch5MissionAt(CH5.mi) || {}).title || '', steps: ((ch5MissionAt(CH5.mi) || {}).steps || []).length
      };
    },
    missions: function () {
      var out = [], base = ch5RouteBase();
      for (var i = 0; i < base; i++) out.push({ i: i, title: CH5_COMMON[i].title, steps: CH5_COMMON[i].steps.length, route: 'common' });
      if (CH5.route) {
        var arr = ch5RouteArr();
        for (var j = 0; j < arr.length; j++) out.push({ i: base + j, title: arr[j].title, steps: arr[j].steps.length, route: CH5.route });
      }
      return out;
    },
    jump: function (mi, si) {
      if (!CH5.active) { CH5.active = true; CH5.done = false; }
      CH5.done = false; CH5.mi = mi; CH5.si = si || 0; CH5.hold = 0; CH5.freeze = false;
      CH5.pendingEnter = false; CH5.pendingHook = null; CH5.choiceOpen = false;
      CH5.finalMode = ''; CH5.endT = -1; CH5.endDelay = 0; CH5.noDamage = false; CH5.inDuel = false; CH5.duelRay = null;
      CH5.finalT = 0; CH5.finalStage = 0; CH5.finalDone = false; CH5._pendingFns = [];
      ch5ClearTimers(); ch5ClearEnemies(); ch5ClearSun(); ch5CloseChoice(); ch5HideFade(); ch5RestorePlayerMesh();
      if (CH5.mi >= 2) CH5.arthurFree = true;
      if (CH5.mi >= ch5RouteBase() && !CH5.route) CH5.route = 'good';
      var m = ch5MissionAt(mi);
      if (!m) return false;
      ch5EnterStep();
      return true;
    },
    setRoute: function (r) { if (r === 'good' || r === 'bad') { CH5.route = r; if (r !== 'good') CH5.arthurFree = true; } return CH5.route; },
    choose: function (r) { return window.ch5PickRoute(r); },
    skipChoice: function (r) { ch5CloseChoice(); CH5.route = r; CH5.arthurFree = true; CH5.freeze = false; ch5Advance(); return CH5.route; },
    skipHold: function () {
      if (CH5.choiceOpen) return 'choice';
      if (CH5.endDelay > 0) { CH5.endDelay = 0.001; return 'endDelay'; }
      if (CH5.hold > 0) { CH5.hold = 0.001; return 'hold'; }
      if (CH5.finalMode === 'sunrise' || CH5.finalMode === 'pushup') { CH5.finalT = CH5.finalMode === 'sunrise' ? 12.2 : 9.05; if (CH5.finalMode === 'sunrise' && CH5.sunLines) CH5.finalStage = CH5.sunLines.length; if (CH5.finalMode === 'pushup' && CH5.badLines) CH5.finalStage = CH5.badLines.length; return 'final'; }
      return false;
    },
    skipWave: function () { for (var i = 0; i < CH5.waveRefs.length; i++) { var e = CH5.waveRefs[i]; if (e && !e.dead) { e.hp = 0; e.dead = true; try { if (e.mesh && e.mesh.parent) scene.remove(e.mesh); } catch (err) {} } } return CH5.waveRefs.length; },
    setPlayer: function (x, z, yaw) { ch5PlacePlayer(x, z, yaw === undefined ? 0 : yaw); return [player.pos.x, player.pos.z]; },
    setInteriorPlayer: function (lx, lz) { var it = G10.active; if (!it) return null; var x = it.ox + lx, z = it.oz + lz; player.pos.x = x; player.pos.z = z; player.pos.y = 0; player.mesh.position.set(x, 0, z); return [x, z]; },
    enterInterior: function (id) { G10.enterCd = 0; g10Enter(id); return id; },
    exitInterior: function () { ch5ExitInteriorTo(CH5.exitPos.x, CH5.exitPos.z, 0); return true; },
    setHero: function (i) { if (!ch5HeroAllowed(i)) { toast(L(ch5HeroDenied(i))); return false; } CH5.forceHero = null; switchHero(i, true); return true; },
    setForceHero: function (i) { CH5.forceHero = i; return true; },
    pressE: function () { return window.ch5TryInteract(); },
    hint: function () { return ch5CurHintString(); },
    stepInfo: function () { var st = ch5CurStep(); if (!st) return null; var o = { keys: Object.keys(st) }; try { o.wait = st.waitFor ? !!st.waitFor() : null; } catch (e) { o.err = String(e); } return o; },
    finish: function (r) { if (r) CH5.route = r; ch5ShowEndcard(CH5.route || 'good'); },
    debug: CH5
  };
})();