
import { Unit } from './types';

// Helper to create placeholder units for 9-15
const createPlaceholderUnit = (id: number, title: string, desc: string) => ({
  id,
  title,
  description: desc,
  status: 'locked' as const,
  progress: 0,
  words: [],
  stories: [
    { id: `${id}-s1`, title: "Story A", format: "narrative" as const, isUnlocked: false, isRead: false, content: "Content coming soon..." },
    { id: `${id}-s2`, title: "Story B", format: "chat" as const, isUnlocked: false, isRead: false, content: "Content coming soon..." },
    { id: `${id}-s3`, title: "Story C", format: "journal" as const, isUnlocked: false, isRead: false, content: "Content coming soon..." }
  ]
});

export const STATIC_UNITS: Unit[] = [
  // UNIT 1: THE ENCOUNTER
  {
    id: 1,
    title: "Unit 1: The Encounter",
    description: "New investor Elias Vance meets Lead Engineer Nolan K. Friction is immediate.",
    status: 'active',
    progress: 0,
    words: [
      { id: "u1-1", term: "acuity", phonetic: "/əˈkjuːəti/", definition: "Sharpness of thought, vision, or hearing.", translation: "敏锐", example: "His business acuity is legendary.", exampleTranslation: "他的商业敏锐度是传奇性的。" },
      { id: "u1-2", term: "anomaly", phonetic: "/əˈnɒməli/", definition: "Something that deviates from what is standard.", translation: "异常", example: "Nolan noticed an anomaly in the data.", exampleTranslation: "Nolan 注意到数据中的一个异常。" },
      { id: "u1-3", term: "blunt", phonetic: "/blʌnt/", definition: "Uncompromisingly forthright.", translation: "直率/生硬", example: "To be blunt, your code is messy.", exampleTranslation: "恕我直言，你的代码很乱。" },
      { id: "u1-4", term: "chaotic", phonetic: "/keɪˈɒtɪk/", definition: "In a state of complete confusion.", translation: "混乱的", example: "His desk was chaotic.", exampleTranslation: "他的桌子一片混乱。" },
      { id: "u1-5", term: "consensus", phonetic: "/kənˈsensəs/", definition: "General agreement.", translation: "共识", example: "We need a consensus.", exampleTranslation: "我们需要达成共识。" },
      { id: "u1-6", term: "deficit", phonetic: "/ˈdefɪsɪt/", definition: "The amount by which something is too small.", translation: "亏损/不足", example: "A deficit of attention.", exampleTranslation: "注意力不足。" },
      { id: "u1-7", term: "efficiency", phonetic: "/ɪˈfɪʃnsi/", definition: "Maximum productivity with minimum wasted effort.", translation: "效率", example: "Elias values efficiency.", exampleTranslation: "Elias 重视效率。" },
      { id: "u1-8", term: "hypothesis", phonetic: "/haɪˈpɒθəsɪs/", definition: "A proposed explanation.", translation: "假设", example: "It's just a hypothesis.", exampleTranslation: "这只是一个假设。" },
      { id: "u1-9", term: "inevitable", phonetic: "/ɪnˈevɪtəbl/", definition: "Certain to happen; unavoidable.", translation: "不可避免的", example: "Conflict was inevitable.", exampleTranslation: "冲突是不可避免的。" },
      { id: "u1-10", term: "intuition", phonetic: "/ˌɪntjuˈɪʃn/", definition: "Understanding without conscious reasoning.", translation: "直觉", example: "Trust your intuition.", exampleTranslation: "相信你的直觉。" },
      { id: "u1-11", term: "leverage", phonetic: "/ˈliːvərɪdʒ/", definition: "Use something to maximum advantage.", translation: "利用/杠杆", example: "Leverage our assets.", exampleTranslation: "利用我们的资产。" },
      { id: "u1-12", term: "metric", phonetic: "/ˈmetrɪk/", definition: "A standard of measurement.", translation: "指标", example: "Key performance metric.", exampleTranslation: "关键绩效指标。" },
      { id: "u1-13", term: "optimize", phonetic: "/ˈɒptɪmaɪz/", definition: "Make the best use of.", translation: "优化", example: "Optimize the workflow.", exampleTranslation: "优化工作流。" },
      { id: "u1-14", term: "paradox", phonetic: "/ˈpærədɒks/", definition: "A seemingly absurd but true statement.", translation: "悖论", example: "He is a walking paradox.", exampleTranslation: "他是个行走的矛盾体。" },
      { id: "u1-15", term: "preliminary", phonetic: "/prɪˈlɪmɪnəri/", definition: "Done in preparation for something fuller.", translation: "初步的", example: "Preliminary results.", exampleTranslation: "初步结果。" },
      { id: "u1-16", term: "protocol", phonetic: "/ˈprəʊtəkɒl/", definition: "Official procedure.", translation: "协议/礼仪", example: "Follow the protocol.", exampleTranslation: "遵守协议。" },
      { id: "u1-17", term: "stagnant", phonetic: "/ˈstæɡnənt/", definition: "Showing no activity.", translation: "停滞的", example: "Growth is stagnant.", exampleTranslation: "增长停滞。" },
      { id: "u1-18", term: "variable", phonetic: "/ˈveəriəbl/", definition: "An element that is liable to vary.", translation: "变量", example: "Too many variables.", exampleTranslation: "太多变量了。" },
      { id: "u1-19", term: "viable", phonetic: "/ˈvaɪəbl/", definition: "Feasible.", translation: "可行的", example: "Is this viable?", exampleTranslation: "这可行吗？" },
      { id: "u1-20", term: "mitigate", phonetic: "/ˈmɪtɪɡeɪt/", definition: "Make less severe.", translation: "减轻/缓和", example: "Mitigate the risk.", exampleTranslation: "降低风险。" }
    ],
    stories: [
      {
        id: "1-s1",
        title: "The Boardroom Pitch",
        format: "narrative",
        isUnlocked: true,
        isRead: false,
        content: `Elias Vance sat at the head of the glass table, checking his watch. 9:00 AM sharp. He valued efficiency above all else. The door slid open, and a young man in a faded hoodie walked in, holding a tablet. This was Nolan, the company's lead architect.

"You're late," Elias said, his voice smooth but cold.

"The elevator algorithm is chaotic," Nolan replied, not making eye contact. "It stops at empty floors. I was mentally trying to optimize it."

Elias raised an eyebrow. "We are here to discuss the stagnant growth of the platform, not the building's mechanics."

Nolan finally looked up. His eyes were tired but showed a terrifying acuity. "The growth is flat because the user interface is a paradox. It wants to be simple but demands too many clicks."

"That is a bold hypothesis," Elias leaned forward. "But I need metrics. Investors don't pay for intuition; they pay for results."

"To be blunt," Nolan tapped his screen, projecting a complex graph, "your current protocol for user retention is failing. It is inevitable that we crash within two months unless we change the core variable."

Elias stared at the data. It was a disaster. But the man presenting it... he was the only viable asset in this room.`
      },
      {
        id: "1-s2",
        title: "Slack Channel: #general",
        format: "chat",
        isUnlocked: true,
        isRead: false,
        content: `Elias: @Nolan I reviewed your preliminary report.
Nolan: And?
Elias: The math holds up. But the timeline is impossible. You can't rebuild the backend in 3 weeks.
Nolan: I can if we remove the legacy code. It's a massive deficit in performance.
Elias: That code supports our VIP clients. Removing it is not a viable option. We need to mitigate the risk, not blow up the system.
Nolan: You want consensus or you want a solution? You can't have both.
Elias: Watch your tone. I am not one of your servers.
Nolan: No. Servers are logical.
Elias: ...
Elias: Meet me in my office. Now.`
      },
      {
        id: "1-s3",
        title: "Elias Vance's Private Note",
        format: "journal",
        isUnlocked: true,
        isRead: false,
        content: `Date: Oct 12
Subject: The new engineer

He is an anomaly. 
Most engineers I leverage for profit are obedient. They fear for their jobs. Nolan seems to fear nothing except bad code.

He is rude, messy, and socially awkward. But his intuition regarding systems is frighteningly accurate. He sees patterns where I only see noise.

Today he called me "illogical." No one has spoken to me like that in five years.

I should fire him for insubordination. But I suspect he is the only one who can save this investment. I will let him run his experiment. But if he fails, he is done.`
      }
    ]
  },

  // UNIT 2: THE CRUNCH
  {
    id: 2,
    title: "Unit 2: The Crunch",
    description: "A server crash forces them to work overnight. Barriers begin to lower.",
    status: 'locked',
    progress: 0,
    words: [
      { id: "u2-1", term: "allocate", phonetic: "/ˈæləkeɪt/", definition: "Distribute for a particular purpose.", translation: "分配", example: "", exampleTranslation: "" },
      { id: "u2-2", term: "bottleneck", phonetic: "/ˈbɒtlnek/", definition: "A point of congestion or blockage.", translation: "瓶颈", example: "", exampleTranslation: "" },
      { id: "u2-3", term: "coherent", phonetic: "/kəʊˈhɪərənt/", definition: "Logical and consistent.", translation: "连贯的", example: "", exampleTranslation: "" },
      { id: "u2-4", term: "component", phonetic: "/kəmˈpəʊnənt/", definition: "A part or element of a larger whole.", translation: "组件", example: "", exampleTranslation: "" },
      { id: "u2-5", term: "constraint", phonetic: "/kənˈstreɪnt/", definition: "A limitation or restriction.", translation: "约束/限制", example: "", exampleTranslation: "" },
      { id: "u2-6", term: "critical", phonetic: "/ˈkrɪtɪkl/", definition: "Having a decisive or crucial importance.", translation: "关键的/危急的", example: "", exampleTranslation: "" },
      { id: "u2-7", term: "deploy", phonetic: "/dɪˈplɔɪ/", definition: "Bring into effective action.", translation: "部署", example: "", exampleTranslation: "" },
      { id: "u2-8", term: "distraction", phonetic: "/dɪˈstrækʃn/", definition: "A thing that prevents someone from giving full attention.", translation: "干扰", example: "", exampleTranslation: "" },
      { id: "u2-9", term: "extensive", phonetic: "/ɪkˈstensɪv/", definition: "Covering or affecting a large area.", translation: "广泛的", example: "", exampleTranslation: "" },
      { id: "u2-10", term: "fatigue", phonetic: "/fəˈtiːɡ/", definition: "Extreme tiredness.", translation: "疲劳", example: "", exampleTranslation: "" },
      { id: "u2-11", term: "flaw", phonetic: "/flɔː/", definition: "A mark, fault, or other imperfection.", translation: "缺陷", example: "", exampleTranslation: "" },
      { id: "u2-12", term: "implement", phonetic: "/ˈɪmplɪment/", definition: "Put into effect.", translation: "实施", example: "", exampleTranslation: "" },
      { id: "u2-13", term: "infrastructure", phonetic: "/ˈɪnfrəstrʌktʃə(r)/", definition: "Basic physical and organizational structures.", translation: "基础设施", example: "", exampleTranslation: "" },
      { id: "u2-14", term: "integrate", phonetic: "/ˈɪntɪɡreɪt/", definition: "Combine one thing with another.", translation: "整合", example: "", exampleTranslation: "" },
      { id: "u2-15", term: "isolate", phonetic: "/ˈaɪsəleɪt/", definition: "Identify something and examine it separately.", translation: "隔离/分离", example: "", exampleTranslation: "" },
      { id: "u2-16", term: "redundant", phonetic: "/rɪˈdʌndənt/", definition: "Not or no longer needed or useful.", translation: "多余的/冗余的", example: "", exampleTranslation: "" },
      { id: "u2-17", term: "robust", phonetic: "/rəʊˈbʌst/", definition: "Strong and healthy; vigorous.", translation: "健壮的/稳健的", example: "", exampleTranslation: "" },
      { id: "u2-18", term: "sequence", phonetic: "/ˈsiːkwəns/", definition: "A particular order.", translation: "序列/顺序", example: "", exampleTranslation: "" },
      { id: "u2-19", term: "simulation", phonetic: "/ˌsɪmjuˈleɪʃn/", definition: "Imitation of a situation or process.", translation: "模拟", example: "", exampleTranslation: "" },
      { id: "u2-20", term: "systematic", phonetic: "/ˌsɪstəˈmætɪk/", definition: "Done or acting according to a fixed plan.", translation: "系统的", example: "", exampleTranslation: "" }
    ],
    stories: [
      {
        id: "2-s1",
        title: "2:00 AM Crisis",
        format: "narrative",
        isUnlocked: false,
        isRead: false,
        content: `The red alert light pulsed on the wall. A critical failure in the database.

"We need to isolate the corrupted component," Nolan muttered, his fingers flying across the keyboard. He looked pale. The fatigue was setting in.

Elias walked in, not in his usual suit, but in shirt sleeves rolled up. He carried two coffees. "Report."

"The backup infrastructure failed," Nolan said, voice cracking. "I'm trying to deploy a patch, but there's a bottleneck in the server request sequence."

Elias placed the coffee next to Nolan. "Drink. Then think. Is the flaw in the code or the hardware?"

"Code. It's not robust enough to handle the traffic spike." Nolan rubbed his eyes. "I need to rewrite the integration logic. But I can't focus. Too many distractions."

Elias grabbed a chair and sat next to him. "I will handle the emails. I will handle the angry clients. You focus on the code. Allocate all your mental resources to the fix. I will be your shield."

Nolan looked at him, surprised. The arrogant investor was serving as his assistant?

"Go," Elias ordered. "Fix it."`
      },
      {
        id: "2-s2",
        title: "Email: Post-Mortem",
        format: "email",
        isUnlocked: false,
        isRead: false,
        content: `From: Nolan K.
To: Elias Vance
Subject: Incident Report (Draft)

The crash was caused by a redundant loop in the legacy system. I have implemented a systematic check to prevent this in the future.

We simulated the load test this morning. The system is now coherent and stable.

Also... thanks for the coffee. And for handling the Board. I know they were angry.

Nolan

---

From: Elias Vance
To: Nolan K.
Subject: Re: Incident Report (Draft)

The Board is my problem. The system is yours.

You worked for 18 hours straight. That is not sustainable. We need to implement constraints on your working hours.

Go home, Nolan. That is an order.

Elias`
      },
      {
        id: "2-s3",
        title: "News Headline",
        format: "journal",
        isUnlocked: false,
        isRead: false,
        content: `TECH DAILY:

"Vance Capital's Risky Bet Pays Off? Platform Stabilizes After Major Outage."

Sources say the extensive downtime on Tuesday was resolved by a massive infrastructure overhaul. While many investors called for the CEO to step down, Elias Vance doubled down on his technical team.

"We identified the flaw," Vance told reporters. "And we fixed it. We don't patch cracks; we rebuild foundations."

Industry experts question if this extensive rebuild is just a distraction from falling stock prices, or a sign of a robust new direction.`
      }
    ]
  },

  // UNIT 3: THE SOCIAL PROTOCOL
  {
    id: 3,
    title: "Unit 3: The Social Protocol",
    description: "Nolan is forced to attend a gala. Elias teaches him the art of conversation.",
    status: 'locked',
    progress: 0,
    words: [
      { id: "u3-1", term: "articulate", phonetic: "/ɑːˈtɪkjuleɪt/", definition: "Having the ability to speak fluently and coherently.", translation: "清晰表达的", example: "", exampleTranslation: "" },
      { id: "u3-2", term: "awkward", phonetic: "/ˈɔːkwəd/", definition: "Causing difficulty; hard to do or deal with.", translation: "尴尬的", example: "", exampleTranslation: "" },
      { id: "u3-3", term: "charisma", phonetic: "/kəˈrɪzmə/", definition: "Compelling attractiveness or charm.", translation: "魅力", example: "", exampleTranslation: "" },
      { id: "u3-4", term: "context", phonetic: "/ˈkɒntekst/", definition: "The circumstances that form the setting for an event.", translation: "语境/背景", example: "", exampleTranslation: "" },
      { id: "u3-5", term: "convey", phonetic: "/kənˈveɪ/", definition: "Make (an idea, impression, or feeling) known.", translation: "传达", example: "", exampleTranslation: "" },
      { id: "u3-6", term: "cue", phonetic: "/kjuː/", definition: "A signal for action.", translation: "暗示/提示", example: "", exampleTranslation: "" },
      { id: "u3-7", term: "diplomatic", phonetic: "/ˌdɪpləˈmætɪk/", definition: "Having or showing an ability to deal with people in a sensitive and effective way.", translation: "外交的/圆滑的", example: "", exampleTranslation: "" },
      { id: "u3-8", term: "dress code", phonetic: "/ˈdres kəʊd/", definition: "A set of rules specifying the required manner of dress.", translation: "着装要求", example: "", exampleTranslation: "" },
      { id: "u3-9", term: "etiquette", phonetic: "/ˈetɪket/", definition: "The customary code of polite behavior.", translation: "礼仪", example: "", exampleTranslation: "" },
      { id: "u3-10", term: "impression", phonetic: "/ɪmˈpreʃn/", definition: "An idea, feeling, or opinion about something or someone.", translation: "印象", example: "", exampleTranslation: "" },
      { id: "u3-11", term: "interact", phonetic: "/ˌɪntərˈækt/", definition: "Act in such a way as to have an effect on another.", translation: "互动", example: "", exampleTranslation: "" },
      { id: "u3-12", term: "interpret", phonetic: "/ɪnˈtɜːprɪt/", definition: "Explain the meaning of.", translation: "解读", example: "", exampleTranslation: "" },
      { id: "u3-13", term: "nuance", phonetic: "/ˈnjuːɑːns/", definition: "A subtle difference in or shade of meaning.", translation: "细微差别", example: "", exampleTranslation: "" },
      { id: "u3-14", term: "obligation", phonetic: "/ˌɒblɪˈɡeɪʃn/", definition: "An act or course of action to which a person is morally or legally bound.", translation: "义务", example: "", exampleTranslation: "" },
      { id: "u3-15", term: "perceive", phonetic: "/pəˈsiːv/", definition: "Become aware or conscious of.", translation: "感知/认为", example: "", exampleTranslation: "" },
      { id: "u3-16", term: "persona", phonetic: "/pəˈsəʊnə/", definition: "The aspect of someone's character that is presented to or perceived by others.", translation: "人设/面具", example: "", exampleTranslation: "" },
      { id: "u3-17", term: "sophisticated", phonetic: "/səˈfɪstɪkeɪtɪd/", definition: "Having, revealing, or proceeding from a great deal of worldly experience.", translation: "老练的/复杂的", example: "", exampleTranslation: "" },
      { id: "u3-18", term: "subtle", phonetic: "/ˈsʌtl/", definition: "So delicate or precise as to be difficult to analyze or describe.", translation: "微妙的", example: "", exampleTranslation: "" },
      { id: "u3-19", term: "tension", phonetic: "/ˈtenʃn/", definition: "Mental or emotional strain.", translation: "张力/紧张", example: "", exampleTranslation: "" },
      { id: "u3-20", term: "verbal", phonetic: "/ˈvɜːbl/", definition: "Relating to or in the form of words.", translation: "言语的", example: "", exampleTranslation: "" }
    ],
    stories: [
      {
        id: "3-s1",
        title: "Black Tie Event",
        format: "narrative",
        isUnlocked: false,
        isRead: false,
        content: `Nolan tugged at his collar. The dress code was Black Tie, and he felt like a fraud. He stood in the corner of the ballroom, trying to avoid eye contact.

"Stop fidgeting," a voice whispered. Elias appeared, holding a glass of champagne. He looked perfectly at ease, his charisma filling the space. "You look... acceptable."

"I hate this," Nolan hissed. "I can't interact with these people. Everything they say has a double meaning. I can't interpret the nuance."

"It's just another system, Nolan," Elias said, guiding him towards a group of investors. "Social etiquette is just a protocol. Smile, give a firm handshake, be articulate but not detailed."

"It feels fake. It's a persona."

"We all wear masks," Elias said, his voice dropping to a subtle, lower tone. "My job is to convey confidence. Your job is to look like the genius who will make them rich. Can you do that?"

Nolan looked at Elias. Up close, he could see the tension in Elias's jaw. Elias was performing too. 

"I can try," Nolan said.`
      },
      {
        id: "3-s2",
        title: "WeChat: During the Party",
        format: "chat",
        isUnlocked: false,
        isRead: false,
        content: `Nolan: Save me. The guy in the red tie is asking about blockchain. He has no idea what he's talking about.
Elias: That's Senator Miller. Be diplomatic. Do not call him an idiot.
Nolan: I'm trying. But he's wrong.
Elias: Just nod. Use the word "innovative."
Nolan: This is painful.
Elias: Look to your left. I'm coming over.
Nolan: Thank god.
Elias: You owe me. Big time.`
      },
      {
        id: "3-s3",
        title: "Nolan's Journal",
        format: "journal",
        isUnlocked: false,
        isRead: false,
        content: `The gala was... interesting.

I realized something about Elias. He is sophisticated, yes. He knows how to charm people. But it's an obligation to him, not a joy.

I saw him when he thought no one was looking. He looked exhausted. 

He protects me from the awkward social context so I can focus on the work. I never perceived that before. I thought he just liked hearing his own voice.

Maybe there is more to him than just suits and money.`
      }
    ]
  },

  // UNIT 4: THE OUTLIER
  {
    id: 4,
    title: "Unit 4: The Outlier",
    description: "A business trip to Tokyo. Just the two of them. The atmosphere changes.",
    status: 'locked',
    progress: 0,
    words: [
      { id: "u4-1", term: "accommodation", phonetic: "/əˌkɒməˈdeɪʃn/", definition: "A room, group of rooms, or building in which someone may live or stay.", translation: "住宿", example: "", exampleTranslation: "" },
      { id: "u4-2", term: "agenda", phonetic: "/əˈdʒendə/", definition: "A list of items to be discussed at a formal meeting.", translation: "议程", example: "", exampleTranslation: "" },
      { id: "u4-3", term: "ambiguous", phonetic: "/æmˈbɪɡjuəs/", definition: "Open to more than one interpretation.", translation: "模棱两可的", example: "", exampleTranslation: "" },
      { id: "u4-4", term: "atmosphere", phonetic: "/ˈætməsfɪə(r)/", definition: "The pervading tone or mood of a place.", translation: "气氛", example: "", exampleTranslation: "" },
      { id: "u4-5", term: "barrier", phonetic: "/ˈbæriə(r)/", definition: "A circumstance or obstacle that keeps people or things apart.", translation: "障碍", example: "", exampleTranslation: "" },
      { id: "u4-6", term: "coincidence", phonetic: "/kəʊˈɪnsɪdəns/", definition: "A remarkable concurrence of events without apparent causal connection.", translation: "巧合", example: "", exampleTranslation: "" },
      { id: "u4-7", term: "domestic", phonetic: "/dəˈmestɪk/", definition: "Relating to the running of a home or to family relations.", translation: "国内的/家庭的", example: "", exampleTranslation: "" },
      { id: "u4-8", term: "encounter", phonetic: "/ɪnˈkaʊntə(r)/", definition: "Unexpectedly experience or be faced with.", translation: "遭遇/邂逅", example: "", exampleTranslation: "" },
      { id: "u4-9", term: "exotic", phonetic: "/ɪɡˈzɒtɪk/", definition: "Originating in or characteristic of a distant foreign country.", translation: "异国情调的", example: "", exampleTranslation: "" },
      { id: "u4-10", term: "hospitality", phonetic: "/ˌhɒspɪˈtæləti/", definition: "The friendly and generous reception and entertainment of guests.", translation: "好客/款待", example: "", exampleTranslation: "" },
      { id: "u4-11", term: "insomnia", phonetic: "/ɪnˈsɒmniə/", definition: "Habitual sleeplessness.", translation: "失眠", example: "", exampleTranslation: "" },
      { id: "u4-12", term: "intimacy", phonetic: "/ˈɪntɪməsi/", definition: "Close familiarity or friendship.", translation: "亲密", example: "", exampleTranslation: "" },
      { id: "u4-13", term: "itinerary", phonetic: "/aɪˈtɪnərəri/", definition: "A planned route or journey.", translation: "行程", example: "", exampleTranslation: "" },
      { id: "u4-14", term: "jet lag", phonetic: "/ˈdʒet læɡ/", definition: "Extreme tiredness and other physical effects felt by a person after a long flight.", translation: "时差反应", example: "", exampleTranslation: "" },
      { id: "u4-15", term: "navigate", phonetic: "/ˈnævɪɡeɪt/", definition: "Plan and direct the route or course of.", translation: "导航/应对", example: "", exampleTranslation: "" },
      { id: "u4-16", term: "proximity", phonetic: "/prɒkˈsɪməti/", definition: "Nearness in space, time, or relationship.", translation: "接近/邻近", example: "", exampleTranslation: "" },
      { id: "u4-17", term: "remote", phonetic: "/rɪˈməʊt/", definition: "Situated far from the main centers of population.", translation: "遥远的/冷淡的", example: "", exampleTranslation: "" },
      { id: "u4-18", term: "routine", phonetic: "/ruːˈtiːn/", definition: "A sequence of actions regularly followed.", translation: "常规", example: "", exampleTranslation: "" },
      { id: "u4-19", term: "temporary", phonetic: "/ˈtemprəri/", definition: "Lasting for only a limited period of time.", translation: "暂时的", example: "", exampleTranslation: "" },
      { id: "u4-20", term: "unfamiliar", phonetic: "/ˌʌnfəˈmɪliə(r)/", definition: "Not known or recognized.", translation: "不熟悉的", example: "", exampleTranslation: "" }
    ],
    stories: [
      {
        id: "4-s1",
        title: "Tokyo Hotel",
        format: "narrative",
        isUnlocked: false,
        isRead: false,
        content: `The booking was a mess. A "coincidence," the assistant claimed, but now they were sharing a suite. Two bedrooms, but one common area.

"I can book another hotel," Elias offered, setting his bag down. He looked annoyed by the mix-up in accommodation.

"It's fine," Nolan said, looking out at the Tokyo skyline. "I just need Wi-Fi."

The jet lag was hitting them both hard. It was 3 AM, and neither could sleep. Nolan walked into the living room to find Elias reading a physical book, not a tablet.

"Insomnia?" Elias asked without looking up.

"Yeah. My internal clock is confused." Nolan sat on the other sofa. The proximity felt strange. In the office, there was always a desk between them. Here, in the quiet, dim atmosphere, the professional barrier felt thinner.

"What are you reading?" Nolan asked.

"Philosophy," Elias closed the book. "Trying to understand why people make irrational choices."

"Because we aren't optimized machines," Nolan said softly.

"Some of us try to be," Elias replied, his eyes meeting Nolan's. The look was ambiguous. Was it a challenge? or an invitation?`
      },
      {
        id: "4-s2",
        title: "Message: Dinner Plans",
        format: "chat",
        isUnlocked: false,
        isRead: false,
        content: `Elias: I have a dinner with the investors at 7. You are not required to attend.
Nolan: Good. I want ramen.
Elias: Don't get lost. The subway is hard to navigate.
Nolan: I have GPS. I'll be fine.
...
(3 hours later)
Nolan: Okay, I might be lost.
Elias: Send me your location. I'm coming to get you.
Nolan: You're in a meeting.
Elias: The meeting is boring. Stay there.`
      },
      {
        id: "4-s3",
        title: "Social Post",
        format: "journal",
        isUnlocked: false,
        isRead: false,
        content: `Instagram Story (Close Friends only):

[Photo of a chaotic, neon-lit street in Shinjuku, blurred]

Caption: "Lost in translation. But somehow, he found me in 10 minutes. 

We ended up eating street food in our suits. He took off his tie. I've never seen him without a tie. 

Japan is surreal. Or maybe it's just the company."`
      }
    ]
  },

  // UNIT 5: THE VULNERABILITY
  {
    id: 5,
    title: "Unit 5: The Vulnerability",
    description: "Nolan gets sick. Elias steps out of his comfort zone.",
    status: 'locked',
    progress: 0,
    words: [
      { id: "u5-1", term: "acute", phonetic: "/əˈkjuːt/", definition: "Present or experienced to a severe or intense degree.", translation: "急性的/剧烈的", example: "", exampleTranslation: "" },
      { id: "u5-2", term: "alleviate", phonetic: "/əˈliːvieɪt/", definition: "Make (suffering, deficiency, or a problem) less severe.", translation: "缓解", example: "", exampleTranslation: "" },
      { id: "u5-3", term: "antibiotic", phonetic: "/ˌæntibaɪˈɒtɪk/", definition: "A medicine that inhibits the growth of or destroys microorganisms.", translation: "抗生素", example: "", exampleTranslation: "" },
      { id: "u5-4", term: "apathy", phonetic: "/ˈæpəθi/", definition: "Lack of interest, enthusiasm, or concern.", translation: "冷漠", example: "", exampleTranslation: "" },
      { id: "u5-5", term: "burden", phonetic: "/ˈbɜːdn/", definition: "A load, especially a heavy one.", translation: "负担", example: "", exampleTranslation: "" },
      { id: "u5-6", term: "condition", phonetic: "/kənˈdɪʃn/", definition: "The state of something with regard to its appearance, quality, or working order.", translation: "状况/病情", example: "", exampleTranslation: "" },
      { id: "u5-7", term: "contagious", phonetic: "/kənˈteɪdʒəs/", definition: "Spread from one person or organism to another by direct or indirect contact.", translation: "传染性的", example: "", exampleTranslation: "" },
      { id: "u5-8", term: "delirious", phonetic: "/dɪˈlɪriəs/", definition: "In an acutely disturbed state of mind resulting from illness.", translation: "神志不清的", example: "", exampleTranslation: "" },
      { id: "u5-9", term: "diagnosis", phonetic: "/ˌdaɪəɡˈnəʊsɪs/", definition: "The identification of the nature of an illness.", translation: "诊断", example: "", exampleTranslation: "" },
      { id: "u5-10", term: "dose", phonetic: "/dəʊs/", definition: "A quantity of a medicine or drug taken at one time.", translation: "剂量", example: "", exampleTranslation: "" },
      { id: "u5-11", term: "fatigue", phonetic: "/fəˈtiːɡ/", definition: "Extreme tiredness.", translation: "疲劳", example: "", exampleTranslation: "" },
      { id: "u5-12", term: "fever", phonetic: "/ˈfiːvə(r)/", definition: "An abnormally high body temperature.", translation: "发烧", example: "", exampleTranslation: "" },
      { id: "u5-13", term: "immune", phonetic: "/ɪˈmjuːn/", definition: "Resistant to a particular infection.", translation: "免疫的", example: "", exampleTranslation: "" },
      { id: "u5-14", term: "medication", phonetic: "/ˌmedɪˈkeɪʃn/", definition: "A substance used for medical treatment.", translation: "药物", example: "", exampleTranslation: "" },
      { id: "u5-15", term: "misery", phonetic: "/ˈmɪzəri/", definition: "A state or feeling of great distress or discomfort.", translation: "痛苦", example: "", exampleTranslation: "" },
      { id: "u5-16", term: "neglect", phonetic: "/nɪˈɡlekt/", definition: "Fail to care for properly.", translation: "忽视", example: "", exampleTranslation: "" },
      { id: "u5-17", term: "persistent", phonetic: "/pəˈsɪstənt/", definition: "Continuing firmly or obstinately in a course of action.", translation: "持续的", example: "", exampleTranslation: "" },
      { id: "u5-18", term: "prescription", phonetic: "/prɪˈskrɪpʃn/", definition: "An instruction written by a medical practitioner.", translation: "处方", example: "", exampleTranslation: "" },
      { id: "u5-19", term: "recovery", phonetic: "/rɪˈkʌvəri/", definition: "A return to a normal state of health, mind, or strength.", translation: "康复", example: "", exampleTranslation: "" },
      { id: "u5-20", term: "symptom", phonetic: "/ˈsɪmptəm/", definition: "A physical or mental feature which is regarded as indicating a condition of disease.", translation: "症状", example: "", exampleTranslation: "" }
    ],
    stories: [
      {
        id: "5-s1",
        title: "System Failure",
        format: "narrative",
        isUnlocked: false,
        isRead: false,
        content: `Nolan missed the morning meeting. This was rare. Elias went to his apartment, annoyed.

He found Nolan on the couch, shivering under a blanket. The apartment was a mess.

"You look terrible," Elias said, standing in the doorway.

"Just a bug," Nolan croaked, his voice barely audible. "I'll be online in an hour."

Elias touched Nolan's forehead. It was burning. "You have a high fever. You are delirious."

"I have a deadline," Nolan tried to sit up but fell back.

"You are a liability in this condition," Elias said sternly. He took off his jacket and rolled up his sleeves. He went to the kitchen. "Where do you keep the medication?"

"I don't think I have any," Nolan mumbled.

Elias sighed—a sound of deep frustration. "You can architect a million-dollar system but you can't manage your own biological needs? I'm going to the pharmacy. Do not move."

Nolan watched him go. He felt acute misery, but also... relief. He wasn't used to being taken care of.`
      },
      {
        id: "5-s2",
        title: "Text: Pharmacy Run",
        format: "chat",
        isUnlocked: false,
        isRead: false,
        content: `Elias: I bought antibiotics, soup, and water.
Elias: I also hired a cleaning service. Your apartment is a health hazard.
Nolan: You didn't have to do that.
Elias: I am protecting my investment. If you die, who will fix the bugs?
Nolan: You're terrible at comforting people.
Elias: Take the pills. Two doses. I'll be back in 3 hours to check on you.
Nolan: ...Thanks, Elias.`
      },
      {
        id: "5-s3",
        title: "Elias's Calendar",
        format: "journal",
        isUnlocked: false,
        isRead: false,
        content: `Schedule for Nov 3rd:

09:00 - Board Meeting (Cancelled)
10:00 - Pharmacy
11:00 - Review Q4 Strategy (Remote)
14:00 - Check on N.
15:00 - Call with investors (Rescheduled)

Note: Buy more oranges. He needs Vitamin C. 
Why am I doing this? 
Diagnosis: Temporary insanity.`
      }
    ]
  },

  // UNIT 6: THE COMPETITION
  {
    id: 6,
    title: "Unit 6: The Rival",
    description: "A competitor steals their code. Elias goes to war. Nolan feels guilty.",
    status: 'locked',
    progress: 0,
    words: [
      { id: "u6-1", term: "allegation", phonetic: "/ˌæləˈɡeɪʃn/", definition: "A claim or assertion that someone has done something illegal or wrong.", translation: "指控", example: "", exampleTranslation: "" },
      { id: "u6-2", term: "breach", phonetic: "/briːtʃ/", definition: "An act of breaking or failing to observe a law, agreement, or code of conduct.", translation: "违约/泄露", example: "", exampleTranslation: "" },
      { id: "u6-3", term: "competitor", phonetic: "/kəmˈpetɪtə(r)/", definition: "An organization or country engaged in commercial or economic competition with others.", translation: "竞争对手", example: "", exampleTranslation: "" },
      { id: "u6-4", term: "confidential", phonetic: "/ˌkɒnfɪˈdenʃl/", definition: "Intended to be kept secret.", translation: "机密的", example: "", exampleTranslation: "" },
      { id: "u6-5", term: "copyright", phonetic: "/ˈkɒpiraɪt/", definition: "The exclusive legal right to reproduce something.", translation: "版权", example: "", exampleTranslation: "" },
      { id: "u6-6", term: "ethics", phonetic: "/ˈeθɪks/", definition: "Moral principles that govern a person's behavior.", translation: "伦理/道德", example: "", exampleTranslation: "" },
      { id: "u6-7", term: "fraud", phonetic: "/frɔːd/", definition: "Wrongful or criminal deception intended to result in financial or personal gain.", translation: "欺诈", example: "", exampleTranslation: "" },
      { id: "u6-8", term: "integrity", phonetic: "/ɪnˈteɡrəti/", definition: "The quality of being honest and having strong moral principles.", translation: "正直/完整性", example: "", exampleTranslation: "" },
      { id: "u6-9", term: "investigation", phonetic: "/ɪnˌvestɪˈɡeɪʃn/", definition: "The action of investigating something or someone.", translation: "调查", example: "", exampleTranslation: "" },
      { id: "u6-10", term: "lawsuit", phonetic: "/ˈlɔːsuːt/", definition: "A claim or dispute brought to a court of law.", translation: "诉讼", example: "", exampleTranslation: "" },
      { id: "u6-11", term: "leak", phonetic: "/liːk/", definition: "Intentionally disclose secret information.", translation: "泄露", example: "", exampleTranslation: "" },
      { id: "u6-12", term: "legal", phonetic: "/ˈliːɡl/", definition: "Relating to the law.", translation: "法律的", example: "", exampleTranslation: "" },
      { id: "u6-13", term: "motive", phonetic: "/ˈməʊtɪv/", definition: "A reason for doing something.", translation: "动机", example: "", exampleTranslation: "" },
      { id: "u6-14", term: "patent", phonetic: "/ˈpeɪtnt/", definition: "A government authority or license conferring a right or title.", translation: "专利", example: "", exampleTranslation: "" },
      { id: "u6-15", term: "penalty", phonetic: "/ˈpenəlti/", definition: "A punishment imposed for breaking a law, rule, or contract.", translation: "惩罚", example: "", exampleTranslation: "" },
      { id: "u6-16", term: "reputation", phonetic: "/ˌrepjuˈteɪʃn/", definition: "The beliefs or opinions that are generally held about someone or something.", translation: "名誉", example: "", exampleTranslation: "" },
      { id: "u6-17", term: "scandal", phonetic: "/ˈskændl/", definition: "An action or event regarded as morally or legally wrong and causing general public outrage.", translation: "丑闻", example: "", exampleTranslation: "" },
      { id: "u6-18", term: "security", phonetic: "/sɪˈkjʊərəti/", definition: "The state of being free from danger or threat.", translation: "安全", example: "", exampleTranslation: "" },
      { id: "u6-19", term: "suspicious", phonetic: "/səˈspɪʃəs/", definition: "Having or showing a cautious distrust of someone or something.", translation: "可疑的", example: "", exampleTranslation: "" },
      { id: "u6-20", term: "verdict", phonetic: "/ˈvɜːdɪkt/", definition: "A decision on a disputed issue in a civil or criminal case.", translation: "裁决", example: "", exampleTranslation: "" }
    ],
    stories: [
      {
        id: "6-s1",
        title: "The Leak",
        format: "narrative",
        isUnlocked: false,
        isRead: false,
        content: `Nolan stared at the screen. The new app from "Vertex Corp" looked identical to theirs. The code logic, the interface... it was a copy.

"We have a leak," Nolan said, his voice trembling. "Someone stole the source code."

Elias stood behind him, his face dark. "Are you sure?"

"The algorithm signature is unique. It's my code. I wrote it." Nolan felt sick. "Did I leave a port open? Is this my fault?"

Elias put a hand on Nolan's shoulder. A heavy, grounding weight. "Stop. Do not doubt your integrity. We will find the breach."

"But Vertex is huge. They have a legal team the size of an army."

"And you have me," Elias said, buttoning his jacket. The cold businessman was gone; a predator had taken his place. "I don't care about their lawyers. They stole from us. I will destroy their reputation and bankrupt them. No one touches what is mine."

Nolan looked up. Elias wasn't just talking about the company.`
      },
      {
        id: "6-s2",
        title: "Legal Notice",
        format: "email",
        isUnlocked: false,
        isRead: false,
        content: `To: Legal Department (Vertex Corp)
From: Elias Vance
Subject: CEASE AND DESIST - URGENT

We have irrefutable evidence of IP theft and copyright infringement regarding our proprietary algorithm. 

Attached is the forensic analysis of the code structure. 

You have 24 hours to pull your product from the market, or I will file a lawsuit that will bury you in litigation for the next decade.

I am not looking for a settlement. I am looking for a total retraction.

Test me.

Elias Vance`
      },
      {
        id: "6-s3",
        title: "Late Night Office",
        format: "narrative",
        isUnlocked: false,
        isRead: false,
        content: `Nolan watched Elias pace the office. He was on the phone, yelling in a low, dangerous voice.

"I want their servers audited. I want their CTO subpoenaed."

Elias hung up and turned to Nolan. "It's done. They are terrified. They will settle."

"You were scary," Nolan said quietly.

"It was necessary," Elias loosened his tie. He looked exhausted. "This world is full of sharks, Nolan. You write the code. I build the walls to keep you safe."

"Why?" Nolan asked.

Elias paused. "Because your code is valuable."

"Just the code?"

Elias didn't answer immediately. "Let's go home. It's late."`
      }
    ]
  },

  // UNIT 7: THE VARIABLE
  {
    id: 7,
    title: "Unit 7: The Variable",
    description: "Nolan's ex-boyfriend appears. Elias discovers jealousy.",
    status: 'locked',
    progress: 0,
    words: [
      { id: "u7-1", term: "affection", phonetic: "/əˈfekʃn/", definition: "A gentle feeling of fondness or liking.", translation: "喜爱/感情", example: "", exampleTranslation: "" },
      { id: "u7-2", term: "compatible", phonetic: "/kəmˈpætəbl/", definition: "Able to exist or occur together without conflict.", translation: "兼容的", example: "", exampleTranslation: "" },
      { id: "u7-3", term: "complicated", phonetic: "/ˈkɒmplɪkeɪtɪd/", definition: "Consisting of many interconnecting parts or elements; intricate.", translation: "复杂的", example: "", exampleTranslation: "" },
      { id: "u7-4", term: "compromise", phonetic: "/ˈkɒmprəmaɪz/", definition: "An agreement reached by each side making concessions.", translation: "妥协", example: "", exampleTranslation: "" },
      { id: "u7-5", term: "conflict", phonetic: "/ˈkɒnflɪkt/", definition: "A serious disagreement or argument.", translation: "冲突", example: "", exampleTranslation: "" },
      { id: "u7-6", term: "emotion", phonetic: "/ɪˈməʊʃn/", definition: "A strong feeling deriving from one's circumstances, mood, or relationships.", translation: "情绪", example: "", exampleTranslation: "" },
      { id: "u7-7", term: "ex-partner", phonetic: "/eks ˈpɑːtnə(r)/", definition: "A former spouse or romantic partner.", translation: "前伴侣", example: "", exampleTranslation: "" },
      { id: "u7-8", term: "frustration", phonetic: "/frʌˈstreɪʃn/", definition: "The feeling of being upset or annoyed.", translation: "挫折/沮丧", example: "", exampleTranslation: "" },
      { id: "u7-9", term: "history", phonetic: "/ˈhɪstri/", definition: "The whole series of past events connected with someone or something.", translation: "历史/过去", example: "", exampleTranslation: "" },
      { id: "u7-10", term: "insecure", phonetic: "/ˌɪnsɪˈkjʊə(r)/", definition: "Uncertain or anxious about oneself; not confident.", translation: "不安全的/缺乏自信的", example: "", exampleTranslation: "" },
      { id: "u7-11", term: "jealousy", phonetic: "/ˈdʒeləsi/", definition: "The state or feeling of being jealous.", translation: "嫉妒", example: "", exampleTranslation: "" },
      { id: "u7-12", term: "misunderstanding", phonetic: "/ˌmɪsʌndəˈstændɪŋ/", definition: "A failure to understand something correctly.", translation: "误解", example: "", exampleTranslation: "" },
      { id: "u7-13", term: "obvious", phonetic: "/ˈɒbviəs/", definition: "Easily perceived or understood.", translation: "明显的", example: "", exampleTranslation: "" },
      { id: "u7-14", term: "personal", phonetic: "/ˈpɜːsənl/", definition: "Belonging to or affecting a particular person.", translation: "私人的", example: "", exampleTranslation: "" },
      { id: "u7-15", term: "priority", phonetic: "/praɪˈɒrəti/", definition: "The fact or condition of being regarded or treated as more important.", translation: "优先事项", example: "", exampleTranslation: "" },
      { id: "u7-16", term: "reaction", phonetic: "/riˈækʃn/", definition: "An action performed or a feeling experienced in response to a situation or event.", translation: "反应", example: "", exampleTranslation: "" },
      { id: "u7-17", term: "relationship", phonetic: "/rɪˈleɪʃnʃɪp/", definition: "The way in which two or more concepts, objects, or people are connected.", translation: "关系", example: "", exampleTranslation: "" },
      { id: "u7-18", term: "resentment", phonetic: "/rɪˈzentmənt/", definition: "Bitter indignation at having been treated unfairly.", translation: "怨恨", example: "", exampleTranslation: "" },
      { id: "u7-19", term: "resolve", phonetic: "/rɪˈzɒlv/", definition: "Settle or find a solution to.", translation: "解决", example: "", exampleTranslation: "" },
      { id: "u7-20", term: "trust", phonetic: "/trʌst/", definition: "Firm belief in the reliability, truth, ability, or strength of someone or something.", translation: "信任", example: "", exampleTranslation: "" }
    ],
    stories: [
      {
        id: "7-s1",
        title: "The Visitor",
        format: "narrative",
        isUnlocked: false,
        isRead: false,
        content: `A man walked into the office. Tall, artistic, smiling. Nolan froze.

"Mark?"

"Hey, N. Long time," Mark said, leaning against Nolan's desk. "I'm in town. Thought we could grab lunch."

Elias watched from his glass office. He saw Nolan smile—a nervous, shy smile he had never seen before. He felt a sharp, cold spike in his chest. A variable he hadn't calculated. Jealousy? No. That was an inefficient emotion.

He walked out. "Nolan. We have a meeting."

"Oh, right now?" Nolan looked confused. "But Mark just got here."

"The meeting is a priority," Elias said, his voice hard. He looked at Mark with disdain. "Who is this?"

"My ex," Nolan said quietly.

"Ex implies history," Mark grinned. "We're still compatible, right N?"

Elias stepped between them. "Nolan is busy. He doesn't have time for history. He is building the future. Please leave."

The air was thick with resentment. Mark left. Nolan turned to Elias, angry. "That was rude."

"He was a distraction," Elias said, walking away. "Get back to work."`
      },
      {
        id: "7-s2",
        title: "Chat: Late Night",
        format: "chat",
        isUnlocked: false,
        isRead: false,
        content: `Nolan: You were a jerk today.
Elias: I was efficient.
Nolan: You were jealous.
Elias: Don't be ridiculous.
Nolan: Mark is just a friend now. But you acted like you own me.
Elias: I don't own you. I invest in you. There is a difference.
Nolan: Is there?
Elias: ...
Elias: Go to sleep, Nolan.`
      },
      {
        id: "7-s3",
        title: "Nolan's Journal",
        format: "journal",
        isUnlocked: false,
        isRead: false,
        content: `Elias is impossible. 

He treats people like code. If they don't fit the function, he deletes them.

But... he stood up for me. Mark always made me feel small. Elias makes me feel important. Like a priority.

It's complicated. I should be angry. But mostly, I'm just confused. Why did he care so much?`
      }
    ]
  },

  // UNIT 8: THE SYNERGY
  {
    id: 8,
    title: "Unit 8: The Synergy",
    description: "The product launches. Success brings them closer than ever.",
    status: 'locked',
    progress: 0,
    words: [
      { id: "u8-1", term: "achievement", phonetic: "/əˈtʃiːvmənt/", definition: "A thing done successfully.", translation: "成就", example: "", exampleTranslation: "" },
      { id: "u8-2", term: "ambition", phonetic: "/æmˈbɪʃn/", definition: "A strong desire to do or to achieve something.", translation: "雄心", example: "", exampleTranslation: "" },
      { id: "u8-3", term: "celebrate", phonetic: "/ˈselɪbreɪt/", definition: "Acknowledge (a significant or happy day or event) with a social gathering or enjoyable activity.", translation: "庆祝", example: "", exampleTranslation: "" },
      { id: "u8-4", term: "collaborate", phonetic: "/kəˈlæbəreɪt/", definition: "Work jointly on an activity, especially to produce or create something.", translation: "合作", example: "", exampleTranslation: "" },
      { id: "u8-5", term: "commitment", phonetic: "/kəˈmɪtmənt/", definition: "The state or quality of being dedicated to a cause, activity, etc.", translation: "承诺/投入", example: "", exampleTranslation: "" },
      { id: "u8-6", term: "contribution", phonetic: "/ˌkɒntrɪˈbjuːʃn/", definition: "A gift or payment to a common fund or collection.", translation: "贡献", example: "", exampleTranslation: "" },
      { id: "u8-7", term: "dynamic", phonetic: "/daɪˈnæmɪk/", definition: "A force that stimulates change or progress within a system or process.", translation: "动态/动力", example: "", exampleTranslation: "" },
      { id: "u8-8", term: "essential", phonetic: "/ɪˈsenʃl/", definition: "Absolutely necessary; extremely important.", translation: "基本的/必要的", example: "", exampleTranslation: "" },
      { id: "u8-9", term: "foundation", phonetic: "/faʊnˈdeɪʃn/", definition: "An underlying basis or principle.", translation: "基础", example: "", exampleTranslation: "" },
      { id: "u8-10", term: "gratitude", phonetic: "/ˈɡrætɪtjuːd/", definition: "The quality of being thankful.", translation: "感激", example: "", exampleTranslation: "" },
      { id: "u8-11", term: "innovative", phonetic: "/ˈɪnəvətɪv/", definition: "Featuring new methods; advanced and original.", translation: "创新的", example: "", exampleTranslation: "" },
      { id: "u8-12", term: "milestone", phonetic: "/ˈmaɪlstəʊn/", definition: "A significant stage or event in the development of something.", translation: "里程碑", example: "", exampleTranslation: "" },
      { id: "u8-13", term: "momentum", phonetic: "/məˈmentəm/", definition: "The impetus gained by a moving object.", translation: "势头/动力", example: "", exampleTranslation: "" },
      { id: "u8-14", term: "partner", phonetic: "/ˈpɑːtnə(r)/", definition: "A person who takes part in an undertaking with another or others.", translation: "搭档/合伙人", example: "", exampleTranslation: "" },
      { id: "u8-15", term: "potential", phonetic: "/pəˈtenʃl/", definition: "Latent qualities or abilities that may be developed and lead to future success or usefulness.", translation: "潜力", example: "", exampleTranslation: "" },
      { id: "u8-16", term: "recognition", phonetic: "/ˌrekəɡˈnɪʃn/", definition: "Acknowledgment of something's existence, validity, or legality.", translation: "认可", example: "", exampleTranslation: "" },
      { id: "u8-17", term: "reward", phonetic: "/rɪˈwɔːd/", definition: "A thing given in recognition of one's service, effort, or achievement.", translation: "奖励", example: "", exampleTranslation: "" },
      { id: "u8-18", term: "stability", phonetic: "/stəˈbɪləti/", definition: "The state of being stable.", translation: "稳定性", example: "", exampleTranslation: "" },
      { id: "u8-19", term: "success", phonetic: "/səkˈses/", definition: "The accomplishment of an aim or purpose.", translation: "成功", example: "", exampleTranslation: "" },
      { id: "u8-20", term: "vision", phonetic: "/ˈvɪʒn/", definition: "The ability to think about or plan the future with imagination or wisdom.", translation: "愿景", example: "", exampleTranslation: "" }
    ],
    stories: [
      {
        id: "8-s1",
        title: "Launch Day",
        format: "narrative",
        isUnlocked: false,
        isRead: false,
        content: `The screen showed 1,000,000 active users. The launch was a massive success.

The office was cheering. Champagne corks popped. But Elias and Nolan stood on the balcony, away from the noise.

"We did it," Nolan said, looking at the city lights.

"You did it," Elias corrected. "I just paid for the electricity."

Nolan laughed. A real laugh. "You provided the stability. Without you, I would have burned out in Unit 2."

Elias turned to him. The dynamic between them had shifted. They were equals now. Partners.

"You have potential, Nolan. You are essential to this company."

"And to you?" Nolan asked, bold for once.

Elias smiled. "That is... implied." He clinked his glass against Nolan's. "To our shared vision."

"To synergy," Nolan replied.`
      },
      {
        id: "8-s2",
        title: "Email: Bonus",
        format: "email",
        isUnlocked: false,
        isRead: false,
        content: `From: Elias Vance
To: Nolan K.
Subject: Performance Reward

Nolan,

I have transferred your bonus. It is substantial. Buy yourself some better hoodies.

Also, take tomorrow off. 

I booked a table at 'Le Zenith' for Saturday. 8 PM. 
Do not be late. And yes, it is a date. 
Or a "strategic meeting about our future." Call it what you want.

Elias`
      },
      {
        id: "8-s3",
        title: "Nolan's Reply",
        format: "chat",
        isUnlocked: false,
        isRead: false,
        content: `Nolan: I see the transfer. 
Elias: Good.
Nolan: 'Le Zenith'? That place has a 6-month waitlist.
Elias: I have leverage.
Nolan: You're showing off.
Elias: It's working, isn't it?
Nolan: ...Maybe. See you at 8.
Elias: Wear the black suit.
Nolan: Bossy.`
      }
    ]
  },

  // PLACEHOLDER UNITS 9-15
  createPlaceholderUnit(9, "Unit 9: The Merger", "A larger company wants to buy them out. Elias considers selling. Nolan feels betrayed."),
  createPlaceholderUnit(10, "Unit 10: The Scandal", "Fake news hits the press. They have to manage the PR crisis together."),
  createPlaceholderUnit(11, "Unit 11: The Upgrade", "Nolan gets a job offer from Silicon Valley. The long-distance question arises."),
  createPlaceholderUnit(12, "Unit 12: The Burnout", "Success brings pressure. Elias struggles with mental health, Nolan steps up."),
  createPlaceholderUnit(13, "Unit 13: The Holiday", "Christmas break. Elias meets Nolan's chaotic family."),
  createPlaceholderUnit(14, "Unit 14: The Proposal", "Not marriage (yet), but a new business venture. Starting over from scratch?"),
  createPlaceholderUnit(15, "Unit 15: The Constant", "Years later. They are the only constants in each other's lives.")
];
