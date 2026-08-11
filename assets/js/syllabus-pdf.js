(function () {
  "use strict";

  const MAX_FILE_SIZE = 20 * 1024 * 1024;
  const MAX_PAGES = 50;
  const MAX_TEXT_LENGTH = 40000;
  const MIN_TEXT_LENGTH = 80;

  const subjectRules = [
    {
      id: "calculus",
      label: "미적분",
      requirementKeywords: ["미적분", "calculus", "미분", "적분"],
      evidenceKeywords: ["calculus", "derivative", "differentiation", "integral", "integration", "limit", "미적분", "미분", "적분", "극한"]
    },
    {
      id: "linear-algebra",
      label: "선형대수",
      requirementKeywords: ["선형대수", "linear algebra"],
      evidenceKeywords: ["linear algebra", "matrix", "matrices", "vector", "eigenvalue", "선형대수", "행렬", "벡터", "고유값"]
    },
    {
      id: "finite-math",
      label: "유한수학",
      requirementKeywords: ["유한수학", "finite math", "finite mathematics"],
      evidenceKeywords: ["finite mathematics", "finite math", "set theory", "linear programming", "probability", "유한수학", "집합", "선형계획", "확률"]
    },
    {
      id: "statistics",
      label: "통계",
      requirementKeywords: ["통계", "statistics"],
      evidenceKeywords: ["statistics", "probability", "regression", "hypothesis", "distribution", "confidence interval", "통계", "확률", "회귀", "가설검정", "분포", "신뢰구간"]
    },
    {
      id: "microeconomics",
      label: "미시경제",
      requirementKeywords: ["미시경제", "microeconomics", "micro economics"],
      evidenceKeywords: ["microeconomics", "demand", "supply", "elasticity", "consumer", "producer", "market structure", "미시경제", "수요", "공급", "탄력성", "소비자", "생산자", "시장구조"]
    },
    {
      id: "macroeconomics",
      label: "거시경제",
      requirementKeywords: ["거시경제", "macroeconomics", "macro economics"],
      evidenceKeywords: ["macroeconomics", "gdp", "inflation", "unemployment", "monetary policy", "fiscal policy", "거시경제", "국민소득", "인플레이션", "실업", "통화정책", "재정정책"]
    },
    {
      id: "accounting",
      label: "회계",
      requirementKeywords: ["회계", "accounting"],
      evidenceKeywords: ["accounting", "financial statement", "balance sheet", "income statement", "journal entry", "managerial accounting", "회계", "재무제표", "재무상태표", "손익계산서", "분개", "관리회계"]
    },
    {
      id: "writing",
      label: "대학 작문",
      requirementKeywords: ["작문", "글쓰기", "writing", "composition", "영어", "english"],
      evidenceKeywords: ["academic writing", "composition", "essay", "research paper", "argument", "citation", "작문", "글쓰기", "에세이", "연구논문", "논증", "인용"]
    },
    {
      id: "business-law",
      label: "비즈니스 법",
      requirementKeywords: ["비즈니스 법", "경영법", "business law"],
      evidenceKeywords: ["business law", "contract", "tort", "corporate law", "legal environment", "상법", "계약", "불법행위", "기업법", "법적 환경"]
    },
    {
      id: "quantitative",
      label: "정량분석",
      requirementKeywords: ["정량", "quantitative", "business analytics", "데이터 분석", "data analysis"],
      evidenceKeywords: ["quantitative", "data analysis", "analytics", "optimization", "modeling", "정량", "데이터 분석", "최적화", "모형"]
    },
    {
      id: "business",
      label: "비즈니스 기초",
      requirementKeywords: ["경영학 기초", "비즈니스 기초", "business fundamentals", "business principles", "business 2257"],
      evidenceKeywords: ["business fundamentals", "management", "marketing", "finance", "operations", "strategy", "경영", "마케팅", "재무", "운영", "전략"]
    },
    {
      id: "economics",
      label: "경제학",
      requirementKeywords: ["경제학", "economics"],
      evidenceKeywords: ["economics", "economic theory", "market", "incentive", "경제학", "경제이론", "시장", "유인"]
    },
    {
      id: "math",
      label: "대학 수학",
      requirementKeywords: ["대학 수학", "수학", "mathematics", "quantitative reasoning"],
      evidenceKeywords: ["mathematics", "algebra", "function", "equation", "quantitative reasoning", "수학", "대수", "함수", "방정식", "정량추론"]
    }
  ];

  function normalize(value) {
    return String(value || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function cleanLine(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function isPdfFile(file) {
    return Boolean(file) && (file.type === "application/pdf" || /\.pdf$/i.test(file.name));
  }

  function validateFile(file) {
    if (!file) throw new Error("PDF 파일을 선택해 주세요.");
    if (!isPdfFile(file)) throw new Error("PDF 형식의 syllabus만 업로드할 수 있어요.");
    if (file.size === 0) throw new Error("내용이 없는 PDF 파일이에요.");
    if (file.size > MAX_FILE_SIZE) throw new Error("PDF 파일은 20MB 이하만 분석할 수 있어요.");
  }

  function pageItemsToText(items) {
    let text = "";
    items.forEach((item) => {
      const value = cleanLine(item.str);
      if (!value) return;
      text += `${value}${item.hasEOL ? "\n" : " "}`;
    });
    return text
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function findPatternValue(text, patterns) {
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && cleanLine(match[1])) return cleanLine(match[1]);
    }
    return "";
  }

  function inferCourseName(text, metadataTitle, fileName) {
    const fromText = findPatternValue(text, [
      /(?:course\s*title|course\s*name|subject\s*title)\s*[:\-]\s*([^\n]{3,100})/i,
      /(?:과목명|교과목명|강좌명)\s*[:：\-]\s*([^\n]{2,100})/i
    ]);
    if (fromText) return fromText;
    if (metadataTitle && !/^untitled$/i.test(metadataTitle)) return cleanLine(metadataTitle).slice(0, 100);
    return fileName.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ").trim().slice(0, 100);
  }

  function inferCredits(text) {
    const value = findPatternValue(text, [
      /(?:credit\s*hours?|credits?)\s*[:：\-]?\s*(\d+(?:\.\d+)?)/i,
      /(?:학점)\s*[:：\-]?\s*(\d+(?:\.\d+)?)/i
    ]);
    return value && Number(value) <= 30 ? value : "";
  }

  function textUnits(text) {
    return text
      .split(/\n+|(?<=[.!?])\s+/)
      .map(cleanLine)
      .filter((line) => line.length >= 12 && line.length <= 320);
  }

  function findEvidence(text, keywords, limit) {
    const lines = textUnits(text);
    const found = [];
    const seen = new Set();
    for (const line of lines) {
      const normalizedLine = normalize(line);
      if (!keywords.some((keyword) => normalizedLine.includes(normalize(keyword)))) continue;
      const clipped = line.length > 190 ? `${line.slice(0, 187)}…` : line;
      const key = normalize(clipped);
      if (seen.has(key)) continue;
      seen.add(key);
      found.push(clipped);
      if (found.length >= limit) break;
    }
    return found;
  }

  function rulesForRequirement(requirement) {
    const normalizedRequirement = normalize(requirement);
    return subjectRules.filter((rule) =>
      rule.requirementKeywords.some((keyword) => normalizedRequirement.includes(normalize(keyword)))
    );
  }

  function analyzeRequirement(requirement, syllabusText) {
    const text = String(syllabusText || "").trim();
    const normalizedText = normalize(text);
    const requirementRules = rulesForRequirement(requirement);

    if (/\[?확인 필요\]?/.test(requirement)) {
      return {
        status: "review",
        matchedTopics: [],
        evidence: [],
        explanation: "학교의 세부 선수과목 자체가 확정되지 않아 공식 요강 확인이 먼저 필요합니다."
      };
    }

    if (!requirementRules.length) {
      const words = normalize(requirement).split(/[^a-z0-9가-힣]+/).filter((word) => word.length >= 3);
      const directMatch = words.some((word) => normalizedText.includes(word));
      return {
        status: directMatch ? "review" : "gap",
        matchedTopics: [],
        evidence: directMatch ? findEvidence(text, words, 2) : [],
        explanation: directMatch
          ? "관련 표현은 찾았지만 이 선수과목의 세부 범위는 추가 확인이 필요합니다."
          : "이 선수과목과 직접 대응되는 내용을 PDF에서 찾지 못했습니다."
      };
    }

    const matchedRules = requirementRules.filter((rule) =>
      rule.evidenceKeywords.some((keyword) => normalizedText.includes(normalize(keyword)))
    );
    const evidence = findEvidence(
      text,
      matchedRules.flatMap((rule) => rule.evidenceKeywords),
      3
    );
    const isMultiCourseRequirement = /(2\s*학기|두\s*학기|1\s*년|전체\s*과정|i\s*[·&/]\s*ii|i·ii|two semesters|one year)/i.test(requirement);
    const allAreasMatched = matchedRules.length === requirementRules.length;

    if (allAreasMatched && evidence.length >= 2 && !isMultiCourseRequirement) {
      return {
        status: "likely",
        matchedTopics: matchedRules.map((rule) => rule.label),
        evidence,
        explanation: "요구 분야와 대응되는 학습 주제가 여러 곳에서 확인됩니다."
      };
    }

    if (matchedRules.length) {
      return {
        status: "review",
        matchedTopics: matchedRules.map((rule) => rule.label),
        evidence,
        explanation: isMultiCourseRequirement
          ? "관련 내용은 확인되지만 한 개 syllabus만으로 여러 학기·과목 요건 충족을 판단할 수 없습니다."
          : "일부 관련 내용은 확인되지만 요구 범위와 수준의 추가 대조가 필요합니다."
      };
    }

    return {
      status: "gap",
      matchedTopics: [],
      evidence: [],
      explanation: "이 선수과목과 직접 대응되는 학습 주제를 PDF에서 찾지 못했습니다."
    };
  }

  async function extractPdf(file, onProgress) {
    validateFile(file);
    if (!window.pdfjsLib) throw new Error("PDF 분석 도구를 불러오지 못했습니다. 페이지를 다시 열어 주세요.");

    const data = new Uint8Array(await file.arrayBuffer());
    const loadingTask = window.pdfjsLib.getDocument({ data });
    let pdfDocument;
    let pageCount = 0;
    let metadataTitle = "";
    try {
      pdfDocument = await loadingTask.promise;
      pageCount = pdfDocument.numPages;
      if (pageCount > MAX_PAGES) throw new Error("PDF는 50페이지 이하만 분석할 수 있어요.");

      try {
        const metadata = await pdfDocument.getMetadata();
        metadataTitle = metadata?.info?.Title || "";
      } catch (error) {
        metadataTitle = "";
      }

      const pages = [];
      for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
        const page = await pdfDocument.getPage(pageNumber);
        try {
          const content = await page.getTextContent();
          pages.push(pageItemsToText(content.items));
        } finally {
          page.cleanup();
        }
        if (typeof onProgress === "function") onProgress(pageNumber, pageCount);
      }

      const completeText = pages.filter(Boolean).join("\n\n").trim();
      const readableCharacters = (completeText.match(/[a-zA-Z가-힣0-9]/g) || []).length;
      if (readableCharacters < MIN_TEXT_LENGTH) {
        throw new Error("텍스트를 충분히 추출하지 못했습니다. 이미지로 스캔된 PDF라면 주요 내용을 직접 붙여넣어 주세요.");
      }

      const wasTruncated = completeText.length > MAX_TEXT_LENGTH;
      const text = completeText.slice(0, MAX_TEXT_LENGTH);
      return {
        fileName: file.name,
        pageCount,
        courseName: inferCourseName(text, metadataTitle, file.name),
        credits: inferCredits(text),
        text,
        wasTruncated
      };
    } catch (error) {
      if (error && error.name === "PasswordException") {
        throw new Error("암호로 보호된 PDF는 분석할 수 없어요. 암호를 해제한 파일을 선택해 주세요.");
      }
      throw error;
    } finally {
      try {
        if (pdfDocument) {
          await pdfDocument.destroy();
        } else if (typeof loadingTask.destroy === "function") {
          await loadingTask.destroy();
        }
      } catch (cleanupError) {
        // PDF.js cleanup failures must not replace the user-facing extraction error.
      }
    }
  }

  const currentScriptUrl = document.currentScript && document.currentScript.src;
  if (window.pdfjsLib && currentScriptUrl) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("../vendor/pdfjs/pdf.worker.min.js", currentScriptUrl).href;
  }

  window.SyllabusPdf = {
    extractPdf,
    analyzeRequirement,
    limits: { maxFileSize: MAX_FILE_SIZE, maxPages: MAX_PAGES, maxTextLength: MAX_TEXT_LENGTH }
  };
})();
