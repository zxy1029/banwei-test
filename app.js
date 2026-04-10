// 班味浓度测试 - 网页版

// 题目数据
const questions = [
    {
        id: 1,
        question: "早上闹钟响了，你的第一反应是？",
        options: [
            { key: "A", text: "立刻起床，元气满满，对职场充满期待", score: 1 },
            { key: "B", text: "再睡5分钟...再睡5分钟...踩点狂奔", score: 2 },
            { key: "C", text: "疯狂编请假理由，能躲一天是一天", score: 3 },
            { key: "D", text: "压根没睡着，睁眼就愁上班，闹钟对牛马纯属多余", score: 4 }
        ]
    },
    {
        id: 2,
        question: "你的工位长什么样？",
        options: [
            { key: "A", text: "整洁有绿植，精致打工人标配", score: 1 },
            { key: "B", text: "文件成山自己能找，普通牛马日常", score: 2 },
            { key: "C", text: "贴满'拒绝PUA'贴纸，情绪抗议现场", score: 3 },
            { key: "D", text: "叙利亚战损风，咖啡渍头发杂物满地", score: 4 }
        ]
    },
    {
        id: 3,
        question: "午休时间你一般？",
        options: [
            { key: "A", text: "散步健身，卷王预备役", score: 1 },
            { key: "B", text: "趴桌补觉，口水浸湿键盘", score: 2 },
            { key: "C", text: "刷招聘软件，骑驴找马盘算跑路", score: 3 },
            { key: "D", text: "无午休，连轴开会改方案", score: 4 }
        ]
    },
    {
        id: 4,
        question: "工作群@你，你会？",
        options: [
            { key: "A", text: "秒回收到，态度端正", score: 1 },
            { key: "B", text: "缓几分钟再回，假装在忙", score: 2 },
            { key: "C", text: "心里骂完再回，表面顺从", score: 3 },
            { key: "D", text: "已读不回，摆烂到底", score: 4 }
        ]
    },
    {
        id: 5,
        question: "周五晚6点领导说'开短会'，你？",
        options: [
            { key: "A", text: "爽快答应，积极配合", score: 1 },
            { key: "B", text: "心里骂街面带微笑", score: 2 },
            { key: "C", text: "直接拒绝找借口", score: 3 },
            { key: "D", text: "早已关机跑路，先逃再说", score: 4 }
        ]
    },
    {
        id: 6,
        question: "微信头像/签名？",
        options: [
            { key: "A", text: "阳光正能量，励志语录", score: 1 },
            { key: "B", text: "风景宠物动漫，低调佛系", score: 2 },
            { key: "C", text: "'牛马罢了''已黑化'", score: 3 },
            { key: "D", text: "默认头像懒得换，社交欲归零", score: 4 }
        ]
    },
    {
        id: 7,
        question: "同事问周末安排，你？",
        options: [
            { key: "A", text: "热情分享丰富计划", score: 1 },
            { key: "B", text: "敷衍说休息实则躺平", score: 2 },
            { key: "C", text: "内心吐槽关你屁事", score: 3 },
            { key: "D", text: "反问周末是什么", score: 4 }
        ]
    },
    {
        id: 8,
        question: "外卖订单常出现？",
        options: [
            { key: "A", text: "轻食健康餐，注重养生", score: 1 },
            { key: "B", text: "快餐简餐，吃饱就行", score: 2 },
            { key: "C", text: "咖啡奶茶续命，全靠咖啡因", score: 3 },
            { key: "D", text: "没时间点，啃饼干泡面", score: 4 }
        ]
    },
    {
        id: 9,
        question: "提到团建，你？",
        options: [
            { key: "A", text: "期待满满，乐于参与", score: 1 },
            { key: "B", text: "不占用周末就接受", score: 2 },
            { key: "C", text: "装病请假，坚决不参加", score: 3 },
            { key: "D", text: "直接想跑路，团建=变相加班", score: 4 }
        ]
    },
    {
        id: 10,
        question: "你的黑眼圈？",
        options: [
            { key: "A", text: "几乎没有，作息规律", score: 1 },
            { key: "B", text: "轻微，遮瑕能盖住", score: 2 },
            { key: "C", text: "明显浓重，熬夜加班标配", score: 3 },
            { key: "D", text: "面部标志性特征，比妆还显眼", score: 4 }
        ]
    },
    {
        id: 11,
        question: "朋友问工作怎么样，你？",
        options: [
            { key: "A", text: "分享成长收获，心态积极", score: 1 },
            { key: "B", text: "淡淡说还行，不愿多提", score: 2 },
            { key: "C", text: "疯狂倒苦水，把委屈全倒出来", score: 3 },
            { key: "D", text: "沉默空洞，连吐槽的力气都没有", score: 4 }
        ]
    },
    {
        id: 12,
        question: "电脑桌面状态？",
        options: [
            { key: "A", text: "分类清晰，整洁有序", score: 1 },
            { key: "B", text: "文件堆满但能用，混乱中有序", score: 2 },
            { key: "C", text: "满屏待办便利贴，焦虑拉满", score: 3 },
            { key: "D", text: "乱到不敢看，卡顿到崩溃", score: 4 }
        ]
    },
    {
        id: 13,
        question: "听到'优化、赋能、抓手'，你？",
        options: [
            { key: "A", text: "认真记笔记，虚心学习", score: 1 },
            { key: "B", text: "面无表情，左耳进右耳出", score: 2 },
            { key: "C", text: "偷偷翻白眼，嫌弃职场黑话", score: 3 },
            { key: "D", text: "生理不适，听到就想吐", score: 4 }
        ]
    },
    {
        id: 14,
        question: "年假使用情况？",
        options: [
            { key: "A", text: "提前规划，好好休假", score: 1 },
            { key: "B", text: "随性使用，想休就休", score: 2 },
            { key: "C", text: "想休不敢休，怕耽误工作", score: 3 },
            { key: "D", text: "不知年假为何物，从未休过", score: 4 }
        ]
    },
    {
        id: 15,
        question: "下班后的你？",
        options: [
            { key: "A", text: "学习充电搞副业，持续内卷", score: 1 },
            { key: "B", text: "躺平刷剧打游戏，彻底放松", score: 2 },
            { key: "C", text: "报复性熬夜，晚上才是自己的时间", score: 3 },
            { key: "D", text: "继续回消息改工作，24小时待命", score: 4 }
        ]
    },
    {
        id: 16,
        question: "体检报告结果？",
        options: [
            { key: "A", text: "各项正常，身体康健", score: 1 },
            { key: "B", text: "少量异常，轻微亚健康", score: 2 },
            { key: "C", text: "异常一堆，全是加班熬出来的", score: 3 },
            { key: "D", text: "不敢看不敢拆，眼不见为净", score: 4 }
        ]
    },
    {
        id: 17,
        question: "对'狼性文化'的态度？",
        options: [
            { key: "A", text: "认同认可，年轻人就该拼搏", score: 1 },
            { key: "B", text: "无感，拿钱办事别画饼", score: 2 },
            { key: "C", text: "极度反感，想怼回去", score: 3 },
            { key: "D", text: "听到就想跑，只想安稳摸鱼", score: 4 }
        ]
    },
    {
        id: 18,
        question: "你的存款状态？",
        options: [
            { key: "A", text: "稳步增长，有理财规划", score: 1 },
            { key: "B", text: "月光族，赚多少花多少", score: 2 },
            { key: "C", text: "负债累累，花呗信用卡不断", score: 3 },
            { key: "D", text: "工资刚够糊口，存不下钱", score: 4 }
        ]
    },
    {
        id: 19,
        question: "中500万第一反应？",
        options: [
            { key: "A", text: "继续上班，实现价值", score: 1 },
            { key: "B", text: "先休息一阵子再做打算", score: 2 },
            { key: "C", text: "立刻辞职拉黑领导", score: 3 },
            { key: "D", text: "以为在做梦，醒来继续上班", score: 4 }
        ]
    },
    {
        id: 20,
        question: "一句话形容你的工作？",
        options: [
            { key: "A", text: "充实有意义，收获满满", score: 1 },
            { key: "B", text: "混口饭吃，不饿就行", score: 2 },
            { key: "C", text: "拿命换钱，纯纯牛马", score: 3 },
            { key: "D", text: "（沉默不语，已丧失语言能力）", score: 4 }
        ]
    }
];

