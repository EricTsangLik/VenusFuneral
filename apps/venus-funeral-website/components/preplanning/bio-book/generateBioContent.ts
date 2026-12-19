import { BioForm, BioMinimumInput, EMPTY_BIO_FORM } from './types'

export type { BioMinimumInput }

type SectionKey = Exclude<
  keyof BioForm,
  'fullName' | 'years' | 'opening' | 'closing'
>

type StoryContext = {
  name: string
  years: string
  place: string
  notes: string
  sentences: string[]
  unused: string[]
  buckets: Record<SectionKey, string[]>
}

const FAMILY_KEYS = [
  '配偶',
  '太太',
  '妻子',
  '老婆',
  '丈夫',
  '老公',
  '先生',
  '夫人',
  '子女',
  '兒子',
  '女兒',
  '仔女',
  '孩子',
  '孫',
  '父親',
  '母親',
  '阿爸',
  '阿媽',
  '兄',
  '弟',
  '姊',
  '妹',
  '家人',
  '家庭',
  '結婚',
  '成家',
  '娶',
  '嫁',
  '育有',
]

const CAREER_KEYS = [
  '學業',
  '求學',
  '畢業',
  '學校',
  '大學',
  '中學',
  '小學',
  '工作',
  '職業',
  '任職',
  '從事',
  '打工',
  '做嘢',
  '做了',
  '生意',
  '開店',
  '小店',
  '公司',
  '退休',
  '教師',
  '老師',
  '司機',
  '護士',
  '工程',
  '公務員',
  '裁縫',
  '廚師',
  '店員',
]

const MILESTONE_KEYS = [
  '來港',
  '移民',
  '遷',
  '回鄉',
  '戰爭',
  '逃難',
  '出生',
  '生於',
  '長大',
  '長於',
  '成家',
  '結婚',
  '退休',
  '轉行',
  '年代',
]

const CHARACTER_KEYS = [
  '為人',
  '性格',
  '信仰',
  '信佛',
  '佛教',
  '基督',
  '天主',
  '善良',
  '勤',
  '節儉',
  '老實',
  '溫和',
  '真誠',
  '重情',
  '孝',
  '信念',
  '待人',
]

const MESSAGE_KEYS = [
  '想對',
  '叮嚀',
  '謝謝',
  '多謝',
  '感謝',
  '記住',
  '互相',
  '照顧',
  '平安',
  '希望家人',
  '願家人',
]

const WISH_KEYS = [
  '儀式',
  '火化',
  '土葬',
  '安葬',
  '喪禮',
  '後事',
  '靈堂',
  '骨灰',
  '簡單',
  '從簡',
  '不欲',
  '鋪張',
  '紀念',
  '海葬',
  '綠色殯葬',
]

const SECTION_KEYS: Record<SectionKey, string[]> = {
  birthPlace: ['生於', '出生', '籍貫', '原籍', '長於', '來港'],
  family: FAMILY_KEYS,
  career: CAREER_KEYS,
  milestones: MILESTONE_KEYS,
  character: CHARACTER_KEYS,
  message: MESSAGE_KEYS,
  wishes: WISH_KEYS,
}

const clean = (value: string) => value.replace(/\s+/g, ' ').trim()

const ensureStop = (value: string) => {
  const text = clean(value).replace(/[。．.]+$/, '')
  return text ? `${text}。` : ''
}

const splitSentences = (text: string) =>
  text
    .split(/[\n。！？!?；;]+/)
    .map((part) => clean(part))
    .filter(Boolean)

const containsAny = (text: string, keys: string[]) =>
  keys.some((key) => text.includes(key))

const paras = (...blocks: Array<string | false | undefined>) =>
  blocks
    .filter((block): block is string => Boolean(block && clean(block)))
    .map((block) => clean(block))
    .join('\n\n')

const quoteFacts = (facts: string[]) =>
  facts
    .map((fact) => fact.replace(/[。．.]+$/, ''))
    .filter(Boolean)
    .map((fact) => `「${fact}。」`)
    .join('')

const narrateFacts = (facts: string[]) =>
  facts
    .map((fact) => fact.replace(/[。．.]+$/, ''))
    .filter(Boolean)
    .join('。其後，')
    .concat(facts.length ? '。' : '')

const yearsPhrase = (years: string) =>
  years ? `年月記作${years.replace(/\s+/g, '')}` : '年月尚待家人補上'

