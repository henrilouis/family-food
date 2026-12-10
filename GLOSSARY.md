# Family Food

A household system for a vegetarian family of four (two adults, two young children) that plans the week's dinners from a recipe collection, turns them into a grocery order, and shows the recipes in the kitchen.

## Language

### Recipes

**Recipe**:
A single dish with ingredients and a method, scaled for the household unless stated otherwise.
_Avoid_: Meal, dish (when meaning the written recipe)

**Recipe Vault**:
The family's collection of recipes kept as notes in Obsidian; the canonical home of every recipe.
_Avoid_: Recipe database, cookbook

**Novel Recipe**:
A vegetarian recipe new to the family (typically from a recipe website), introduced to try something new. It stays Novel, even once saved in the Recipe Vault, until its first cooking is judged: kept if liked, removed from the Recipe Vault if not.
_Avoid_: New recipe, experiment

### Planning

**Week Menu**:
The plan of dinners for one week, running Saturday (delivery day) to Friday: six Menu Days plus one Free Day. Past Week Menus are the family's record of what was eaten and whether each Novel Recipe was kept.
_Avoid_: Meal plan, week plan

**Menu Day**:
A day in the Week Menu whose dinner is planned.

**Free Day**:
The one day of the week whose dinner is deliberately not planned (eating out, takeaway, odds and ends); Friday unless moved for a given week.

**Double Recipe**:
A Recipe cooked once in a quantity that covers two consecutive Menu Days: the day it is cooked and the next. Usually written for one dinner and doubled on its cook day; one that serves more than 6 is written for both days and cooked as written.
_Avoid_: Leftovers, batch cooking

**Household Preferences**:
The family's standing food rules: ingredients never to plan, ingredients to plan less, and rules for the children. Always read when planning; may be empty.
_Avoid_: Kid rules, dislikes list

**Wish**:
A request from either adult for an upcoming Week Menu: a Recipe from the Recipe Vault, an idea for the Novel Recipe, or a constraint such as "easy week". A Wish is gone once a Week Menu honours it.
_Avoid_: Request, suggestion

**Planning Session**:
The weekly conversation in which an adult and the agent produce the next Week Menu; it ends when that Week Menu is Locked.
_Avoid_: Planning run, menu chat

**Locked**:
Said of a Week Menu that has been agreed and saved. Only a Locked Week Menu fills a Basket.
_Avoid_: Final, confirmed

### Ordering

**Staple**:
A food or drink item bought regularly regardless of the Week Menu (breakfast, lunch, snacks, the children's food), such as Greek yoghurt, milk, cheese and bread toppings. Each Staple is either a **Weekly Staple** (in every Basket) or an **Ask Staple** (asked about at each Planning Session). Household non-food is not a Staple.
_Avoid_: Regulars, basics

**Extra**:
A one-off product an adult wants in one week's Basket that no Recipe or Staple asks for, such as store-bought falafel for a dinner.
_Avoid_: Add-on, one-off Staple

**Basket**:
The not-yet-placed Albert Heijn order, filled from the Week Menu and Staples and checked out by a human.
_Avoid_: Cart, order (before checkout)

**Pinned Product**:
The Albert Heijn product remembered for a recipe ingredient or a Staple, bought without asking again.
_Avoid_: Mapping, match

**Match**:
The Albert Heijn product, or none, chosen for one ingredient line of a Locked Week Menu's Recipes when filling a Basket. A Match comes from the line's Pinned Product, or is new; a new Match becomes a Pinned Product once an adult confirms it.
_Avoid_: Mapping, Pinned Product (for a choice not yet confirmed)

**Cupboard Ingredient**:
A long-life recipe ingredient (tins, dried legumes, rice, less common spices) that the household is asked about each time a Basket is filled, because it may already be in the house. Unlike an Ask Staple, it is needed for a dinner.
_Avoid_: Pantry item

**Always in House**:
Said of a recipe ingredient that is never bought or asked about (salt, oil, everyday spices) until someone says it is running low.

### Sharing

**Publish**:
To send the current and upcoming Week Menus to the shared "This week" note, for the adult who doesn't use the Recipe Vault. Edits reach that note only when they are published.
_Avoid_: Sync, push, deploy
