import {
  CodeLockConfig,
  InputGradingConfig,
  MatchPairsConfig,
  OrderStepsConfig,
  SpotErrorConfig,
} from '../types/game';

export interface GradeResult {
  valid: boolean;
  isCorrect: boolean;
  isAlmost?: boolean;
  feedback: string;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/**
 * Normalize common Vietnamese math notation variants:
 * - decimal comma (0,15 -> 0.15)
 * - unicode minus / en-dash -> '-'
 * - superscripts ² ³ -> ^2 ^3
 */
export function normalizeRawMathString(raw: string): string {
  return raw
    .trim()
    .replace(/[\u2212\u2013\u2014]/g, '-')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/,/g, '.')
    .replace(/\s+/g, ' ');
}

function stripTrailingUnits(normalized: string): string {
  // Remove trailing measurement units or Vietnamese count words safely
  return normalized
    .replace(
      /\s*(cm\^3|cm3|cm|bạn|học sinh|hs|giờ|h|độ|°c|°|c)\s*$/i,
      ''
    )
    .trim();
}

interface ParsedNumberInfo {
  ok: boolean;
  value?: number;
  isFraction?: boolean;
  numerator?: number;
  denominator?: number;
}

function parseNumericToken(raw: string): ParsedNumberInfo {
  const cleaned = stripTrailingUnits(normalizeRawMathString(raw)).replace(
    /\s+/g,
    ''
  );
  if (!cleaned) return { ok: false };

  // Handle fraction a/b
  if (cleaned.includes('/')) {
    const parts = cleaned.split('/');
    if (parts.length !== 2) return { ok: false };
    const [numStr, denStr] = parts;
    if (
      !/^[+-]?\d+(\.\d+)?$/.test(numStr) ||
      !/^[+-]?\d+(\.\d+)?$/.test(denStr)
    ) {
      return { ok: false };
    }
    const num = Number(numStr);
    const den = Number(denStr);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) {
      return { ok: false };
    }
    return {
      ok: true,
      value: num / den,
      isFraction: Number.isInteger(num) && Number.isInteger(den),
      numerator: num,
      denominator: den,
    };
  }

  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(cleaned)) {
    return { ok: false };
  }
  const num = Number(cleaned);
  if (!Number.isFinite(num)) return { ok: false };
  return { ok: true, value: num, isFraction: false };
}

/**
 * Parses a univariate polynomial in x (e.g., "2x^2 + 6", "6 + 2x^2", "-x^2 + 5x - 4")
 * into a degree->coefficient map for order-independent comparison.
 */
function parsePolynomialCoefficients(
  raw: string
): Record<number, number> | null {
  const compact = normalizeRawMathString(raw)
    .toLowerCase()
    .replace(/[·*]/g, '')
    .replace(/\s+/g, '');

  if (!compact) return null;
  if (!/^[0-9x+\-^.]+$/.test(compact)) return null;

  // Split into signed terms using lookahead on + or -
  const formatted =
    compact[0] === '+' || compact[0] === '-' ? compact : `+${compact}`;
  const terms = formatted.match(/[+-][^+-]+/g);
  if (!terms || terms.join('') !== formatted) return null;

  const coeffs: Record<number, number> = {};

  for (const term of terms) {
    const sign = term[0] === '-' ? -1 : 1;
    const body = term.slice(1);
    if (!body) return null;

    if (!body.includes('x')) {
      if (!/^(\d+\.?\d*|\.\d+)$/.test(body)) return null;
      const val = sign * Number(body);
      if (!Number.isFinite(val)) return null;
      coeffs[0] = (coeffs[0] ?? 0) + val;
    } else {
      const xIndex = body.indexOf('x');
      const coeffPart = body.slice(0, xIndex);
      const powerPart = body.slice(xIndex + 1);

      let coeff = 1;
      if (coeffPart !== '') {
        if (!/^(\d+\.?\d*|\.\d+)$/.test(coeffPart)) return null;
        coeff = Number(coeffPart);
      }

      let power = 1;
      if (powerPart !== '') {
        if (!/^\^\d+$/.test(powerPart)) return null;
        power = Number(powerPart.slice(1));
      }

      const finalCoeff = sign * coeff;
      if (!Number.isFinite(finalCoeff) || !Number.isFinite(power)) return null;
      coeffs[power] = (coeffs[power] ?? 0) + finalCoeff;
    }
  }

  // Clean zero terms
  for (const deg of Object.keys(coeffs)) {
    const d = Number(deg);
    if (Math.abs(coeffs[d]) < 1e-9) {
      delete coeffs[d];
    }
  }
  return coeffs;
}

