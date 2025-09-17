// Define constant pattern keys to avoid typos and ensure consistency
export const PATTERN_KEYS = {
  LATITUDE: 'LATITUDE_PATTERN',
  LONGITUDE: 'LONGITUDE_PATTERN',
  TRANSPORT_AUTHORITY_PERMIT: 'TRANSPORT_AUTHORITY_PERMIT_PATTERN',
  SAUDI_PLATE_NUMBER: 'SAUDI_PLATE_NUMBER',
  SAUDI_PLATE_NUMBER_NEW: 'SAUDI_PLATE_NUMBER_NEW',
  MANUFACTURING_YEAR: 'MANUFACTURING_YEAR',
  CHASSIS_NUMBER: 'CHASSIS_NUMBER_PATTERN',
  CHASSIS_NUMBER_FLEXIBLE: 'CHASSIS_NUMBER_PATTERN_FLEXIBLE',
  SERIAL_NUMBER: 'SERIAL_NUMBER_PATTERN',
  TEXT: 'TEXT_PATTERN',
  TEXT_ONLY: 'TTEXT_ONLY_PATTERN',
  NATIONAL_ID: 'NATIONAL_ID_PATTERN',
  UNIFIED_NUMBER: 'UNIFIED_NUMBER_PATTERN',
  NATIONAL_ID_START: 'NATIONAL_ID_START_PATTERN',
  UNIFIED_NUMBER_START: 'UNIFIED_NUMBER_START_PATTERN',
  ACCESS_POINT_NUMBER: 'ACCESS_POINT_NUMBER_PATTERN',
  CONTACT_EMAIL: 'CONTACT_EMAIL',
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
  [PATTERN_KEYS.SAUDI_PLATE_NUMBER_NEW]: /^(?:[A-Za-z]{3}|[\u0621-\u064A](\s[\u0621-\u064A]){2})(?:[- ]?)(?:[0-9]{1,4}|[٠-٩]{1,4})$/, // /^([A-Z]{3}-?[0-9]{4}|[\u0621-\u064A]{3}-?[\u0660-\u0669]{4})$/,
  [PATTERN_KEYS.MANUFACTURING_YEAR]: /^(?:(19\d{2}|20\d{2})|(?:\u0661\u0669[\u0660-\u0669]{2}|\u0662\u0660[\u0660-\u0669]{2}))$/,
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
  [PATTERN_KEYS.TEXT_ONLY]: /^(?=.*[^\s])[a-zA-Z\u0600-\u06FF\s]+$/,

  // Starts with 1 or 2
  [PATTERN_KEYS.NATIONAL_ID_START]: /^[12]/,

  // Starts with 7
  [PATTERN_KEYS.UNIFIED_NUMBER_START]: /^7/,

  // Starts with 1 or 2, followed by 9 digits
  [PATTERN_KEYS.NATIONAL_ID]: /^[12]\d{9}$/,

  // Starts with 7, followed by 9 digits
  [PATTERN_KEYS.UNIFIED_NUMBER]: /^7\d{9}$/,

  // نمط رقم التتبع - يسمح بأرقام تتراوح بين 1 و50 حرف/رقم
  [PATTERN_KEYS.ACCESS_POINT_NUMBER]: /^[A-Za-z0-9-]{1,50}$/,

  [PATTERN_KEYS.CONTACT_EMAIL]: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, ///^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
};

