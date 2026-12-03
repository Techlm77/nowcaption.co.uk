// A highlighted paragraph, for the one thing in a section not to miss.
import { $ } from "@xtia/jel";
import type { Rich } from "../../content/types";
import { rich } from "../richText";
import "./note.css";

export const note = (text: Rich) => $("div.note", $.p(rich(text)));
