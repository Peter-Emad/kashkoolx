export const range = {
	lastDays: (count: number) => `آخر ${count} يوم`,
	short: { 'last-7': '7 أيام', 'last-30': '30 يوم', 'last-90': '90 يوم' } as Record<string, string>,
	all: 'الكل',
	everything: 'كل حاجة',
	timeRange: 'الفترة',
	timeRangeIs: (label: string) => `الفترة: ${label}`,
	more: 'أكتر',
	moreRanges: 'فترات تانية',
	updating: 'بيتحدث',
	showingOnly: (label: string) => `بنعرض ${label} بس. المجاميع والرسومات للفترة دي، مش للملف كله.`,
	showEverything: 'اعرض كل حاجة',
	recent: 'الأخيرة',
	months: 'الشهور',
	years: 'السنين',
	from: 'من',
	to: 'لحد',
	apply: 'طبّق'
};

export const dropZone = {
	aria: 'حط ملفات الداتا هنا',
	title: 'حط ملف الـ ZIP أو ملفات الـ CSV هنا',
	hint: 'تقدر تحط كل الأجزاء مرة واحدة، وكذا شهر كمان. إحنا بنرتبهم ونوصلهم.',
	choose: 'اختار الملفات'
};

export const moved = {
	backupFailed: 'النسخة الاحتياطية ماتكتبتش',
	somethingWrong: 'حصلت مشكلة.',
	eyebrow: 'عنوان جديد',
	/** Followed by the new address, set apart. */
	title: (site: string) => `${site} بقى على`,
	lede: 'العنوان القديم ده بيخليك تاخد ملفاتك بس.',
	open: (host: string) => `روح على ${host}`,
	carryTitle: 'خد ملفاتك معاك',
	carryIntro: 'الملفات محفوظة حسب العنوان.',
	steps: (host: string) => [
		{ title: 'نسخة احتياطية', detail: 'بتكتب كل الملفات المحفوظة هنا في ملف واحد.' },
		{ title: `افتح ${host}`, detail: 'نفس التطبيق، في مكانه الجديد.' },
		{ title: 'حط الملف', detail: 'في صفحة البداية هناك. كل حاجة بترجع زي ما كانت.' }
	],
	kept: (count: number, size: string) =>
		count === 1 ? `ملف واحد محفوظ هنا، ${size}.` : `${count} ملفات محفوظة هنا، ${size}.`,
	notKept: 'مفيش حاجة محفوظة في المتصفح ده، فمفيش حاجة تتنقل.',
	unavailable: 'تخزين المتصفح ماتقريش، فمفيش حاجة تتعملها نسخة احتياطية.',
	backUp: 'نسخة احتياطية لكل حاجة'
};

export const offline = {
	update: 'فيه نسخة أحدث',
	updateDetail: 'اعمل reload عشان تستخدمها. اللي مفتوح دلوقتي هتحتاج تحطه تاني بعدها.',
	reload: 'Reload',
	ready: 'جاهز يشتغل من غير نت',
	readyDetail: 'التطبيق اتحفظ في المتصفح وبيفتح من غير نت. ملفاتك مش محفوظة: حطها تاني كل مرة.'
};

/** Notices raised by the stores rather than by a page. */
export const notices = {
	nothingRecorded: 'مفيش حاجة اتسجلت ساعتها',
	tooLittle: (label: string) => `${label} فيها داتا قليلة أوي تتعرض لوحدها.`,
	rangeFailed: 'الفترة دي ماتعرضتش',
	somethingWrong: 'حصلت مشكلة.',
	notKept: 'مفيش حاجة بتتحفظ',
	notKeptDetail: (_reason: string) => 'ملفك بيتقري في التابة دي بس. اقفلها وهيروح من الجهاز.',
	kept: 'اتحفظ في المتصفح',
	keptDetail: 'الملف ده اتحفظ على جهازك.',
	notCopied: 'الملف ده ماتنسخش على حسابك',
	restored: (count: number) => (count === 1 ? 'رجّعنا ملف واحد' : `رجّعنا ${count} ملفات`),
	restoredSkipped: (count: number) => `${count} ماينفعش نسخة التطبيق دي تقراهم.`,
	restoredListed: 'موجودين تحت، جاهزين يتفتحوا.',
	candidateOne: (board: string | null, rank: number) =>
		`${board ?? 'مشوارك'} هيبقى رقم ${rank} الشهر ده`,
	candidateMany: (count: number) => `${count} من مشاويرك هيدخلوا ترتيب الشهر`,
	candidateDetail: 'مفيش حاجة اتنشرت.',
	see: 'شوف',
	logbookUnreadable: 'الكشكول ماتقريش من المتصفح ده.'
};

export const loadErrors = {
	notExport: 'ده شكله مش ملف الداتا بتاع XPeng',
	notExportNamed: (name: string) => `الملف “${name}” مش من ملف داتا XPeng`,
	notExportHint:
		'حط ملف الـ ZIP زي ما نزل من xpeng.com/data-act. ماتفكهوش، وماتغيرش اسمه، وماتبعتهوش على واتساب الأول: ده ممكن يبوّظ الملفات.',
	empty: 'الملف فاضي، أو التحميل ماكملش',
	emptyHint: 'نزّل الـ ZIP تاني من xpeng.com/data-act. لينك التحميل بيفضل شغال 7 أيام.',
	twoCars: 'الملفات دي لعربيتين مختلفتين',
	twoCarsHint: 'افتح ملفات كل عربية لوحدها.',
	backup: 'ده ملف احتياطي من تطبيق تاني، مش ملف XPeng',
	generic: 'ماقدرناش نقرا الملف',
	genericHint:
		'نزّل الـ ZIP تاني من xpeng.com/data-act وحطه زي ما هو. لو لسه مش شغال، قولّنا على GitHub.',
	partial: 'فيه جزء من داتتك ناقص',
	partialHint:
		'الملف اتطلب من غير كل أنواع الداتا، فشوية صفحات هتفضل فاضية. المرة الجاية دوس “Select all” على xpeng.com/data-act.'
};

/** Asking for a bug report; see `#lib/report`. */
export const report = {
	title: 'حصلت مشكلة',
	detail:
		'شكلها مشكلة في KashkoolX. لو بلّغت عنها على GitHub هتساعد إنها تتصلح. هتشوف البلاغ قبل ما أي حاجة تتبعت.',
	action: 'بلّغ',
	link: 'بلّغ عن المشكلة دي على GitHub'
};

export const errors = {
	unreachable: 'مش قادرين نوصل لـ KashkoolX.',
	checkConnection: 'اتأكد من النت وجرّب تاني.',
	server: 'حصلت مشكلة في السيرفر.',
	fetch: 'ماقدرناش نجيبها.',
	localStore: 'التخزين المحلي ماتقريش.',
	linkRequest: 'اللينك ماتطلبش.',
	saveFailed: 'ماتحفظش.',
	noLogbookNote: 'مفيش كشكول مفتوح نحط فيه الملاحظة دي.',
	noLogbookNotes: 'مفيش كشكول مفتوح نحط فيه الملاحظات دي.'
};
