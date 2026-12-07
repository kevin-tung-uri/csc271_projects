function Cards(name, text, stats, ATKDEF, img, yugipedia, database) {
    this.name = name;
    this.text = text;
    this.stats = stats;
    this.ATKDEF = ATKDEF;
    this.img = img;
    this.yugipedia = yugipedia;
    this.database = database;
}

var cardsList = [
    new Cards(
        "Dimension Linker",
        [7, "Duel Dimension System activated", "Born in the Sea of Neuron, a proud swordswoman who journeyed", "across nine dimensions.", "Her blade, wielded alongside countless Duelists, is not meant to", "sever, but to unite.", "People's hope link beyond time and space."],
        ["Attribute: LIGHT", "Level: 8", "[Cyberse/Normal]"],
        "<b>ATK</b>/ 2500 <b>DEF</b>/ 2000",
        "images/DimensionLinker.jpg",
        "https://yugipedia.com/wiki/Dimension_Linker",
        "https://www.db.yugioh-card.com/rushdb/card_search.action?ope=2&cid=22619&iid=1"
    ),
    new Cards(
        "Priestess of Wise Salvation",
        [5, '[Requirement] Shuffle 1 "Fusion" from your Graveyard', 'into the Deck.', '[Effect] Draw 1 card. If you have a face-up Level 9', 'monster on your field, all face-up monsters on your field', 'gain 400 ATK until the end of this turn.'],
        ["Attribute: WATER", "Level: 4", "[Wyrm/Effect]"],
        "<b>ATK</b>/ 1200 <b>DEF</b>/ 0",
        "images/starProtection1.jpg",
        "https://yugipedia.com/wiki/Priestess_of_Wise_Salvation",
        "https://www.db.yugioh-card.com/rushdb/card_search.action?ope=2&cid=16928&iid=1"
    ),
    new Cards(
        "Magical Weapoknight Xeno One",
        [7, '"Magical Weapon Tract" + 1 Level 8 or lower WATER Attribute Effect', 'Monster', '[Requirement] You have "Magical Weapon Tract" in your Graveyard.', "[Effect] Destroy 1 card on your opponent's field. Give control of this", 'card to your opponent during the End Phase of this turn (when', 'control of this card is changed, if there is no Monster Zone to place in,', 'send it to the Graveyard).'],
        ["Attribute: WATER", "Level: 9", "[Magical Knight/Fusion/Effect]"],
        "<b>ATK</b>/ 3000 <b>DEF</b>/ 2600",
        "images/starProtection2.jpg",
        "https://yugipedia.com/wiki/Magical_Weapoknight_Xeno_One",
        "https://www.db.yugioh-card.com/rushdb/card_search.action?ope=2&cid=23750&iid=1"
    )
];

//Dynamically changes card text
//Used AI to easily know which text in the array to change.
var currentIndex = 0;

var titleHeading = document.getElementsByTagName("h1")[0].getElementsByTagName("b")[0];
var cardImageElement = document.querySelector("img[alt*='Yugioh Rush Duel card']"); 
var cardTextContainer = document.getElementById("card-text");
var nextButton = document.getElementById("next-btn");

var allParagraphs = document.querySelectorAll("body > p"); 
var attributeParagraph = allParagraphs[0];
var levelParagraph = allParagraphs[1];
var typeParagraph = allParagraphs[2];
var combatStatsParagraph = allParagraphs[3];

var yugipediaAnchor = document.querySelector("ul li:nth-child(1) a");
var officialDatabaseAnchor = document.querySelector("ul li:nth-child(2) a");

function updateCardStyling() {
    var textLinesNodeList = document.querySelectorAll("#card-text p");

    var pageParagraphs = document.querySelectorAll("body > p");
    var attributeText = pageParagraphs[0] ? pageParagraphs[0].textContent : "";
    var levelText = pageParagraphs[1] ? pageParagraphs[1].textContent : "";
    var typeText = pageParagraphs[2] ? pageParagraphs[2].textContent : "";

    var isNormalMonster = typeText.includes("Normal");
    var isWaterAttribute = attributeText.includes("WATER");
    var isHighLevel = parseInt(levelText.replace("Level: ", ""), 10) >= 8;

    for (var i = 0; i < textLinesNodeList.length; i++) {
        var currentParagraph = textLinesNodeList[i];
        var lineText = currentParagraph.textContent;

        if (isNormalMonster && isHighLevel) {
            currentParagraph.style.color = "#8a5a00";
            currentParagraph.style.fontWeight = "normal";
        } else if (isWaterAttribute && lineText.includes("[Requirement]")) {
            currentParagraph.style.color = "#005b96";
            currentParagraph.style.fontWeight = "bold";
        } else if (isWaterAttribute && isHighLevel && lineText.includes("[Effect]")) {
            currentParagraph.style.color = "#a61c1c";
            currentParagraph.style.fontWeight = "bold";
        } else {
            currentParagraph.style.color = "black";
            currentParagraph.style.fontWeight = "normal";
        }
    }
}

function updatePageContent(index) {
    var currentCard = cardsList[index];

    titleHeading.textContent = currentCard.name;
    attributeParagraph.textContent = currentCard.stats[0];
    levelParagraph.textContent = currentCard.stats[1];
    typeParagraph.textContent = currentCard.stats[2];
    combatStatsParagraph.innerHTML = currentCard.ATKDEF;

    var textLines = currentCard.text.slice(1);
    var formattedTextHTML = "";
    var isNormal = currentCard.stats[2].includes("Normal");
    
    textLines.forEach(function(line) {
        formattedTextHTML += isNormal ? `<p><i>${line}</i></p>` : `<p>${line}</p>`;
    });
    cardTextContainer.innerHTML = formattedTextHTML;

    cardImageElement.src = currentCard.img; 
    cardImageElement.alt = "Image of the Yugioh Rush Duel card, " + currentCard.name;

    yugipediaAnchor.href = currentCard.yugipedia;
    officialDatabaseAnchor.href = currentCard.database;

    updateCardStyling();
}

updateCardStyling();


// Go through cards
nextButton.addEventListener("click", function() {
    if (currentIndex < cardsList.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0; 
    }
    updatePageContent(currentIndex);
});

if (prevButton) {
    prevButton.addEventListener("click", function() {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = cardsList.length - 1; 
        }
        updatePageContent(currentIndex);
    });
}