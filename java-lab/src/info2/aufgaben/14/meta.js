export default {
  titel: { de: 'Weckplan aus eigenen Knoten', en: 'Alarm plan made of your own nodes' }, thema: { de: 'Einfach verkettete Liste', en: 'Singly linked list' }, schwer: 3,
  text: {
    de: `<p>Ein <code>Weckplan</code> merkt sich Minuten (nie negativ), an denen der Ofen klingelt. Die Knoten sind <b>immer aufsteigend</b> verkettet.</p>
<ul><li><code>add(minute)</code>: an der richtigen Stelle einfügen. Gibt es die Minute schon, ändert sich nichts und das Ergebnis ist <code>false</code>, sonst <code>true</code>.</li><li><code>delete(minute)</code>: Knoten entfernen. Zurück kommt, ob es ihn gab.</li><li><code>naechste(minute)</code>: die erste Weckzeit, die <b>später</b> ist, sonst -1.</li></ul>
<p><code>toString</code> ist schon da. Fertige Listen und Arrays sind verboten.</p>`,
    en: `<p>A <code>Weckplan</code> remembers minutes (never negative) at which the oven rings. The nodes are <b>always linked in ascending order</b>.</p>
<ul><li><code>add(minute)</code>: insert at the right place. If the minute already exists, nothing changes and the result is <code>false</code>, otherwise <code>true</code>.</li><li><code>delete(minute)</code>: remove the node. It returns whether it existed.</li><li><code>naechste(minute)</code>: the first alarm that is <b>later</b>, otherwise -1.</li></ul>
<p><code>toString</code> is already there. Ready-made lists and arrays are forbidden.</p>` },
  verbote: [{ muster: '\\b(ArrayList|LinkedList|ArrayDeque|HashSet|HashMap)\\b|\\[\\s*\\]\\s*\\w+\\s*=', de: 'Nur eigene Knoten, keine fertigen Listen oder Arrays.', en: 'Only your own nodes, no ready-made lists or arrays.' }],
  hinweise: [
    { de: 'Ein Knoten kennt nur seinen Nachfolger. Merken Sie sich beim Laufen deshalb den <b>Vorgänger</b>.', en: 'A node only knows its successor. So remember the <b>predecessor</b> while walking.' },
    { de: 'Laufen Sie weiter, solange der aktuelle Knoten nicht <code>null</code> und seine Minute kleiner ist. Danach steht der neue Knoten genau zwischen Vorgänger und aktuellem Knoten.', en: 'Keep walking while the current node is not <code>null</code> and its minute is smaller. The new node then belongs exactly between predecessor and current node.' },
    { de: 'Ist der Vorgänger <code>null</code>, geht es um den Anfang: Dann muss <code>kopf</code> geändert werden. Das gilt beim Einfügen und beim Löschen.', en: 'If the predecessor is <code>null</code> it is about the beginning: then <code>kopf</code> has to change. This holds for inserting and for deleting.' }],
  erkl: [
    { de: 'Reihenfolge wichtig: erst auf <code>null</code> prüfen, dann auf <code>k.minute</code> zugreifen.', en: 'The order matters: check for <code>null</code> first, then access <code>k.minute</code>.' },
    { de: 'Knoten haben „hinten keine Augen“. Ohne diese Zeile wäre der Vorgänger verloren.', en: 'Nodes have “no eyes at the back”. Without this line the predecessor would be lost.' },
    { de: 'Wegen der Sortierung kann die Minute nur genau hier stehen.', en: 'Because of the order the minute can only be exactly here.' },
    { de: 'Der neue Knoten zeigt schon auf den Rest. Auch <code>k == null</code> passt: Dann ist er der letzte.', en: 'The new node already points to the rest. <code>k == null</code> fits too: then it is the last one.' },
    { de: 'Kein Vorgänger heißt: Der neue Knoten ist der neue Anfang.', en: 'No predecessor means: the new node is the new beginning.' },
    { de: 'Beim Löschen wird der Knoten einfach übersprungen. Beim ersten Knoten rückt der Kopf weiter.', en: 'Deleting simply skips the node. For the first node the head moves on.' },
    { de: 'Die Liste ist sortiert, also ist der erste größere Wert auch der nächste.', en: 'The list is sorted, so the first larger value is also the next one.' }],
  komplex: { de: 'Jede Methode läuft höchstens einmal durch die Liste.', en: 'Every method walks through the list at most once.' },
  fallen: [
    { de: 'Wer zuerst <code>vorher.naechster = neu</code> setzt und den Rest nicht vorher gemerkt hat, verliert alle Knoten dahinter.', en: 'If you set <code>vorher.naechster = neu</code> first and did not remember the rest, you lose all nodes behind it.' }]
};
