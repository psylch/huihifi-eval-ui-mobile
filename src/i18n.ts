// UI language for the mobile WebView.
//
// The partner App appends `lang=zh-CN` or `lang=en-US` to the page URL.
// Missing or unrecognized values fall back to Chinese, so existing App
// builds keep the original copy. The language is fixed for one page load.
//
// Score data from huihifi-eval-api stays keyed by its Chinese names
// (`scores` sheet keys and `ScoreItem.name`). Those keys are matched across
// pairs, so they are only translated at render time — never rewritten.

export type Locale = 'zh-CN' | 'en-US';

export function resolveLocale(raw: string | null | undefined): Locale {
  return raw && /^en\b/i.test(raw.trim()) ? 'en-US' : 'zh-CN';
}

function readUrlLocale(): Locale {
  if (typeof window === 'undefined') return 'zh-CN';
  try {
    return resolveLocale(new URLSearchParams(window.location.search).get('lang'));
  } catch {
    return 'zh-CN';
  }
}

export const LOCALE: Locale = readUrlLocale();
export const IS_EN = LOCALE === 'en-US';

const zh = {
  pageTitle: 'HuiHiFi 听感数据',
  loading: '加载中...',
  retry: '重试',
  emptyCategory: '该产品暂无此类别数据',
  missingParamTitle: '参数缺失',
  missingParamSubtitle: 'URL 中缺少 product_id 参数',
  notFoundTitle: '产品不存在',
  notFoundSubtitle: '无法找到该产品的数据',
  networkTitle: '加载失败',
  networkSubtitle: '请检查网络后重试',
};

type Messages = typeof zh;

const en: Messages = {
  pageTitle: 'HuiHiFi Sound Profile',
  loading: 'Loading...',
  retry: 'Retry',
  emptyCategory: 'No data in this category for this product',
  missingParamTitle: 'Missing parameter',
  missingParamSubtitle: 'The URL has no product ID',
  notFoundTitle: 'Product not found',
  notFoundSubtitle: 'No data is available for this product',
  networkTitle: 'Failed to load',
  networkSubtitle: 'Check your connection and try again',
};

export const t: Messages = IS_EN ? en : zh;

// ---- Data labels -------------------------------------------------------

// Sub-tab ids → English label (Chinese labels live in constants.ts).
export const SUB_TAB_LABELS_EN: Record<string, string> = {
  frequency: 'Frequency',
  vocal: 'Vocals',
  percussion: 'Percussion',
  guitar: 'Guitar',
  strings: 'Strings',
  bass: 'Bass',
  woodwind: 'Woodwinds',
  brass: 'Brass',
  keyboard: 'Keys',
  ethnic: 'Ethnic',
  gaming: 'Gaming',
};

// Zone keys → short English label. Zone segments are narrow (a mild zone
// is ~6% of the axis, about 20px on a phone), so each label is an
// abbreviation that wraps onto two lines like the Chinese `轻度(低)`.
// Scale reads mild < moderate < severe < extreme.
export const ZONE_LABELS_EN: Record<string, string> = {
  excessive_low: 'Extreme low',
  severe_low: 'Sev. low',
  obvious_low: 'Mod. low',
  mild_low: 'Mild low',
  neutral: 'Neutral',
  mild_high: 'Mild high',
  obvious_high: 'Mod. high',
  severe_high: 'Sev. high',
  excessive_high: 'Extreme high',
};

// Instrument prefix of `ScoreItem.name` (`<instrument>_<description>`).
// An empty string means "omit the prefix" (the frequency sheet).
const INSTRUMENTS_EN: Record<string, string> = {
  频段: '',
  男声: 'Male vocals',
  女声: 'Female vocals',
  原声吉他: 'Acoustic guitar',
  清音电吉他: 'Clean electric guitar',
  失真电吉他: 'Distorted electric guitar',
  小提琴: 'Violin',
  中提琴: 'Viola',
  大提琴: 'Cello',
  '低音提琴/贝斯': 'Double bass',
  底鼓: 'Kick drum',
  军鼓: 'Snare drum',
  通鼓: 'Toms',
  踩镲: 'Hi-hat',
  '铙镲/Overheads': 'Cymbals / overheads',
  电子鼓: 'Electronic drums',
  长笛: 'Flute',
  单簧管: 'Clarinet',
  双簧管: 'Oboe',
  巴松管: 'Bassoon',
  萨克斯: 'Saxophone',
  古筝: 'Guzheng',
  唢呐: 'Suona',
  电贝斯: 'Electric bass',
  小号: 'Trumpet',
  长号: 'Trombone',
  法国号: 'French horn',
  大号: 'Tuba',
  钢琴: 'Piano',
  '脚步声-常规': 'Footsteps (regular)',
  '脚步声-特殊材质（水、金属、木板）': 'Footsteps (water, metal, wood)',
  手枪: 'Pistol',
  突击步枪: 'Assault rifle',
  狙击枪: 'Sniper rifle',
  '冲锋枪/机枪': 'SMG / machine gun',
  汽车引擎: 'Car engine',
  摩托车引擎: 'Motorcycle engine',
  '载具摩擦声 (轮胎、刹车)': 'Vehicle friction (tires, brakes)',
};

