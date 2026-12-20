// Sharing needs an account, which KashkoolX does not have: those strings are
// never shown and mirror English only to satisfy the catalog type.
export { shares, share, sharedPage } from '../en/detail';

export const detail = {
	chargingPower: 'قدرة الشحن',
	stateOfCharge: 'نسبة الشحن',
	powerAtPlug: 'القدرة عند الفيشة',
	speed: 'السرعة',
	powerTitle: 'القدرة اللي بتتسحب من البطارية، بالسالب وهي بتشحن من الفرامل',
	power: 'القدرة',
	charge: 'الشحن',
	accelerator: 'البنزينة',
	brake: 'الفرامل',
	pressed: 'متداسة',
	released: 'مسابة',
	driverTitle: 'السواق كان بيعمل إيه',
	steeringAngle: 'زاوية الدركسيون',
	steering: 'الدركسيون'
};

export const exportMenu = {
	failed: 'الملف ده ماتكتبش',
	pdfOffline: 'ملف الـ PDF محتاج نت أول مرة. الـ CSV والـ Excel لأ.',
	download: 'نزّل',
	rows: (count: number) => `${count} سطر، الأقدم الأول`,
	csvHint: 'لأي حاجة',
	xlsxHint: 'بتواريخ حقيقية',
	pdfHint: 'عشان تسلّمه'
};

export const notes = {
	saveFailed: 'الملاحظة دي ماتحفظتش.',
	saveFailedDetail: 'لسه موجودة، بس هتروح لما تقفل الصفحة.',
	title: 'المشوار ده راح فين؟',
	description: 'الملف مفيهوش أي داتا عن الأماكن. املا دي ويبقى عندك كشكول.',
	saving: 'بيتحفظ',
	from: 'من',
	fromPlaceholder: 'بدأ منين',
	to: 'لـ',
	toPlaceholder: 'خلص فين',
	purpose: 'النوع',
	usually: (purpose: string) => `المشاوير اللي زي دي عادةً ${purpose}.`,
	notes: 'ملاحظات',
	notesPlaceholder: 'أي حاجة تستاهل تفتكرها عن المشوار ده',
	/** Why a place is suggested, keyed by the English the suggester uses. */
	reasons: {
		'where the last trip ended': 'مكان ما آخر مشوار خلص',
		'where you usually set off at this hour': 'المكان اللي بتنزل منه عادةً الساعة دي',
		'somewhere you have set off from': 'مكان نزلت منه قبل كده',
		'the way back': 'طريق الرجوع',
		'same start, same distance': 'نفس البداية، نفس المسافة',
		'a trip you make at this hour': 'مشوار بتعمله الساعة دي',
		'about the same distance': 'تقريبًا نفس المسافة',
		'where you usually go at this hour': 'المكان اللي بتروحه عادةً الساعة دي',
		'a similar trip': 'مشوار شبهه'
	} as Record<string, string>
};
