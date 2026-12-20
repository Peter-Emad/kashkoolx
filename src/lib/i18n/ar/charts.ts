export const charts = {
	gg: {
		aria: (seconds: string) => `قوة اللف قصاد الفرامل والتسارع، ${seconds} ثانية سواقة`,
		accelerating: 'تسارع',
		braking: 'فرامل',
		left: 'شمال',
		right: 'يمين',
		ofDriving: (share: string) => `${share}% من السواقة`,
		never: 'عمرك ما وصلت هنا',
		caption: (seconds: string, extent: string) =>
			`${seconds} ثانية سواقة. كل دايرة ربع g؛ الحافة الخارجية ${extent} g.`
	},
	daily: {
		aria: 'المسافة في اليوم',
		notRecorded: 'ماتسجلش',
		notRecordedTitle: 'ماتسجلش'
	},
	histogram: {
		distribution: 'التوزيع',
		aria: (label: string, bins: number) => `${label}، ${bins} فئة`,
		peak: (value: string) => `الأكتر ${value}`,
		samples: (count: string, one: boolean) => `${count} ${one ? 'قراءة' : 'قراءات'}`
	},
	calendar: {
		distance: 'المسافة',
		perDay: (label: string) => `${label} في اليوم`,
		months: [
			'يناير',
			'فبراير',
			'مارس',
			'أبريل',
			'مايو',
			'يونيو',
			'يوليو',
			'أغسطس',
			'سبتمبر',
			'أكتوبر',
			'نوفمبر',
			'ديسمبر'
		],
		notRecordedDay: (day: string) => `${day}، ماتسجلش`,
		noExport: 'مفيش ملف بيغطي اليوم ده',
		busiest: 'أكتر يوم زحمة',
		rank: (place: number, of: number) => `رقم ${place} من ${of} يوم سواقة`,
		didNotMove: 'العربية ماتحركتش',
		notRecorded: 'ماتسجلش'
	},
	punchcard: {
		activity: 'نشاط السواقة',
		aria: (label: string) => `${label}، حسب اليوم والساعة`,
		ofWeek: (share: string) => `${share}% من الأسبوع`,
		never: 'أبدًا',
		caption: (label: string) => `${label}، حسب ساعة اليوم`,
		less: 'أقل',
		more: 'أكتر'
	},
	uplot: {
		overTime: (labels: string) => `${labels} مع الوقت`
	}
};