// Description part of `ScoreItem.name`. Covers every name in the bundled
// score workbooks and the live /api/indicators list as of 2026-11-14.
const DESCRIPTIONS_EN: Record<string, string> = {
  // Frequency bands
  超低频: 'Sub-bass',
  低频: 'Bass',
  中低频: 'Low mids',
  中频: 'Mids',
  中高频: 'Upper mids',
  高频: 'Treble',
  超高频: 'Air / upper treble',
  // Vocals
  '温暖感与身体感 (过多会闷)': 'Warmth & body (too much sounds muffled)',
  '"喉音"与"鼻音"区域': 'Throaty & nasal region',
  '临场感与清晰度 (让人声突出)': 'Presence & clarity (brings vocals forward)',
  '齿音区 (s, sh音)': 'Sibilance (s, sh sounds)',
  空气感与气息声: 'Air & breath',
  明亮度与力量感: 'Brightness & power',
  '临场感与清晰度 (关键)': 'Presence & clarity (key)',
  '齿音区 (重点处理)': 'Sibilance (needs attention)',
  '空气感与光泽度 (比男声更重要)': 'Air & sheen (matters more than for male vocals)',
  // Guitars
  '箱体共鸣/丰满度 (过多会浑浊)': 'Body resonance & fullness (too much gets muddy)',
  '"咬字"感/鼻音 (Honky)': 'Bite / nasal (honky)',
  '琴弦的拨弦细节与清晰度 (Presence)': 'Pick detail & clarity (presence)',
  指尖触弦的细节与空气感: 'Fingertip detail & air',
  温暖度与身体感: 'Warmth & body',
  '拨弦的"嘎吱"声 (Crunch)': 'Pick crunch',
  临场感与清晰度: 'Presence & clarity',
  '浑浊与不清区域 (衰减可增加清晰度)': 'Muddy region (cutting adds clarity)',
  '粗糙感 (Grittiness)': 'Grittiness',
  '穿透力与边缘感 (Cut)': 'Cut & edge',
  // Strings
  '鼻音感 (Honky)': 'Nasal (honky)',
  临场感与表现力: 'Presence & expression',
  '"松香味"、光泽度与细节': 'Rosin, sheen & detail',
  可能产生浑浊感的区域: 'Potentially muddy region',
  浑浊感的区域: 'Muddy region',
  中高频表现力: 'Upper-mid expression',
  弓弦摩擦的细节: 'Bow friction detail',
  '温暖感与身体感 (过多会轰鸣)': 'Warmth & body (too much booms)',
  '浑浊感区域 (可适当衰减)': 'Muddy region (can be cut)',
  琴弓的力度与表现力: 'Bow strength & expression',
  丰满度与实体感: 'Fullness & solidity',
  影响音符清晰度: 'Note definition',
  // Percussion
  '饱满度与重量感 (Body)': 'Fullness & weight (body)',
  '轰鸣感 (Boom，过多会浑浊)': 'Boom (too much gets muddy)',
  '鼓槌敲击的"点击声" (Attack)': 'Beater click (attack)',
  '盒音/浑浊感 (Boxiness)': 'Boxiness',
  '敲击感 (Crack)': 'Crack',
  '响弦声 (Snappy，军鼓的嘶嘶声)': 'Snare wires (snappy sizzle)',
  敲击的Attack声: 'Stick attack',
  鼓皮的明亮感: 'Drumhead brightness',
  '"嘶嘶"声与闪烁感 (Sizzle/Shimmer)': 'Sizzle & shimmer',
  空气感与延伸感: 'Air & extension',
  亮度与能量: 'Brightness & energy',
  '空间感与空气感 (记录整个鼓组)': 'Space & air (whole kit)',
  '军鼓/鼓机的冲击力 (Punch)': 'Snare / drum machine punch',
  '镲片与高频细节的清晰度 (避免刺耳)': 'Cymbal & treble clarity (avoid harshness)',
  // Woodwinds
  明亮度: 'Brightness',
  吹奏的气流感与按键声: 'Breath & key noise',
  高音区的层次与色彩: 'Upper-register layering & color',
  明亮度与表现力: 'Brightness & expression',
  吹奏细节与按键声: 'Playing detail & key noise',
  '哀鸣感 (Plaintive quality)': 'Plaintive quality',
  明亮度与穿透力: 'Brightness & projection',
  温暖感与身体感: 'Warmth & body',
  鼻音与簧片声: 'Nasal tone & reed',
  '低鸣声 (Honky，次中音/上低音萨克斯明显)': 'Honk (noticeable on tenor/baritone sax)',
  '明亮度与咆哮感 (Growl)': 'Brightness & growl',
  '躁响声 (Buzzy，金属感)': 'Buzz (metallic)',
  簧片杂音与细节: 'Reed noise & detail',
  // Ethnic
  主体音色与鼻音: 'Core tone & nasality',
  琴弦的拨弦质感与清晰度: 'Plucked-string texture & clarity',
  '琴弦的高频泛音与"珠玉"般的光泽感，16kHz-20kHz尤为关键':
    'High overtones & pearly sheen (16–20 kHz is key)',
  '琴弦的高频泛音与"珠玉"般的光泽感': 'High overtones & pearly sheen',
  '核心的"高亢"、尖锐与穿透力': 'Soaring, sharp, piercing core',
  '金属声与嘈杂感 (需要控制)': 'Metallic noise (keep in check)',
  // Bass
  '丰满度与身体感 (Body)': 'Fullness & body',
  '第一泛音，影响音符清晰度与力度': 'First harmonic (note definition & punch)',
  '拨弦的拍击感 (Slap)': 'Slap',
  '琴弦的金属声与指弹噪音 (Definition)': 'String zing & finger noise (definition)',
  // Brass
  '尖锐感 (Bite)': 'Bite',
  '金属的亮度与辉煌感 (Brilliance)': 'Metallic brilliance',
  '可能产生"号角"般的浑浊感': 'Potential horn-like muddiness',
  浑浊感: 'Muddiness',
  力度与边缘感: 'Power & edge',
  亮度与金属感: 'Brightness & metallic tone',
  '可能产生"闷塞"感': 'Potential muffled tone',
  闷塞感: 'Muffled tone',
  开放与辉煌感: 'Openness & brilliance',
  '丰满度与身体感 (控制浑浊)': 'Fullness & body (keep mud in check)',
  // Keyboard
  '轰鸣感/浑浊感 (可适当衰减)': 'Boom / mud (can be cut)',
  '"塑料感"区域 (可适当衰减)': 'Plasticky region (can be cut)',
  '明亮度、攻击性与临场感': 'Brightness, attack & presence',
  琴槌噪音与空气感: 'Hammer noise & air',
  // Gaming
  重量感与穿透力: 'Weight & penetration',
  '清晰度与定位感 (土地)': 'Clarity & positioning (dirt)',
  '清晰度与定位感 (砖地)': 'Clarity & positioning (brick)',
  '清晰度与定位感 (金属地表)': 'Clarity & positioning (metal)',
  枪声的尖锐度与音色: 'Gunshot sharpness & timbre',
  低频震撼感: 'Low-end impact',
  清晰度与定位感: 'Clarity & positioning',
  枪声音色识别: 'Gunshot identification',
  '噪声 (越多越影响方位)': 'Noise (more hurts direction cues)',
  '清晰度与定位感 (判断载具转向、刹车或打滑状态)':
    'Clarity & positioning (turning, braking, skidding)',
};

/**
 * Display label for a `ScoreItem.name`. Chinese UI keeps the raw name.
 * English UI translates `<instrument>_<description>`; if either part is
 * unknown the original name is shown so new data never renders blank.
 */
export function dimensionLabel(name: string): string {
  if (!IS_EN) return name;
  return translateDimensionName(name) ?? name;
}

export function translateDimensionName(name: string): string | null {
  const sep = name.indexOf('_');
  const instrument = sep >= 0 ? name.slice(0, sep) : '';
  const description = sep >= 0 ? name.slice(sep + 1) : name;
  const desc = DESCRIPTIONS_EN[description];
  if (desc === undefined) return null;
  if (!instrument) return desc;
  const inst = INSTRUMENTS_EN[instrument];
  if (inst === undefined) return null;
  return inst ? `${inst} · ${desc}` : desc;
}