// 结果数据
const resultData = {
    level1: {
        type: "A型",
        emoji: "🌱",
        name: "野生萌新牛马",
        concentration: "15%",
        tag: "刚出栏，眼里有光",
        description: "刚出栏，毛色发亮，眼里有光。还没被职场鞭子抽过，以为草原就是全部世界。",
        detail: "你还在说'我想学东西'、'团队氛围很重要'。停。把这些话录下来，三年后循环播放，效果堪比恐怖片。",
        advice: "趁还能跑，多看看槽外的世界。有些犁，套上了就卸不下来了。",
        philosophy: "谁不是从犊子过来的？但记住：曾经是自由的，且永远有选择不拉磨的权利。",
        bgClass: "bg-level-1"
    },
    level2: {
        type: "B型",
        emoji: "🐴",
        name: "套犁初体验",
        concentration: "35%",
        tag: "开始戴嚼子学听口令",
        description: "开始戴嚼子学听口令，偶尔想尥蹶子但饲料真香。",
        detail: "你刚发现草料要自己挣，且槽里的草永远比画的饼少。你学会了厕所多待五分钟的消极抵抗。你还在转发《凌晨四点的哈佛图书馆》，没事，再犁两亩地就老实了。",
        advice: "摸鱼充电，干电池也要可持续发展。你是来换草的，不是来燃烧的。",
        philosophy: "意识到'被剥削'是觉醒的第一步。愤怒之后是选择——继续拉，还是去找下一片草原。",
        bgClass: "bg-level-2"
    },
    level3: {
        type: "C型",
        emoji: "🫏",
        name: "核动力驴",
        concentration: "52%",
        tag: "不用抽自己转",
        description: "不用抽自己转，抽了转更快。老板的梦想，体检报告比简历厚。",
        detail: "你是老板的梦中情驴、同事的噩梦、自己的未知数。PPT写到凌晨三点，第二天还能准时打卡。体检报告不敢看，但'等这个项目结束就去'——这个项目2019年就开始了。",
        advice: "核动力也会耗尽，且没有更换燃料说明书。启动冷却程序，否则下一步熔芯。",
        philosophy: "效率越高，被榨得越狠。这不是你的错，但停下来是你的责任。真正的能力不是能扛多少，是知道什么时候说不。",
        bgClass: "bg-level-3"
    },
    level4: {
        type: "D型",
        emoji: "🤖",
        name: "赛博牛马",
        concentration: "68%",
        tag: "肉身工位，灵魂云端",
        description: "肉身还在工位，灵魂已上云端。四个进程同时跑，没有一个属于你。",
        detail: "你开发了分布式拉磨技术：身体开会、脑子复盘、手指回消息、灵魂算下班时间。你说'我没事'，但搜索记录出卖了你：'猝死前兆'、'长期失眠的危害'。",
        advice: "赛博牛马也需要关机重启。云端没有工伤认定。",
        philosophy: "当'我'被拆成无数任务碎片，'我'还是我吗？找回完整的自己，从关掉一个通知开始。",
        bgClass: "bg-level-4"
    },
    level5: {
        type: "E型",
        emoji: "💀",
        name: "尸斑牛马",
        concentration: "82%",
        tag: "活着，但只能活一点点",
        description: "活着，但只能活一点点。HR见了绕道走，怕算赔偿。",
        detail: "你的工位产生结界，新人坐三天就申请调岗。最大运动量是叹气，最远旅行是下楼拿外卖。朋友说'你看起来好累'，你说'还行'，同时眼前闪过人生走马灯。",
        advice: "这不是建议，是最后通牒。立刻去一个没有钉钉的地方。尸斑已经扩散到灵魂了。",
        philosophy: "很多人不是死于过劳，是死于'再撑一下'。再撑一下天就亮了，再撑一下就周末了，再撑一下一辈子就过去了。停下来不是放弃，是自救。",
        bgClass: "bg-level-5"
    },
    level6: {
        type: "F型",
        emoji: "👹",
        name: "牛马精",
        concentration: "96%",
        tag: "阎王爷查无此魂",
        description: "已经不属于三界五行，阎王爷查无此魂——因为还没下班。",
        detail: "孟婆汤对你无效，喝了只会问'这个月KPI完成了吗'。你是行走的都市传说，新员工培训会讲到你的故事：'以前有个前辈...'你就在隔壁工位，但没人敢确认你是不是还在呼吸。",
        advice: "没有建议。建议就是别变成这样。如果已经是了，申请非遗，或者等有缘人来收了你。",
        philosophy: "最可怕的不是累死，是习惯了拉磨，忘记了草原。如果你看到这里还有一丝意识在挣扎——抓住它，那是你作为'人'的最后证据。",
        bgClass: "bg-level-6"
    }
};

