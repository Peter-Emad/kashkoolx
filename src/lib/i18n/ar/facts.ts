/**
 * The findings, in Egyptian Arabic. Each takes the numbers the analysis found
 * and the formatters, so the sentence order is the translation's own.
 */

import type { FactCatalog } from '../en/facts';

export const facts: FactCatalog = {
	distance: (p, f) => ({
		kicker:
			p.sources > 1
				? `في ${p.sources} ملفات، سقت في ${p.recordedDays} يوم`
				: `في ${p.recordedDays} يوم سقت`,
		value: f.distance(p.km),
		unit: f.units().distance,
		detail: `في ${p.trips} مشوار، بمتوسط ${f.distance(p.km / Math.max(1, p.recordedDays), 1)} ${f.units().distance} في اليوم.`
	}),
	'time-driving': (p, f) => ({
		kicker: 'الوقت ورا الدركسيون',
		value: f.duration(p.seconds),
		detail: `ده ${f.num(p.share * 100, 1)}% من الوقت المتسجل. الباقي العربية كانت راكنة.`
	}),
	'top-speed': (p, f) => ({
		kicker: 'أعلى سرعة وصلتلها',
		value: f.speed(p.speed),
		unit: f.units().speed,
		detail: `يوم ${f.when(p.time)}.`
	}),
	'longest-trip': (p, f) => ({
		kicker: 'أطول مشوار',
		value: f.distance(p.km),
		unit: f.units().distance,
		detail: `${f.duration(p.seconds)} يوم ${f.when(p.time)}.`
	}),
	'hardest-brake': (p, f) => ({
		kicker: 'أقوى فرملة',
		value: f.num(p.g, 2),
		unit: 'g',
		detail: Number.isFinite(p.speed)
			? `من ${f.speed(p.speed)} ${f.units().speed} يوم ${f.when(p.time)}. أي حاجة فوق 0.6 g تبقى فرملة طوارئ.`
			: `يوم ${f.when(p.time)}.`
	}),
	'energy-charged': (p, f) => ({
		kicker: 'الطاقة اللي شحنتها',
		value: f.num(p.kwh),
		unit: 'kWh',
		detail: `في ${p.sessions} شحنة.`
	}),
	'charging-spend': (p, f) => ({
		kicker: 'صرفت على الشحن',
		value: f.money(f.chargingCost(p.acKwh, p.dcKwh)),
		detail: `في ${p.sessions} شحنة: AC ${f.money(f.chargingCost(p.acKwh, 0))}، و DC ${f.money(f.chargingCost(0, p.dcKwh))}.`
	}),
	'petrol-savings': (p, f) => {
		const ev = f.chargingCost(p.acKwh, p.dcKwh);
		const petrol = f.petrolCost(p.km);
		return petrol >= ev
			? {
					kicker: `مقارنةً ببنزين ${f.fuelGrade()}، وفّرت`,
					value: f.money(petrol - ev),
					detail: `الشحن اتكلف ${f.money(ev)}. نفس المسافة بالبنزين كانت هتتكلف ${f.money(petrol)}.`
				}
			: {
					kicker: `مقارنةً ببنزين ${f.fuelGrade()}، الشحن كلّفك`,
					value: f.money(ev - petrol),
					unit: 'زيادة',
					detail: `الشحن اتكلف ${f.money(ev)}، والبنزين كان هيتكلف ${f.money(petrol)}. الشحن السريع هو الغالي.`
				};
	},
	'departure-rhythm': (p, f) => ({
		kicker: 'عادةً بتنزل الساعة',
		value: f.hour(p.hour),
		detail: `${p.count} من ${p.trips} مشوار بدأوا في الساعة دي. أبدر مرة كانت ${f.hour(p.earliest)} وأتأخر مرة ${f.hour(p.latest)}.`
	}),
	'commute-shape': (p) => ({
		kicker: 'مشاوير شكلها رايح جاي الشغل',
		value: `${p.count}`,
		unit: `من ${p.trips}`,
		detail:
			'قمتين واضحين — الصبح رايح، وبالليل راجع — وساعات هادية في النص. شكل أسبوع الشغل باين في الداتا من غير ما حد يسجل إنت رحت فين.'
	}),
	'scheduled-charging': (p, f) => ({
		kicker: 'الشحن بيبدأ الساعة',
		value: f.hour(p.hour),
		detail: `${p.count} شحنة بدأوا في الساعة دي. الانتظام ده معناه تايمر شحن مش عادة — غالبًا عشان سعر الكهربا بالليل.`
	}),
	'plug-in-habit': (p, f) => ({
		kicker: 'أكتر وقت بتشحن فيه',
		value: f.hour(p.hour),
		detail: `${p.count} من ${p.sessions} شحنة بدأوا حوالين الوقت ده. متوزعين على اليوم مش ثابتين على ميعاد، فدي عادة مش تايمر.`
	}),
	'charge-limit': (p) => ({
		kicker: 'بتوقف الشحن عند',
		value: `${p.limit}`,
		unit: '%',
		detail:
			'إنك توقف كل مرة عند نفس النسبة معناه إن فيه حد شحن متظبط في العربية. إنك تسيب البطارية تحت الـ 100% هي أسهل حاجة تطوّل عمرها.'
	}),
	'ac-only': (p, f) => ({
		kicker: 'عمرك ما شحنت سريع',
		value: f.num(p.maxKw, 1),
		unit: 'kW أعلى قدرة',
		detail:
			'كل شحنة في الفترة دي كانت عن طريق شاحن AC اللي في العربية. العربية تقدر على أكتر بكتير، بس ماحتاجتش — يعني الشحن بتاعك ماشي مع وقت الركنة.'
	}),
	'idle-days': (p, f) => ({
		kicker: 'أيام العربية ماتحركتش',
		value: `${p.count}`,
		detail: `${p.days.map(f.day).join('، ')}${p.count > p.days.length ? ' وأيام تانية' : ''}. العربية وهي راكنة برضه بتكتب سجل كامل كل ثانية.`
	}),
	'busiest-day': (p, f) => ({
		kicker: 'أكتر يوم شغل',
		value: f.distance(p.km),
		unit: f.units().distance,
		detail: `${f.day(p.day)}، فيه ${p.trips} مشوار و${f.duration(p.seconds)} سواقة.`
	}),
	'phantom-drain': (p, f) => ({
		kicker: 'الشحن اللي راح وهي راكنة',
		value: f.num(p.perDay, 1),
		unit: '%/يوم',
		detail: `متقاس في ${p.periods} فترات العربية فضلت فيها من غير ما حد يلمسها. حتى وهي نايمة، أنظمتها شغالة.`
	}),
	'implied-range': (p, f) => ({
		kicker: 'المسافة الحقيقية على شحنة كاملة',
		value: f.distance(p.km),
		unit: f.units().distance,
		detail: `محسوبة من اللي العربية نفسها بتتوقعه. كانت ما بين ${f.distance(p.min)} و${f.distance(p.max)} ${f.units().distance} حسب الجو وطريقة سواقتك.`
	}),
	'door-rhythm': (p, f) => ({
		kicker: 'الأبواب اتفتحت',
		value: f.num(p.count),
		unit: 'مرة',
		detail: `أكتر وقت الساعة ${f.hour(p.busiestHour)}${
			p.quiet
				? `، ولا مرة في الـ ${p.quiet.hours} ساعات ما بين ${f.hour(p.quiet.from)} و${f.hour(p.quiet.to)}`
				: ''
		}. كل دخول وخروج متسجل بالثانية.`
	}),
	'sample-count': (p, f) => ({
		kicker: 'لحظات متسجلة',
		value: f.num(p.samples),
		detail: `قراءة كل ثانية، بتغطي ${f.num(p.coverage * 100)}% من الوقت المتسجل. الفراغات هي وقت العربية نايمة — بتوقف تسجيل بدل ما تكتب أصفار.`
	}),
	'empty-columns': (p, f) => ({
		kicker: 'إشارات متسجلة فاضية',
		value: `${p.count}`,
		detail: `${p.keys.map(f.column).join('، ')}${p.count > p.keys.length ? ' وغيرهم' : ''} موجودين في كل سطر في الملف وفاضيين في كلهم. الملف بيستخدم نفس الشكل لكل العربيات، فعربيتك ملهاش حاجة تقولها في الأعمدة دي.`
	}),
	'duplicate-rows': (p, f) => ({
		kicker: 'سطور جت مرتين',
		value: f.num(p.count),
		detail:
			'سطور متطابقة ورا بعض — بصمة نظام داتا بيعيد البعت لما مايبقاش متأكد إنه وصل. لو اتحسبوا كانوا هيكبّروا كل المجاميع.'
	}),
	'undated-rows': (p, f) => ({
		kicker: 'سطور من غير وقت ينفع',
		value: f.num(p.count),
		detail:
			'متسجلة قبل 2015، أو بعيدة بسنين عن الباقي، أو من غير تاريخ خالص، غالبًا عشان ساعة العربية ماكانتش متظبطة. شيلناهم. لو فضلوا كانوا هيمطوا كل الرسومات على السنين اللي في النص.'
	}),
	'beijing-time': () => ({
		kicker: 'يومك بيبدأ الساعة',
		value: '18:00',
		detail:
			'الملف فيه عمود تاريخ جنب كل توقيت، وبيقلب على نص الليل بتوقيت بكين — يعني أول الليل عندك. لو اتجمعت الداتا بيه، مشوار بالليل هيتحسب على اليوم اللي بعده. التطبيق ده بيتجاهله وبيشتغل بالتوقيتات نفسها.'
	}),
	'pack-spread': (p, f) => ({
		kicker: 'أكبر فرق حرارة',
		value: f.num(p.spread),
		unit: '°C',
		detail: `ما بين أسخن وأبرد حتة في البطارية، يوم ${f.when(p.time)}. البطارية بتقول أنهي حساس، بس مش بتقول مكانه فين في العربية.`
	}),
	'tyre-weather': (p, f) => ({
		kicker: 'الكاوتش ماشي مع الجو',
		value: f.num(p.correlation, 2),
		unit: 'ارتباط',
		detail:
			'ضغط الكاوتش اليومي بيتحرك مع حرارة البطارية، اللي بتمشي مع الجو برا. عربيتك عاملة يوميات للطقس من غير ما تقصد.'
	}),
	'no-gps': () => ({
		kicker: 'سجلات الأماكن',
		value: 'مفيش',
		detail:
			'مفيش ولا إحداثية واحدة في الملف ده. العربية المتصلة أكيد عارفة كانت فين — الملاحة وخرايط الشحن والمساعدة على الطريق معتمدين على كده — بس ولا حاجة من دي في الداتا اللي اتدتلك.'
	}),
	'vin-repetition': (p, f) => ({
		kicker: 'رقم الشاسيه ظهر',
		value: f.num(p.rows),
		detail:
			'رقم الشاسيه بتاعك متكرر في كل سطر في كل ملف. بيعرّف العربية، ومن خلال الترخيص بيعرّفك إنت. التطبيق ده بيخبيه وعمره ما بيبعته لأي حتة.'
	}),
	'routine-exposure': (p) => ({
		kicker: 'روتينك، متعاد بناؤه',
		value: `${p.count} حدث`,
		detail:
			'فتح الأبواب لوحده بيوري إمتى بتنزل، إمتى بترجع، هل حد قعد ورا، وأنهي أيام ما خرجتش خالص. مش محتاج أي داتا عن الأماكن عشان توصف حياة بالتفصيل.'
	}),
	'second-resolution': () => ({
		kicker: 'دقة التسجيل',
		value: 'ثانية واحدة',
		detail:
			'السرعة، البنزينة، زاوية الدركسيون والفرامل كلهم بيتسجلوا كل ثانية والعربية صاحية. ده كفاية تعيد كل حركة، مش بس المشاوير.'
	})
};
