export const battery = {
	fullRange: 'المسافة على شحنة كاملة',
	fullRangeDetail: (min: string, max: string) =>
		`عادةً من ${min} لـ ${max}، حسب تقدير العربية نفسها`,
	lostParked: 'اللي راح وهي راكنة',
	lostParkedDetail: (count: number, hours: string) =>
		`في ${count} مرات ركنة طويلة، مجموعهم ${hours} ساعة`,
	packTemp: 'حرارة البطارية',
	spreadDetail: (spread: string) => `أكبر فرق جوه البطارية كان ${spread} درجة`,
	socUsed: 'نطاق الشحن المستخدم',
	socUsedDetail: 'النطاق اللي البطارية عاشت فيه فعلًا الشهر ده',
	monthOfCharge: 'شهر شحن',
	monthOfChargeHint:
		'كل تفريغ وكل شحن. الخط بيتقطع لما العربية تكون نايمة، لأنها مابتسجلش حاجة ساعتها، والتوصيل فوق الفراغ هيبقى غلط.',
	charge: 'الشحن',
	predicted: 'المسافة المتوقعة',
	predictedHint: 'اللي العربية قالتلك إنه فاضل.',
	range: 'المسافة',
	packTempHint:
		'أسخن وأبرد حتة في البطارية. الفرق بينهم هو البطارية بتحاول تفضل متوازنة.',
	warmest: 'الأسخن',
	coolest: 'الأبرد',
	standing: 'الشحن اللي راح وهي واقفة',
	standingHint:
		'فترات طويلة من غير سواقة ولا شحن. العربية وهي راكنة لسه أنظمتها شغالة، والشحن بينزل بهدوء.',
	parkedFrom: 'ركنت من',
	for: 'لمدة',
	lost: 'راح'
};
