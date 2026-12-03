// Cards side by side, each a heading and a list.
import { $ } from "@xtia/jel";
import type { Card } from "../../content/types";
import { rich } from "../richText";
import "./cards.css";

export const cards = (list: Card[]) =>
  $("div.cards", list.map((c) => $("div.card", [$.h3(c.title), $.ul(c.items.map((item) => $.li(rich(item))))])));