function polynomialsEqual(
  a: Record<number, number>,
  b: Record<number, number>
): boolean {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) {
    const d = Number(k);
    if (Math.abs((a[d] ?? 0) - (b[d] ?? 0)) > 1e-9) {
      return false;
    }
  }
  return true;
}

export function gradeInputAnswer(
  userRaw: string,
  config: InputGradingConfig
): GradeResult {
  if (!userRaw || !userRaw.trim()) {
    return {
      valid: false,
      isCorrect: false,
      feedback: 'Hãy nhập đáp án của bạn trước khi kiểm tra.',
    };
  }

  const normalizedCompact = normalizeRawMathString(userRaw)
    .toLowerCase()
    .replace(/\s+/g, '');

  if (config.acceptedStrings && config.acceptedStrings.length > 0) {
    const matchedExplicit = config.acceptedStrings.some(
      (s) =>
        normalizeRawMathString(s).toLowerCase().replace(/\s+/g, '') ===
        normalizedCompact
    );
    if (matchedExplicit) {
      return {
        valid: true,
        isCorrect: true,
        feedback: 'Chính xác! Đáp án hoàn toàn khớp.',
      };
    }
  }

  if (config.kind === 'number') {
    const parsed = parseNumericToken(userRaw);
    if (!parsed.ok || parsed.value === undefined) {
      return {
        valid: false,
        isCorrect: false,
        feedback: `Định dạng chưa hợp lệ. ${config.formatHint}`,
      };
    }

    const expected = config.numericValue ?? 0;
    const matchesValue = Math.abs(parsed.value - expected) < 1e-9;

    if (!matchesValue) {
      return {
        valid: true,
        isCorrect: false,
        feedback:
          'Chưa chính xác. Hãy kiểm tra lại phép tính hoặc dùng Gợi ý từng nấc nếu cần.',
      };
    }

    if (
      config.requireReducedFraction &&
      parsed.isFraction &&
      parsed.numerator !== undefined &&
      parsed.denominator !== undefined
    ) {
      const divisor = gcd(parsed.numerator, parsed.denominator);
      if (divisor > 1 && Math.abs(parsed.denominator) > 1) {
        return {
          valid: true,
          isCorrect: false,
          isAlmost: true,
          feedback:
            'Giá trị đã đúng, nhưng phân số chưa tối giản! Hãy rút gọn phân số về dạng tối giản nhé.',
        };
      }
    }

    return {
      valid: true,
      isCorrect: true,
      feedback: 'Chính xác! Lập luận và tính toán rất chuẩn.',
    };
  }

  // Algebraic expression grading
  const userPoly = parsePolynomialCoefficients(userRaw);
  const expectedPoly = parsePolynomialCoefficients(
    config.expressionValue ?? ''
  );

  if (!userPoly) {
    return {
      valid: false,
      isCorrect: false,
      feedback: `Biểu thức chứa ký tự chưa đúng quy cách. ${config.formatHint}`,
    };
  }

  if (expectedPoly && polynomialsEqual(userPoly, expectedPoly)) {
    return {
      valid: true,
      isCorrect: true,
      feedback: 'Chính xác! Biểu thức đại số đã được rút gọn chuẩn xác.',
    };
  }

  return {
    valid: true,
    isCorrect: false,
    feedback:
      'Kết quả biểu thức chưa khớp. Chú ý quy tắc đổi dấu khi phá ngoặc và cộng các hạng tử cùng bậc.',
  };
}

export function gradeSpotErrorAnswer(
  selectedStepIndex: number | null,
  correctedValueRaw: string,
  config: SpotErrorConfig
): GradeResult {
  if (selectedStepIndex === null) {
    return {
      valid: false,
      isCorrect: false,
      feedback: 'Hãy chọn bước đầu tiên chứa lỗi sai trong bài giải.',
    };
  }

  if (!correctedValueRaw || !correctedValueRaw.trim()) {
    return {
      valid: false,
      isCorrect: false,
      feedback: 'Hãy nhập kết quả đúng sau khi đã sửa lỗi.',
    };
  }

  const inputCheck = gradeInputAnswer(correctedValueRaw, config.correctionInput);
  if (!inputCheck.valid) {
    return inputCheck;
  }

  const stepCorrect = selectedStepIndex === config.correctErrorStepIndex;

  if (stepCorrect && inputCheck.isCorrect) {
    return {
      valid: true,
      isCorrect: true,
      feedback:
        'Xuất sắc! Bạn đã phát hiện đúng bẫy tư duy và sửa lại kết quả chính xác.',
    };
  }

  if (stepCorrect && !inputCheck.isCorrect) {
    return {
      valid: true,
      isCorrect: false,
      feedback:
        'Bạn đã chọn đúng bước bị sai đầu tiên! Tuy nhiên kết quả sau khi sửa chưa chính xác, hãy tính lại cẩn thận nhé.',
    };
  }

  if (!stepCorrect && inputCheck.isCorrect) {
    return {
      valid: true,
      isCorrect: false,
      feedback:
        'Kết quả cuối bạn tính rất chuẩn, nhưng hãy chọn lại đúng BƯỚC ĐẦU TIÊN phát sinh lỗi sai nhé.',
    };
  }

  return {
    valid: true,
    isCorrect: false,
    feedback:
      'Bước bạn chọn chưa phải lỗi sai đầu tiên và kết quả sửa cũng chưa khớp. Hãy rà soát từng phép biến đổi từ Bước 1.',
  };
}

