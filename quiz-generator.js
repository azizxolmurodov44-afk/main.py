(function (root) {
  "use strict";

  const STOP_WORDS = new Set(
    "ammo ana bilan bir birga bu bunda chunki esa ham har juda kabi kerak ko‘p lekin mana men mumkin o‘z orqali sabab sababli shunday siz uchun yoki yana yilda bo‘lgan bo‘ladi deyiladi deyilganda hisoblanadi hisoblanib".split(
      " ",
    ),
  );
  const OPTION_KEYS = ["A", "B", "C", "D"];

  function getSentences(text) {
    return text
      .replace(/\s+/g, " ")
      .split(/(?<=[.!?])\s+/u)
      .map((sentence) => sentence.trim().replace(/^[-•\d.)\s]+/, ""))
      .filter((sentence) => sentence.length >= 35 && sentence.length <= 260);
  }

  function getWords(text) {
    return (text.match(/[\p{L}][\p{L}\p{M}'’\-]{3,}/gu) || [])
      .map((word) => word.trim())
      .filter((word) => word.length <= 28 && !STOP_WORDS.has(word.toLocaleLowerCase()));
  }

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function makeQuestion(sentence, answerWord, distractors, topic, index) {
    const wordPattern = new RegExp(`(^|[^\\p{L}\\p{M}])${escapeRegExp(answerWord)}(?=$|[^\\p{L}\\p{M}])`, "iu");
    const clozeSentence = sentence.replace(wordPattern, "$1_____");
    const options = [answerWord, ...distractors].map((text) => ({ text }));

    for (let i = options.length - 1; i > 0; i--) {
      const swapIndex = Math.floor(Math.random() * (i + 1));
      [options[i], options[swapIndex]] = [options[swapIndex], options[i]];
    }

    const answerIndex = options.findIndex((option) => option.text === answerWord);
    return {
      id: index + 1,
      section: topic,
      text: `Matnga ko‘ra, bo‘sh joyni to‘ldiring: “${clozeSentence}”`,
      options: options.map((option, optionIndex) => ({
        key: OPTION_KEYS[optionIndex],
        text: option.text,
      })),
      answer: OPTION_KEYS[answerIndex],
      explanation: `Javob manbadagi jumlaga asoslangan: ${sentence}`,
    };
  }

  function generateLocally(text, topic, count) {
    const sentences = getSentences(text);
    if (sentences.length < 4) {
      throw new Error("Faylda avtomatik test tuzish uchun yetarli matn yoki jumla topilmadi.");
    }

    const wordFrequency = new Map();
    getWords(text).forEach((word) => {
      const normalized = word.toLocaleLowerCase();
      const entry = wordFrequency.get(normalized);
      if (entry) entry.count += 1;
      else wordFrequency.set(normalized, { word, count: 1 });
    });
    const wordPool = [...wordFrequency.values()]
      .sort((a, b) => b.count - a.count)
      .map((entry) => entry.word);
    const questions = [];
    const used = new Set();

    for (const sentence of sentences) {
      const candidates = [...new Set(getWords(sentence))];
      for (const answerWord of candidates) {
        const normalizedAnswer = answerWord.toLocaleLowerCase();
        const signature = `${sentence.toLocaleLowerCase()}|${normalizedAnswer}`;
        if (used.has(signature)) continue;

        const sentenceWords = new Set(
          getWords(sentence).map((word) => word.toLocaleLowerCase()),
        );
        const distractorsFromOtherSentences = wordPool
          .filter(
            (word) =>
              word.toLocaleLowerCase() !== normalizedAnswer &&
              !sentenceWords.has(word.toLocaleLowerCase()),
          );
        const distractors = [];
        const usedDistractors = new Set([normalizedAnswer]);
        for (const word of [
          ...distractorsFromOtherSentences,
          ...candidates,
        ]) {
          const normalizedWord = word.toLocaleLowerCase();
          if (usedDistractors.has(normalizedWord)) continue;
          usedDistractors.add(normalizedWord);
          distractors.push(word);
          if (distractors.length === 3) break;
        }
        if (distractors.length !== 3) continue;

        used.add(signature);
        questions.push(
          makeQuestion(sentence, answerWord, distractors, topic, questions.length),
        );
        if (questions.length === count) return questions;
      }
    }

    throw new Error(
      `Fayldan ${questions.length} ta noyob savol tuzish mumkin, ${count} ta so‘raldi. Ko‘proq mazmunli matnli fayl tanlang yoki AI backend ulang.`,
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