// 全局状态
let currentQuestion = 0;
let answers = [];

// 页面切换
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
}

// 开始测试
function startTest() {
    currentQuestion = 0;
    answers = [];
    showPage('test-page');
    loadQuestion(0);
}

// 返回首页
function goBack() {
    if (confirm('确定要退出测试吗？进度将不会保存')) {
        showPage('home-page');
    }
}

// 加载题目
function loadQuestion(index) {
    if (index >= questions.length) {
        calculateResult();
        return;
    }

    const question = questions[index];
    const progress = Math.round((index / questions.length) * 100);
    
    // 更新进度
    document.getElementById('progress-text').textContent = `${index + 1}/20`;
    document.getElementById('progress-bar').style.width = `${progress}%`;
    document.getElementById('question-num').textContent = `Question ${index + 1}`;
    document.getElementById('question-text').textContent = question.question;
    
    // 生成选项
    const optionsHtml = question.options.map((option, i) => `
        <div class="comic-option" onclick="selectOption(${i}, ${option.score})">
            <div class="comic-option-key">${option.key}</div>
            <div class="comic-option-text">${option.text}</div>
        </div>
    `).join('');
    
    document.getElementById('options-list').innerHTML = optionsHtml;
}

// 选择选项
function selectOption(optionIndex, score) {
    // 添加选中效果
    const options = document.querySelectorAll('.comic-option');
    options.forEach((opt, i) => {
        if (i === optionIndex) {
            opt.classList.add('selected');
        }
    });
    
    // 记录答案
    answers.push(score);
    
    // 延迟进入下一题
    setTimeout(() => {
        currentQuestion++;
        loadQuestion(currentQuestion);
    }, 300);
}

