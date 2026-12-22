/* Short explanations for the compiler messages beginners meet most. The original message is always shown as well. */
const H = [
  [/^';' expected/, 'Hier fehlt ein Semikolon, meist am Ende dieser oder der vorigen Zeile.', 'A semicolon is missing, usually at the end of this or the previous line.'],
  [/^reached end of file while parsing/, 'Mindestens eine schließende Klammer } fehlt.', 'At least one closing brace } is missing.'],
  [/^class, interface, enum, or record expected/, 'Vermutlich steht eine } zu viel im Code.', 'There is probably one } too many.'],
  [/^cannot find symbol/, 'Dieser Name ist hier unbekannt: Tippfehler, falscher Block oder fehlender import?', 'This name is unknown here: a typo, wrong block or a missing import?'],
  [/possible lossy conversion/, 'Der Wert passt vielleicht nicht in den kleineren Typ. Bewusst gewollt? Dann mit Cast, z. B. (int).', 'The value may not fit into the smaller type. If intended, use a cast such as (int).'],
  [/^incompatible types/, 'Typ links und rechts passen nicht zusammen.', 'The types on both sides do not match.'],
  [/^missing return statement/, 'Mindestens ein Weg durch die Methode endet ohne return.', 'At least one path through the method ends without return.'],
  [/might not have been initialized/, 'Lokale Variablen brauchen auf jedem Weg einen Startwert.', 'Local variables need an initial value on every path.'],
  [/^unreachable statement/, 'Diese Zeile kann nie erreicht werden (steht sie hinter return oder break?).', 'This line can never be reached (is it after return or break?).'],
  [/^unreported exception/, 'Checked Exception: mit try/catch behandeln oder mit throws weitergeben.', 'Checked exception: handle it with try/catch or pass it on with throws.'],
  [/is already defined/, 'Der Name ist in diesem Bereich schon vergeben.', 'This name is already taken in this scope.'],
  [/non-static .* cannot be referenced from a static context/, 'Dafür braucht es ein Objekt, oder static fehlt.', 'This needs an object, or static is missing.'],
  [/has private access/, 'private: nur innerhalb der eigenen Klasse erreichbar.', 'private: only accessible inside its own class.'],
  [/does not override abstract method/, 'Eine Methode aus der abstrakten Klasse oder dem Interface fehlt noch.', 'A method from the abstract class or interface is still missing.'],
  [/^constructor .* cannot be applied/, 'Es gibt keinen Konstruktor mit diesen Parametern.', 'There is no constructor with these parameters.'],
  [/^method .* cannot be applied/, 'Anzahl oder Typen der Argumente passen nicht zur Methode.', 'Number or types of the arguments do not match the method.'],
  [/^bad operand types/, 'Dieser Operator ist für diese Typen nicht erlaubt.', 'This operator is not allowed for these types.'],
  [/^unclosed string literal/, 'Das schließende Anführungszeichen fehlt.', 'The closing quotation mark is missing.'],
  [/^illegal start of expression/, 'Davor fehlt etwas, oft eine Klammer. Methoden dürfen nicht in Methoden stehen.', 'Something is missing before this, often a brace. Methods cannot be nested in methods.'],
  [/attempting to assign weaker access privileges/, 'Interface-Methoden sind public. Schreiben Sie public davor.', 'Interface methods are public. Put public in front.']
];
export const explain = (msg, lang) => { const h = H.find(([re]) => re.test(msg)); return h ? h[lang === 'de' ? 1 : 2] : ''; };
