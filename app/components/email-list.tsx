import * as stylex from "@stylexjs/stylex";
import { For } from "solid-js";

import { type Locale, toIntlLocale } from "#/i18n/config.ts";
import { Avatar } from "#/ui/Avatar.tsx";
import { base } from "#/ui/base.ts";
import { Skeleton } from "#/ui/Skeleton.tsx";
import {
	color,
	media,
	motion,
	radius,
	space,
	text,
	weight,
} from "#/ui/tokens.stylex.ts";
import type { Email } from "#contract";

const styles = stylex.create({
	list: {
		margin: 0,
		padding: 0,
		listStyleType: "none",
	},
	email: {
		display: "grid",
		gridTemplateColumns: "auto minmax(0, 1fr)",
		alignItems: "center",
		gap: space.md,
		width: "100%",
		paddingBlock: space.md,
		paddingInline: space.md,
		borderWidth: 0,
		borderRadius: radius.row,
		backgroundColor: {
			default: "transparent",
			":active": color.active,
			":hover:not(:active)": { default: null, [media.hover]: color.hover },
		},
		color: color.text,
		fontFamily: "inherit",
		fontSize: "inherit",
		// 写明行高：按钮默认不继承行高，占位行（不是按钮）要和它一样高。
		lineHeight: 1.35,
		textAlign: "start",
		cursor: "pointer",
		transitionDuration: motion.quick,
		transitionProperty: "background-color",
	},
	// 正在看的那一封：和右边打开的邮件同一种底色，看得出是一对。
	current: { backgroundColor: color.bg },
	body: { display: "grid", gap: space.xxs, minWidth: 0 },
	top: {
		display: "flex",
		alignItems: "baseline",
		justifyContent: "space-between",
		gap: space.md,
		minWidth: 0,
	},
	from: {
		minWidth: 0,
		overflow: "hidden",
		fontWeight: weight.medium,
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	time: {
		flexShrink: 0,
		color: color.muted,
		fontSize: text.sm,
		fontVariantNumeric: "tabular-nums",
		whiteSpace: "nowrap",
	},
	subject: {
		overflow: "hidden",
		// 方向跟着主题自己的文字走（dir="auto"），省略号才在它的末尾；位置仍然跟着页面。
		textAlign: "match-parent",
		color: color.muted,
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	// 占位行不能点。
	ghost: { pointerEvents: "none" },
	ghostAvatar: { width: "2.5rem", height: "2.5rem" },
	fromShort: { width: "5rem" },
	fromMedium: { width: "6.5rem" },
	fromLong: { width: "8.5rem" },
	subjectShort: { width: "42%" },
	subjectMedium: { width: "56%" },
	subjectLong: { width: "70%" },
});

// 占位行的宽度错开一点，看起来像真实的邮件列表。
const GHOST_ROWS = [
	{ from: styles.fromMedium, subject: styles.subjectLong },
	{ from: styles.fromShort, subject: styles.subjectShort },
	{ from: styles.fromLong, subject: styles.subjectMedium },
	{ from: styles.fromMedium, subject: styles.subjectShort },
	{ from: styles.fromShort, subject: styles.subjectLong },
];

// 写时刻，不写“几分钟前”：页面开着不动时，“1 分钟前”过一会儿就不对了。
// 今天的只写几点几分，今年的写月日和时刻，更早的只写日期。都按访客自己的时区。
function formatTime(timestamp: number, locale: Locale, now: number): string {
	const intlLocale = toIntlLocale(locale);
	const date = new Date(timestamp);
	const today = new Date(now);
	if (date.toDateString() === today.toDateString()) {
		return date.toLocaleTimeString(intlLocale, {
			hour: "2-digit",
			minute: "2-digit",
		});
	}
	if (date.getFullYear() === today.getFullYear()) {
		return date.toLocaleString(intlLocale, {
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	}
	return date.toLocaleDateString(intlLocale);
}

// 收件箱里的邮件：头像、发件人、时间，下面一行主题。点一行打开邮件，`current` 是正在看的那一封。
// `now` 是取数的那一刻，“今天”以它为准。
export function EmailList(props: {
	emails: Email[];
	locale: Locale;
	now: number;
	current: string | undefined;
	onOpen: (id: string) => void;
}) {
	return (
		<ul {...stylex.attrs(styles.list)}>
			<For each={props.emails} keyed={(email) => email.id}>
				{(email) => (
					<li>
						<button
							type="button"
							data-email={email().id}
							aria-current={email().id === props.current ? "true" : undefined}
							onClick={() => props.onOpen(email().id)}
							{...stylex.attrs(
								styles.email,
								email().id === props.current && styles.current,
								email().id === props.current && base.forcedEdge,
								base.focusRingInset,
							)}
						>
							<Avatar name={email().from_name || email().from_address} />
							<span {...stylex.attrs(styles.body)}>
								<span {...stylex.attrs(styles.top)}>
									<span dir="auto" {...stylex.attrs(styles.from)}>
										{email().from_name || email().from_address}
									</span>
									<span {...stylex.attrs(styles.time)}>
										{formatTime(email().time, props.locale, props.now)}
									</span>
								</span>
								<span dir="auto" {...stylex.attrs(styles.subject)}>
									{email().subject}
								</span>
							</span>
						</button>
					</li>
				)}
			</For>
		</ul>
	);
}

// 收件箱还没取回来时的占位：和真实的行是同一套结构和高度，邮件到了不会跳。
export function EmailListSkeleton() {
	return (
		<ul aria-hidden="true" {...stylex.attrs(styles.list)}>
			{GHOST_ROWS.map((row) => (
				<li>
					<div {...stylex.attrs(styles.email, styles.ghost)}>
						<Skeleton shape="round" xstyle={styles.ghostAvatar} />
						<span {...stylex.attrs(styles.body)}>
							<span {...stylex.attrs(styles.top)}>
								<span {...stylex.attrs(styles.from)}>
									<Skeleton xstyle={row.from} />
								</span>
							</span>
							<span {...stylex.attrs(styles.subject)}>
								<Skeleton xstyle={row.subject} />
							</span>
						</span>
					</div>
				</li>
			))}
		</ul>
	);
}
