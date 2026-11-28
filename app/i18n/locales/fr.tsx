import type { ParentProps } from "solid-js";

import { type Dictionary, DictionaryContext } from "../dictionary.ts";

export const dictionary: Dictionary = {
	home: {
		title: "Email temporaire gratuit sans inscription | smail.pw",
		description:
			"Créez un email temporaire gratuit (temp mail) en un instant sur smail.pw. Une boîte jetable pour vos codes OTP, vos inscriptions rapides et moins de spam.",
		keywords:
			"smail, smail temp mail, email temporaire, email jetable, temp mail, générateur d'email temporaire, email sans inscription, code otp, boite mail temporaire, smail.pw",
		heroTitle: "Une boîte email temporaire en un clic.",
		heroDescription:
			"Créez en quelques secondes une adresse email temporaire pour vos inscriptions et vos codes OTP. L'adresse ne change jamais, sauf si vous décidez d'en changer.",
		copy: "Copier",
		copied: "Copié",
		deleteAddress: "Supprimer l'adresse",
		replaceAddress: "Remplacer l'adresse",
		replaceConfirmTitle: "Remplacer cette adresse ?",
		deleteConfirmTitle: "Supprimer cette adresse ?",
		confirmBody:
			"Vous ne pourrez plus ouvrir {address} ni sa boîte de réception. Cette action est irréversible.",
		generating: "Génération...",
		noAddressTitle: "Pas encore d'adresse jetable",
		noAddressDescription:
			"Générez une adresse temporaire pour vos inscriptions et vos vérifications ponctuelles.",
		generateAddress: "Générer une adresse",
		actionFailed: "Cela n'a pas fonctionné. Veuillez réessayer.",
		loadFailedTitle: "Impossible de charger votre boîte de réception",
		loadFailedDescription: "Vérifiez votre connexion et réessayez.",
		newEmails: "Nouveaux e-mails : {count}",
		inboxTitle: "Derniers emails",
		emptyInboxTitle: "Votre boîte de réception vous attend",
		emptyInboxDescription:
			"Aucun email pour l'instant. Les messages apparaîtront ici instantanément.",
		refreshInbox: "Actualiser",
		refreshingInbox: "Actualisation...",
		liveOn: "Réception en direct",
		liveOff: "Déconnecté, reconnexion en cours",
		safetyHint:
			"N'utilisez pas cette adresse pour la banque, le travail ou les codes de comptes importants. Elle est conservée à long terme par défaut, sans garantie.",
		badge: "L'adresse reste la même · Sans inscription",
		modal: {
			title: "Aperçu du message",
			from: "De",
			time: "Heure",
			loading: "Chargement...",
			empty: "Aucun contenu",
		},
		narrative: {
			title: "Pourquoi utiliser l'email temporaire smail.pw",
			description:
				"smail.pw est un générateur d'email temporaire gratuit (temp mail) pour les inscriptions à faible risque, la vérification par OTP et les téléchargements ponctuels. Créez une boîte jetable en quelques secondes et gardez la même adresse tant que vous ne la changez pas.",
			points: [
				"Idéal pour s'inscrire avec un email temporaire et recevoir des codes de vérification",
				"Ni inscription ni mot de passe : votre temp mail est prêt tout de suite",
				"Les nouveaux emails s'affichent d'eux-mêmes, sans avoir à actualiser sans cesse",
				"Pour la banque, le travail et les comptes liés à votre identité, utilisez une boîte mail permanente",
			],
		},
		jsonLdDescription:
			"smail.pw fournit des boîtes email temporaires gratuites (temp mail) pour l'inscription et la vérification par OTP, avec une adresse qui reste la même tant que vous ne la changez pas.",
	},
	layout: {
		siteSubtitle: "boîte temporaire",
		about: "À propos",
		faq: "FAQ",
		blog: "Blog",
		contact: "Contact",
		privacy: "Confidentialité",
		terms: "Conditions d'utilisation",
		agents: "smails pour les agents IA",
		language: "Langue",
		skipToContent: "Aller au contenu",
		mainNav: "Principale",
		footerNav: "Pied de page",
		copyright: "Boîte de réception propre, identité préservée.",
	},
	common: {
		close: "Fermer",
		cancel: "Annuler",
	},
	guides: {
		title: "Guides populaires sur l'email temporaire",
		items: [
			{
				label: "Email temporaire sans inscription",
				path: "/temporary-email-no-registration",
			},
			{
				label: "Email jetable pour vérification",
				path: "/disposable-email-for-verification",
			},
			{
				label: "Email temporaire pour inscription",
				path: "/temporary-email-for-registration",
			},
			{
				label: "Email temporaire en ligne",
				path: "/online-temporary-email",
			},
		],
	},
	contact: {
		metaTitle: "Contact | smail.pw",
		metaDescription:
			"Contactez smail.pw : laissez-nous un message pour une question, un retour ou une proposition de collaboration.",
		title: "Contacter le support",
		description:
			"Laissez-nous un message ci-dessous. Questions, retours et propositions de collaboration sont les bienvenus.",
		formTitle: "Laisser un message",
		messageLabel: "Message",
		messagePlaceholder: "Que s'est-il passé, ou que souhaitez-vous nous dire ?",
		contactLabel: "Comment vous joindre (facultatif)",
		contactHint: "Une adresse email, seulement si vous voulez une réponse",
		send: "Envoyer le message",
		sending: "Envoi...",
		sent: "Merci, votre message a bien été reçu.",
		tooMany:
			"Trop de messages ont été envoyés depuis votre réseau. Veuillez réessayer plus tard.",
		failed:
			"Le message n'a pas pu être envoyé. Veuillez réessayer dans un instant.",
		faqHint:
			"Avant de nous contacter, consultez d'abord notre FAQ : vous y trouverez peut-être déjà la réponse.",
		faqCta: "Ouvrir la FAQ",
		homeCta: "Retour à l'accueil",
	},
	recover: {
		metaTitle: "Récupérer votre adresse | smail.pw",
		title: "Récupérer votre adresse",
		description:
			"Nous vous avons envoyé ce lien après avoir vérifié que l'adresse vous appartient. Confirmez ci-dessous pour retrouver l'adresse et sa boîte de réception dans ce navigateur. Le lien ne fonctionne qu'une seule fois.",
		action: "Restaurer l'adresse",
		working: "Restauration...",
		replaceConfirmTitle: "Remplacer l'adresse de ce navigateur ?",
		replaceConfirmBody:
			"Ce navigateur a déjà une adresse. La restauration la remplacera et ce navigateur ne se souviendra plus de l'adresse actuelle.",
		invalid:
			"Ce lien ne peut pas être utilisé. Il est peut-être incomplet, expiré ou déjà utilisé. Rouvrez le lien complet de notre réponse ou laissez-nous un message.",
		failed:
			"L'adresse n'a pas pu être restaurée. Veuillez réessayer dans un instant.",
		contactCta: "Contacter le support",
	},
	blog: {
		title: "Email temporaire : guides, conseils et dépannage | smail.pw",
		description:
			"Guides, bonnes pratiques et conseils de dépannage sur l'email temporaire, pour la vérification et l'usage des boîtes jetables.",
		header: "Blog smail.pw",
		subheader: "Guides et dépannage pour les utilisateurs d'email temporaire",
		readArticle: "Lire l'article",
		prevPage: "Précédent",
		nextPage: "Suivant",
		backToBlog: "Retour au blog",
		relatedPosts: "Articles liés",
		postTitleSuffix: " | Blog smail.pw",
		pageSummary: "Page {page} sur {total} · {size} articles par page",
		readingTime: "{minutes} min de lecture",
		posts: [
			{
				slug: "is-temporary-email-safe",
				title:
					"L'email temporaire est-il sûr ? Ce qu'il protège et ce qu'il ne protège pas",
				description:
					"Ce qu'une adresse temporaire protège, ce qu'elle ne protège pas, et comment smail.pw gère l'accès à la boîte, le stockage et l'affichage des emails.",
				publishedAt: "2026-10-08",
				readingMinutes: 4,
			},
			{
				slug: "why-websites-block-temporary-email",
				title:
					"Pourquoi certains sites refusent les adresses email temporaires",
				description:
					"Comment les formulaires d'inscription détectent les adresses jetables, pourquoi les sites les bloquent et ce qui marche vraiment quand votre adresse temporaire est refusée.",
				publishedAt: "2026-10-08",
				readingMinutes: 5,
			},
			{
				slug: "how-email-ends-up-on-spam-lists",
				title:
					"Comment votre adresse email se retrouve sur des listes de spam (et comment l'éviter)",
				description:
					"D'où les spammeurs et les services marketing tiennent votre adresse, quelles habitudes la font fuiter, et une règle simple pour savoir quelle adresse donner à chaque site.",
				publishedAt: "2026-10-08",
				readingMinutes: 4,
			},
			{
				slug: "temporary-email-best-practices",
				title:
					"Bonnes pratiques d'email temporaire pour des inscriptions plus sûres",
				description:
					"Des bonnes pratiques concrètes pour réduire le spam, éviter de perdre l'accès à vos comptes et protéger votre boîte principale.",
				publishedAt: "2026-02-12",
				readingMinutes: 2,
			},
			{
				slug: "temporary-email-vs-email-alias",
				title: "Email temporaire vs alias email : lequel choisir ?",
				description:
					"Comparez boîtes temporaires et alias email : confidentialité, récupération de compte et sécurité à long terme.",
				publishedAt: "2026-02-12",
				readingMinutes: 2,
			},
			{
				slug: "otp-email-not-arriving-fixes",
				title: "Email OTP non reçu ? 8 solutions rapides qui marchent",
				description:
					"Dépannez les emails de vérification en retard avec une checklist pratique : renvoi du code, blocage par l'expéditeur et actualisation de la boîte.",
				publishedAt: "2026-02-12",
				readingMinutes: 2,
			},
		],
	},
	md: {
		meta: {
			about: {
				title: "À propos de smail.pw | Email temporaire et temp mail",
				description:
					"Découvrez comment fonctionne l'email temporaire smail.pw, quand utiliser un temp mail et les limites importantes d'une boîte jetable.",
			},
			faq: {
				title: "FAQ email temporaire (OTP, temp mail, réception) | smail.pw",
				description:
					"FAQ de l'email temporaire smail.pw : mise en route, durée de conservation des adresses et des messages, codes OTP non reçus et limites de sécurité.",
			},
			privacy: {
				title: "Politique de confidentialité | smail.pw",
				description:
					"Découvrez quelles données smail.pw peut traiter, combien de temps les données temporaires sont conservées et comment la confidentialité est gérée.",
			},
			terms: {
				title: "Conditions d'utilisation | smail.pw",
				description:
					"Consultez les conditions d'utilisation de smail.pw : usages autorisés, exclusions de garantie et limites du service.",
			},
			"temporary-email-no-registration": {
				title: "Email temporaire sans inscription - Gratuit | smail.pw",
				description:
					"Obtenez un email temporaire gratuit sans inscription, mot de passe ni pub. Créez une boîte en un clic sur smail.pw et recevez vos mails en direct.",
			},
			"disposable-email-for-verification": {
				title: "Email jetable gratuit pour vérification & OTP | smail.pw",
				description:
					"Recevez codes OTP et liens de confirmation dans une boîte jetable gratuite. Réception en direct sans actualiser, plus les solutions si un code manque.",
			},
			"temporary-email-for-registration": {
				title: "Email temporaire pour inscription et essais | smail.pw",
				description:
					"Inscrivez-vous à des sites, essais gratuits et forums sans donner votre vraie adresse. Créez une boîte gratuite sur smail.pw et évitez les spams.",
			},
			"online-temporary-email": {
				title: "Email temporaire en ligne - Boîte en direct | smail.pw",
				description:
					"Ouvrez un email temporaire gratuit dans votre navigateur, mobile ou PC. Rien à installer : codes de vérification et mails arrivent en quelques secondes.",
			},
			"can-temporary-email-send": {
				title: "Peut-on envoyer avec un email temporaire ? Non | smail.pw",
				description:
					"La plupart des emails temporaires, dont smail.pw, reçoivent sans envoyer ni répondre. Découvrez pourquoi, comment gérer les réponses et quoi utiliser.",
			},
			"smail-vs-smailpro": {
				title: "smail.pw vs smailpro / smail pro | Clarification de marque",
				description:
					"Clarification officielle : smail.pw est un service d'email temporaire indépendant, sans lien avec smailpro ni avec les produits au nom similaire.",
			},
		},
		breadcrumbHome: "Accueil",
		cta: {
			title: "Créez votre boîte temporaire dès maintenant",
			description:
				"Créez une adresse jetable en un clic, puis consultez ci-dessous les guides les plus utiles sur l'inscription et les codes OTP.",
			action: "Générer un email temporaire",
		},
	},
};

export default function Provider(props: ParentProps) {
	return (
		<DictionaryContext value={dictionary}>{props.children}</DictionaryContext>
	);
}
