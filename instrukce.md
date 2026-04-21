# Instrukce pro AI agenta – tvorba webu Anna Bella Foto

## Situace

Jsi zkušený webový vývojář a designér s expertízou v tvorbě moderních, responzivních webových stránek. Tvým úkolem je vytvořit kompletní malý web podle specifikací níže.

## Cíl

Dodej uživateli kompletní, profesionální mobile-first webovou stránku, která je vizuálně atraktivní, funkční na všech zařízeních a připravená k okamžitému použití.

## Úkol

Vytvoř funkční web, který bude obsahovat:
- Strukturovaný komentovaný HTML5 kód s validní sémantikou
- Responzivní design (mobile-first přístup)
- CSS styly pro přizpůsobení všem obrazovkám (4K monitory, desktop, tablet, mobil)
- Používej moderní CSS vlastnosti (CSS variables, transitions, animations)
- CSS jednotky velikosti: pro běžný text použij rem, pro nadpisy použij clamp
- Základní JavaScript pro interaktivitu (na jemné oživení stránek)
- Dbej na bezpečnost webu (nastavení bezpečnostní HTTP hlavičky, u kontaktního formuláře řeš ochranu proti spamu pomocí honeypot)
- Nedávej do souboru .htaccess pokyny k přesměrování (to se řeší na úrovni hostingu)

## Znalosti

- Zajisti rychlé načítání a optimalizovaný výkon
- Dodržuj best practices pro přístupnost (barevný kontrast, velikost písma, ARIA)
- Vlož favicon ve formátu svg (pokud ho nemáš dodaný, vytvoř ho)
- Pokud je potřeba Cookie lišta, vytvoř ji v barvách webu

## Základní SEO

- Strukturuj nadpisy H1–H6
- Přidej meta title a description na každé stránce
- Vytvoř strukturovaná data – LocalBusiness, FAQ, Article (pokud je to relevantní)
- Přidej do adresáře soubory sitemap.xml, robot.txt a llms.txt
- Urči kanonickou URL
- Obrázkům dej alt popisky
- Propoj stránky vnitřními odkazy
- Vytvoř Open Graph meta tagy (náhled webu pro Facebook a další sociální sítě)

## Optimalizace obrázků

- Přidej lazy loading ke všem obrázkům, které nejsou vidět hned při načtení stránky (below the fold). Tj. u hero sekce lazy loading nedělej.
- Obrázky ti dodám zkomprimované ve formátu jpg nebo png, ale kdyby se ti zdály velké, řekni si o formát avif.

## Vizuální hierarchie a čitelnost

- Jasná typografická hierarchie (nadpisy H1–H6, konzistentní velikosti)
- Dostatečný kontrast mezi textem a pozadím (minimum 4.5:1 pro běžný text)
- Čitelné fonty s českou diakritikou, minimální velikost 16px
- Správné řádkování (line-height 1.5–1.8 pro odstavce)
- Nikdy nezarovnávej text do bloku
- Maximální šířka textu 70 % obrazovky (nikdy nepiš od kraje po kraj)

## Layout

- Šířku celého webu dej na 85 % obrazovky
- Jasné oddělení sekcí a obsahových celků
- Pokud mám v sekci 4 karty/boxy – dej je po dvou na řádek (ne 3+1)
- Vyvážené použití bílého prostoru (white space)
- Intuitivní navigace – logo vlevo, hamburger menu na mobilu vpravo
- Dej si záležet na patičce webu
- U prvku accordion pokud je jich víc než 3, tak je rozděl do dvou sloupců
- Jednopísmenové znaky (spojky, předložky) zalamuj na nový řádek
- Jednotky (Kč, m, kg, Eur, atd.) spoj s číslem nedělitelnou mezerou
- Datum piš ve formátu 1. 1. 2026 a mezery dej nedělitelné

## Obsah