const placePhrase = (place: string, name: string) =>
  place ? `${name}的根，落在${place}` : `${name}的出生地與成長之地，仍可由家人按記憶補上`

const extractYears = (notes: string, existing: string) => {
  if (clean(existing)) {
    return clean(existing)
  }

  const range = notes.match(
    /((?:19|20)\d{2})\s*年?\s*[—\-–至到]\s*((?:19|20)\d{2})?\s*年?/
  )
  if (range) {
    return range[2] ? `${range[1]}年 — ${range[2]}年` : `${range[1]}年 —`
  }

  const birth = notes.match(/(?:生於|出生於)?\s*((?:19|20)\d{2})\s*年/)
  if (birth) {
    return `${birth[1]}年 —`
  }

  return ''
}

const extractBirthPlace = (notes: string, existing: string) => {
  if (clean(existing)) {
    return clean(existing)
  }

  const birth = notes.match(
    /(?:生於|出生於|籍貫(?:為|是)?|原籍(?:為|是)?)\s*([^\s，。；、,]{2,18})/
  )
  const grew = notes.match(/長於\s*([^\s，。；、,]{2,18})/)
  const parts = [birth ? birth[1] : '', grew ? `長於${grew[1]}` : ''].filter(
    Boolean
  )

  return parts.join('，')
}

const classifySentences = (sentences: string[]) => {
  const buckets: Record<SectionKey, string[]> = {
    birthPlace: [],
    family: [],
    career: [],
    milestones: [],
    character: [],
    message: [],
    wishes: [],
  }
  const unused: string[] = []

  sentences.forEach((sentence) => {
    const matched = (Object.keys(SECTION_KEYS) as SectionKey[]).filter((key) =>
      containsAny(sentence, SECTION_KEYS[key])
    )
    if (matched.length) {
      matched.forEach((key) => {
        if (
          key === 'family' &&
          containsAny(sentence, ['想對', '叮嚀', '希望家人', '願家人'])
        ) {
          return
        }
        buckets[key].push(sentence)
      })
      return
    }
    unused.push(sentence)
  })

  return { buckets, unused }
}

const expandBirthPlace = (ctx: StoryContext) => {
  if (ctx.place) {
    return ctx.place
  }
  if (ctx.buckets.birthPlace.length) {
    return ctx.buckets.birthPlace.join('，')
  }
  return `${ctx.name}的出生地與籍貫，可於審閱時補上。`
}

const expandOpening = (ctx: StoryContext) =>
  paras(
    `這不是一份倉促寫成的訃聞，而是一部留給家人慢慢讀的一生記事。${ctx.name}的故事，原本散落在飯桌、舊照片與未說完的叮嚀裡。如今把記得的要點寫下，再編成可以從頭讀到尾的篇章，是希望後來的人不必只靠片段去拼湊一個親人。`,
    `${placePhrase(ctx.place, ctx.name)}。${yearsPhrase(
      ctx.years
    )}。以下文字，都以本人或家人留下的記述為底：${ensureStop(ctx.notes)}凡記述未寫明的人名、年份與細節，此冊都不擅自增添，只把已有的事實鋪成可以閱讀的故事。`,
    `讀這部記事的人，多半是子女、配偶、兄弟姊妹，或更晚一輩的孩子。你們或許記得${ctx.name}的聲音，或許只聽過長輩轉述。無論親疏，都請把這裡當作一條回家的路：先讀來處，再讀成家與工作，然後讀性情，最後讀那些想留下的話。`,
    `若讀到某一頁覺得太短，那通常是因為當時只寫下了一句。句子短，不代表那一段日子輕。家人若還記得當時的天氣、屋子、誰坐在旁邊，可在審閱時補上，讓這部給親人讀的故事更近、更真。`
  )

