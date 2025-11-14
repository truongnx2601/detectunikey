
// Detect TCVN3 mapping
const TCVN3_PATTERN = /[¸·¶º¨¾¼½Æ©µ¹ÐË¢§£¥]/;

// Detect VNI
const VNI_PATTERN = /[aAeEoOuUiIyY][1-9]/;

// Detect VIQR
const VIQR_PATTERN = /[aAeEoOuUiIyY][\^\+\?'\.~]/;

// Detect Unicode combining marks (NFD)
const COMBINING_PATTERN = /\p{M}/u;

export function detectInputMethod(text) {
  if (TCVN3_PATTERN.test(text)) return "TCVN3 (ABC)";
  if (VNI_PATTERN.test(text)) return "VNI";
  if (VIQR_PATTERN.test(text)) return "VIQR";
  if (COMBINING_PATTERN.test(text)) return "Unicode tổ hợp (NFD)";
  return "Unicode dựng sẵn (NFC)";
}
