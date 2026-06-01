// ============================================================
//  SYSTEM POSTACI – JavaScript (wersja uproszczona)
// ============================================================

const starterKits = {
    "Warrior": { weapon: "sword",  armor: "chainmail", skill: "Shield Bash" },
    "Wizard":  { weapon: "staff",  armor: "robe",      skill: "Fireball"    },
    "Rogue":   { weapon: "dagger", armor: "leather",   skill: "Sneak Attack"},
};

// ---------- 1. createCharacter ----------
function createCharacter(name, role) {
    if (name.length < 3) {
        console.log("Błąd: Imię musi mieć minimum 3 znaki.");
        return null;
    }

    const kit = starterKits[role] || { weapon: "stick", armor: "cloth", skill: null };

    return {
        name: name,
        role: role,
        level: 1,
        skills: kit.skill ? [kit.skill] : [],
        equipment: {
            weapon: kit.weapon,
            armor:  kit.armor,
            items:  []
        }
    };
}

// ---------- 2. addItem ----------
function addItem(character, item) {
    character.equipment.items.push(item);
    console.log(`Dodano przedmiot: "${item}".`);
}

// ---------- 3. learnSkill ----------
function learnSkill(character, newSkill) {
    if (character.skills.length >= 5) {
        console.log(`Błąd: ${character.name} nie może mieć więcej niż 5 umiejętności.`);
        return;
    }
    character.skills.push(newSkill);
    console.log(`${character.name} nauczył(a) się: "${newSkill}".`);
}

// ---------- 4. levelUp ----------
function levelUp(character) {
    character.level++;
    console.log(`${character.name} awansował(a) na poziom ${character.level}!`);
}

// ---------- 5. characterDescription ----------
function characterDescription(character) {
    const skills = character.skills.map(s => `  - ${s}`).join("\n") || "  (brak)";
    const items  = character.equipment.items.map(i => `    - ${i}`).join("\n") || "    (brak)";

    return `
=== KARTA POSTACI ===
Imię:   ${character.name}
Klasa:  ${character.role}
Poziom: ${character.level}

Umiejętności:
${skills}

Ekwipunek:
  Broń:   ${character.equipment.weapon}
  Zbroja: ${character.equipment.armor}
  Przedmioty:
${items}
    `.trim();
}

// ============================================================
//  PRZYKŁAD UŻYCIA – Gandalf
// ============================================================

const gandalf = createCharacter("Gandalf", "Wizard");

addItem(gandalf, "Różdżka");
addItem(gandalf, "Księga zaklęć");

learnSkill(gandalf, "Teleportacja");
learnSkill(gandalf, "Tarcza magiczna");

levelUp(gandalf);

console.log("\n" + characterDescription(gandalf));
