import { GeneratedQuestion, QuestionType } from "../types";

export const generateQuestions = async (
  samples: string[],
  type: QuestionType,
  count: number,
): Promise<GeneratedQuestion[]> => {
  const typeMapping: Record<QuestionType, number> = {
    [QuestionType.CSAT]: 1,
    [QuestionType.SCHOOL]: 2,
    [QuestionType.WORKBOOK]: 3,
  };

  // Determine the qtype based on the selected QuestionType, default to 1 if not found
  const qtypeValue = typeMapping[type] || 1;

  const requestBody = {
    instruction: "Create questions based on the provided text.", // Default instruction, as not available in state
    context: samples.join("\n"), // Use samples as context
    topic: "General", // Default topic, as not available in state
    samples: samples,
    qtype: qtypeValue,
    qcount: count,
  };

  try {
    const response = await fetch("http://localhost:8000/ai/generate-question", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        `HTTP error! status: ${response.status}, message: ${errorData.detail || "Unknown error"}`,
      );
    }

    const rawData = await response.json();
    let data: Array<{
      question: string;
      options: string[];
      answer: number; // 1-based index
      comment: string;
    }> = [];

    if (Array.isArray(rawData)) {
      data = rawData;
    } else if (rawData && Array.isArray(rawData.questions)) {
      data = rawData.questions;
    } else if (rawData && typeof rawData === "object") {
      // Check if it looks like a single question object
      if (rawData.question && rawData.options) {
        data = [rawData];
      } else {
        console.warn("Unexpected API response structure:", rawData);
        // Attempt to cast or handle, but for now default empty to avoid crash
      }
    } else {
      console.warn("API response is not an array or expected object:", rawData);
    }

    // Map backend response to GeneratedQuestion interface
    return data.map((item, index) => {
      let questionText = item.question;
      let passageText = "hello world";

      // Split by "\ntext" or "\n" to separate question and passage
      // We prioritize "\ntext" as a more specific delimiter
      if (item.question.includes("\ntext")) {
        const parts = item.question.split("\ntext");
        questionText = parts[0];
        passageText = parts.slice(1).join("\ntext").trim();
      } else if (item.question.includes("\n")) {
        const parts = item.question.split("\n");
        questionText = parts[0];
        passageText = parts.slice(1).join("\n").trim();
      }

      return {
        id: index + 1,
        passage: passageText,
        question: questionText,
        choices: item.options,
        answer: item.answer, // Assuming backend provides 1-based index directly
        explanation: item.comment,
      };
    });
  } catch (error) {
    console.error("API call failed:", error);
    // In a real application, you might want a more sophisticated error handling or UI feedback.
    // For now, re-throwing the error to be caught by the calling component (ConfigScreen)
    throw error;
  }
};

//   return Array.from({ length: count }).map((_, i) => ({
//     id: i + 1,
//     passage: `Technology has changed the way people communicate, learn, and live. In the past, people used letters or face-to-face conversations to stay in touch. Today, social media allows us to connect instantly with anyone around the world. However, this convenience comes with a price. Many people spend more time on their phones than talking to their friends in person. As a result, some feel more isolated despite being constantly "connected." Moreover, the dependence on technology raises concerns about privacy and security.`,
//     question: `밑줄 친 constantly "connected"가 다음 글에서 의미하는 바로 가장 적절한 것은?`,
//     choices: [
//       "always online but lacking genuine social bonds",
//       "fully engaged in meaningful face-to-face conversations",
//       "rarely using technology to communicate with others offline",
//       "frequently disconnected from the internet and friends alike",
//       "completely protected from privacy risks on digital platforms"
//     ],
//     answer: 1,
//     explanation: `이 글의 중심 내용은 기술 덕분에 전 세계 누구와도 즉시 연결될 수 있지만, 그로 인해 오히려 진짜 인간관계가 약해지고 고립감을 느끼는 사람들이 많아졌다는 것이다. 밑줄 친 부분은 온라인상에서는 항상 연결되어 있지만 실제로는 진정한 사회적 유대감이 부족하다는 의미이다. 따라서 밑줄 친 부분이 글에서 의미하는 바로 가장 적절한 것은 ①번이다.`
//   }));
// };
