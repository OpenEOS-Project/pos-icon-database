# @openeos/pos-icons

Consistent, AI-generated food & drink icons for point-of-sale systems.

## Features

- Flat/minimal design, transparent background
- 256x256px PNG icons
- React component `<PosIcon />`
- Search function by name, aliases, and category
- TypeScript types

## Installation

```bash
pnpm add @openeos/pos-icons
```

## Usage

### React Component

```tsx
import { PosIcon } from '@openeos/pos-icons';

<PosIcon id="pommes" size={64} />
<PosIcon id="bier" size={128} className="rounded" />
```

### Search Function

```ts
import { searchIcons, getIcon, getAllIcons } from '@openeos/pos-icons';

// Search by keyword
const results = searchIcons('pom');
// → [{ id: 'pommes', terms: [...], icon256: 'pommes.png' }]

// Get single icon by ID
const icon = getIcon('bier');

// Get all icons
const all = getAllIcons();
```

### Without React (plain JS/HTML)

```js
import { searchIcons, getIcon } from '@openeos/pos-icons';

// Get icon entry
const icon = getIcon('pommes');

// Path to PNG in node_modules
const iconPath = `node_modules/@openeos/pos-icons/icons/256/${icon.icon256}`;

// Example: create <img> dynamically
const img = document.createElement('img');
img.src = iconPath;
img.width = 64;
img.height = 64;
img.alt = 'Pommes';
document.body.appendChild(img);
```

Or directly in HTML:

```html
<img src="node_modules/@openeos/pos-icons/icons/256/pommes.png" width="64" height="64" alt="Pommes" />
```

### Directly from GitHub (without NPM)

Icons can also be used directly via GitHub raw URL without installation:

```html
<img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/pommes.png" width="64" height="64" alt="Pommes" />
```

Base URL: `https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/{id}.png`

## Available Icons

<!-- ICON-TABLE-START -->
**99 products** (99/99 icons generated)

### Food

