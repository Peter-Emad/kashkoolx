export const explorer = {
	signals: 'الإشارات',
	signalsHint: 'اختار أي مجموعة إشارات وارسمهم مع بعض.',
	showEmpty: 'اعرض اللي ماتسجلش',
	empty: 'فاضية',
	choose: 'اختار إشارة',
	raw: 'الإشارات الخام',
	window: (from: string, to: string) => `${from} – ${to} · اسحب عشان تقرّب`,
	resetZoom: 'رجّع التقريب',
	saveCsv: 'احفظ CSV',
	selectHint: 'اختار إشارة أو أكتر من القايمة.',
	contain: 'الإشارات دي فيها إيه',
	range: 'المدى',
	reportedIn: 'متسجلة في',
	ofSamples: (share: string) => `${share}% من القراءات`
};
