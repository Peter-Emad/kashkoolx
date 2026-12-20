export const doorsPage = {
	doors: {
		ldcu_driverdoorajarst: 'السواق',
		rdcu_psngrdoorajarst: 'الراكب',
		ldcu_rldoorajarst: 'ورا شمال',
		rdcu_rrdoorajarst: 'ورا يمين'
	} as Record<string, string>,
	wheels: ['قدام شمال', 'قدام يمين', 'ورا شمال', 'ورا يمين'],
	schedule: 'عربيتك عارفة مواعيدك',
	scheduleHint:
		'كل مرة باب اتفتح، حسب اليوم والساعة. مش محتاج أي داتا عن الأماكن عشان تبان شكل أسبوعك: ده بس أنهي باب اتفتح وإمتى.',
	openings: 'فتح الأبواب',
	openingsCount: (count: string) => `${count} مرة`,
	recorded: 'مرات الفتح المتسجلة',
	busiestHour: 'أكتر ساعة',
	neverBetween: 'ولا مرة ما بين',
	quietDetail: (hours: number) => `${hours} ساعات هدوء تام، كل يوم`,
	longestOpen: 'أطول وقت باب فضل مفتوح',
	aDoor: 'باب',
	doorName: (door: string) => `باب ${door}`,
	rearNote:
		'لما الأبواب اللي ورا تتفتح يبقى فيه حد تاني كان في العربية. ومع المواعيد، ده شهر كامل من دخول وخروج البيت، متسجل بالثانية، من إشارة معمولة أصلًا عشان تنبهك إن فيه باب مش مقفول.',
	tyres: 'ضغط الكاوتش، والجو',
	tyresHint:
		'الوسيط اليومي لكل عجلة. الضغط بيمشي مع حرارة الجو، فده كمان سجل لدرجة حرارة الشهر.',
	pressureRange: 'نطاق الضغط',
	pressureSteps: 'بيتسجل بخطوات 2.75 kPa، عشان كده الخطوط شكلها سلالم',
	change: 'التغيير خلال الشهر',
	front: 'kPa قدام',
	rear: (value: string) => `ورا ${value} kPa`,
	tracks: 'ماشي مع الحرارة',
	tracksDetail: 'الارتباط بحرارة البطارية، اللي بتمشي مع حرارة الجو برا',
	empty: 'إشارات عربيتك عمرها ما ملتها',
	emptyHint: 'الأعمدة دي موجودة في كل سطر في الملف وفاضية في كلهم.',
	emptyNote:
		'الملف بيستخدم نفس الشكل لكل موديلات XPeng، فالعربية بتسيب خانات فاضية لأي حاجة مش موجودة فيها. أماكن الشبابيك وفتحة الشنطة موجودين للعربيات اللي بتسجلهم؛ عربيتك مش منهم.'
};

export const drivingPage = {
	hardestBraking: 'أقوى فرملة',
	hardestAcceleration: 'أقوى تسارع',
	fastest: 'أسرع لحظات',
	topSpeed: 'أعلى سرعة',
	hardestStop: 'أقوى وقفة',
	emergency: 'أكتر من 0.6 g تبقى فرملة طوارئ',
	hardestLaunch: 'أقوى انطلاقة',
	fullThrottle: 'انطلاق بالبنزينة على الآخر',
	above100: (speed: string) => `الوقت فوق ${speed}`,
	ofMoving: (time: string) => `من ${time} حركة`,
	grip: 'استخدمت قد إيه من التماسك',
	gripHint:
		'كل ثانية سواقة متحطة حسب القوى اللي على العربية: الفرامل والتسارع فوق وتحت، واللف شمال ويمين. السواقة الهادية بتملى علامة زائد ضيقة، والسواقة الجامدة بتملى دايرة.',
	speeds: 'السرعات اللي بتسوق بيها فعلًا',
	speedsHint: 'الوقت عند كل سرعة، من غير الوقوف.',
	speedMoving: 'السرعة وإنت ماشي',
	pedal: 'بتدوس البنزينة قد إيه',
	pedalHint: 'مكان دواسة البنزين كل ما كانت متداسة.',
	pedalLabel: 'دواسة البنزين',
	atSpeed: (speed: string) => `على ${speed}`
};