| Icon | Name | ID | Aliases |
|:----:|------|-----|---------|
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/pommes.png" width="48" height="48" alt="Pommes" /> | **Pommes** | `pommes` | pommes frites, french fries, fries, fritten, frites, pomfrit, pommfritz |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/currywurst.png" width="48" height="48" alt="Currywurst" /> | **Currywurst** | `currywurst` | curry wurst, curry sausage |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/hamburger.png" width="48" height="48" alt="Hamburger" /> | **Hamburger** | `hamburger` | burger, cheeseburger |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/grillwurst.png" width="48" height="48" alt="Grillwurst" /> | **Grillwurst** | `grillwurst` | bratwurst, grilled sausage, rostbratwurst, bratwurscht, bratwürstel, grillwürstel, thüringer, grillwurscht |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/steak.png" width="48" height="48" alt="Steak" /> | **Steak** | `steak` | schweinesteak, pork steak, kräuterbutter |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/baconburger.png" width="48" height="48" alt="Baconburger" /> | **Baconburger** | `baconburger` | bacon burger, speckburger |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/double-fire-burger.png" width="48" height="48" alt="Double-Fire-Burger" /> | **Double-Fire-Burger** | `double-fire-burger` | fire burger, spicy burger, jalapeno burger |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/striebele.png" width="48" height="48" alt="Striebele" /> | **Striebele** | `striebele` | funnel cake, strauben, ausgezogene, schmalzgebäck |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/crepes-puderzucker.png" width="48" height="48" alt="Crêpes mit Puderzucker" /> | **Crêpes mit Puderzucker** | `crepes-puderzucker` | crepe puderzucker, crepe sugar, crepes zucker, palatschinke, palatschinken, crêpe zucker |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/crepes-nutella.png" width="48" height="48" alt="Crêpes mit Nutella" /> | **Crêpes mit Nutella** | `crepes-nutella` | crepe nutella, crepe chocolate, schoko crepe, palatschinke schoko, schoko palatschinke, crêpe nutella |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/currywurst-brot.png" width="48" height="48" alt="Currywurst mit Brot" /> | **Currywurst mit Brot** | `currywurst-brot` | currywurst brot, curry sausage with bread, currywurst brötchen, currywurst semmel, currywurst weckle |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/currywurst-pommes.png" width="48" height="48" alt="Currywurst mit Pommes" /> | **Currywurst mit Pommes** | `currywurst-pommes` | currywurst pommes, curry sausage with fries, currywurst fritten |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/grillwurst-brot.png" width="48" height="48" alt="Grillwurst mit Brot" /> | **Grillwurst mit Brot** | `grillwurst-brot` | grillwurst brot, bratwurst with bread, grillwurst brötchen, bratwurst im weckle, bratwurst semmel, bratwurst mit bürli, grillwurst weckerl, bratwurst weckle, bratwurst weckerl |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/grillwurst-pommes.png" width="48" height="48" alt="Grillwurst mit Pommes" /> | **Grillwurst mit Pommes** | `grillwurst-pommes` | grillwurst pommes, bratwurst with fries, grillwurst fritten |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/steak-brot.png" width="48" height="48" alt="Steak mit Brot" /> | **Steak mit Brot** | `steak-brot` | steak brot, pork steak with bread, steak brötchen, steak semmel, steak weckle, steak weckerl |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/steak-pommes.png" width="48" height="48" alt="Steak mit Pommes" /> | **Steak mit Pommes** | `steak-pommes` | steak pommes, pork steak with fries, steak fritten |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/kuchen.png" width="48" height="48" alt="Kuchen" /> | **Kuchen** | `kuchen` | blechkuchen, stück kuchen, stueck kuchen, streuselkuchen, obstkuchen, cake, sheet cake, piece of cake, kuchenstück, wähe, waehe |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/torte.png" width="48" height="48" alt="Torte" /> | **Torte** | `torte` | sahnetorte, stück torte, stueck torte, tortenstück, cremetorte, schwarzwälder, schwarzwaelder kirschtorte, layer cake, cream cake, gateau, cake slice |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/grillkaese.png" width="48" height="48" alt="Grillkäse" /> | **Grillkäse** | `grillkaese` | grillkaese, halloumi, hallumi, grilled cheese, grill cheese, bbq cheese, grillkäse halloumi |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/fischbroetchen.png" width="48" height="48" alt="Fischbrötchen" /> | **Fischbrötchen** | `fischbroetchen` | fischbroetchen, fish sandwich, fish roll, matjesbrötchen, matjes, bismarckhering, backfischbrötchen, lachsbrötchen, fischsemmel, fischweckerl |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/laugenstange.png" width="48" height="48" alt="Laugenstange" /> | **Laugenstange** | `laugenstange` | laugenstangerl, pretzel stick, lye roll, laugengebäck, laugengebaeck, brezelstange, salzstange, laugenbrötli, laugenweckerl, silserli |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/salatteller.png" width="48" height="48" alt="Salatteller" /> | **Salatteller** | `salatteller` | salat, salad, salad plate, gemischter salat, beilagensalat, side salad, bunter salat, mixed salad, paradeiser, paradeissalat, grüner salat, salatschüssel |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/waffel.png" width="48" height="48" alt="Waffel" /> | **Waffel** | `waffel` | waffeln, waffle, waffles, belgische waffel, herzwaffel, waffel mit puderzucker, gaufre |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/brezel.png" width="48" height="48" alt="Brezel" /> | **Brezel** | `brezel` | breze, brezn, bretzel, pretzel, laugenbrezel, butterbrezel, salzbrezel, brezeli, brezen |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/flammkuchen.png" width="48" height="48" alt="Flammkuchen" /> | **Flammkuchen** | `flammkuchen` | tarte flambée, tarte flambee, flammenkuchen, flammekueche, elsässer flammkuchen, flatbread |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/pizza.png" width="48" height="48" alt="Pizza" /> | **Pizza** | `pizza` | pizzastück, pizza slice, stück pizza, pizza margherita, salamipizza, pizza salami |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/hot-dog.png" width="48" height="48" alt="Hot Dog" /> | **Hot Dog** | `hot-dog` | hotdog, hot-dog, würstchen im brötchen, dänischer hot dog, sausage in bun, hotdog semmel |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/leberkaesweck.png" width="48" height="48" alt="Leberkäsweck" /> | **Leberkäsweck** | `leberkaesweck` | leberkäse, leberkaese, leberkäsbrötchen, leberkäsesemmel, leberkässemmel, leberkaswecken, fleischkäse, fleischkäsebrötchen, fleischkaese, meatloaf sandwich, leberkas, leberkassemmel, leberkäsweckerl |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/haehnchen.png" width="48" height="48" alt="Halbes Hähnchen" /> | **Halbes Hähnchen** | `haehnchen` | hähnchen, haehnchen, halbes hendl, hendl, grillhähnchen, brathähnchen, göckele, goeckele, broiler, roast chicken, half chicken, poulet, güggeli, gueggeli, brathendl, halbes poulet, grillpoulet |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/steckerlfisch.png" width="48" height="48" alt="Steckerlfisch" /> | **Steckerlfisch** | `steckerlfisch` | steckerl fisch, fisch am stecken, grillfisch, makrele, grilled fish on a stick, fish on a stick, renke |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/kaesespaetzle.png" width="48" height="48" alt="Käsespätzle" /> | **Käsespätzle** | `kaesespaetzle` | kaesespaetzle, kässpätzle, kasspatzln, käsespatzen, allgäuer käsespätzle, spätzle, cheese spaetzle, cheese noodles, kasnocken, kasspätzle |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/nachos.png" width="48" height="48" alt="Nachos mit Käse" /> | **Nachos mit Käse** | `nachos` | nachos, nachos käse, nachos mit käsesoße, tortilla chips, nacho cheese, nachos with cheese, nacho |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/eis.png" width="48" height="48" alt="Eis" /> | **Eis** | `eis` | eisbecher, speiseeis, eiscreme, ice cream, eiskugeln, kugel eis, ice cream cup, gelato, softeis, glace, glacé, glacebecher, gelati |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/popcorn.png" width="48" height="48" alt="Popcorn" /> | **Popcorn** | `popcorn` | puffmais, pop corn, popcorn süß, popcorn salzig, popcorntüte |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/zuckerwatte.png" width="48" height="48" alt="Zuckerwatte" /> | **Zuckerwatte** | `zuckerwatte` | cotton candy, candy floss, candyfloss, zuckerwolle, zuckerwattestab |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/gebrannte-mandeln.png" width="48" height="48" alt="Gebrannte Mandeln" /> | **Gebrannte Mandeln** | `gebrannte-mandeln` | gebrannte mandeln, mandeln, candied almonds, roasted almonds, glazed almonds, gebrannte nüsse, mandeltüte |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/raclette.png" width="48" height="48" alt="Raclette" /> | **Raclette** | `raclette` | raclette teller, raclettekäse, raclette kaese, raclette cheese, walliser raclette, raclette mit kartoffeln |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/st-galler-bratwurst.png" width="48" height="48" alt="St. Galler Bratwurst" /> | **St. Galler Bratwurst** | `st-galler-bratwurst` | kalbsbratwurst, st. galler kalbsbratwurst, st galler, sankt galler bratwurst, olma bratwurst, bratwurst mit bürli, veal sausage, weisse bratwurst |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/cervelat.png" width="48" height="48" alt="Cervelat" /> | **Cervelat** | `cervelat` | cervela, servela, cervelas, zervelat, klöpfer, chlöpfer, grillcervelat, cervelat vom grill, swiss sausage |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/roesti.png" width="48" height="48" alt="Rösti" /> | **Rösti** | `roesti` | roesti, rösti, röschti, berner rösti, hash browns, potato rösti, kartoffelrösti |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/aelplermagronen.png" width="48" height="48" alt="Älplermagronen" /> | **Älplermagronen** | `aelplermagronen` | aelplermagronen, älplermakkaronen, alpler magronen, älpler maccaroni, alpine macaroni, älplermagrone, magronen |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/chaesschnitte.png" width="48" height="48" alt="Chässchnitte" /> | **Chässchnitte** | `chaesschnitte` | käseschnitte, kaeseschnitte, chässchnitte, chaesschnitte, käseschnitten, walliser käseschnitte, cheese toast, überbackene käseschnitte |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/kaesekrainer.png" width="48" height="48" alt="Käsekrainer" /> | **Käsekrainer** | `kaesekrainer` | kaesekrainer, käsekrainer, eitrige, käsewurst, cheese sausage, krainer mit käse, kasekrainer |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/bosna.png" width="48" height="48" alt="Bosna" /> | **Bosna** | `bosna` | bosner, bosna würstel, bosna wurst, bosna mit zwiebeln, bratwurst im weißbrot |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/langos.png" width="48" height="48" alt="Langos" /> | **Langos** | `langos` | lángos, langosch, lángos mit knoblauch, langos mit käse, hungarian fried bread, fried flatbread |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/kaiserschmarrn.png" width="48" height="48" alt="Kaiserschmarrn" /> | **Kaiserschmarrn** | `kaiserschmarrn` | kaiserschmarren, schmarrn, kaiserschmarn, schmarren, shredded pancake, emperor's mess |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/schnitzelsemmel.png" width="48" height="48" alt="Schnitzelsemmel" /> | **Schnitzelsemmel** | `schnitzelsemmel` | schnitzelbrötchen, schnitzelweckerl, schnitzelweck, schnitzel semmel, schnitzel sandwich, schnitzelbrot |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/wiener-schnitzel.png" width="48" height="48" alt="Wiener Schnitzel" /> | **Wiener Schnitzel** | `wiener-schnitzel` | schnitzel, wienerschnitzel, schnitzel wiener art, paniertes schnitzel, breaded cutlet, schnitzel mit zitrone, kalbsschnitzel |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/apfelstrudel.png" width="48" height="48" alt="Apfelstrudel" /> | **Apfelstrudel** | `apfelstrudel` | strudel, apple strudel, apfelstrudl, strudl, apfelstrudel mit vanillesoße, topfenstrudel |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/germknoedel.png" width="48" height="48" alt="Germknödel" /> | **Germknödel** | `germknoedel` | germknoedel, germknödl, hefeknödel, dampfnudel, yeast dumpling, germknödel mit mohn |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/frankfurter.png" width="48" height="48" alt="Frankfurter Würstel" /> | **Frankfurter Würstel** | `frankfurter` | frankfurter, frankfurter würstchen, wiener würstchen, wiener würstel, wienerli, würstel mit senf, sacherwürstel, pair of sausages, würstel |

