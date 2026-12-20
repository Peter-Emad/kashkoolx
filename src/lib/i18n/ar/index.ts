/**
 * The Arabic catalog, in Egyptian Arabic. It mirrors the English one key for
 * key; `Messages` makes sure nothing is missing.
 */

import type { Messages } from '../en/index';

import { common, welcome, glossary, format, nav, shell, progress, purpose, findings } from './core';
import { facts } from './facts';
import { columns } from './columns';
import { accountMenu } from './account';
import { wrapped } from './wrapped';
import { charts } from './charts';
import { range, dropZone, moved, offline, notices, loadErrors, report, errors } from './misc';
import { boards, claims, leaderboard } from './boards';
import { detail, exportMenu, shares, share, notes, sharedPage } from './detail';
import { tokens, library } from './library';
import { landing, howto } from './landing';
import { site, featuresPage, faqPage } from './site';
import { guidesPage, guides } from './guides';
import { verify, unsubscribe, accountPage } from './auth';
import { overview, spend } from './overview';
import { insights, privacyPage } from './insights';
import { battery } from './battery';
import { charging } from './charging';
import { doorsPage, drivingPage } from './driving';
import { explorer } from './explorer';
import { dataPage } from './data';
import { logbookPage, labelPage, tripsPage } from './logbook';

export const ar: Messages = {
	common,
	welcome,
	glossary,
	format,
	nav,
	shell,
	progress,
	purpose,
	findings,
	facts,
	columns,
	accountMenu,
	wrapped,
	charts,
	range,
	dropZone,
	moved,
	offline,
	notices,
	loadErrors,
	boards,
	claims,
	detail,
	exportMenu,
	shares,
	share,
	notes,
	tokens,
	library,
	landing,
	howto,
	site,
	featuresPage,
	faqPage,
	guidesPage,
	guides,
	verify,
	unsubscribe,
	accountPage,
	overview,
	spend,
	insights,
	privacyPage,
	battery,
	charging,
	doorsPage,
	drivingPage,
	explorer,
	dataPage,
	logbookPage,
	labelPage,
	tripsPage,
	leaderboard,
	sharedPage,
	report,
	errors
};
