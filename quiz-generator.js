(function (root) {
  "use strict";

  const OPTION_KEYS = ["A", "B", "C", "D"];
  const ARTICLE_TOPIC_PATTERN =
    /\b(?:a\s*\/\s*an\s*\/\s*the|articles?|artikl(?:lar)?)\b/i;
  const ARTICLE_PATTERN = /\b(a|an|the)\b/gi;
  const NOISE_PATTERN =
    /(?:@[\p{L}\d_]+|https?:\/\/|www\.|t\.me\/|\+?\d[\d\s().-]{7,}\d|a\s*\/\s*an\s*\/\s*the|\b(?:mashq|exercise|fill\s+in|complete\s+the|berilgan\s+bo[’'‘]?sh\s+joy|bo[’'‘]?sh\s+joy(?:lar)?|put\s+(?:a|an|the))\b)/iu;

  function getSentences(text) {
    const sentences = [];
    for (const line of text.split(/\r?\n/)) {
      for (const part of line.split(/(?<=[.!?])\s+/u)) {
        const sentence = part.trim().replace(/^(?:[-•]|\d{1,3}[.)])\s*/, "");
        if (
          sentence.length < 18 ||
          sentence.length > 320 ||
          NOISE_PATTERN.test(sentence)
        ) {
          continue;
        }
        sentences.push(sentence);
      }
    }
    return [...new Set(sentences)];
  }

  function shuffle(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const swapIndex = Math.floor(Math.random() * (i + 1));
      [result[i], result[swapIndex]] = [result[swapIndex], result[i]];
    }
    return result;
  }

  function makeQuestion({ id, section, text, answerText, distractors, explanation }) {
    const options = shuffle([answerText, ...distractors]).map((optionText) => ({
      text: optionText,
    }));
    const answerIndex = options.findIndex((option) => option.text === answerText);
    return {
      id,
      section,
      text,
      options: options.map((option, optionIndex) => ({
        key: OPTION_KEYS[optionIndex],
        text: option.text,
      })),
      answer: OPTION_KEYS[answerIndex],
      explanation,
    };
  }

  function generateArticleQuestions(sentences, topic, count) {
    const examples = [];
    const prompts = [
      (sentence) => `Gapni to‘ldiring: “${sentence}”`,
      (sentence) => `Bo‘sh joyga mos artiklni tanlang: “${sentence}”`,
      (sentence) => `Jumladagi tushirib qoldirilgan artikl qaysi? “${sentence}”`,
    ];
    for (const sentence of shuffle(sentences)) {
      ARTICLE_PATTERN.lastIndex = 0;
      for (const match of sentence.matchAll(ARTICLE_PATTERN)) {
        const answerText = match[1].toLowerCase();
        const clozeSentence =
          sentence.slice(0, match.index) +
          "_____" +
          sentence.slice(match.index + match[0].length);
        examples.push({ sentence, clozeSentence, answerText });
      }
    }

    if (examples.length < count) {
      throw new Error(
        `Faylda ${examples.length} ta aniq a/an/the namunasi topildi, ${count} ta so‘raldi. Savollar takrorlanmasligi uchun mos mashqlar bor fayl tanlang yoki AI backend ulang.`,
      );
    }

    const distractors = ["a", "an", "the", "Artiklsiz (Ø)"];
    return examples.slice(0, count).map((example, index) =>
      makeQuestion({
        id: index + 1,
        section: topic,
        text: prompts[index % prompts.length](example.clozeSentence),
        answerText: example.answerText,
        distractors: distractors.filter((option) => option !== example.answerText),
        explanation: `Manba jumlasida “${example.answerText}” artikli ishlatilgan: ${example.sentence}`,
      }),
    );
  }

  function getDefinitions(sentences) {
    const definitions = [];
    const seenTerms = new Set();
    const seenDefinitions = new Set();
    for (const sentence of sentences) {
      const match =
        sentence.match(
          /^(.{2,70}?)\s+(?:is|are|means|refers to|stands for|represents)\s+(.{8,180})[.!?]?$/i,
        ) ||
        sentence.match(
          /^(.{2,70}?)\s+(?:bu|degani|hisoblanadi)\s+(.{8,180})[.!?]?$/iu,
        ) ||
        sentence.match(/^(.{2,70}?)\s*(?:—|–)\s*(.{8,180})[.!?]?$/u);
      if (!match) continue;
      const term = match[1].trim().replace(/[.!?]+$/, "");
      const definition = match[2].trim().replace(/[.!?]+$/, "");
      const normalizedTerm = term.toLocaleLowerCase();
      const normalizedDefinition = definition.toLocaleLowerCase();
      if (seenTerms.has(normalizedTerm) || seenDefinitions.has(normalizedDefinition)) continue;
      seenTerms.add(normalizedTerm);
      seenDefinitions.add(normalizedDefinition);
      definitions.push({ term, definition, source: sentence });
    }
    return definitions;
  }

  function generateDefinitionQuestions(definitions, topic, count) {
    if (definitions.length < count || definitions.length < 4) {
      throw new Error(
        `Faylda ${definitions.length} ta aniq ta’rif topildi, ${count} ta savol so‘raldi. Savollarni takrorlamaslik uchun ko‘proq ta’rifli matn bering yoki AI backend ulang.`,
      );
    }
    const prompts = [
      (term) => `“${term}” nimani anglatadi?`,
      (term) => `Matnga ko‘ra, ${term} nima?`,
      (term) => `Qaysi ta’rif “${term}” tushunchasiga mos?`,
    ];
    return definitions.slice(0, count).map((definition, index) => {
      const distractors = shuffle(
        definitions
          .filter((candidate) => candidate !== definition)
          .map((candidate) => candidate.definition),
      ).slice(0, 3);
      return makeQuestion({
        id: index + 1,
        section: topic,
        text: prompts[index % prompts.length](definition.term),
        answerText: definition.definition,
        distractors,
        explanation: `Manbadagi ta’rif: ${definition.source}`,
      });
    });
  }

  function generateLocally(text, topic, count) {
    const sentences = getSentences(text);
    if (!sentences.length) {
      throw new Error("Faylda mazmunli, avtomatik savol tuzishga mos jumlalar topilmadi.");
    }
    if (ARTICLE_TOPIC_PATTERN.test(`${topic}\n${text}`)) {
      return generateArticleQuestions(sentences, topic, count);
    }

    const definitions = getDefinitions(sentences);
    if (definitions.length) {
      return generateDefinitionQuestions(definitions, topic, count);
    }

    throw new Error(
      "Bu fayldan mahalliy usulda mazmunli savol tuzib bo‘lmadi. Mahalliy usul a/an/the mashqlari va aniq ta’riflarni qo‘llaydi; boshqa mavzular uchun tayyor A–D savollarni import qiling yoki AI backend ulang.",
    );
  }

  function validateAIQuestions(payload, count, topic) {
    const questions = payload && payload.questions;
    if (!Array.isArray(questions) || questions.length !== count) {
      throw new Error(`AI backend javobida aynan ${count} ta savol bo‘lishi kerak.`);
    }

    return questions.map((question, index) => {
      if (
        !question ||
        typeof question.text !== "string" ||
        !question.text.trim() ||
        !Array.isArray(question.options) ||
        question.options.length !== 4 ||
        !OPTION_KEYS.every((key) =>
          question.options.some(
            (option) =>
              option &&
              option.key === key &&
              typeof option.text === "string" &&
              option.text.trim(),
          ),
        ) ||
        !OPTION_KEYS.includes(question.answer)
      ) {
        throw new Error(`AI backend ${index + 1}-savolni noto‘g‘ri formatda qaytardi.`);
      }
      return {
        id: index + 1,
        section:
          typeof question.section === "string" && question.section.trim()
            ? question.section.trim()
            : topic,
        text: question.text.trim(),
        options: question.options.map((option) => ({
          key: option.key,
          text: option.text.trim(),
        })),
        answer: question.answer,
        explanation:
          typeof question.explanation === "string" ? question.explanation.trim() : "",
      };
    });
  }

  async function generateQuestions({ text, topic, count }) {
    const endpoint = root.QUIZ_GENERATION_ENDPOINT;
    if (!endpoint) return generateLocally(text, topic, count);

    let url;
    try {
      url = new URL(endpoint, root.location.href);
    } catch (error) {
      throw new Error("AI backend manzili noto‘g‘ri sozlangan.");
    }
    if (url.origin !== root.location.origin) {
      throw new Error("AI backend faqat shu saytning same-origin manzili bo‘lishi kerak.");
    }

    let response;
    try {
      response = await root.fetch(url.href, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, topic, count }),
      });
    } catch (error) {
      throw new Error("AI backend bilan bog‘lanib bo‘lmadi.");
    }
    if (!response.ok) {
      throw new Error(`AI backend xato qaytardi (HTTP ${response.status}).`);
    }

    let payload;
    try {
      payload = await response.json();
    } catch (error) {
      throw new Error("AI backend yaroqli JSON javob qaytarmadi.");
    }
    return validateAIQuestions(payload, count, topic);
  }

  root.QuizGenerator = { generateQuestions };
})(typeof window === "undefined" ? globalThis : window);