### Drinks

| Icon | Name | ID | Aliases |
|:----:|------|-----|---------|
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/wasser.png" width="48" height="48" alt="Wasser" /> | **Wasser** | `wasser` | water, mineralwasser, sprudel, mineral, mineral mit, soda, sprudelwasser, stilles wasser, leitungswasser, hahnenwasser, mineral ohne |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/apfelschorle.png" width="48" height="48" alt="Apfelschorle" /> | **Apfelschorle** | `apfelschorle` | apple spritzer, apfelsaft gespritzt, apfelsaft g'spritzt, apfelsaft gspritzt, süssmost gespritzt, apfelsaftschorle, apfelsaft soda |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/johannisbeerschorle.png" width="48" height="48" alt="Johannisbeerschorle" /> | **Johannisbeerschorle** | `johannisbeerschorle` | currant spritzer, red currant spritzer, johannisbeere |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/spezi.png" width="48" height="48" alt="Spezi" /> | **Spezi** | `spezi` | paulaner spezi, cola orange, cola mix |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/limo-orange.png" width="48" height="48" alt="Limo Orange" /> | **Limo Orange** | `limo-orange` | orangenlimo, orange lemonade, orangenlimonade, orangenkracherl |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/limo-zitrone.png" width="48" height="48" alt="Limo Zitrone" /> | **Limo Zitrone** | `limo-zitrone` | zitronenlimo, lemon lemonade, zitronenlimonade, kracherl, zitronenkracherl, citro |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/cola.png" width="48" height="48" alt="Cola" /> | **Cola** | `cola` | coca cola, coke, kola |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/cola-zero.png" width="48" height="48" alt="Cola Zero" /> | **Cola Zero** | `cola-zero` | coca cola zero, coke zero, cola light, zero |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/eistee.png" width="48" height="48" alt="Eistee Pfirsich" /> | **Eistee Pfirsich** | `eistee` | iced tea, eistee pfirsich, peach iced tea, ice tea |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/almdudler.png" width="48" height="48" alt="Almdudler" /> | **Almdudler** | `almdudler` | herbal lemonade, kräuterlimonade, alpine herb soda, kräuterkracherl |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/pils.png" width="48" height="48" alt="Pils" /> | **Pils** | `pils` | bier, beer, pilsner, helles, fassbier, bier vom fass, märzen, stange, krügerl, seidel, helles bier |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/radler.png" width="48" height="48" alt="Radler" /> | **Radler** | `radler` | shandy, alster, beer lemonade, panaché, panache, alsterwasser, radlermass |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/weisswein.png" width="48" height="48" alt="Weißwein" /> | **Weißwein** | `weisswein` | white wine, gutedel, weisswein, wein weiss, achtel weiß, viertel weiß, grüner veltliner, veltliner, chasselas, fendant |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/rotwein.png" width="48" height="48" alt="Rotwein" /> | **Rotwein** | `rotwein` | red wine, wein rot, rotwein, achtel rot, viertel rot, zweigelt, blauburgunder, pinot noir |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/weinschorle-weiss.png" width="48" height="48" alt="Weinschorle weiß" /> | **Weinschorle weiß** | `weinschorle-weiss` | white wine spritzer, weisse weinschorle, gespritzter weiss, weißer spritzer, weisser spritzer, g'spritzter weiß, gspritzter weiss |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/weinschorle-rot.png" width="48" height="48" alt="Weinschorle rot" /> | **Weinschorle rot** | `weinschorle-rot` | red wine spritzer, rote weinschorle, gespritzter rot, roter spritzer, g'spritzter rot, gspritzter rot |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/gedeck.png" width="48" height="48" alt="Gedeck" /> | **Gedeck** | `gedeck` | wine and water, wein und wasser, flasche wein wasser |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/wasser-flasche.png" width="48" height="48" alt="Wasser (Flasche)" /> | **Wasser (Flasche)** | `wasser-flasche` | water bottle, wasserflasche, mineralwasser flasche, mineral flasche, mineralflasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/apfelschorle-flasche.png" width="48" height="48" alt="Apfelschorle (Flasche)" /> | **Apfelschorle (Flasche)** | `apfelschorle-flasche` | apple spritzer bottle, apfelschorle flasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/johannisbeerschorle-flasche.png" width="48" height="48" alt="Johannisbeerschorle (Flasche)" /> | **Johannisbeerschorle (Flasche)** | `johannisbeerschorle-flasche` | currant spritzer bottle, johannisbeerschorle flasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/spezi-flasche.png" width="48" height="48" alt="Spezi (Flasche)" /> | **Spezi (Flasche)** | `spezi-flasche` | spezi bottle, cola orange bottle, spezi flasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/limo-orange-flasche.png" width="48" height="48" alt="Limo Orange (Flasche)" /> | **Limo Orange (Flasche)** | `limo-orange-flasche` | orange lemonade bottle, orangenlimo flasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/limo-zitrone-flasche.png" width="48" height="48" alt="Limo Zitrone (Flasche)" /> | **Limo Zitrone (Flasche)** | `limo-zitrone-flasche` | lemon lemonade bottle, zitronenlimo flasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/cola-flasche.png" width="48" height="48" alt="Cola (Flasche)" /> | **Cola (Flasche)** | `cola-flasche` | cola bottle, coke bottle, colaflasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/cola-zero-flasche.png" width="48" height="48" alt="Cola Zero (Flasche)" /> | **Cola Zero (Flasche)** | `cola-zero-flasche` | cola zero bottle, coke zero bottle, cola zero flasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/eistee-flasche.png" width="48" height="48" alt="Eistee Pfirsich (Flasche)" /> | **Eistee Pfirsich (Flasche)** | `eistee-flasche` | iced tea bottle, eistee flasche, peach iced tea bottle |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/almdudler-flasche.png" width="48" height="48" alt="Almdudler (Flasche)" /> | **Almdudler (Flasche)** | `almdudler-flasche` | almdudler bottle, herbal lemonade bottle, almdudler flasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/pils-flasche.png" width="48" height="48" alt="Pils (Flasche)" /> | **Pils (Flasche)** | `pils-flasche` | beer bottle, bierflasche, pils flasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/radler-flasche.png" width="48" height="48" alt="Radler (Flasche)" /> | **Radler (Flasche)** | `radler-flasche` | shandy bottle, radler flasche, alster flasche, panaché flasche, panache flasche |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/wein.png" width="48" height="48" alt="Wein" /> | **Wein** | `wein` | wine, rotwein weisswein, wein rot weiss, gutedel rotwein |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/weinschorle.png" width="48" height="48" alt="Weinschorle" /> | **Weinschorle** | `weinschorle` | wine spritzer, weinschorle rot weiss, gespritzter, g'spritzter, gspritzter, spritzer, sommerspritzer, schorle |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/aperol-spritz.png" width="48" height="48" alt="Aperol Spritz" /> | **Aperol Spritz** | `aperol-spritz` | aperol, spritz, aperol sprizz, aperol spriz, apérol spritz, spritz veneziano, orange spritz |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/kaffee.png" width="48" height="48" alt="Kaffee" /> | **Kaffee** | `kaffee` | coffee, tasse kaffee, filterkaffee, café, cafe, kaffe, haferl kaffee, cup of coffee, kafi, kaffi, schale gold, melange, verlängerter, kaffee crème, café crème, cafe creme, grosser brauner, kleiner brauner |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/tee.png" width="48" height="48" alt="Tee" /> | **Tee** | `tee` | tea, tasse tee, schwarztee, früchtetee, fruechtetee, kräutertee, kraeutertee, pfefferminztee, cup of tea, teetasse, tee mit zitrone, heißer tee, teeli |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/cocktail.png" width="48" height="48" alt="Cocktail" /> | **Cocktail** | `cocktail` | cocktails, mojito, caipirinha, mixgetränk, mixgetraenk, mixed drink, sex on the beach, pina colada, longdrink cocktail |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/sekt.png" width="48" height="48" alt="Sekt" /> | **Sekt** | `sekt` | prosecco, champagner, champagne, sparkling wine, schaumwein, crémant, cremant, glas sekt, secco |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/hugo.png" width="48" height="48" alt="Hugo" /> | **Hugo** | `hugo` | hugo spritz, holunder spritz, elderflower spritz, hugo cocktail, hugo prosecco |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/weizenbier.png" width="48" height="48" alt="Weizenbier" /> | **Weizenbier** | `weizenbier` | weißbier, weissbier, hefeweizen, hefeweißbier, weizen, wheat beer, weißbier glas, kristallweizen |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/mass.png" width="48" height="48" alt="Maß" /> | **Maß** | `mass` | mass, maß bier, maßkrug, masskrug, mass bier, liter bier, stein, beer stein, oktoberfest bier, 1 liter bier |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/longdrink.png" width="48" height="48" alt="Longdrink" /> | **Longdrink** | `longdrink` | long drink, gin tonic, gin and tonic, cuba libre, wodka lemon, vodka lemon, whisky cola, highball, rum cola, wodka energy |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/schnaps.png" width="48" height="48" alt="Schnaps" /> | **Schnaps** | `schnaps` | kurzer, shot, shots, pinnchen, stamperl, obstler, korn, klarer, jägermeister, likör, schnapsglas, schnapserl, kirsch, zwetschgen, williams, chrüter, träsch, marille, vogelbeer |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/gluehwein.png" width="48" height="48" alt="Glühwein" /> | **Glühwein** | `gluehwein` | gluehwein, mulled wine, glühwein mit schuss, gluhwein, heißer wein, feuerzangenbowle, glögg |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/kinderpunsch.png" width="48" height="48" alt="Kinderpunsch" /> | **Kinderpunsch** | `kinderpunsch` | punsch, kinder punsch, children's punch, alkoholfreier punsch, heißer punsch, fruit punch, warmer punsch |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/kakao.png" width="48" height="48" alt="Kakao" /> | **Kakao** | `kakao` | heiße schokolade, heisse schokolade, hot chocolate, trinkschokolade, kakao mit sahne, cocoa, schoggi, heisse schoggi, chocolat chaud, kakao mit schlag |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/pfandbecher.png" width="48" height="48" alt="Pfandbecher" /> | **Pfandbecher** | `pfandbecher` | pfand, becherpfand, mehrwegbecher, reusable cup, deposit, cup deposit, becher pfand, pfandrückgabe, festivalbecher |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/energy-drink.png" width="48" height="48" alt="Energy Drink" /> | **Energy Drink** | `energy-drink` | energydrink, energy, energie drink, red bull, monster, energy dose, energy can |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/hollerspritzer.png" width="48" height="48" alt="Hollerspritzer" /> | **Hollerspritzer** | `hollerspritzer` | holler, holundersaft gespritzt, hollersaft, holunderblütensaft, holunder schorle, holunderschorle, elderflower spritzer, holler gspritzt |
| <img src="https://raw.githubusercontent.com/OpenEOS-Project/pos-icon-database/main/icons/256/most.png" width="48" height="48" alt="Most" /> | **Most** | `most` | apfelmost, birnenmost, moscht, cider, cidre, apfelwein, most vom fass, sauermost, obstwein |

