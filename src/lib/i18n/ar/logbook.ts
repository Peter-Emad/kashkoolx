/** Arabic counts: one, two, a few (3–10) take their own form; more go back to the singular. */
const s = (count: number, one: string, two: string, few: string) =>
	count === 1 ? one : count === 2 ? two : count >= 3 && count <= 10 ? few : one;

export const logbookPage = {
	notSaid: 'مش مكتوب',
	emptyTitle: 'لسه مفيش حاجة مكتوبة',
	emptyHint:
		'ملف XPeng مفيهوش أي داتا عن الأماكن — ولا إحداثية واحدة. اكتب كل مشوار بدأ منين وخلص فين، والصفحة دي هتتملي: الطرق اللي بتسوقها فعلًا، بتنزل إمتى عادةً، كل نوع مشوار بيتكلف كام، والكشكول مغطي كل كيلومتر ولا لأ.',
	labelTrip: 'اكتب مكان مشوار',
	title: 'الكشكول',
	summary: (labelled: string, trips: string, count: number, km: string) =>
		`${labelled} من ${trips} ${s(count, 'مشوار', 'مشوارين', 'مشاوير')} مكتوبين، في ${km}.`,
	writtenDown: 'المكتوب',
	ofTrips: (labelled: string, trips: string, count: number) =>
		`${labelled} من ${trips} ${s(count, 'مشوار', 'مشوارين', 'مشاوير')}`,
	routes: 'الطرق',
	mostDriven: (route: string) => `أكتر طريق: ${route}`,
	business: 'شغل',
	ofDistance: 'من المسافة المتسجلة',
	unaccounted: 'مش متغطي',
	continuous: 'الكشكول متصل',
	gaps: (count: string, n: number) => `${count} ${s(n, 'فجوة', 'فجوتين', 'فجوات')} بين المشاوير`,
	byPurpose: 'حسب نوع المشوار',
	byPurposeHint: (price: string) =>
		`المسافة والوقت والكهربا اتكلفت كام، بمتوسط ${price} للكيلووات ساعة.`,
	purpose: 'النوع',
	trips: 'المشاوير',
	distance: 'المسافة',
	cost: 'التكلفة',
	whenArrive: 'بتوصل إمتى',
	whenArriveHint: 'الوصول حسب اليوم والساعة، من المشاوير اللي بتخلص هناك.',
	arrivalsAt: (place: string) => `الوصول لـ ${place}`,
	arrivalsUnit: 'وصول',
	arrivals: (count: string, n: number) => `${count} ${s(n, 'مرة وصول', 'مرتين وصول', 'مرات وصول')}`,
	departures: (count: string, n: number) =>
		`${count} ${s(n, 'مرة خروج', 'مرتين خروج', 'مرات خروج')}`,
	commute: 'مشوار الشغل',
	commuteHint: 'المشوار اللي بتعمله أكتر من أي مشوار تاني، رايح وجاي.',
	out: 'رايح',
	outDetail: (time: string, place: string) => `${time} لـ ${place}`,
	back: 'راجع',
	backDetail: (time: string) => `${time} للبيت`,
	wanders: 'ميعاد الخروج بيتغير في حدود',
	wandersDetail: 'بين أبدر وأتأخر ميعاد',
	routesHint: 'المشوار المعتاد مش المتوسط، عشان زحمة يوم واحد ماتحسبش على الطريق كله.',
	route: 'الطريق',
	usually: 'عادةً',
	leaves: 'بتنزل',
	best: 'الأحسن',
	routeDetail: (km: string, weekday: string, weekend: string, last: string) =>
		`${km} في المجمل · ${weekday} في أيام الشغل، ${weekend} في الويك إند · آخر مرة ${last}`,
	trip: (index: number) => `مشوار ${index}`,
	completeness: 'الاكتمال',
	completenessHint:
		'الكشكول الكامل بيغطي كل كيلومتر العربية اتحركته، وده مهم لو بتحسب مشاوير الشغل.',
	unwritten: (count: string, n: number) =>
		n === 1 ? `فيه مشوار لسه ملوش أي حاجة مكتوبة.` : `${count} مشوار لسه ملهمش أي حاجة مكتوبة.`,
	labelNext: 'اكتب اللي بعده',
	gapExplain: (km: string, _n: number) =>
		`${km} ما بين آخر مشوار وأول اللي بعده. العربية اتحركت من غير ما الملف يسجل — غالبًا عشان اتسافت والمسجل نايم، أو في الفاصل بين ملفين.`
};