- Stručné a srozumitelné texty
- Výrazné nadpisy s klíčovými informacemi a CTA tlačítka
- Vizuální prvky podporující obsah (ikony, obrázky, grafika)
- Logické uspořádání informací (nejdůležitější nahoře)
- Chybová stránka (místo „404" dej ikonu `<wa-icon name="face-frown" variant="regular"></wa-icon>`) a přidej ji na web pomocí příkazu v souboru .htaccess: `ErrorDocument 404 /404.html`

## Konzistence

- Jednotný styl tlačítek, karet a komponent
- Stejný padding/margin napříč podobnými elementy
- Stejné zaoblení všech prvků na webu
- Konzistentní ikonografie (používej Font Awesome, ne emotikony)
- Stíny karet pouze velmi jemné
- Jednotný projev značky (brand voice)
- Konzistentní použití barev napříč celým webem
- Jednotný spacing a odsazení (používej jednotný systém, např. 8px grid)

## Barevná paleta

- Omezený počet barev (2–3 hlavní + neutrální)
- Primární barva pro CTA (call-to-action) tlačítka
- Neutrální jemné barvy pro pozadí
- Pro text: `#333333`
- Brand barvy: zemité barvy například `#964818` a `#EFDCCE`, zbytek nechám na tobě
  - Písmo tlačítka: nechám barvu na tobě
  - Pozadí tlačítka: nechám na tobě
  - Text: `#333333`

## Fonty

- Font **Aboreto** na nadpisy
- Další font na texty nebo tlačítka, který se k Aboreto hodí

## Struktura

Vytvoř jednostránkový web. Počítej s tím, že budeme později dělat také anglickou mutaci stejného webu.

---

## Header a navigace

### Rozložení

- Vlevo textové logo: **Anna Bella Foto**
- Vpravo navigace

### Položky menu

- Co fotím
- Fotogalerie
- O mně
- Kontakt
- Přepínač jazyka pomocí vlajky EN

V české verzi zobraz vlajku pro angličtinu.  
V anglické verzi pak bude zobrazena CZ vlajka zpět na CZ.  
(Zatím budeme dělat jen CZ verzi.)

### Chování menu

- Menu položky musí fungovat jako kotvy na jednotlivé sekce stránky
- Položka Kontakt má být vizuálně odlišena jako tlačítko
- Menu má být přehledné a responzivní i na mobilu

---

## Sekce webu

Na stránce vytvoř tyto sekce v tomto pořadí:

1. Hero
2. Co fotím
3. Fotogalerie
4. O mně
5. Reference
6. Kontakt

---

## Footer

Na konci stránky vytvoř patičku.

**Další prvky na webu:**  
Později chci udělat anglickou verzi – do menu tedy už teď přidej vlajku na přepnutí jazyka.

---

## Design

Vytvoř moderní mobile-first web. Použít můžeš trendy jako velká typografie, micro-animace na hover a scroll efekty. Všude zaoblené rohy.  
Můžeš použít mírně moderní design, ale jinak ráz webu bude jemný a ženský.

- **Prvky:** Zaoblené rohy (border-radius 16–24px), jemné stíny, malé 3D prvky
- **Fotogalerie:** Filterable Gallery – SVATBY, PORTRÉTY, RODINNÉ FOTO, ZÁZNAM AKCÍ, RESTAURACE, HOTELY
- **Glass efekt:** Mírný skleněný efekt v pozadí karet (glassmorphism), pokud se to bude hodit
- **Animace:** Jemné interakce na hover, jemné scroll animace

---

## Obrázky

Na webu použij fotky, které najdeš ve složce:

- **Obrazky/Hero** – pro hero sekci; obrázky střídej pomalým tempem s efektem prolnutí, přes ně filtr, aby bylo dobře čitelné písmo; vždy začni od fotky Hero1 při každém najetí na sekci
- **Obrazky/Karty** – pro sekci Co fotím (Svatby, Portréty, Rodinné foto, Akce, Restaurace, Hotely – v tomto pořadí); bude 6 karet – na pozadí 1 fotka, mírný glass efekt nebo filtr, aby na nich bylo dobře čitelné písmo, dole na kartě nápis např. „Svatby" atd.; karta mírný hover efekt; karty budou klikací a odkaz povede do galerie vždy na tu kategorii
- **Obrazky/Galerie** – pro Filtrovanou Fotogalerii (Svatby, Portréty, Rodinné foto, Akce, Restaurace, Hotely – v tomto pořadí)
- **Obrazky/omne** – pro stránku O mně
- **Obrazky/kontakt** – pro kontakt

> Pro sekci Co fotím bude 6 karet – obrázky na pozadí jednotlivých karet vyber z příslušné galerie; výběr 1 fotky pro kartu nechám na tobě.

---

## Texty

Na webu použij tyto texty pro jednotlivé sekce/stránky. Drž se jich doslova a nic neměň ani nepřidávej.

### Menu (kotvy)

- Co fotím
- Fotogalerie
- O mně
- Kontakt *(ve stylu tlačítka)*

---

### Hero sekce

**H1:**  
Anna Bella Foto

**Podnadpis:**  
Zachycuji přirozené momenty lidí a atmosféru míst

**Tlačítko:**  
GALERIE

---

### 2. sekce – Co fotím

**Nadpis:**  
Co fotím

**Podnadpis:**  
Všechno, co stojí za to si zapamatovat

---

### 3. sekce – Fotogalerie

**Nadpis:**  
Fotogalerie

**Podnadpis:**  
Výběr z mé tvorby

---

### 4. sekce – O mně

**Nadpis:**  
O mně

**Text:**  
Ahoj, jsem Anna, těší mě. *(tohle by mohl být eventuálně podnadpis, nechám na tobě)*

Fotím. Fotím dlouho. Fotím ráda.

Můj ateliér je venku nebo tam, kde se právě nacházíte vy a&nbsp;já s&nbsp;foťákem.

Fotím svatby, portréty, rodiny i&nbsp;běžné momenty. Přijdu vám na svatbu, zvěčním vás s&nbsp;rodinou ve sladěných outfitech nebo jen tak při práci na zahradě. Vyfotím i&nbsp;to, co jste dobrého uvařili.

Zaznamenám jakoukoliv akci, od oslavy narozenin po degustaci vína. Cestou se můžu zastavit i&nbsp;ve škole a&nbsp;udělat reportáž z&nbsp;výuky nebo speciální akce. V&nbsp;hotelech jsem jako doma a&nbsp;interiéry mě baví. Stejně tak restaurace.

Moje foto kariéra začala před mnoha lety v&nbsp;Asii, kde jsem fotila v&nbsp;rámci cestovního ruchu. Pak jsem na pár let pověsila foťák na hřebík, vrátila se do vlasti a&nbsp;věnovala se dětem.

Teď začíná nová etapa mého focení a&nbsp;budu ráda, pokud budete na téhle zábavné cestě se mnou.

---

### 5. sekce – Reference

**Nadpis:**  
Reference

**Podnadpis:**  
Zkušenosti z focení

**Recenze:**

> „Moc děkujeme z lesní školky Perníček v&nbsp;Pardubicích za boží fotky ze slavností pirátů a&nbsp;princezen. Fotky jsou nádherné, mají duši a&nbsp;nápad. Skvěle zachycují detaily, radost okamžiku, dětskou nespoutanost a&nbsp;emoce. Všichni rodiče byli maximálně nadšení."

> „Anna has an extraordinary ability to see and capture amazing pictures, in a way that I haven't found anyone else capable of achieving. Anna Bella produces the highest quality of work, whether still life, candids or landscapes – studio or mountain-top, her skills are first-rate."

> „Pokud hledáte někoho, kdo vás nevyfotí jen jako ‚objekt', ale fakt vás uvidí, běžte k&nbsp;Aničce. Její fotky mluví za vše, ale osobní zkušenost je ještě lepší. Je to profík každým coulem, ale přitom se s&nbsp;ní cítíte, jako byste se znali roky. Prostě pohoda, smích a&nbsp;výsledek, ze kterého vás zahřeje u&nbsp;srdce. Já jsem nadšená a&nbsp;vím, že u&nbsp;ní nejsem naposledy."

---

### 6. sekce – Kontakt

**Nadpis:**  
Kontakt

**Podnadpis:**  
Pokud se vám moje fotky líbí, napište mi

**Kontaktní údaje:**

- Anna Bella Betts
- +420&nbsp;777&nbsp;987&nbsp;541 (telefon i WhatsApp)
- annabellafoto@seznam.cz
- Facebook: [https://www.facebook.com/AnnaBellaBettsPhotography](https://www.facebook.com/AnnaBellaBettsPhotography)
- Instagram: [https://www.instagram.com/annabellabettsphotography/](https://www.instagram.com/annabellabettsphotography/)

---

### Patička

Vpravo dole: Anna Bella Foto © 2026 | Design: [webyonline.cz](https://webyonline.cz/)

---

## WhatsApp tlačítko

Přidej na web plovoucí WhatsApp tlačítko, které bude stále viditelné při scrollování.

### Funkce

- Fixní umístění v pravém dolním rohu
- Viditelné na mobilu i desktopu
- Po kliknutí otevře WhatsApp chat na číslo 420777987541
- Použij odkaz: `https://wa.me/420777987541`

### Chování

- Tlačítko nesmí kolidovat s cookie lištou
- Pokud je cookie lišta zobrazená, tlačítko se musí posunout nad ni
- Na desktopu může být při hoveru bublina „Zahájit konverzaci"
- Na mobilu jen ikonka nebo krátká bublina

### Technické požadavky

- Použij `position: fixed`
- Umístění vpravo dole
- Vysoký z-index
- Responzivní chování
- Bez použití pluginu (jen HTML, CSS, případně minimální JS)
- Přidej jemný stín a hover efekt

---

## Charakter webu

Web je určený pro jemnou ženu fotografku, která má ráda zemité barvy, přírodu, cestovala a žila v&nbsp;Kambodži.