<!-- ICON-TABLE-END -->

## Generating Icons

Icons are generated using the OpenAI Images API. The first 47 icons were made with `gpt-image-1`; OpenAI has since retired that model, so icons added in 0.5.0 use `gpt-image-2.6-sunburst`. Which model made an icon is recorded per product in the optional `model` field of `data/products.json` (no field = `gpt-image-1`).

For any model other than `gpt-image-1`, the generator calls the image edit endpoint with three existing icons (`pils`, `pommes`, `crepes-nutella`) as style references, appends `prompts/style-reference.txt` to the master prompt and asks for a transparent background. Without the references the newer models draw thinner outlines and a painted checkerboard instead of transparency.

### Setup

```bash
cp .env.example .env
# Add your OPENAI_API_KEY to .env
pnpm install
```

### Generate all missing icons

```bash
pnpm run generate
```

### Generate a single icon

```bash
node scripts/generate-icons.mjs --product pommes
```

### Choose the model

```bash
# Model precedence: --model, then the product's "model" field, then $OPENAI_IMAGE_MODEL, then gpt-image-1
node scripts/generate-icons.mjs --product kaffee --model gpt-image-2.6-sunburst

# Other style references (icon ids from icons/1024)
node scripts/generate-icons.mjs --product kaffee --style-refs pils,hamburger,wein
```

