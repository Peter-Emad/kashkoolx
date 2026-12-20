/** Words and formats shared across the app, and the frame around every page. */

export const common = {
	done: 'تمام',
	cancel: 'إلغاء',
	close: 'اقفل',
	save: 'احفظ',
	saving: 'بيتحفظ…',
	copy: 'انسخ',
	copied: 'اتنسخ',
	delete: 'امسح',
	remove: 'شيل',
	retry: 'جرّب تاني',
	loading: 'بيحمّل…',
	back: 'رجوع',
	next: 'اللي بعده',
	previous: 'اللي قبله',
	none: 'ولا حاجة',
	noReading: 'مفيش قراءة',
	demoData: 'داتا تجريبية',
	sharedWithYou: 'متشاركة معاك',
	dashboard: 'اللوحة',
	imprint: 'بيانات الناشر',
	privacy: 'الخصوصية',
	terms: 'الشروط',
	language: 'اللغة',
	themeLight: 'حوّل للوضع الفاتح',
	themeDark: 'حوّل للوضع الغامق',
	/** Joins a short list: "a, b and c". */
	andMore: 'وحاجات تانية',
	andOthers: 'وغيرهم'
};

export const welcome = {
	title: (site: string) => `أهلًا بيك في ${site}`,
	lede: 'اقرا الداتا اللي عربيتك XPeng بتسجلها، والتكاليف بالجنيه المصري. كام اختيار بسرعة الأول.',
	language: 'اللغة',
	vehicle: 'عربيتك XPeng',
	ev: 'كهربا بس (EV)',
	reev: 'فيها موتور بنزين بيشحن (EREV)',
	evHint:
		'التكاليف بتتحسب من أسعار الشحن بتاعتك. اخترت غلط؟ غيّرها في أي وقت من الداتا والإعدادات.',
	reevHint:
		'الملف مفيهوش داتا البنزين، فتقدر تكتب صرفت كام بنزين في الصفحة الرئيسية عشان تشوف التكلفة كلها.',
	petrol: 'البنزين اللي بتموّن بيه',
	petrolHint: 'التوفير بيتحسب قصاد عربية بنزين بتستخدم النوع ده.',
	prices: 'أسعار الشحن والبنزين',
	pricesEv: 'أسعار الشحن',
	pricesHint:
		'بادئين بأسعار مصر الحالية. بتشحن في البيت؟ حط سعر الكيلووات اللي على فاتورة الكهربا كسعر AC. تقدر تغيّر كل ده بعدين من الداتا والإعدادات.',
	privacy:
		'ملفك عمره ما بيترفع ولا بيتحفظ. المتصفح بيفتكر بس الاختيارات دي، واللغة، والوضع الفاتح أو الغامق.',
	start: 'يلا بينا'
};

export const glossary = {
	what: (term: string) => `يعني إيه “${term}”؟`,
	title: 'كلمات مهمة',
	labels: {
		kwh: 'الكيلووات ساعة (kWh)',
		acdc: 'شحن AC و DC',
		consumption: 'الاستهلاك (kWh/100 كم)',
		costPer100: 'التكلفة لكل 100 كم',
		regen: 'الـ Regen',
		soc: 'نسبة الشحن',
		range: 'المسافة المتوقعة',
		rex: 'موتور بنزين بيشحن (EREV)'
	},
	kwh: 'الكيلووات ساعة (kWh) وحدة طاقة، زي اللتر للبنزين. بتدفع بالكيلووات ساعة لما تشحن.',
	acdc: 'الـ AC شحن بطيء، في البيت أو على شاحن حيطة، غالبًا بالليل. الـ DC شحن سريع في المحطات العامة: أسرع بكتير، بس الكيلووات فيه أغلى.',
	dc: 'شحن سريع في محطات DC العامة: أسرع بكتير من الـ AC، بس الكيلووات فيه أغلى.',
	consumption:
		'الطاقة اللي العربية صرفتها في كل 100 كم. كل ما يقل يبقى أحسن، زي لترات البنزين في الـ 100 كم.',
	costPer100: 'الـ 100 كم كلفتك كام كهربا، بالأسعار بتاعتك.',
	regen: 'لما ترفع رجلك أو تفرمل، الموتور بيشتغل كمولّد ويرجّع طاقة للبطارية.',
	soc: 'نسبة الشحن: البطارية مليانة قد إيه، بالنسبة المئوية.',
	range: 'المسافة اللي العربية شايفة إنها تقدر تمشيها باللي فاضل في البطارية.',
	rex: 'موتور بنزين بيشحن (EREV): موتور بنزين بيشحن البطارية وإنت ماشي، عشان تقدر تروح أبعد من البطارية لوحدها.'
};

