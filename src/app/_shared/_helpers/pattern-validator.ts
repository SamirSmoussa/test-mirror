// Define constant pattern keys to avoid typos and ensure consistency
export const PATTERN_KEYS = {
  LATITUDE: 'LATITUDE_PATTERN',
  LONGITUDE: 'LONGITUDE_PATTERN',
  TRANSPORT_AUTHORITY_PERMIT: 'TRANSPORT_AUTHORITY_PERMIT_PATTERN',
  SAUDI_PLATE_NUMBER: 'SAUDI_PLATE_NUMBER',
  CHASSIS_NUMBER: 'CHASSIS_NUMBER_PATTERN',
  CHASSIS_NUMBER_FLEXIBLE: 'CHASSIS_NUMBER_PATTERN_FLEXIBLE',
  SERIAL_NUMBER: 'SERIAL_NUMBER_PATTERN',
  TEXT: 'TEXT_PATTERN',
  TEXT_ONLY: 'TTEXT_ONLY_PATTERN'
} as const;

export const Pattern = {
  // Latitude: -90 to 90 degrees
  [PATTERN_KEYS.LATITUDE]: /^-?([1-8]?[0-9](\.[0-9]+)?|90(\.0+)?)$/,
  
  // Longitude: -180 to 180 degrees
  [PATTERN_KEYS.LONGITUDE]: /^-?((1[0-7]|[0-9])?[0-9](\.[0-9]+)?|180(\.0+)?)$/,

  // Alphanumeric with hyphens
  [PATTERN_KEYS.TRANSPORT_AUTHORITY_PERMIT]: /^[a-zA-Z0-9\-]*$/,

  // نمط رقم لوحة الصهاريج في السعودية
  // يقبل شكل الأرقام والحروف العربية والإنجليزية
  // Must be 3-10 characters AND contain at least one non-space character
  [PATTERN_KEYS.SAUDI_PLATE_NUMBER]: /^(?=.*[^\s])[\u0621-\u064A\u0660-\u06690-9A-Za-z\s-]{3,10}$/,

  // نمط رقم الهيكل (الشاسيه) - يسمح بأرقام تتراوح بين 8 و17 حرف/رقم
  // عادة 17 حرف ورقم
  [PATTERN_KEYS.CHASSIS_NUMBER]: /^[A-HJ-NPR-Z0-9]{8,17}$/,
  
  // نمط أكثر مرونة - يسمح بأطوال من 5 حروف/أرقام فأكثر حتى 25
  [PATTERN_KEYS.CHASSIS_NUMBER_FLEXIBLE]: /^[A-HJ-NPR-Z0-9]{5,25}$/,

  // نمط الرقم التسلسلي - أرقام وحروف
  [PATTERN_KEYS.SERIAL_NUMBER]: /^[A-Za-z0-9-]{1,30}$/,

  // Text pattern with dots and commas - with lookahead to ensure at least one non-space character
  [PATTERN_KEYS.TEXT]: /^(?=.*[^\s])[a-zA-Z\u0600-\u06FF.,\s]+$/,
    
  // Text pattern with only letters - with lookahead to ensure at least one non-space character
  [PATTERN_KEYS.TEXT_ONLY]: /^(?=.*[^\s])[a-zA-Z\u0600-\u06FF\s]+$/
};

// Pattern descriptions using the constants
export const PatternDescriptions = {
  en: {
    [PATTERN_KEYS.LATITUDE]: 'Must be a valid latitude between -90 and 90 degrees',
    [PATTERN_KEYS.LONGITUDE]: 'Must be a valid longitude between -180 and 180 degrees',
    [PATTERN_KEYS.TRANSPORT_AUTHORITY_PERMIT]: 'Must contain only letters, numbers, and hyphens',
    [PATTERN_KEYS.SAUDI_PLATE_NUMBER]: 'Must be 3-10 characters using Arabic/English letters, numbers, spaces or hyphens',
    [PATTERN_KEYS.CHASSIS_NUMBER]: 'Must be 8-17 alphanumeric characters (excluding I, O, and Q)',
    [PATTERN_KEYS.CHASSIS_NUMBER_FLEXIBLE]: 'Must be 5-25 alphanumeric characters (excluding I, O, and Q)',
    [PATTERN_KEYS.SERIAL_NUMBER]: 'Must be 1-30 alphanumeric characters or hyphens',
    [PATTERN_KEYS.TEXT]: 'Must contain only Arabic/English letters and spaces',
    [PATTERN_KEYS.TEXT_ONLY]: 'Must contain only Arabic/English only'
  },
  ar: {
    [PATTERN_KEYS.LATITUDE]: 'يجب أن يكون خط عرض صالح بين -90 و 90 درجة',
    [PATTERN_KEYS.LONGITUDE]: 'يجب أن يكون خط طول صالح بين -180 و 180 درجة',
    [PATTERN_KEYS.TRANSPORT_AUTHORITY_PERMIT]: 'يجب أن يحتوي على أحرف وأرقام وشرطات فقط',
    [PATTERN_KEYS.SAUDI_PLATE_NUMBER]: 'يجب أن يكون من 3 إلى 10 أحرف باستخدام الحروف العربية/الإنجليزية، الأرقام، المسافات أو علامة الواصلة (-)',
    [PATTERN_KEYS.CHASSIS_NUMBER]: 'يجب أن يكون من 8 إلى 17 حرفًا رقميًا (باستثناء I و O و Q)',
    [PATTERN_KEYS.CHASSIS_NUMBER_FLEXIBLE]: 'يجب أن يكون من 5 إلى 25 حرفًا رقميًا (باستثناء I و O و Q)',
    [PATTERN_KEYS.SERIAL_NUMBER]: 'يجب أن يكون من 1 إلى 30 حرفًا رقميًا أو علامة الواصلة (-)',
    [PATTERN_KEYS.TEXT]: 'يجب أن يحتوي على الحروف العربية/الإنجليزية والمسافات فقط',
    [PATTERN_KEYS.TEXT_ONLY]: 'يجب أن يحتوي على الحروف العربية/الإنجليزية والمسافات فقط'
  }
};