### Force regenerate (overwrite)

```bash
node scripts/generate-icons.mjs --product pommes --force
```

### Rebuild search index

```bash
pnpm run build-index
```

### Update README icon table

The icon table in this README is auto-generated from `data/products.json`:

```bash
pnpm run build-readme
```

## Project Structure

```
icons/
  1024/          # Master icons (1024x1024, AI-generated)
  256/           # POS icons (256x256, resized)
data/
  products.json  # Product database
  index.json     # Search index (auto-generated)
prompts/
  master-prompt.txt    # AI style prompt
  style-reference.txt  # Added when style reference icons are sent (newer models)
scripts/
  generate-icons.mjs  # OpenAI icon generator
  build-index.mjs     # Search index builder
  build-readme.mjs    # README table generator
src/
  index.ts       # Main exports
  search.ts      # Search function
  PosIcon.tsx    # React component
  types.ts       # TypeScript types
```

## Publishing to NPM

### Initial Setup

1. **NPM Login:**

   ```bash
   npm login
   ```

2. **Create organization** (once):

   Since the package is scoped under `@openeos/`, an NPM organization `openeos` is required.
   Create one at https://www.npmjs.com/org/create.

### First Publish

```bash
pnpm run generate            # Generate icons (OpenAI API)
pnpm run build-index         # Build search index
pnpm run build-readme        # Update README
pnpm publish --access public
```

> `--access public` is required for scoped packages, otherwise NPM will attempt to create a paid private package.
> `prepublishOnly` automatically runs `build-index` + `build`, but icons must be generated beforehand.

### Publishing Updates

```bash
npm version patch   # 0.1.0 → 0.1.1 (or: minor / major)
pnpm publish --access public
```

## License

CC0-1.0 – Public Domain (see [LICENSE](LICENSE)).

The icons are deliberately dedicated to the public domain so that anyone can use them without attribution, also outside OpenEOS. This differs on purpose from the other OpenEOS repositories, which are licensed under `AGPL-3.0-or-later`.

The icons are generated with OpenAI image models (see `scripts/generate-icons.mjs`): `gpt-image-1` for the icons up to 0.4.0, `gpt-image-2.6-sunburst` with existing icons as style references for the icons added in 0.5.0 (the `model` field in `data/products.json` names it per icon). They are then resized and selected by hand before release. They are provided under CC0-1.0.