const expandFamily = (ctx: StoryContext) => {
  const facts = ctx.buckets.family
  return paras(
    `一部給家人讀的故事，總要先回到家。對${ctx.name}來說，家不是生平後面的附錄，而是許多決定之所以成立的原因。有人為了家人出門謀生，有人把最好的耐性留在飯桌，也有人把未說出口的愛，藏進日常的照料裡。`,
    facts.length
      ? `關於這個家，現存的記述這樣寫：${quoteFacts(
          facts
        )}這些句子或許不多，卻已經指出故事的主角身邊有誰、牽掛落在何處。後來的人讀到這裡，可以把名字讀出聲，也可以在心裡補上那些沒被寫下的稱呼。`
      : `${ctx.name}重視家人。現有要點尚未把配偶、子女或長輩的名字寫全。即便如此，家仍是這部記事不能跳過的一章。請家人在審閱時補上稱謂與相處片段，讓後來的孩子知道，${ctx.name}並不是獨自走完一生。`,
    facts.length
      ? `若把這些事實放回日子裡，畫面往往很具體：有人下班回家，有人留一盞燈，有人把省下來的錢先顧孩子。${narrateFacts(
          facts
        )}此冊不替家人編造對話，只把已知的關係寫清楚，好讓追思時不至於只剩一個空泛的「很愛家庭」。`
      : `家的故事，常常藏在很小的事情裡：一碗湯、一次接送、一句叮嚀。這些若還有人記得，請寫進此章。沒有這些細節，後人只能讀到「有家人」，卻讀不到${ctx.name}如何在家中成為一個可親的人。`,
    `讀到這裡，家人不妨停一停。誰曾被${ctx.name}照顧，誰又曾照顧${ctx.name}，都可以成為這一章的下文。一部給親人讀的記事，最怕只剩履歷；把家寫厚，後來的人才讀得見溫度。`
  )
}

const expandCareer = (ctx: StoryContext) => {
  const facts = ctx.buckets.career
  return paras(
    `人的一生，有很長一段時間是在工作裡度過的。清晨出門、傍晚回家、手上的繭、袋裡的鎖匙，這些重複的日子，往往比任何頭銜更能說明一個人如何養活自己，也養活家人。寫${ctx.name}的事業，不是為了誇耀，而是為了讓後人知道那些年是怎樣過來的。`,
    facts.length
      ? `現存記述裡，與求學或工作有關的句子是：${quoteFacts(
          facts
        )}請按原意理解這些話。若只寫了職業，沒有寫年份，此冊也不補造任職起訖；家人若記得入行、轉工或退休的時間，可在審閱時加上。`
      : `現有要點尚未細寫${ctx.name}的學業與職業。即便如此，工作仍是一生記事裡不可缺的一章。後來的人需要知道，這個人曾經怎樣度過白天，又怎樣把白天的辛勞換成家中的一餐一宿。`,
    facts.length
      ? `把工作寫成故事，並不是把每一天都寫成傳奇。更多時候，它只是準時出門、把事情做完、把責任扛住。${narrateFacts(
          facts
        )}對家人而言，這些句子背後是缺席的晚飯、加班後的疲倦，以及把收入交回家裡的那雙手。`
      : `若家人還記得${ctx.name}做過什麼、讀過什麼書、在哪一間店或公司待過，請補進這一章。沒有這些，故事會只剩性格，卻讀不到一個人如何在世上立足。`,
    `讀這一章的晚輩，或許已經不再做同樣的工作。沒有關係。重要的是明白：${ctx.name}曾經用自己的方式承擔生活。這份承擔，本身就是留給家人的一部分遺產。`
  )
}

const expandMilestones = (ctx: StoryContext) => {
  const facts = ctx.buckets.milestones.length
    ? ctx.buckets.milestones
    : ctx.buckets.birthPlace.length
    ? ctx.buckets.birthPlace
    : ctx.unused
  return paras(
    `若把一生讀成一部記事，總有幾處轉折，像章與章之間的換頁。出生、離鄉、成家、轉工、病中、退休，不一定每一項都轟烈，卻足以改變後來的日子。寫${ctx.name}的經歷，是為了讓家人看見時間如何在一個人身上走過。`,
    `${placePhrase(ctx.place, ctx.name)}。${yearsPhrase(
      ctx.years
    )}。故事的開頭往往很安靜：一個人在某個地方出生，在某個地方長大，然後把後來的歲月帶到另一張飯桌前。`,
    facts.length
      ? `與這些轉折有關的記述如下：${quoteFacts(
          facts
        )}此冊按這些句子往下寫，不另添未經說明的遷徙或事件。若某一句只得半截，家人可在審閱時把前後補齊。`
      : `現有要點把一生濃縮成這樣：${ensureStop(
          ctx.notes
        )}即使句子不多，也已經足夠成為經歷一章的底稿。請家人按時間順序，把記得的轉折補在旁邊。`,
    `有些經歷，當事人當時未必覺得值得一提，多年後卻成了家人最想聽的故事。逃難或安穩、離鄉或歸家、第一次領薪或最後一次上班，都可以寫。沒有寫下的，不代表沒有發生；只是這部給親人讀的記事，先忠實於已經交出的句子。`,
    `讀到這裡，不妨把${ctx.name}的一生想成一條路。路上有同行的人，有停下來的站，也有不得不轉彎的時候。下一章要寫的，是走在這條路上的那個人，究竟以什麼性情待人。`
  )
}

