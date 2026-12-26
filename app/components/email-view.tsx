import * as stylex from "@stylexjs/stylex";
import { createMemo, Errored, Loading, Show } from "solid-js";

import { getEmailBody } from "#/data.ts";
import { toIntlLocale } from "#/i18n/config.ts";
import { useDictionary } from "#/i18n/dictionary.ts";
import { Avatar } from "#/ui/Avatar.tsx";
import { base } from "#/ui/base.ts";
import { Button } from "#/ui/Button.tsx";
import { Icon } from "#/ui/Icon.tsx";
import { Spinner } from "#/ui/Spinner.tsx";
import {
	color,
	media,
	radius,
	space,
	text,
	weight,
} from "#/ui/tokens.stylex.ts";
import { useLocale } from "#/utils/locale.ts";
import type { Email } from "#contract";

const styles = stylex.create({
	root: {
		display: "grid",
		gridTemplateColumns: "minmax(0, 1fr)",
		gridTemplateRows: "auto auto minmax(0, 1fr)",
		gap: space.md,
		height: "100%",
		padding: space.md,
	},
	header: { display: "flex", alignItems: "flex-start", gap: space.xs },
	title: {
		flexGrow: 1,
		minWidth: 0,
		// 只有一行时和旁边的按钮居中对齐；很长的主题最多三行，免得把正文挤没。
		maxHeight: "5.25rem",
		margin: 0,
		paddingBlock: "0.3125rem",
		paddingInlineStart: { default: space.xs, [media.stacked]: 0 },
		overflowY: "auto",
		fontSize: text.lg,
		fontWeight: weight.semibold,
		lineHeight: "1.375rem",
		overflowWrap: "anywhere",
	},
	// 窄屏上正文换掉了列表，左上角是“返回”；宽屏上列表还在旁边，右上角是“关闭”。
	back: { display: { default: "none", [media.stacked]: "inline-flex" } },
	close: { display: { default: "inline-flex", [media.stacked]: "none" } },
	details: {
		display: "grid",
		// 窄屏上时间排到发件人下面，不和地址抢宽度。
		gridTemplateColumns: {
			default: "auto minmax(0, 1fr) auto",
			[media.narrow]: "auto minmax(0, 1fr)",
		},
		alignItems: "center",
		columnGap: space.md,
		margin: 0,
		paddingInline: space.xs,
	},
	from: { display: "grid", minWidth: 0, margin: 0, lineHeight: 1.4 },
	name: {
		overflow: "hidden",
		fontWeight: weight.medium,
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	address: {
		color: color.muted,
		fontSize: text.sm,
		overflowWrap: "anywhere",
	},
	time: {
		gridColumn: { default: null, [media.narrow]: "2" },
		alignSelf: "start",
		margin: 0,
		color: color.muted,
		fontSize: text.sm,
		fontVariantNumeric: "tabular-nums",
		lineHeight: "1.3125rem",
	},
	frame: {
		display: "block",
		width: "100%",
		height: "100%",
		borderWidth: 0,
		borderRadius: radius.xs,
		backgroundColor: color.paper,
	},
	placeholder: {
		display: "grid",
		placeItems: "center",
		color: color.muted,
		fontSize: text.sm,
	},
});

/**
 * 一封打开的邮件，填满它所在的一栏：主题、发件人、时间，正文放在沙箱 iframe 里
 * （只能点链接开新标签页）。标题带 data-reader-title，打开时焦点放在它上面。
 */
export function EmailView(props: { email: Email; onClose: () => void }) {
	const locale = useLocale();
	const { home, common } = useDictionary();
	const copy = home.modal;
	// 收件箱每刷新一次，邮件对象都是新的；只有真的换了一封才重新取正文。
	const id = createMemo(() => props.email.id);
	const body = createMemo(() => getEmailBody(id()));

	const empty = () => (
		<div {...stylex.attrs(styles.placeholder)}>{copy.empty}</div>
	);

	return (
		<article {...stylex.attrs(styles.root)}>
			<header {...stylex.attrs(styles.header)}>
				<Button
					variant="quiet"
					size="sm"
					icon
					aria-label={common.close}
					xstyle={styles.back}
					onClick={() => props.onClose()}
				>
					<Icon name="back" size={18} />
				</Button>
				<h2
					dir="auto"
					tabindex="-1"
					data-reader-title=""
					{...stylex.attrs(styles.title)}
				>
					{props.email.subject || copy.title}
				</h2>
				<Button
					variant="quiet"
					size="sm"
					icon
					aria-label={common.close}
					xstyle={styles.close}
					onClick={() => props.onClose()}
				>
					<Icon name="close" size={16} />
				</Button>
			</header>
			<dl {...stylex.attrs(styles.details)}>
				<Avatar name={props.email.from_name || props.email.from_address} />
				<div>
					<dt {...stylex.attrs(base.visuallyHidden)}>{copy.from}</dt>
					<dd {...stylex.attrs(styles.from)}>
						<Show when={props.email.from_name}>
							<span dir="auto" {...stylex.attrs(styles.name)}>
								{props.email.from_name}
							</span>
						</Show>
						<span {...stylex.attrs(styles.address)}>
							{props.email.from_address}
						</span>
					</dd>
				</div>
				<div {...stylex.attrs(styles.time)}>
					<dt {...stylex.attrs(base.visuallyHidden)}>{copy.time}</dt>
					<dd {...stylex.attrs(styles.time)}>
						{/* 和收件箱列表一样：按页面的语言写，按访客自己的时区算。 */}
						{new Date(props.email.time).toLocaleString(toIntlLocale(locale()), {
							dateStyle: "medium",
							timeStyle: "short",
						})}
					</dd>
				</div>
			</dl>
			<Errored fallback={empty()}>
				<Loading
					fallback={
						<div {...stylex.attrs(styles.placeholder)}>
							<Spinner label={copy.loading} />
						</div>
					}
				>
					<Show when={body()} fallback={empty()}>
						{(html) => (
							<iframe
								srcdoc={html()}
								title={copy.title}
								// 不给脚本、表单、同源等任何权限，只允许点链接时开新标签页，
								// 而且新标签页不继承沙箱（否则目标网站也用不了）。
								sandbox="allow-popups allow-popups-to-escape-sandbox"
								referrerpolicy="no-referrer"
								{...stylex.attrs(styles.frame)}
							/>
						)}
					</Show>
				</Loading>
			</Errored>
		</article>
	);
}
