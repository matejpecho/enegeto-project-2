# 🎬 Mini Netflix Clone

Tento projekt vznikl jako **závěrečný mini projekt** pro kurz **Front-End Akademie (Engeto)**.  
Cílem bylo vytvořit **zjednodušenou kopii Netflix stránky** se zaměřením na práci s **JavaScriptem, DOM manipulací a externím API**.

Projekt simuluje základní funkcionality streamovací platformy – vyhledávání filmů, filtrování podle kategorií, náhodný výběr obsahu a jednoduchou validaci formulářů.

---

## 🚀 Funkcionality

### 🎞️ Práce s filmy

- vyhledávání filmů a seriálů pomocí **TVmaze API**
- zobrazení filmových náhledů (posterů)
- fallback obrázek, pokud film nemá dostupný poster
- otevření detailu filmu v novém okně

### 📂 Kategorie

- výběr předdefinovaných kategorií
- možnost zadat **vlastní kategorii** (custom search)
- dynamické přidávání vlastní kategorie do `<select>`

### 🎲 Náhodný obsah

- při načtení stránky se zobrazí:
  - náhodně vybraná kategorie
  - první 3 výsledky z API

### ⬆️ Scroll to top

- tlačítko se zobrazí po scrollování stránky
- plynulý návrat na začátek stránky

### ✅ Validace formuláře

- kontrola shody hesla a potvrzení hesla
- validace emailu pomocí regulárního výrazu
- vizuální zpětná vazba pomocí CSS tříd

---

## 🧠 Použité technologie

- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
  - async / await
  - DOM manipulation
  - event listeners
  - optional chaining
- **TVmaze API** – veřejné API pro data o filmech a seriálech

---

## 📁 Struktura projektu (zjednodušená)

/ ├── index.html ├── assets/ │ ├── fontawesome/_ │ ├── img/_ ├── css/ │ └── style.css ├── js/ │ └── script.js │ └── registration.js └── README.md