export function gradeOrderStepsAnswer(
  orderedIds: string[],
  config: OrderStepsConfig
): GradeResult {
  if (orderedIds.length !== config.correctSteps.length) {
    return {
      valid: false,
      isCorrect: false,
      feedback: 'Danh sách bước chưa đầy đủ.',
    };
  }

  let matchCount = 0;
  for (let i = 0; i < config.correctSteps.length; i++) {
    if (orderedIds[i] === config.correctSteps[i].id) {
      matchCount++;
    }
  }

  if (matchCount === config.correctSteps.length) {
    return {
      valid: true,
      isCorrect: true,
      feedback: 'Hoàn hảo! Trình tự lập luận toán học hoàn toàn chặt chẽ.',
    };
  }

  return {
    valid: true,
    isCorrect: false,
    feedback: `Hiện có ${matchCount}/${config.correctSteps.length} bước đang ở đúng vị trí. Hãy kiểm tra mối liên hệ nhân - quả giữa các bước.`,
  };
}

export function gradeMatchPairsAnswer(
  userMapping: Record<string, string>,
  config: MatchPairsConfig
): GradeResult {
  const total = config.pairs.length;
  const filledCount = config.pairs.filter((p) => Boolean(userMapping[p.id])).length;

  if (filledCount < total) {
    return {
      valid: false,
      isCorrect: false,
      feedback: `Hãy ghép đủ cả ${total} cặp trước khi kiểm tra (đã ghép ${filledCount}/${total}).`,
    };
  }

  let correctCount = 0;
  for (const pair of config.pairs) {
    if (userMapping[pair.id] === pair.right) {
      correctCount++;
    }
  }

  if (correctCount === total) {
    return {
      valid: true,
      isCorrect: true,
      feedback: 'Chính xác tuyệt đối! Toàn bộ các cặp tương ứng đều khớp.',
    };
  }

  return {
    valid: true,
    isCorrect: false,
    feedback: `Đã khớp chính xác ${correctCount}/${total} cặp. Hãy rà soát lại các cặp còn lại hoặc dùng Gợi ý.`,
  };
}

export function gradeCodeLockAnswer(
  slotInputs: Record<string, string>,
  config: CodeLockConfig
): GradeResult {
  for (const slot of config.slots) {
    const val = (slotInputs[slot.key] ?? '').trim();
    if (!val) {
      return {
        valid: false,
        isCorrect: false,
        feedback: `Hãy điền đầy đủ cả ${config.slots.length} ô mã số trước khi mở khóa.`,
      };
    }
    const parsed = parseNumericToken(val);
    if (!parsed.ok) {
      return {
        valid: false,
        isCorrect: false,
        feedback: `Ô [${slot.key}] cần nhập một giá trị số hợp lệ.`,
      };
    }
  }

  let correctCount = 0;
  for (const slot of config.slots) {
    const parsed = parseNumericToken(slotInputs[slot.key] ?? '');
    if (
      parsed.ok &&
      parsed.value !== undefined &&
      Math.abs(parsed.value - slot.expectedValue) < 1e-9
    ) {
      correctCount++;
    }
  }

  if (correctCount === config.slots.length) {
    return {
      valid: true,
      isCorrect: true,
      feedback: 'Két dữ liệu đã mở khóa! Cả 3 mã số đều chính xác.',
    };
  }

  return {
    valid: true,
    isCorrect: false,
    feedback: `Đã giải đúng ${correctCount}/${config.slots.length} ô mã số. Hãy tính lại các ý còn lại để khớp toàn bộ ổ khóa.`,
  };
}