export const format = {
	weekdays: ['الحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'],
	daysHours: (days: number, hours: number) => `${days} يوم ${hours} ساعة`,
	units: {
		km: 'كم',
		kmh: 'كم/س',
		kwhPer100km: 'kWh/100 كم',
		mi: 'ميل',
		mph: 'ميل/س',
		miPerKwh: 'ميل/kWh'
	},
	seconds: (s: number) => `${s} ث`,
	minutes: (min: number, _short: boolean) => `${min} د`,
	hoursMinutes: (h: number, mm: string, _short: boolean) => `${h}س ${mm}د`
};

export const nav = {
	home: 'الرئيسية',
	trips: 'المشاوير والكشكول',
	tripsShort: 'المشاوير',
	tripsTab: 'المشاوير',
	logbookTab: 'الكشكول',
	energy: 'الشحن والبطارية',
	energyShort: 'الطاقة',
	chargingTab: 'الشحن',
	batteryTab: 'البطارية',
	insights: 'تحليلات',
	insightsOverviewTab: 'نظرة عامة',
	drivingTab: 'أسلوب السواقة',
	doorsTyresTab: 'الأبواب والكاوتش',
	explorerTab: 'مستكشف الإشارات',
	privacyTab: 'عارف إيه عنك',
	leaderboard: 'الترتيب',
	leaderboardShort: 'الترتيب',
	data: 'الداتا والإعدادات',
	dataShort: 'الداتا',
	sections: 'الأقسام',
	areaSections: (area: string) => `أقسام ${area}`
};

export const shell = {
	yourCar: 'عربيتك',
	community: 'المجتمع',
	openExport: 'افتح ملفك',
	replay: 'اتفرج على أهم اللحظات تاني',
	backToStart: (site: string) => `${site} — رجوع للبداية`,
	tripsWithoutPlace: (count: number) => `${count} مشوار من غير مكان`,
	madeBy: 'عمله',
	basedOn: (name: string) => `مبني على ${name}`,
	demoCar: 'عربية تجريبية',
	since: (label: string, date: string) => `${label} · من ${date}`,
	upTo: (date: string) => `لحد ${date}`,
	addNewer: 'زوّد داتا أحدث',
	dashDescription: 'المشاوير والشحن والبطارية وأسلوب السواقة، من ملف داتا عربيتك XPeng.'
};

export const progress = {
	gettingStarted: 'بنبدأ',
	phases: {
		reading: 'بنقرا الملفات',
		parsing: 'بنفك الإشارات',
		joining: 'بنرتب الخط الزمني',
		analyzing: 'بندوّر على أنماط',
		generating: 'بنجهز الداتا التجريبية',
		storing: 'بنحتفظ بنسخة في المتصفح',
		loading: 'بنقرا الملف المحفوظ',
		merging: 'بنوصل الخطوط الزمنية',
		packing: 'بنجهز النسخة الاحتياطية',
		restoring: 'بنرجّع من النسخة الاحتياطية',
		uploading: 'بننسخ على حسابك',
		downloading: 'بنجيب من حسابك'
	},
	streams: {
		status: 'الأبواب والكاوتش',
		operation: 'السواقة',
		power: 'البطارية والقدرة'
	},
	part: (index: number, count: number) => `ملف ${index} من ${count}`,
	bytesOf: (loaded: string, total: string) => `${loaded} من ${total}`,
	local: 'كل ده بيحصل جوه التابة دي في المتصفح. مفيش حاجة بتترفع.'
};

export const purpose = {
	business: 'شغل',
	commute: 'رايح جاي الشغل',
	private: 'شخصي',
	label: 'التصنيف'
};

export const findings = {
	whatStandsOut: 'إيه اللي لافت'
};