export const labelPage = {
	saveFailed: 'المشوار ده ماتحفظش.',
	stop: 'وقّف الكتابة',
	progress: 'المشاوير المكتوبة',
	sharedNote: 'الملف المتشارك ملوش كشكول بتاعك تكتب فيه.',
	opening: 'بنفتح الكشكول…',
	allLabelled: 'كل المشاوير اللي قدامك ليها أماكن',
	backToTrips: 'رجوع للمشاوير',
	labelled: (count: number) => (count === 1 ? 'مشوار واحد اتكتب' : `${count} مشوار اتكتبوا`),
	skipped: (count: number) => `${count} اتأجلوا لبعدين.`,
	download: 'تقدر تنزّل الكشكول من قايمة المشاوير، PDF أو Excel أو CSV.',
	toLogbook: 'روح على الكشكول',
	goSkipped: 'كمّل اللي اتأجلوا',
	details: 'تفاصيل',
	from: 'من',
	fromPlaceholder: 'بدأ منين',
	to: 'لـ',
	toPlaceholder: 'خلص فين',
	otherPlaces: 'أماكن تانية',
	pickPurpose: 'اختار النوع عشان تحفظ وتروح للمشوار اللي بعده',
	suggested: 'مقترح',
	back: 'رجوع',
	skip: 'فوّت',
	saveNoPurpose: 'احفظ من غير نوع'
};

export const tripsPage = {
	all: 'الكل',
	noPlaceYet: 'لسه ملوش مكان',
	saveFailed: 'الملاحظات دي ماتحفظتش.',
	filled: (count: number) => (count === 1 ? 'اتكتب مشوار واحد' : `اتكتب ${count} مشوار`),
	filledDetail: 'تقدر تغيّر أي واحد فيهم لوحده.',
	undo: 'تراجع',
	undoFailed: 'ماقدرناش نرجع.',
	started: 'بدأ',
	distance: 'المسافة',
	duration: 'المدة',
	topSpeed: 'أعلى سرعة',
	showTrips: 'اعرض المشاوير',
	trips: 'المشاوير',
	count: (count: number) => `${count} ${s(count, 'مشوار', 'مشوارين', 'مشاوير')}`,
	labelOneByOne: 'اكتبهم واحد واحد',
	allTrips: 'كل المشاوير',
	nextPrevious: 'اللي بعده / اللي قبله',
	previousTrip: 'المشوار اللي قبله في القايمة',
	nextTrip: 'المشوار اللي بعده في القايمة',
	nextUnlabelled: 'أول مشوار ملوش مكان',
	moving: (time: string) => `${time} حركة فعلية`,
	average: (speed: string) => `متوسط ${speed} وإنت ماشي`,
	energyUsed: 'الطاقة المستهلكة',
	regen: (share: string) => `${share} رجعت عن طريق الـ regen`,
	secondBySecond: 'ثانية بثانية',
	secondBySecondHint: 'اسحب على أي رسم عشان تقرّب؛ المؤشر مشترك بينهم.',
	forces: 'القوى',
	hardestAcceleration: 'أقوى تسارع',
	hardestBraking: 'أقوى فرملة',
	hardestCornering: 'أقوى لفة',
	longest: 'الأطول',
	median: 'المشوار المتوسط',
	every: 'كل المشاوير',
	everyHint: 'متقسمة حسب الفتيس وحركة العدّاد. اختار مشوار عشان تشوفه بالتفصيل وتكتب راح فين.',
	outOfRange: (count: number, range: string) =>
		count === 1
			? `فيه مشوار تاني من غير مكان برا ${range}.`
			: `فيه ${count} مشوار تاني من غير مكان برا ${range}.`,
	showWhole: 'اعرض السجل كله',
	habitsMatch: (count: number) =>
		count === 1 ? 'فيه مشوار شبه عاداتك.' : `فيه ${count} مشوار شبه عاداتك.`,
	habitsHint: 'نفس البداية، نفس المسافة، نفس وقت اليوم زي مشاوير إنت كتبتها قبل كده.',
	fill: (count: number) => (count === 1 ? 'املاه' : `املا الـ ${count}`),
	sortBy: 'رتّب حسب',
	newest: 'الأحدث الأول',
	oldest: 'الأقدم الأول',
	longestFirst: 'الأطول الأول',
	efficient: 'الأوفر الأول',
	route: 'الطريق',
	purpose: 'النوع',
	charge: 'الشحن',
	cost: 'التكلفة',
	per100: (unit: string) => `لكل 100 ${unit}`,
	costliest: 'الأغلى الأول',
	rexShort: 'REx',
	rangeExtender:
		'البطارية خلّصت المشوار ده بطاقة أكتر من اللي بدأت بيها: في عربية فيها موتور بنزين بيشحن (range extender)، الموتور كان بيشحنها. الملف مفيهوش أي إشارة للبنزين، فالبنزين ده مش محسوب في التكلفة.'
};
