import {DAILY_GROUPS} from './daily.mjs';
import {CORE_ROWS} from './core.mjs';

export const VERSION = 1;
export const LANGUAGE = 'en-US';
export const SOURCE = 'English Quest 原創教材';
export const CATEGORIES = DAILY_GROUPS.map(([id, name]) => ({id, name}));
const idFor = (prefix, number) => prefix + '-' + String(number).padStart(3, '0');
const list = (text, separator) => text.split('/').map(part => part.trim().split(separator));

export const DAILY = DAILY_GROUPS.flatMap(([category, , text]) =>
  text.trim().split('\n').map(row => {
    const [slot, en, zh, breakdown, usage, formal, informal] = row.split('|');
    const order = (Number(category) - 1) * 20 + Number(slot);
    return {
      id: idFor('DAILY', order), version: VERSION, language: LANGUAGE, source: SOURCE,
      category, order, level: Number(slot) > 10 ? 'A2' : 'A1',
      en, zh, formal, informal, chunks: list(breakdown, '='), usage,
    };
  })
);
export const DAILY_BY_ID = new Map(DAILY.map(item => [item.id, item]));

export const CORE = CORE_ROWS.map((row, index) => {
  const [number, frame, grammar, ipa, examples] = row.split('|');
  const base = DAILY_BY_ID.get(idFor('DAILY', Number(number)));
  return {
    ...base, id: idFor('CORE', index + 1), order: index + 1, dailyId: base.id,
    frame, grammar, ipa, examples: list(examples, '~'),
  };
});
export const CORE_BY_DAILY = new Map(CORE.map(item => [item.dailyId, item]));
export const BY_ID = new Map([...DAILY, ...CORE].map(item => [item.id, item]));

export const CONVERSATIONS = [
  ['restaurant', '餐廳點餐', '你和一位朋友到餐廳吃午餐。',
    ['Welcome! How many?', '先向服務生要兩人的位子。', 122],
    ['Here are the menus. What can I get you?', '你想點雞肉主餐。', 125],
    ['I hope you enjoyed your lunch. Anything else?', '你們準備離開。', 130]],
  ['cafe', '咖啡店', '你到咖啡店買飲料，準備帶走。',
    ['Hi there! What can I get you?', '先點一杯茶。', 121],
    ['Sure. Hot or iced?', '你想要冰的。', 137],
    ['To go? Got it. That’ll be four dollars.', '你身上沒有現金。', 144]],
  ['shop', '商店購物', '你在商店看到一件喜歡的外套。',
    ['Hi! Can I help you find anything?', '想試穿這件外套。', 143],
    ['Of course. How does it fit?', '詢問有沒有小一號。', 142],
    ['Here you are. This size should fit better.', '你決定買手上這件。', 146]],
  ['transit', '搭乘交通工具', '你在陌生城市搭公車。',
    ['Hi there. Where are you headed?', '確認這班車會不會去市中心。', 162],
    ['Yes, we go right through downtown.', '你想知道還有幾站。', 179],
    ['We’re at your stop now!', '下車前祝司機今天愉快。', 6]],
  ['hotel', '飯店入住', '你抵達預先訂房的旅館。',
    ['Good evening! How can I help you?', '告知櫃檯你要辦入住。', 182],
    ['Of course. What name is the room under?', '你用 Lin 的名字預訂。', 194],
    ['Here’s your key card. Is there anything else you’d like to know?', '你想明早在飯店吃早餐，先確認是否包含在房價。', 184]],
  ['friends', '朋友聊天', '你碰到一位好久不見的朋友。',
    ['Hey! It’s been a while. How are you?', '報個平安並道謝。', 3],
    ['Glad to hear it. Anything new with you?', '你最近迷上做菜。', 85],
    ['I have to head out, but it was good seeing you.', '提議改天再聊。', 292]],
  ['work', '商務交流', '你與同事在確認報告。',
    ['Where are we with the report?', '你正在處理報告。', 228],
    ['Thanks. I changed a few figures this morning.', '一起重新看過數字。', 235],
    ['Okay. I’ll be away from my computer for a bit.', '讓對方知道你會用郵件聯繫後續。', 237]],
  ['emergency', '緊急情況', '有人摔倒後需要協助。這是語言角色扮演。',
    ['Wait, what happened?', '有一個人剛摔倒。', 277],
    ['They’re not getting up. What should I do?', '請對方打電話叫救護車。', 265],
    ['I can call. Where exactly are we?', '用街名說明你們所在的路口。', 278]],
].map(([id, title, setup, ...turns]) => ({
  id, title, setup, turns: turns.map(([line, goal, daily], index) => ({
    line, goal, hint: index === 0, card: DAILY_BY_ID.get(idFor('DAILY', daily)),
  })),
}));

const CONTRACTIONS = new Map(Object.entries({
  "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is',
  "we're": 'we are', "they're": 'they are', "that's": 'that is', "what's": 'what is',
  "where's": 'where is', "when's": 'when is', "name's": 'name is', "there's": 'there is',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not',
  "aren't": 'are not', "can't": 'cannot', "couldn't": 'could not', "won't": 'will not',
  "i'll": 'i will', "we'll": 'we will', "let's": 'let us', "i've": 'i have',
  "we've": 'we have', "hadn't": 'had not', "wouldn't": 'would not',
}));
export function normalize(value) {
  return String(value).normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'")
    .replace(/\b[\w]+['’][a-z]+\b/g, (word, offset, text) => {
      if (word === "i'd") return /^\s+said\b/.test(text.slice(offset + word.length)) ? 'i had' : 'i would';
      return CONTRACTIONS.get(word) ?? word;
    })
    .replace(/[^\p{L}\p{N}\s']/gu, ' ').replace(/\bcan\s+not\b/g, 'cannot').trim().replace(/\s+/g, ' ');
}

export function matchesAnswer(input, choices) {
  const answer = normalize(input);
  return answer.length > 0 && choices.some(choice => choice && answer === normalize(choice));
}

export function listeningChoices(card) {
  const source = DAILY_BY_ID.get(card.dailyId) ?? card;
  const alternatives = DAILY.filter(item => item.category === source.category && item.zh !== source.zh);
  const options = [card, alternatives[(source.order + 3) % alternatives.length], alternatives[(source.order + 7) % alternatives.length]];
  const rotation = source.order % options.length;
  return [...options.slice(rotation), ...options.slice(0, rotation)];
}

export function searchDaily({query = '', category = '', level = '', onlySaved = false}, saved) {
  const parts = query.toLocaleLowerCase().trim().split(/\s+/u);
  return DAILY.filter(item => (!category || item.category === category) && (!level || item.level === level)
    && (!onlySaved || saved.includes(item.id))
    && parts.every(part => [item.en, item.zh, item.id, item.formal, item.informal].join(' ').toLocaleLowerCase().includes(part)));
}

export function wordTiles(text) {
  const list = text.replace(/[.,!?;:]/g, '').split(/\s+/).map((word, index) => ({word, index}));
  const zigzag = [...list.filter((_, i) => i % 2), ...list.filter((_, i) => i % 2 === 0)].reverse();
  return zigzag.every((item, index) => item.index === index) ? zigzag.reverse() : zigzag;
}
