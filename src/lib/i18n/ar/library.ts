export { tokens } from '../en/library';

export const library = {
	demonstration: 'داتا تجريبية',
	backupFailed: 'النسخة الاحتياطية ماتكتبتش',
	somethingWrong: 'حصلت مشكلة.',
	nothingCopied: 'مفيش حاجة اتنسخت',
	notCopied: (count: number) => (count === 1 ? 'ملف واحد ماتنسخش' : `${count} ملفات ماتنسخوش`),
	keptInAccount: (count: number) =>
		count === 1 ? 'محفوظ في حسابك' : `${count} ملفات محفوظة في حسابك`,
	keptInAccountDetail: 'هيفضلوا موجودين حتى لو المتصفح نسي كل حاجة.',
	linkCopied: 'اللينك اتنسخ',
	linkCopiedDetail: 'أي حد معاه اللينك يقدر يقرا الملف ده.',
	linkFailed: 'اللينك ماتعملش',
	removeFailed: 'ماتشالش من حسابك',
	removed: 'اتشال من حسابك',
	removedDetail: 'النسخة اللي في المتصفح زي ما هي.',
	fetchUnfinished: 'التحميل ماخلصش',
	fetchFailed: (count: number) => (count === 1 ? 'الملف ده ماتحملش' : 'فيه ملفات ماتحملتش'),
	title: 'الملفات اللي اتفتحت',
	intro: (_signedIn: boolean) => 'السجل بتاعك متكون من إيه. موجود في التابة دي بس.',
	keepAll: (count: number) => (count === 1 ? 'احفظه في حسابي' : `احفظ الـ ${count} في حسابي`),
	backUpAll: 'نسخة احتياطية لكل حاجة',
	removeAll: 'شيل كل حاجة',
	demo: 'تجريبي',
	groupSpan: (span: string, count: number, memory: string) =>
		`${span} في ${count} ملفات، لحد ${memory} من الذاكرة مرة واحدة.`,
	heavy: 'ده كتير على تابة واحدة.',
	openTogether: 'افتحهم كسجل واحد',
	both: 'محفوظ هنا وفي حسابك',
	inAccount: 'في حسابك',
	onlyHere: 'في المتصفح ده بس',
	entry: (days: number, km: string, trips: number, size: string) =>
		`${days} يوم · ${km} · ${trips} مشوار · ${size}`,
	more: 'حاجات تانية للملف ده',
	openAlone: 'افتحه لوحده',
	fetchOpen: 'حمّله وافتحه',
	backUp: 'نسخة احتياطية',
	keepInAccount: 'احفظه في حسابي',
	fetchHere: 'حمّله على المتصفح ده',
	shareExport: 'شارك الملف ده',
	removeAccount: 'شيله من حسابي',
	removeHere: 'شيله من المتصفح ده',
	usage: (count: number, size: string) => `${count} ملف واخدين ${size}`,
	quota: (size: string) => `من حوالي ${size} الموقع يقدر يستخدمهم.`,
	onDevice: 'على الجهاز ده.',
	evictionWarning: (_signedIn: boolean) =>
		'المتصفح ممكن يمسح التخزين بتاعه لوحده، فاحتفظ بملفات الـ ZIP الأصلية.',
	nothingHere: 'مفيش حاجة محفوظة في المتصفح ده.',
	confirmTitle: 'تشيل كل الملفات المحفوظة؟',
	confirmDetail: (count: number, size: string) =>
		`الـ ${count} كلهم، ${size}، هيتمسحوا من المتصفح ده. الملفات الأصلية اللي XPeng بعتتها زي ما هي.`,
	keepThem: 'سيبهم'
};
