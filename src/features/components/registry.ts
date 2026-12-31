import Counter from "./examples/counter";
import Accordion from "./examples/accordion";
import ActionButton from "./examples/action-button";

export const components = [
  {
    id: "counter",
    name: { en: "Counter", fa: "شمارنده" },
    category: "Interactive",
    preview: Counter,
    usage: "<Counter initial={0} step={2} />",
    props: { initial: "number = 0", step: "number = 1" },
  },
  {
    id: "accordion",
    name: { en: "Accordion", fa: "بخش بازشونده" },
    category: "Accordions",
    preview: Accordion,
    usage: '<Accordion title="Details">Content goes here</Accordion>',
    props: { title: "string", children: "React.ReactNode" },
  },
  {
    id: "action-button",
    name: { en: "Action Button", fa: "دکمهٔ تغییر وضعیت" },
    category: "Buttons",
    preview: ActionButton,
    usage: '<ActionButton label="Save" activeLabel="Saved" />',
    props: { label: "string", activeLabel: "string" },
  },
];
