export const spend = {
	title: 'صرفت كام على الشحن',
	spent: 'صرفت على الشحن',
	spentDetail: (sessions: number) =>
		sessions === 1
			? 'في شحنة واحدة.'
			: sessions === 2
				? 'في شحنتين.'
				: sessions <= 10
					? `في ${sessions} شحنات.`
					: `في ${sessions} شحنة.`,
	per100: (unit: string) => `كل 100 ${unit}`,
	per100Detail: (perKm: string) => `${perKm} للكيلومتر، بالأسعار بتاعتك.`,
	perDay: 'في اليوم، في المتوسط',
	perDayDetail: (days: number) => `على ${days} يوم متسجل.`,
	dcShare: 'منها على الشحن السريع DC',
	dcShareDetail: (ac: string, dc: string) => `AC ${ac} · DC ${dc}`,
	priciest: 'أغلى شحنة',
	priciestDetail: (when: string, dc: boolean) => `${when}، على ${dc ? 'DC' : 'AC'}.`,
	saved: (grade: string) => `وفّرت مقارنةً ببنزين ${grade}`,
	costlier: (grade: string) => `أكتر من بنزين ${grade}`,
	petrolDetail: (petrol: string) => `نفس المسافة بالبنزين: ${petrol}.`,
	assumption: (litres: string, grade: string, price: string) =>
		`* مقارنةً بعربية بنزين بتصرف ${litres} لتر/100 كم بنزين ${grade} بسعر ${price} للتر. تقدر تغيّرهم من الداتا والإعدادات.`,
	fuelSpent: 'البنزين اللي موّنته',
	fuelSpentHint:
		'الملف مفيهوش داتا البنزين، فاكتب صرفت كام بنزين في الفترة دي عشان تشوف التكلفة كلها.',
	fuelSpentLabel: 'البنزين اللي صرفته في الفترة دي',
	total: 'الشحن والبنزين مع بعض',
	totalDetail: (charging: string, fuel: string) => `شحن ${charging} + بنزين ${fuel}.`,
	previous: 'الكارت اللي قبله',
	next: 'الكارت اللي بعده',
	seeIt: 'شوف الشحنة دي',
	seeTrips: 'شوف مشاويرك',
	seeCharging: 'شوف الشحن'
};

export const overview = {
	attention: 'حاجات تستاهل تاخد بالك منها',
	logbookComplete: (share: string) => `الكشكول متكمّل ${share}`,
	noPlaceYet: (count: number, formatted: string) =>
		count === 1 ? 'فيه مشوار لسه ملوش مكان' : `${formatted} مشوار لسه ملهمش مكان`,
	suggestionsFrom: 'الاقتراحات بتيجي من المشاوير اللي إنت كتبتها قبل كده.',
	labelTrips: 'اكتب أماكن المشاوير',
	keepUnbroken: 'خلّي السجل متصل',
	recordStops: (date: string) => `سجلك بيقف يوم ${date}`,
	requestBy: (date: string) => `اطلب الملف الجاي قبل ${date}`,
	thirtyDays: 'XPeng بتحتفظ بآخر 30 يوم بس. حط الملفات الجديدة وهي تتوصل باللي قبلها.',
	requestAtXpeng: 'اطلبها من XPeng',
	addData: 'زوّد داتا',
	monthly: 'ترتيب الشهر',
	longestDrive: (km: string) => `أطول مشوار ليك: ${km}`,
	seeStands: 'شوف ترتيبك.',
	seeBoards: 'شوف الترتيب',
	highlightsIn: (count: number) => `أهم اللحظات، في ${count} لقطة`,
	wouldNotAsk: 'حاجات ماكنتش هتفكر تسأل عنها',
	play: 'شغّل',
	atAGlance: 'نظرة سريعة',
	distance: 'المسافة',
	tripsOver: (trips: string, days: number) => `${trips} مشوار في ${days} يوم`,
	timeDriving: 'وقت السواقة',
	ofRecorded: (share: string) => `${share} من الوقت المتسجل`,
	energyCharged: 'الطاقة المشحونة',
	sessions: (count: number) => `${count} شحنة`,
	chargingCost: 'تكلفة الشحن',
	atPrice: (ac: string, dc: string) =>
		`AC بـ ${ac} · DC بـ ${dc} للكيلووات ساعة، تقدر تغيّرهم من الداتا`,
	petrolCost: 'نفس المسافة بالبنزين',
	saved: (amount: string, grade: string) => `وفّرت ${amount} مقارنةً ببنزين ${grade}`,
	costlier: (amount: string, grade: string) => `${amount} أكتر من بنزين ${grade}`,
	monthlyCosts: 'كل شهر اتكلف كام',
	monthlyCostsHint: (grade: string) =>
		`الشحن بأسعار AC و DC بتاعتك، قصاد بنزين ${grade} لنفس المسافة.`,
	monthlyCostsHintEv: 'الشحن بأسعار AC و DC بتاعتك.',
	month: 'الشهر',
	petrolShort: (grade: string) => `بنزين ${grade}`,
	savedShort: 'وفّرت',
	monthlyCostsNote:
		'الشهر بيتحسب حسب ميعاد بداية كل مشوار أو شحنة، بتوقيتك. غيّر الأسعار من صفحة الداتا.',
	consumption: 'الاستهلاك',
	odometerNow: (km: string) => `العدّاد دلوقتي ${km}`,
	perDay: 'المسافة في اليوم',
	perDayHint: 'اختار يوم عشان تشوف حصل فيه إيه. الخط المتقطع: متوسطك اليومي.',
	busiest: 'أكتر يوم:',
	trips: 'المشاوير',
	driving: 'سواقة',
	charged: 'شحن',
	latestTrips: 'آخر المشاوير',
	allTrips: (count: string) => `كل الـ ${count} مشوار`,
	noPlace: 'لسه ملوش مكان',
	latestCharging: 'آخر الشحنات',
	allSessions: (count: string) => `كل الـ ${count} شحنة`,
	dcFast: 'DC سريع',
	ac: 'AC',
	noCharging: 'مفيش شحن في الفترة دي.',
	coverage: 'التسجيل بيغطي إيه',
	coverageHint: 'العربية بتسجل كل ثانية، بس وهي صاحية بس.',
	coverageSources: (sources: number, days: number) =>
		`الـ ${sources} ملفات دول بيغطوا ${days} يوم مع بعض.`,
	samples: 'القراءات المتسجلة',
	samplesDetail: (share: string) => `${share} من كل ثانية الملفات بتغطيها`,
	silence: 'أطول سكوت',
	silenceDetail: 'أطول وقت العربية فضلت فيه من غير ما تكتب أي حاجة',
	signals: 'الإشارات المتسجلة',
	signalsDetail: (count: number) => `فيه ${count} كمان موجودين في الملف بس عمرهم ما اتملوا`
};
