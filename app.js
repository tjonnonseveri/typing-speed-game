const easyWords = [
	"chat",
	"chien",
	"pain",
	"lait",
	"eau",
	"sucre",
	"table",
	"chaise",
	"porte",
	"mur",
	"main",
	"pied",
	"tête",
	"nez",
	"yeux",
	"bras",
	"jambe",
	"dos",
	"ami",
	"amie",
	"père",
	"mère",
	"frère",
	"sœur",
	"jour",
	"nuit",
	"matin",
	"soir",
	"hier",
	"demain",
	"ici",
	"là",
	"oui",
	"non",
	"bien",
	"mal",
	"vite",
	"lent",
	"haut",
	"bas",
	"gros",
	"petit",
	"beau",
	"laid",
	"vrai",
	"faux",
	"bon",
	"mauvais",
	"chaud",
	"froid",
	"plein",
	"vide",
	"dur",
	"mou",
	"clair",
	"sombre",
	"neuf",
	"vieux",
];
const mediumWords = [
	"maison",
	"voiture",
	"ordinateur",
	"clavier",
	"écran",
	"téléphone",
	"fenêtre",
	"cuisine",
	"salon",
	"chambre",
	"bureau",
	"travail",
	"école",
	"collège",
	"université",
	"professeur",
	"élève",
	"étudiant",
	"exercice",
	"question",
	"réponse",
	"solution",
	"problème",
	"histoire",
	"géographie",
	"science",
	"nature",
	"animal",
	"plante",
	"montagne",
	"rivière",
	"océan",
	"forêt",
	"prairie",
	"désert",
	"nuage",
	"pluie",
	"orage",
	"vent",
	"soleil",
	"étoile",
	"planète",
	"galaxie",
	"univers",
	"énergie",
	"force",
	"vitesse",
	"distance",
	"volume",
	"surface",
	"température",
	"pression",
	"matière",
	"atome",
	"molécule",
	"réaction",
	"expérience",
	"analyse",
	"mesure",
	"calcul",
];
const hardWords = [
	"administration",
	"organisationnelle",
	"responsabilité",
	"professionnel",
	"développement",
	"implémentation",
	"international",
	"communication",
	"interprétation",
	"collaboration",
	"coordination",
	"expérimentale",
	"documentation",
	"classification",
	"transformation",
	"optimisation",
	"configuration",
	"synchronisation",
	"visualisation",
	"représentation",
	"identification",
	"authentification",
	"autorisation",
	"infrastructure",
	"architecture",
	"algorithmique",
	"programmation",
	"compilation",
	"interopérabilité",
	"compatibilité",
	"virtualisation",
	"automatisation",
	"orchestration",
	"distribution",
	"sauvegarde",
	"restauration",
	"supervision",
	"monitoring",
	"performance",
	"scalabilité",
	"résilience",
	"tolérance",
	"redondance",
	"migration",
	"intégration",
	"déploiement",
	"validation",
	"vérification",
	"évaluation",
	"amélioration",
	"innovation",
	"technologique",
	"scientifique",
	"méthodologie",
	"statistique",
	"probabilité",
	"modélisation",
	"simulation",
	"corrélation",
	"causalité",
];
const actualArray = [];
const textareaContent = [];
let numberOfErrors = 0;

const Radio = document.getElementsByName("radios");

const BtnStart = document.querySelector("#button-start");
const DialogStart = document.querySelector("#dialog-start");

const BackDiv = document.querySelector("#back-div");
const SpanRemove = document.querySelector("#span-remove");
const TextArea = document.querySelector("#textarea");

BtnStart.addEventListener("click", () => {
	SpanRemove.remove();
	DialogStart.close();
	for (let radios of Radio) {
		if (radios.checked) {
			CreateSentence(radios.value);
		}
	}
});

function CreateSentence(difficulty) {
	if (difficulty == "easy") {
		for (let i = 0; i < 80; i++) {
			const random = Math.round(Math.random() * easyWords.length);
			actualArray.push(easyWords[random]);
			BackDiv.innerHTML += `<span class="grey" id="span${i}">${actualArray[i]}</span> `;
		}
	}
	if (difficulty == "medium") {
		for (let i = 0; i < 80; i++) {
			const random = Math.round(Math.random() * mediumWords.length);
			actualArray.push(mediumWords[random]);
			BackDiv.innerHTML += `<span class="grey" id="span${i}">${actualArray[i]}</span> `;
		}
	}
	if (difficulty == "hard") {
		for (let i = 0; i < 80; i++) {
			const random = Math.round(Math.random() * hardWords.length);
			actualArray.push(hardWords[random]);
			BackDiv.innerHTML += `<span class="grey" id="span${i}">${actualArray[i]}</span> `;
		}
	}
}

TextArea.addEventListener("keydown", (e) => {
	if (e.key == " ") {
		const words = TextArea.value.trim().split(" ");
		const lastWord = words[words.length - 1];

		if (lastWord != "") {
			textareaContent.push(lastWord);

			isEqual(lastWord, words);
		}
	}
});

function isEqual(lastWord, words) {
	if (lastWord != actualArray[words.length - 1]) {
		numberOfErrors++;
		const actualSpan = document.querySelector(`#span${words.length - 1}`);
		actualSpan.classList.add("R5");
	}
}