// 计算结果
function calculateResult() {
    const totalScore = answers.reduce((sum, score) => sum + score, 0);
    const result = getResultByScore(totalScore);
    
    // 填充结果数据
    document.getElementById('result-type').textContent = result.type;
    document.getElementById('result-emoji').textContent = result.emoji;
    document.getElementById('result-name').textContent = result.name;
    document.getElementById('concentration').textContent = result.concentration;
    document.getElementById('result-tag').textContent = result.tag;
    document.getElementById('result-desc').textContent = result.description;
    document.getElementById('result-detail').textContent = result.detail;
    document.getElementById('result-advice').textContent = result.advice;
    document.getElementById('result-philosophy').textContent = result.philosophy;
    
    // 设置背景色
    document.getElementById('result-card').className = `result-comic-card ${result.bgClass}`;
    
    showPage('result-page');
}

// 根据分数获取结果
function getResultByScore(score) {
    if (score <= 28) return resultData.level1;
    if (score <= 40) return resultData.level2;
    if (score <= 52) return resultData.level3;
    if (score <= 64) return resultData.level4;
    if (score <= 76) return resultData.level5;
    return resultData.level6;
}

// 重新测试
function retest() {
    showPage('home-page');
}

// 分享结果
function shareResult() {
    const resultType = document.getElementById('result-type').textContent;
    const resultName = document.getElementById('result-name').textContent;
    const concentration = document.getElementById('concentration').textContent;
    
    const shareText = `我是${resultName}，班味浓度${concentration}！测测你是哪种牛马？`;
    
    // 复制到剪贴板
    if (navigator.clipboard) {
        navigator.clipboard.writeText(shareText + ' https://your-domain.com');
        alert('分享文案已复制到剪贴板！');
    } else {
        alert(shareText);
    }
}

// 数字动画
function animateUserCount() {
    const element = document.getElementById('user-count');
    let count = 12000;
    const target = 12847;
    
    const timer = setInterval(() => {
        count += Math.floor(Math.random() * 15) + 1;
        if (count >= target) {
            count = target;
            clearInterval(timer);
        }
        element.textContent = count.toLocaleString();
    }, 50);
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', () => {
    animateUserCount();
});
