// Ve všech následujících úkolech vytvořte vlastní funkcí dle zadání. Všechny funkce nechť zachovají do funkce předávanou hodnotu. Bude tedy možné je použít jako operace nad immutable hodnotami.

type Items = Array<any>;

// 1. Vytvořte funkci reversed, která obrátí pořadí prvků v poli.
function reversed (items: Items): Items {
  return [...items].reverse()
}

// 2. Vytvořte funkci remove, která obdrží pole a index. Funkce smaže prvek na zadaném indexu.
function remove (items: Items, index: number) : Items {
  return [...items].splice(index, 1)
}

// 3. Vytvořte funkci swap, která obdrží pole a dva indexy. Funkce prohodí prvky na těchto indexech.
function swap (items: Items, index1: number, index2: number) {
  const result = [...items];
  result[index1] = items[index2];
  result[index2] = items[index1];
  return result;
}

// OTESTOVÁNÍ //
const names = ['jana', 'pavel', 'eva', 'jitka', 'radek', 'zuzka', 'ondra']

const reversedNames = reversed(names);
const removeLastOne = remove(names, 4)
const swapedNames = swap(names, 1, 3)

console.log('původní pole: ', names);
console.log('obrácené pole: ', reversedNames);
console.log('odstraněné jméno na 4. indexu (radek): ', removeLastOne)
console.log('přehozená jména na 1. a 3. indexu (pavel a jitka): ', swapedNames)