const expandCharacter = (ctx: StoryContext) => {
  const facts = ctx.buckets.character
  return paras(
    `家人記得一個人，最後往往不是記得職銜，而是記得這個人進門時的神情、生氣時的樣子、對孩子說話的語氣。性格與信念，是這部記事裡最靠近日常的一章。寫${ctx.name}，是為了讓後來的人仍能認出這個人。`,
    facts.length
      ? `關於性情，現存記述這樣說：${quoteFacts(
          facts
        )}這些詞看來平常，放進一生裡卻不平常。節儉、老實、溫和、重情，每一個字都曾經在具體的日子裡出現過，而不只是墓誌上的形容。`
      : `現有要點尚未用明確的詞語形容${ctx.name}的性格。此章先留下位置。家人若記得這個人如何待客、如何管教、如何在難處裡撐住，請用自己的句子補上，不必追求漂亮。`,
    facts.length
      ? `若把這些性情放回家人身邊，故事會變得可讀：一個節儉的人，可能把新衣留給孩子；一個老實的人，可能不擅言辭，卻把答應的事做完。${narrateFacts(
          facts
        )}此冊不把性格寫成傳奇，只讓後人讀得出${ctx.name}待人的方式。`
      : `${ctx.name}待人接物的方式，往往只有朝夕相處的人最清楚。請把那些只有家人才懂的細節寫下來。一部給親人讀的故事，最動人的常常不是大事，而是一個人反覆出現的脾氣與好心。`,
    `信念也不一定要寫成宗教條文。有人信勤力，有人信家庭，有人在晚年才把信仰說出口。只要是${ctx.name}真正依循的，都值得留下。後來的人讀到這裡，會知道這個人不只活過，而且曾經按某種方式選擇怎樣活。`
  )
}

const expandMessage = (ctx: StoryContext) => {
  const facts = ctx.buckets.message
  return paras(
    `讀到這一章，請放慢。前面寫的是一生，這裡寫的是留下來的聲音。家人最怕的，往往不是不知道日期，而是來不及聽完一句本來想說的話。所以這部記事把「致家人」單獨成章，讓後來的人可以反覆讀。`,
    facts.length
      ? `${ctx.name}想留下的話，現存記述是：${quoteFacts(
          facts
        )}請盡量按原意保存。潤飾可以，改寫心意則不必。若原句很短，短也無妨；真正要緊的話，常常只有一句。`
      : `現有要點尚未寫下${ctx.name}想對家人說的原話。此章先以最平常、也最不容易錯的心意作底：願家人平安，互相扶持。若本人或家屬還記得真正想留下的句子，請在審閱時換上原話。`,
    facts.length
      ? `把這句話讀給在場的人聽，意思會比寫在紙上更清楚。它可能是叮嚀，可能是道謝，也可能只是希望大家不要為了小事爭執。${narrateFacts(
          facts
        )}後來的孩子若有一天讀到這裡，至少知道長輩曾經把心意向家裡交託。`
      : `即使暫時沒有原話，這一章仍應存在。家人可以圍坐，把各自記得的叮嚀寫下來，再選一句最像${ctx.name}會說的，放進此冊。沒有這一句，整部故事會停在生平，卻到不了人心。`,
    `這部給親人讀的記事，最後不是要人悲傷，而是要人記得。記得一個人怎樣活，也記得這個人希望家怎樣繼續活。下一章所寫的後事意願，同樣是為了讓留下的人少一點猜測。`
  )
}

