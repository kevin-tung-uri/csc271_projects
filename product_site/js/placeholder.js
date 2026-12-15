function Cards(name, text, stats, ATKDEF, img, yugipedia, database) {
    this.name = name;
    this.text = text;
    this.stats = stats;
    this.ATKDEF = ATKDEF;
    this.img = img;
    this.yugipedia = yugipedia;
    this.database = database;
}

var cardsListJP = [
    new Cards(
        "Dimension Linker",
        [7, "デュエルディメンションシステム作動―", "ニューロンの海で生まれ、九つの次元を旅した誇り高き剣士。", "数多の決闘者と共に闘い続けてきた彼女の剣は、", "断ち切る為ではなく繋ぐ為のもの。", "", "人々の想いは時空を超えてリンクする。"],
        ["Attribute: 光属性", "レベル 8", "サイバース族／通常"],
        "<b>ATK</b>/ 2500 <b>DEF</b>/ 2000",
        "images/DimensionLinker.jpg",
        "https://yugipedia.com/wiki/Dimension_Linker",
        "https://www.db.yugioh-card.com/rushdb/card_search.action?ope=2&cid=22619&iid=1"
    ),
    new Cards(
        "Priestess of Wise Salvation",
        [4, '【条件】自分の墓地の「フュージョン」１枚をデッキに戻して発動できる。', '【効果】自分は１枚ドローする。自分フィールドに表側表示モンスター（レベル９）がい', 'る場合、さらに自分フィールドの全ての表側表示モンスターの攻撃力はターン終了', '時まで４００アップする。'],
        ["Attribute: 水属性", "レベル 4", "幻竜族／効果"],
        "<b>ATK</b>/ 1200 <b>DEF</b>/ 0",
        "images/starProtection1.jpg",
        "https://yugipedia.com/wiki/Priestess_of_Wise_Salvation",
        "https://www.db.yugioh-card.com/rushdb/card_search.action?ope=2&cid=16928&iid=1"
    ),
    new Cards(
        "Magical Weapoknight Xeno One",
        [5, '「魔導兵器トラクト」＋効果モンスター（レベル８以下／水属性）', '【条件】自分の墓地に「魔導兵器トラクト」がいる場合に発動できる。', "【効果】相手フィールドのカード１枚を選んで破壊する。このターンのエンドフェイズに", 'このカードのコントロールは相手に移る（コントロールが移る時に置けるモンスターゾ', 'ーンがない場合、このカードは墓地へ送られる）。'],
        ["Attribute: 水属性", "レベル: 9", "魔導騎士族／フュージョン／効果"],
        "<b>ATK</b>/ 3000 <b>DEF</b>/ 2600",
        "images/starProtection2.jpg",
        "https://yugipedia.com/wiki/Magical_Weapoknight_Xeno_One",
        "https://www.db.yugioh-card.com/rushdb/card_search.action?ope=2&cid=23750&iid=1"
    )
];

var cardsListEN = [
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

// Dynamically changes card text
// Used AI to easily know which text in the array to change.
var currentIndex = 0;

var titleHeading = document.getElementsByTagName("h1")[0].getElementsByTagName("b")[0];
var cardImageElement = document.querySelector("img[alt*='Yugioh Rush Duel card']"); 
var cardTextContainer = document.getElementById("card-text");
var cardTextContainerJP = document.getElementById("card-text-jp");

var nextButton = document.getElementById("next-btn");
var prevButton = document.getElementById("prev-btn");

var allParagraphs = document.querySelectorAll("body > p"); 
var attributeParagraph = allParagraphs[0];
var levelParagraph = allParagraphs[1];
var typeParagraph = allParagraphs[2];
var combatStatsParagraph = allParagraphs[3];

var yugipediaAnchor = document.querySelector("ul li:nth-child(1) a");
var officialDatabaseAnchor = document.querySelector("ul li:nth-child(2) a");

function updateCardStyling() {
    var textLinesNodeList = document.querySelectorAll("#card-text p, #card-text-jp p");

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
        } else if (isWaterAttribute && (lineText.includes("[Requirement]") || lineText.includes("【条件】"))) {
            currentParagraph.style.color = "#005b96";
            currentParagraph.style.fontWeight = "bold";
        } else if (isWaterAttribute && isHighLevel && (lineText.includes("[Effect]") || lineText.includes("【効果】"))) {
            currentParagraph.style.color = "#a61c1c";
            currentParagraph.style.fontWeight = "bold";
        } else {
            currentParagraph.style.color = "black";
            currentParagraph.style.fontWeight = "normal";
        }
    }
}

function updatePageContent(index) {
    var currentCardEN = cardsListEN[index];
    var currentCardJP = cardsListJP[index];

    titleHeading.textContent = currentCardEN.name;
    attributeParagraph.textContent = currentCardEN.stats[0];
    levelParagraph.textContent = currentCardEN.stats[1];
    typeParagraph.textContent = currentCardEN.stats[2];
    if (combatStatsParagraph) {
        combatStatsParagraph.innerHTML = currentCardEN.ATKDEF;
    }

    var isNormal = currentCardEN.stats[2].includes("Normal");

    // Update English text box
    var textLinesEN = currentCardEN.text.slice(1);
    var formattedTextHTML = "";
    textLinesEN.forEach(function(line) {
        formattedTextHTML += isNormal ? `<p><i>${line}</i></p>` : `<p>${line}</p>`;
    });
    cardTextContainer.innerHTML = formattedTextHTML;

    // Update Japanese text box
    if (cardTextContainerJP) {
        var textLinesJP = currentCardJP.text.slice(1);
        var formattedTextJP = "";
        textLinesJP.forEach(function(line) {
            var content = line === "" ? "<br>" : line;
            formattedTextJP += isNormal ? `<p><i>${content}</i></p>` : `<p>${content}</p>`;
        });
        cardTextContainerJP.innerHTML = formattedTextJP;
    }

    cardImageElement.src = currentCardEN.img; 
    cardImageElement.alt = "Image of the Yugioh Rush Duel card, " + currentCardEN.name;

    yugipediaAnchor.href = currentCardEN.yugipedia;
    officialDatabaseAnchor.href = currentCardEN.database;

    updateCardStyling();
}

updateCardStyling();

// Go through cards
if (nextButton) {
    nextButton.addEventListener("click", function() {
        if (currentIndex < cardsListEN.length - 1) {
            currentIndex++;
        } else {
            currentIndex = 0; 
        }
        updatePageContent(currentIndex);
    });
}

if (prevButton) {
    prevButton.addEventListener("click", function() {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = cardsListEN.length - 1; 
        }
        updatePageContent(currentIndex);
    });
}
