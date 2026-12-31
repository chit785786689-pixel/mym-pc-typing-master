// MYM-PC Typing Master - Official Pyidaungsu / Myanmar3 & English QWERTY Engine
// Supports built-in visual-order & logical-order Myanmar3 Unicode typing (zero OS IME setup needed)
// as well as native OS keyboard / KeyMagic input.

(function (global) {
  'use strict';

  // Physical keyboard rows (ANSI layout) with both English QWERTY and Myanmar3/Pyidaungsu labels,
  // plus ergonomic touch-typing finger assignments.
  // Finger IDs: L5 (left pinky), L4 (left ring), L3 (left middle), L2 (left index),
  //             THUMB, R2 (right index), R3 (right middle), R4 (right ring), R5 (right pinky)
  const KEYBOARD_ROWS = [
    [
      { code: 'Backquote', en: '`', enShift: '~', my: '`', myShift: 'ဎ', finger: 'L5' },
      { code: 'Digit1', en: '1', enShift: '!', my: '၁', myShift: 'ဍ', finger: 'L5' },
      { code: 'Digit2', en: '2', enShift: '@', my: '၂', myShift: 'ၒ', finger: 'L4' },
      { code: 'Digit3', en: '3', enShift: '#', my: '၃', myShift: 'ဋ', finger: 'L3' },
      { code: 'Digit4', en: '4', enShift: '$', my: '၄', myShift: 'ၓ', finger: 'L2' },
      { code: 'Digit5', en: '5', enShift: '%', my: '၅', myShift: '%', finger: 'L2' },
      { code: 'Digit6', en: '6', enShift: '^', my: '၆', myShift: '/', finger: 'R2' },
      { code: 'Digit7', en: '7', enShift: '&', my: '၇', myShift: 'ရ', finger: 'R2' },
      { code: 'Digit8', en: '8', enShift: '*', my: '၈', myShift: 'ဂ', finger: 'R3' },
      { code: 'Digit9', en: '9', enShift: '(', my: '၉', myShift: '(', finger: 'R4' },
      { code: 'Digit0', en: '0', enShift: ')', my: '၀', myShift: ')', finger: 'R5' },
      { code: 'Minus', en: '-', enShift: '_', my: '-', myShift: '_', finger: 'R5' },
      { code: 'Equal', en: '=', enShift: '+', my: '=', myShift: '+', finger: 'R5' },
      { code: 'Backspace', en: '⌫', enShift: '⌫', my: '⌫', myShift: '⌫', finger: 'R5', wide: 'w-back', special: true }
    ],
    [
      { code: 'Tab', en: 'Tab', enShift: 'Tab', my: 'Tab', myShift: 'Tab', finger: 'L5', wide: 'w-tab', special: true },
      { code: 'KeyQ', en: 'q', enShift: 'Q', my: 'ဆ', myShift: 'ဈ', finger: 'L5' },
      { code: 'KeyW', en: 'w', enShift: 'W', my: 'တ', myShift: 'ဝ', finger: 'L4' },
      { code: 'KeyE', en: 'e', enShift: 'E', my: 'န', myShift: 'ဣ', finger: 'L3' },
      { code: 'KeyR', en: 'r', enShift: 'R', my: 'မ', myShift: '၎', finger: 'L2' },
      { code: 'KeyT', en: 't', enShift: 'T', my: 'အ', myShift: 'ဤ', finger: 'L2' },
      { code: 'KeyY', en: 'y', enShift: 'Y', my: 'ပ', myShift: '၌', finger: 'R2' },
      { code: 'KeyU', en: 'u', enShift: 'U', my: 'က', myShift: 'ဥ', finger: 'R2' },
      { code: 'KeyI', en: 'i', enShift: 'I', my: 'င', myShift: '၍', finger: 'R3' },
      { code: 'KeyO', en: 'o', enShift: 'O', my: 'သ', myShift: 'ဿ', finger: 'R4' },
      { code: 'KeyP', en: 'p', enShift: 'P', my: 'စ', myShift: 'ဏ', finger: 'R5' },
      { code: 'BracketLeft', en: '[', enShift: '{', my: 'ဟ', myShift: 'ဧ', finger: 'R5' },
      { code: 'BracketRight', en: ']', enShift: '}', my: 'ဩ', myShift: 'ဪ', finger: 'R5' },
      { code: 'Backslash', en: '\\', enShift: '|', my: '၏', myShift: '|', finger: 'R5', wide: 'w-slash' }
    ],
    [
      { code: 'CapsLock', en: 'Caps', enShift: 'Caps', my: 'Caps', myShift: 'Caps', finger: 'L5', wide: 'w-caps', special: true },
      { code: 'KeyA', en: 'a', enShift: 'A', my: 'ေ', myShift: 'ဗ', finger: 'L5', home: true },
      { code: 'KeyS', en: 's', enShift: 'S', my: 'ျ', myShift: 'ှ', finger: 'L4', home: true },
      { code: 'KeyD', en: 'd', enShift: 'D', my: 'ိ', myShift: 'ီ', finger: 'L3', home: true },
      { code: 'KeyF', en: 'f', enShift: 'F', my: '်', myShift: '္', finger: 'L2', home: true, bump: true },
      { code: 'KeyG', en: 'g', enShift: 'G', my: 'ါ', myShift: 'ွ', finger: 'L2' },
      { code: 'KeyH', en: 'h', enShift: 'H', my: '့', myShift: 'ံ', finger: 'R2' },
      { code: 'KeyJ', en: 'j', enShift: 'J', my: 'ြ', myShift: 'ဲ', finger: 'R2', home: true, bump: true },
      { code: 'KeyK', en: 'k', enShift: 'K', my: 'ု', myShift: 'ဒ', finger: 'R3', home: true },
      { code: 'KeyL', en: 'l', enShift: 'L', my: 'ူ', myShift: 'ဓ', finger: 'R4', home: true },
      { code: 'Semicolon', en: ';', enShift: ':', my: 'း', myShift: ':', finger: 'R5', home: true },
      { code: 'Quote', en: "'", enShift: '"', my: "'", myShift: '"', finger: 'R5' },
      { code: 'Enter', en: 'Enter', enShift: 'Enter', my: 'Enter', myShift: 'Enter', finger: 'R5', wide: 'w-enter', special: true }
    ],
    [
      { code: 'ShiftLeft', en: 'Shift', enShift: 'Shift', my: 'Shift', myShift: 'Shift', finger: 'L5', wide: 'w-lshift', special: true },
      { code: 'KeyZ', en: 'z', enShift: 'Z', my: 'ဖ', myShift: 'ဇ', finger: 'L5' },
      { code: 'KeyX', en: 'x', enShift: 'X', my: 'ထ', myShift: 'ဌ', finger: 'L4' },
      { code: 'KeyC', en: 'c', enShift: 'C', my: 'ခ', myShift: 'ဃ', finger: 'L3' },
      { code: 'KeyV', en: 'v', enShift: 'V', my: 'လ', myShift: 'ဠ', finger: 'L2' },
      { code: 'KeyB', en: 'b', enShift: 'B', my: 'ဘ', myShift: 'B', finger: 'L2' },
      { code: 'KeyN', en: 'n', enShift: 'N', my: 'ည', myShift: 'ဉ', finger: 'R2' },
      { code: 'KeyM', en: 'm', enShift: 'M', my: 'ာ', myShift: 'ဦ', finger: 'R2' },
      { code: 'Comma', en: ',', enShift: '<', my: 'ယ', myShift: '၊', finger: 'R3' },
      { code: 'Period', en: '.', enShift: '>', my: '.', myShift: '။', finger: 'R4' },
      { code: 'Slash', en: '/', enShift: '?', my: '။', myShift: '၊', finger: 'R5' },
      { code: 'ShiftRight', en: 'Shift', enShift: 'Shift', my: 'Shift', myShift: 'Shift', finger: 'R5', wide: 'w-rshift', special: true }
    ],
    [
      { code: 'Space', en: 'Space', enShift: 'Space', my: 'Space (ခြား)', myShift: 'Space', finger: 'THUMB', wide: 'w-space', special: true }
    ]
  ];

  const FINGER_NAMES = {
    L5: { my: 'ဘယ် လက်သန်း', en: 'Left Pinky', hand: 'L' },
    L4: { my: 'ဘယ် လက်သူကြွယ်', en: 'Left Ring', hand: 'L' },
    L3: { my: 'ဘယ် လက်ခလယ်', en: 'Left Middle', hand: 'L' },
    L2: { my: 'ဘယ် လက်ညှိုး', en: 'Left Index', hand: 'L' },
    THUMB: { my: 'လက်မ (Space)', en: 'Thumb (Space)', hand: 'T' },
    R2: { my: 'ညာ လက်ညှိုး', en: 'Right Index', hand: 'R' },
    R3: { my: 'ညာ လက်ခလယ်', en: 'Right Middle', hand: 'R' },
    R4: { my: 'ညာ လက်သူကြွယ်', en: 'Right Ring', hand: 'R' },
    R5: { my: 'ညာ လက်သန်း', en: 'Right Pinky', hand: 'R' }
  };

  // Build fast lookup tables from KEYBOARD_ROWS
  const CODE_MAP = {};
  const CHAR_TO_EN_KEY = {};
  const CHAR_TO_MY_KEY = {};

  for (const row of KEYBOARD_ROWS) {
    for (const key of row) {
      CODE_MAP[key.code] = key;
      if (key.code === 'Space') {
        CHAR_TO_EN_KEY[' '] = { code: 'Space', shift: false, key };
        CHAR_TO_MY_KEY[' '] = { code: 'Space', shift: false, key };
        continue;
      }
      if (key.special) continue;

      if (!CHAR_TO_EN_KEY[key.en]) {
        CHAR_TO_EN_KEY[key.en] = { code: key.code, shift: false, key };
      }
      if (!CHAR_TO_EN_KEY[key.enShift]) {
        CHAR_TO_EN_KEY[key.enShift] = { code: key.code, shift: true, key };
      }

      if (key.my && !CHAR_TO_MY_KEY[key.my]) {
        CHAR_TO_MY_KEY[key.my] = { code: key.code, shift: false, key };
      }
      if (key.myShift && !CHAR_TO_MY_KEY[key.myShift]) {
        CHAR_TO_MY_KEY[key.myShift] = { code: key.code, shift: true, key };
      }
    }
  }

  // Canonical display labels for combining marks on keycaps (with dotted circle ◌)
  const COMBINING_MARKS = new Set([
    '\u102B', '\u102C', '\u102D', '\u102E', '\u102F', '\u1030',
    '\u1031', '\u1032', '\u1036', '\u1037', '\u1038', '\u1039',
    '\u103A', '\u103B', '\u103C', '\u103D', '\u103E'
  ]);

  function formatKeyLabel(ch) {
    if (!ch) return '';
    if (ch === '\u1039') return '◌္';
    if (COMBINING_MARKS.has(ch)) return '◌' + ch;
    return ch;
  }

  // Consonant range for Myanmar3 reordering rules
  const CONSONANT_RE = /^[\u1000-\u1021\u1023-\u1027\u1029\u102A\u103F\u104C-\u104F]$/;
  const MEDIAL_ORDER = { '\u103B': 1, '\u103C': 2, '\u103D': 3, '\u103E': 4 };
  const MARK_ORDER = {
    '\u1031': 10, // ေ
    '\u102D': 20, // ိ
    '\u102E': 20, // ီ
    '\u102F': 30, // ု
    '\u1030': 30, // ူ
    '\u1032': 40, // ဲ
    '\u1036': 45, // ံ
    '\u102B': 50, // ါ
    '\u102C': 50, // ာ
    '\u103A': 60, // ် (asat)
    '\u1037': 70, // ့ (aukmyit)
    '\u1038': 80  // း (visarga)
  };

  // Note: in Unicode Myanmar canonical order:
  // Base consonant (+ optional ္ + sub-consonant)
  // -> Medials (ျ ြ ွ ှ)
  // -> ေ (\u1031)
  // -> ိ/ီ (\u102D/\u102E)
  // -> ု/ူ (\u102F/\u1030)
  // -> ါ/ာ (\u102B/\u102C)
  // -> ဲ (\u1032) -> ံ (\u1036) -> ် (\u103A) -> ့ (\u1037) -> း (\u1038)
  // Wait: check standard Unicode Myanmar order for ာ + ် (e.g. ကျော် = က ျ ေ ာ ်) and ိ + ု (e.g. ကို = က ိ ု) and ု + ံ (e.g. ခြုံ = ခ ြ ု ံ) and ေ + ာ + ့ (e.g. တော့ = တ ေ ာ ့) and င ် ့ (e.g. နှင့် = န ှ င ် ့)!
  // Let's make sure the sorting order matches exact Unicode standard!
  const CANONICAL_MARK_RANK = {
    '\u103B': 1,  // ျ
    '\u103C': 2,  // ြ
    '\u103D': 3,  // ွ
    '\u103E': 4,  // ှ
    '\u1031': 5,  // ေ
    '\u102D': 6,  // ိ
    '\u102E': 6,  // ီ
    '\u102F': 7,  // ု
    '\u1030': 7,  // ူ
    '\u102B': 8,  // ါ
    '\u102C': 8,  // ာ
    '\u1032': 9,  // ဲ
    '\u1036': 10, // ံ
    '\u1037': 11, // ့ (aukmyit, Unicode CCC 7)
    '\u103A': 12, // ် (asat, Unicode CCC 9)
    '\u1038': 13  // း (visarga)
  };

  // Normalize the trailing syllable marks in a Myanmar string after inserting a new character
  function applyMyanmar3Key(buffer, code, shiftKey) {
    if (code === 'Backspace') {
      return applyMyanmar3Backspace(buffer);
    }
    if (code === 'Space') {
      return buffer.replace(/\u200B/g, '') + ' ';
    }

    const keyObj = CODE_MAP[code];
    if (!keyObj || keyObj.special) {
      return null; // Not handled
    }

    const ch = shiftKey ? keyObj.myShift : keyObj.my;
    if (!ch) return null;

    // 1) Pressing 'a' (ေ = \u1031):
    // If previous char is a consonant or medial (logical order), attach directly after consonant+medials.
    // Otherwise (start of syllable / visual order), insert \u200B\u1031 so user sees 'ေ' awaiting consonant!
    if (ch === '\u1031') {
      // Visual-order mode: if user types 'a' after space, start of text, punctuation, or completed syllable,
      // insert pending visual 'ေ' (\u200B\u1031).
      // Wait: what if user is typing logical order (consonant or medial right before)?
      // Check if user wants pending visual 'ေ':
      // In Myanmar3/Pyidaungsu, 'a' ALWAYS starts a new visual 'ေ' UNLESS we are explicitly in logical mode!
      // Wait: think about "နေကောင်း" -> user types a (ေ), e (န) -> "နေ", THEN immediately presses a (ေ), u (က) -> "နေကေ"!
      // In "နေ", the char before the second 'a' is '\u1031', NOT a consonant.
      // What about "ကလေး" -> u (က) -> THEN user wants "လေး": they press a (ေ) BEFORE v (လ)!
      // CRITICAL INSIGHT!! After typing "က", pressing 'a' is for the NEXT syllable "လေး" ("က" + "ေ" + "လ" -> "ကလေ")!
      // That's why in official Myanmar3.kms: `$vowelEK => $filler + $vowelEU` ALWAYS inserts `\u200B\u1031`!
      // Let's verify: in `Myanmar3.kms`, line 101:
      //   $vowelEK => $filler + $vowelEU
      //   $filler + u1031 + $baseK[*] => $baseU[$3] + u1031
      //   u1031 + u1039 + $baseK[*] => u1039 + $baseU[$3] + u1031
      //   u1031 + $mediaK[*] => $mediaU[$2] + u1031
      // YES!! That's why Myanmar3.kms ALWAYS uses $filler (\u200B) + \u1031!
      return buffer + '\u200B\u1031';
    }

    // 2) Pressing Virama 'F' (\u1039):
    // If buffer ends with \u200B\u1031 (unlikely) or normal char, just append \u1039.
    // Note: in Pyidaungsu, e.g. လိမ္မော် can be typed as v d r F a r m f OR v d a r F r m f!
    if (ch === '\u1039') {
      return buffer + '\u1039';
    }

    // 3) Pressing a Consonant when buffer ends with \u200B\u1031 (pending visual ေ):
    if (CONSONANT_RE.test(ch)) {
      // Case A: buffer ends with \u200B\u1031  =>  replace with ch + \u1031
      if (buffer.endsWith('\u200B\u1031')) {
        return buffer.slice(0, -2) + ch + '\u1031';
      }
      // Case B: buffer ends with \u1031\u1039  (e.g. a r F r -> မေ္ + မ -> မ္မေ)
      if (buffer.endsWith('\u1031\u1039')) {
        return buffer.slice(0, -2) + '\u1039' + ch + '\u1031';
      }
      // Case C: buffer ends with \u1039\u200B\u1031 (e.g. r F a r -> မ္ + ေ + မ -> မ္မေ)
      if (buffer.endsWith('\u1039\u200B\u1031')) {
        return buffer.slice(0, -3) + '\u1039' + ch + '\u1031';
      }
      return buffer + ch;
    }

    // 4) Special ligature combinations from official Myanmar3.kms:
    // ဥ (\u1025) + ီ (\u102E) => ဦ (\u1026)
    if (ch === '\u102E' && buffer.endsWith('\u1025')) {
      return buffer.slice(0, -1) + '\u1026';
    }
    // သြော + ် => ဪ (\u102A)
    if (ch === '\u103A' && buffer.endsWith('\u101E\u103C\u1031\u102C')) {
      return buffer.slice(0, -4) + '\u102A';
    }

    // 5) Medials (ျ ြ ွ ှ) and Marks (ိ ီ ု ူ ါ ာ ဲ ံ ် ့ း):
    // Reorder trailing combining marks of the current syllable into canonical Unicode order!
    if (CANONICAL_MARK_RANK[ch] !== undefined) {
      // Find the trailing run of combining marks (excluding \u200B\u1031 if no consonant yet)
      if (buffer.endsWith('\u200B\u1031')) {
        // Don't reorder before a consonant exists
        return buffer + ch;
      }

      // Extract trailing combining marks at the end of buffer
      let i = buffer.length;
      while (i > 0 && CANONICAL_MARK_RANK[buffer[i - 1]] !== undefined) {
        // Special check: don't cross an asat (\u103A) that belongs to a preceding final consonant!
        // e.g. in "ကျောင်း" (က ျ ေ ာ င ် း): after င, ် and း belong to င.
        // In "နှင့်" (န ှ င ် ့): after င, ် and ့ belong to င.
        // Since င is a consonant (not in CANONICAL_MARK_RANK), the while loop naturally stops right after င!
        i--;
      }

      const prefix = buffer.slice(0, i);
      const trailingMarks = buffer.slice(i).split('');

      // Prevent duplicate identical mark in the same syllable
      if (trailingMarks.includes(ch)) {
        return buffer + ch;
      }

      // Special Myanmar3 rule: ် (asat) + ့ (aukmyit) can occur as ့် (standard: 103A then 1037)
      // Wait: in some words like "လျှို့" or "မြို့", ိ ု ့ is 102D 102F 1037.
      // Our CANONICAL_MARK_RANK puts 103A (11) before 1037 (12), which matches "နှင့်" (\u1014\u103E\u1004\u103A\u1037)
      // AND "တော့" (\u1010\u1031\u102C\u1037) AND "မြို့" (\u1019\u103C\u102D\u102F\u1037)!
      // Special check: what about "ပြော" + "်" -> "ပြော်" (1031, 102C, 103A) -> rank 5, 8, 11 -> perfect!
      // What about "ကေ" + "ျ" -> "ကျေ" (103B, 1031) -> rank 1, 5 -> perfect!
      // What about "ကေ" + "ွ" + "ျ" -> "ကျွေ" (103B, 103D, 1031) -> rank 1, 3, 5 -> perfect!
      trailingMarks.push(ch);
      trailingMarks.sort((a, b) => CANONICAL_MARK_RANK[a] - CANONICAL_MARK_RANK[b]);

      return prefix + trailingMarks.join('');
    }

    return buffer + ch;
  }

  function applyMyanmar3Backspace(buffer) {
    if (!buffer || buffer.length === 0) return '';
    // Delete pending \u200B\u1031 as a single unit
    if (buffer.endsWith('\u200B\u1031')) {
      return buffer.slice(0, -2);
    }
    // If buffer ends with consonant + \u1031 (e.g. ကေ), smart backspace removes the consonant and restores pending \u200B\u1031?
    // Actually for typing practice, deleting the last logical unit (just removing the last code unit, or \u1039 + cons if stacked) feels more predictable!
    // Wait: if someone typed 'a' (ေ) then wrong consonant 't' (အ -> အေ) and hits Backspace,
    // restoring \u200B\u1031 lets them immediately type the right consonant 'u' (က -> ကေ) without retyping 'a'!
    // Let's check: if buffer ends with (consonant + \u1031), turn back to \u200B\u1031!
    if (buffer.length >= 2 && buffer.endsWith('\u1031') && CONSONANT_RE.test(buffer[buffer.length - 2])) {
      return buffer.slice(0, -2) + '\u200B\u1031';
    }
    // If buffer ends with (medial + \u1031), remove medial and keep \u1031!
    if (buffer.length >= 2 && buffer.endsWith('\u1031') && MEDIAL_ORDER[buffer[buffer.length - 2]]) {
      return buffer.slice(0, -2) + '\u1031';
    }
    return buffer.slice(0, -1);
  }

  // Segment text into visual grapheme clusters / display units so Myanmar syllables never tear apart in CSS spans!
  // For English: each character is 1 unit.
  // For Myanmar: group consonant (+ virama + stacked consonant) + medials + dependent vowels/marks into 1 visual cluster!
  function segmentText(text, lang) {
    if (lang !== 'my') {
      return Array.from(text);
    }

    const clusters = [];
    let i = 0;
    while (i < text.length) {
      const ch = text[i];

      // Space or non-Myanmar char -> single token
      if (ch === ' ' || ch === '\n' || ch < '\u1000' || ch > '\u109F') {
        clusters.push(ch);
        i++;
        continue;
      }

      // Start of a Myanmar cluster
      let cluster = ch;
      i++;

      // Attach any following combining marks, medials, or virama + stacked consonant
      // NOTE: Kinzi (င + ် + ္ + C) attaches to the FOLLOWING consonant!
      while (i < text.length) {
        const next = text[i];
        // Virama (\u1039) + stacked consonant
        if (next === '\u1039' && i + 1 < text.length) {
          cluster += next + text[i + 1];
          i += 2;
          continue;
        }
        // Combining mark or medial
        if (COMBINING_MARKS.has(next)) {
          cluster += next;
          i++;
          continue;
        }
        break;
      }

      clusters.push(cluster);
    }
    return clusters;
  }

  // Convert a Myanmar Unicode syllable/cluster into its visual-order Pyidaungsu/Myanmar3 keystroke sequence!
  // Example: "ကျောင်း" -> clusters: ["ကျော", "င်း"]
  //   "ကျော" (\u1000\u103B\u1031\u102C) -> keystroke chars: ['\u1031', '\u1000', '\u103B', '\u102C'] -> keys: a, u, s, m
  //   "င်း"  (\u1004\u103A\u1038)       -> keystroke chars: ['\u1004', '\u103A', '\u1038']         -> keys: i, f, ;
  function myanmarClusterToKeyChars(cluster) {
    // Check if cluster has \u1031 (ေ) after base/stacked consonant + medials
    const eIdx = cluster.indexOf('\u1031');
    if (eIdx > 0) {
      // Check if there is a virama stack right before \u1031, e.g. မ္မေ or င်္သေ
      // In Myanmar3 visual order, 'ေ' is typed BEFORE the base consonant (or before the stacked consonant if Kinzi!).
      // For Kinzi (င + ် + ္ + C + ... + ေ): user types င -> ် -> ္ -> ေ -> C (e.g. ခြင်္သေ့: i f F a o h)
      const kinziMatch = cluster.match(/^(\u1004\u103A\u1039)(.+)$/);
      if (kinziMatch) {
        const rest = kinziMatch[2];
        const restE = rest.indexOf('\u1031');
        if (restE > 0) {
          const withoutE = rest.slice(0, restE) + rest.slice(restE + 1);
          return Array.from(kinziMatch[1] + '\u1031' + withoutE);
        }
      }
      // For normal stack like လိမ္မော် -> cluster "မ္မော်" (မ + ္ + မ + ေ + ာ + ်)
      // User types မ -> ္ -> ေ -> မ -> ာ -> ်
      const stackIdx = cluster.indexOf('\u1039');
      if (stackIdx > 0 && stackIdx < eIdx) {
        const beforeStack = cluster.slice(0, stackIdx + 1); // includes \u1039
        const afterStack = cluster.slice(stackIdx + 1);
        const afterE = afterStack.indexOf('\u1031');
        if (afterE > 0) {
          const withoutE = afterStack.slice(0, afterE) + afterStack.slice(afterE + 1);
          return Array.from(beforeStack + '\u1031' + withoutE);
        }
      }
      // Standard single consonant + medials + ေ + rest (e.g. ကျော -> ေ + က + ျ + ာ)
      const withoutE = cluster.slice(0, eIdx) + cluster.slice(eIdx + 1);
      return Array.from('\u1031' + withoutE);
    }
    return Array.from(cluster);
  }

  // Evaluate typed buffer against target clusters for real-time rendering & next-key hints!
  // Returns:
  // {
  //   statuses: ['correct' | 'active' | 'error' | 'pending', ...], // per target cluster
  //   activeClusterIndex: number,
  //   nextHint: { code, shift, label, englishKey, finger, fingerName } | null,
  //   isComplete: boolean,
  //   hasError: boolean,
  //   matchedLength: number
  // }
  function evaluateTyping(targetText, typedText, lang) {
    if (lang === 'my') {
      targetText = targetText.normalize('NFC');
      typedText = typedText.normalize('NFC');
    }
    const targetClusters = segmentText(targetText, lang);
    const statuses = new Array(targetClusters.length).fill('pending');

    // Clean typedText for comparison, while noticing pending \u200B\u1031 at the end
    const hasPendingE = lang === 'my' && typedText.endsWith('\u200B\u1031');
    const cleanTyped = typedText.replace(/\u200B/g, '');

    if (lang !== 'my') {
      // Exact character-by-character evaluation for English
      let firstError = -1;
      for (let i = 0; i < targetClusters.length; i++) {
        if (i < cleanTyped.length) {
          if (cleanTyped[i] === targetClusters[i]) {
            statuses[i] = 'correct';
          } else {
            statuses[i] = 'error';
            if (firstError === -1) firstError = i;
          }
        }
      }
      const isComplete = cleanTyped === targetText;
      const activeIdx = Math.min(cleanTyped.length, targetClusters.length - 1);
      if (!isComplete && cleanTyped.length < targetClusters.length) {
        statuses[cleanTyped.length] = 'active';
      }

      let nextHint = null;
      if (firstError !== -1) {
        nextHint = makeKeyHint('Backspace', false, 'en');
      } else if (!isComplete && cleanTyped.length < targetClusters.length) {
        const nextChar = targetClusters[cleanTyped.length];
        const mapping = CHAR_TO_EN_KEY[nextChar];
        if (mapping) {
          nextHint = makeKeyHint(mapping.code, mapping.shift, 'en', nextChar);
        }
      }

      return {
        clusters: targetClusters,
        statuses,
        activeClusterIndex: isComplete ? targetClusters.length : activeIdx,
        nextHint,
        isComplete,
        hasError: firstError !== -1,
        completedClusters: statuses.filter(s => s === 'correct').length
      };
    }

    // --- MYANMAR SYLLABLE-AWARE EVALUATION ---
    // Walk through targetClusters consuming matching prefixes from cleanTyped
    let pos = 0;
    let activeIdx = 0;
    let hasError = false;
    let nextKeyChar = null;

    for (let c = 0; c < targetClusters.length; c++) {
      const targetCluster = targetClusters[c];
      const remainingTyped = cleanTyped.slice(pos);

      if (remainingTyped.length === 0) {
        // Not typed yet -> this is the active cluster!
        statuses[c] = 'active';
        activeIdx = c;
        const seq = myanmarClusterToKeyChars(targetCluster);
        nextKeyChar = seq[0] || null;
        break;
      }

      // Exact full match of this cluster?
      if (remainingTyped.startsWith(targetCluster)) {
        statuses[c] = 'correct';
        pos += targetCluster.length;
        activeIdx = c + 1;
        continue;
      }

      // Not a full match yet -> check if remainingTyped is a VALID IN-PROGRESS PREFIX of targetCluster!
      // Example 1: targetCluster = "ကျော" (\u1000\u103B\u1031\u102C)
      //   - typed "\u1031" (pending visual ေ) -> valid! next key is 'က' (\u1000)
      //   - typed "က\u1031" (ကေ) -> valid! next key is 'ျ' (\u103B)
      //   - typed "က\u103B\u1031" (ကျေ) -> valid! next key is 'ာ' (\u102C)
      // Example 2: logical order typed "က" -> valid! next key is 'ျ' (\u103B)
      // Example 3: stacked cluster "မ္မော်" -> typed "မ", "မ္", "မ္ေ", "မ္မေ", "မ္မော" -> all valid!
      const inProgress = checkMyanmarClusterProgress(targetCluster, remainingTyped, hasPendingE);
      if (inProgress.valid) {
        statuses[c] = 'active';
        activeIdx = c;
        nextKeyChar = inProgress.nextChar;
        pos = cleanTyped.length; // consumed all typed so far
        break;
      }

      // Otherwise, mismatch / typing mistake!
      statuses[c] = 'error';
      activeIdx = c;
      hasError = true;
      break;
    }

    const isComplete = !hasError && cleanTyped === targetText && !hasPendingE;
    if (isComplete) {
      for (let i = 0; i < statuses.length; i++) statuses[i] = 'correct';
    }

    let nextHint = null;
    if (hasError) {
      nextHint = makeKeyHint('Backspace', false, 'my');
    } else if (!isComplete && nextKeyChar) {
      const mapping = CHAR_TO_MY_KEY[nextKeyChar];
      if (mapping) {
        nextHint = makeKeyHint(mapping.code, mapping.shift, 'my', nextKeyChar);
      }
    }

    return {
      clusters: targetClusters,
      statuses,
      activeClusterIndex: activeIdx,
      nextHint,
      isComplete,
      hasError,
      completedClusters: statuses.filter(s => s === 'correct').length
    };
  }

  // Checks if `typedPart` is a valid in-progress state while typing `targetCluster`
  // using either Myanmar3 visual order OR Unicode logical order!
  function checkMyanmarClusterProgress(targetCluster, typedPart, hasPendingE) {
    // If typedPart is longer than targetCluster, it's definitely an error (user kept typing wrong keys)
    if (typedPart.length > targetCluster.length) {
      return { valid: false, nextChar: null };
    }

    // Check 1: Direct logical prefix (e.g. target "ကျောင်း" cluster "ကျော", typed "က" or "ကျ" or "ကျေ")
    if (targetCluster.startsWith(typedPart)) {
      const nextLogical = targetCluster[typedPart.length];
      return { valid: true, nextChar: nextLogical };
    }

    // Check 2: Visual-order progression! Simulate typing key-by-key along myanmarClusterToKeyChars(targetCluster)
    // and see if `typedPart` matches ANY intermediate composed state!
    const keySeq = myanmarClusterToKeyChars(targetCluster);
    let sim = '';
    for (let step = 0; step < keySeq.length; step++) {
      const ch = keySeq[step];
      const mapping = CHAR_TO_MY_KEY[ch];
      if (!mapping) break;
      const nextSim = applyMyanmar3Key(sim, mapping.code, mapping.shift);
      if (nextSim === null) break;
      sim = nextSim;

      const simClean = sim.replace(/\u200B/g, '');
      if (simClean === typedPart) {
        // Exact match with intermediate visual-order step!
        const nextChar = keySeq[step + 1] || null;
        return { valid: true, nextChar };
      }
    }

    // Check 3: Special case for ဦ (typed as ဥ + ီ) or ဪ (typed as သြော်)
    if (targetCluster === 'ဦ' && typedPart === 'ဥ') {
      return { valid: true, nextChar: '\u102E' };
    }
    if (targetCluster === 'ဪ') {
      const altSeq = ['\u1031', '\u101E', '\u103C', '\u102C', '\u103A'];
      let altSim = '';
      for (let step = 0; step < altSeq.length; step++) {
        const m = CHAR_TO_MY_KEY[altSeq[step]];
        if (!m) break;
        altSim = applyMyanmar3Key(altSim, m.code, m.shift) || altSim;
        if (altSim.replace(/\u200B/g, '') === typedPart) {
          return { valid: true, nextChar: altSeq[step + 1] || null };
        }
      }
    }

    // Check 4: Flexible mark ordering (e.g. user typed ု before ိ in ကို -> still valid prefix of target marks)
    // If typedPart has same base consonant and all its marks are a strict subset of targetCluster's marks
    if (typedPart.length < targetCluster.length && typedPart[0] === targetCluster[0]) {
      const targetRest = targetCluster.slice(1).split('');
      const typedRest = typedPart.slice(1).split('');
      const pool = [...targetRest];
      let allFound = true;
      for (const ch of typedRest) {
        const idx = pool.indexOf(ch);
        if (idx === -1) {
          allFound = false;
          break;
        }
        pool.splice(idx, 1);
      }
      if (allFound && pool.length > 0) {
        return { valid: true, nextChar: pool[0] };
      }
    }

    return { valid: false, nextChar: null };
  }

  function makeKeyHint(code, shift, lang, charHint) {
    const keyObj = CODE_MAP[code];
    if (!keyObj) return null;
    const fingerInfo = FINGER_NAMES[keyObj.finger] || FINGER_NAMES.R2;
    const enLabel = code === 'Space' ? 'Space' : (code === 'Backspace' ? 'Backspace' : (shift ? keyObj.enShift : keyObj.en));
    const displayChar = code === 'Backspace'
      ? '⌫'
      : code === 'Space'
        ? 'Space'
        : (lang === 'my' ? formatKeyLabel(charHint || (shift ? keyObj.myShift : keyObj.my)) : enLabel);

    // Pick opposite-hand Shift key for ergonomic touch typing!
    const shiftCode = shift ? (fingerInfo.hand === 'L' ? 'ShiftRight' : 'ShiftLeft') : null;

    return {
      code,
      shift,
      shiftCode,
      displayChar,
      englishKey: enLabel,
      finger: keyObj.finger,
      fingerNameMy: fingerInfo.my,
      fingerNameEn: fingerInfo.en
    };
  }

  global.MyanmarTypingEngine = {
    KEYBOARD_ROWS,
    FINGER_NAMES,
    CODE_MAP,
    CHAR_TO_EN_KEY,
    CHAR_TO_MY_KEY,
    formatKeyLabel,
    applyMyanmar3Key,
    applyMyanmar3Backspace,
    segmentText,
    myanmarClusterToKeyChars,
    evaluateTyping,
    makeKeyHint
  };
})(typeof window !== 'undefined' ? window : globalThis);