const expandWishes = (ctx: StoryContext) => {
  const facts = ctx.buckets.wishes
  return paras(
    `一部給家人讀的一生記事，若只寫過去，不寫交代，讀完之後仍會留下許多空白。後事意願不是為了渲染離別，而是為了讓留下的人知道：哪些事可以從簡，哪些心意必須尊重。寫下這些，是把決定留在清明的時候。`,
    facts.length
      ? `${ctx.name}對後事的表示，現存記述如下：${quoteFacts(
          facts
        )}請家人按原意理解。儀式、安葬與紀念的最終安排，仍須由本人或家屬確認；此冊只負責把已經說出的意願保存下來。`
      : `現有要點尚未詳列${ctx.name}的後事意願。此章先寫明限度：儀式、安葬或紀念方式，宜由本人或家屬按心意補上。沒有寫下的偏好，此冊不代為推定，以免家人日後各執一詞。`,
    facts.length
      ? `對留下的人來說，清楚的意願是一種體貼。它減少倉促，也減少爭執。${narrateFacts(
          facts
        )}若家人讀到這裡仍有疑問，應再當面核對，而不是在治喪的忙亂裡重新猜測。`
      : `若本人仍能表述，請把儀式偏好、是否從簡、希望怎樣被紀念，用自己的句子補進這一章。若由家屬代寫，也請註明哪些是聽過的原話，哪些是家人共同的理解。`,
    `讀完全書，不妨回到封面的名字。${ctx.name}的一生，已被寫成可以交給親人的故事。事實以記述為準，情感以家人的記憶為續。願後來的人讀完之後，不只知道一個人曾經存在，也知道這個人怎樣被家所記得。`
  )
}

const expandClosing = (ctx: StoryContext) =>
  paras(
    `全書至此，可以合上，也可以再讀一遍。第一遍讀事實，第二遍讀語氣，第三遍或許才讀得出${ctx.name}沒有寫盡的牽掛。這部記事本來就不是寫給外人評閱的，而是寫給家人在安靜的時候慢慢讀。`,
    `若有句子讀來不像本人，請改。若有事實讀來不準，請改正。若有一段日子家人記得更清楚，請補上。生成的文字只是把短短的要點鋪成篇章，真正使它成為家中故事的，仍是你們的確認。`,
    `願保存此冊的人，不必等到治喪那幾天才第一次讀到${ctx.name}的一生。願孩子們將來問起，家中仍有一部可以打開的記事。願這部給親人讀的故事，把一個人的來處、承擔、性情與叮嚀，留得比倉促的口述更久。`
  )

const keepOrGenerate = (existing: string, generated: string) =>
  clean(existing) ? existing.trim() : generated

export const generateBioContent = (
  input: BioMinimumInput,
  existing: Partial<BioForm> = {}
): BioForm => {
  const fullName = clean(input.fullName || existing.fullName || '')
  const notes = clean(input.notes)
  const sentences = splitSentences(notes)
  const { buckets, unused } = classifySentences(sentences)
  const years = extractYears(notes, input.years || existing.years || '')
  const place = extractBirthPlace(notes, existing.birthPlace || '')
  const ctx: StoryContext = {
    name: fullName,
    years,
    place,
    notes,
    sentences,
    unused,
    buckets,
  }

  const generated: BioForm = {
    ...EMPTY_BIO_FORM,
    fullName,
    years,
    birthPlace: expandBirthPlace(ctx),
    opening: expandOpening(ctx),
    family: expandFamily(ctx),
    career: expandCareer(ctx),
    milestones: expandMilestones(ctx),
    character: expandCharacter(ctx),
    message: expandMessage(ctx),
    wishes: expandWishes(ctx),
    closing: expandClosing(ctx),
  }

  return {
    fullName,
    years: keepOrGenerate(existing.years || input.years, generated.years),
    birthPlace: keepOrGenerate(existing.birthPlace || '', generated.birthPlace),
    opening: keepOrGenerate(existing.opening || '', generated.opening),
    family: keepOrGenerate(existing.family || '', generated.family),
    career: keepOrGenerate(existing.career || '', generated.career),
    milestones: keepOrGenerate(existing.milestones || '', generated.milestones),
    character: keepOrGenerate(existing.character || '', generated.character),
    message: keepOrGenerate(existing.message || '', generated.message),
    wishes: keepOrGenerate(existing.wishes || '', generated.wishes),
    closing: keepOrGenerate(existing.closing || '', generated.closing),
  }
}

export const hasMinimumBioInput = (input: BioMinimumInput) =>
  Boolean(clean(input.fullName) && clean(input.notes).length >= 8)