// Pattern descriptions 
export const PatternDescriptions = {
  en: {
    [PATTERN_KEYS.LATITUDE]: 'Must be a valid latitude between -90 and 90 degrees. Example: 24.7136',
    [PATTERN_KEYS.LONGITUDE]: 'Must be a valid longitude between -180 and 180 degrees. Example: 46.6753',
    [PATTERN_KEYS.TRANSPORT_AUTHORITY_PERMIT]: 'Must contain only letters, numbers, and hyphens. Example: ABC-123456',
    [PATTERN_KEYS.SAUDI_PLATE_NUMBER]: 'Must be 3-10 characters using Arabic/English letters, numbers, spaces or hyphens. Example: ب ت س 1234',
    [PATTERN_KEYS.SAUDI_PLATE_NUMBER_NEW]: 'Must be 3 letters and 4 digits maximum using Arabic/English letters and numbers, separated by space, no space or hyphen. Example: ABC-1 or ABC12 or ABC 1234',
    [PATTERN_KEYS.MANUFACTURING_YEAR]: 'Manufacturing Date must be a 4-digit calendar year. Example: 2001',
    [PATTERN_KEYS.CHASSIS_NUMBER]: 'Must be 8-17 alphanumeric characters (excluding I, O, and Q). Example: ABC123456789012',
    [PATTERN_KEYS.CHASSIS_NUMBER_FLEXIBLE]: 'Must be 5-25 alphanumeric characters (excluding I, O, and Q). Example: XYZ9876543210',
    [PATTERN_KEYS.SERIAL_NUMBER]: 'Must be 1-30 alphanumeric characters or hyphens. Example: SN12345678',
    [PATTERN_KEYS.TEXT]: 'Must contain only Arabic/English letters, spaces, periods and commas.',
    [PATTERN_KEYS.TEXT_ONLY]: 'Must contain only Arabic/English letters and spaces.',
    [PATTERN_KEYS.NATIONAL_ID_START]: 'Must start with 1 or 2. Example: 1097405555',
    [PATTERN_KEYS.UNIFIED_NUMBER_START]: 'Must start with 7. Example: 7001234567',
    [PATTERN_KEYS.NATIONAL_ID]: 'Must be exactly 10 digits and start with 1 or 2. Example: 1097405555',
    [PATTERN_KEYS.UNIFIED_NUMBER]: 'Must be exactly 10 digits and start with 7. Example: 7001234567',
    [PATTERN_KEYS.ACCESS_POINT_NUMBER]: 'Must be 1-50 alphanumeric characters or hyphens',
    [PATTERN_KEYS.CONTACT_EMAIL]: 'Must be a valid email address. Example: user@example.com',
  },
  ar: {
    [PATTERN_KEYS.LATITUDE]: 'يجب أن يكون خط عرض صالح بين -90 و 90 درجة. مثال: 24.7136',
    [PATTERN_KEYS.LONGITUDE]: 'يجب أن يكون خط طول صالح بين -180 و 180 درجة. مثال: 46.6753',
    [PATTERN_KEYS.TRANSPORT_AUTHORITY_PERMIT]: 'يجب أن يحتوي على أحرف وأرقام وشرطات فقط. مثال: ABC-123456',
    [PATTERN_KEYS.SAUDI_PLATE_NUMBER]: 'يجب أن يكون من 3 إلى 10 أحرف باستخدام الحروف العربية/الإنجليزية، الأرقام أو علامة الواصلة (-). مثال: ب ت س 1234',
    [PATTERN_KEYS.SAUDI_PLATE_NUMBER_NEW]: 'يجب أن يكون من 3 أحرف و 4 أرقام كحد أقصى باستخدام الحروف العربية/الإنجليزية والأرقام، مفصولة بمسافة، بدون مسافة أو علامة الواصلة (-). مثال: س ع د ١ أو س ع د١٢٣٤ أو س ع د-١٢٣',
    [PATTERN_KEYS.MANUFACTURING_YEAR]: 'يجب أن يكون تاريخ التصنيع سنةً تقويميةً مكونةً من أربعة أرقام. مثال: ٢٠٠١',
    [PATTERN_KEYS.CHASSIS_NUMBER]: 'يجب أن يكون من 8 إلى 17 حروف وأرقام (باستثناء I و O و Q). مثال: ABC123456789012',
    [PATTERN_KEYS.CHASSIS_NUMBER_FLEXIBLE]: 'يجب أن يكون من 5 إلى 25 حروف وأرقام (باستثناء I و O و Q). مثال: XYZ9876543210',
    [PATTERN_KEYS.SERIAL_NUMBER]: 'يجب أن يكون من 1 إلى 30 حروف وأرقام وعلامة الواصلة (-). مثال: SN12345678',
    [PATTERN_KEYS.TEXT]: 'يجب أن يحتوي على الحروف العربية/الإنجليزية والمسافات والنقاط والفواصل فقط.',
    [PATTERN_KEYS.TEXT_ONLY]: 'يجب أن يحتوي على الحروف العربية/الإنجليزية والمسافات فقط.',
    [PATTERN_KEYS.NATIONAL_ID_START]: 'يجب أن يبدأ بـ 1 أو 2. مثال: 1097405555',
    [PATTERN_KEYS.UNIFIED_NUMBER_START]: 'يجب أن يبدأ بـ 7. مثال: 7001234567',
    [PATTERN_KEYS.NATIONAL_ID]: 'يجب أن يكون 10 أرقام وتبدأ بـ 1 أو 2. مثال: 1097405555',
    [PATTERN_KEYS.UNIFIED_NUMBER]: 'يجب أن يكون 10 أرقام وتبدأ بـ 7. مثال: 7001234567',
    [PATTERN_KEYS.ACCESS_POINT_NUMBER]: 'يجب أن يكون من 1 إلى 50 حروف وأرقام وعلامة الواصلة (-).',
    [PATTERN_KEYS.CONTACT_EMAIL]: 'يجب أن يكون عنوان بريد إلكتروني صالح. مثال: user@example.com',
  }
};