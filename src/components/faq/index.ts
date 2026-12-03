// Questions and answers: each question is a heading that can be linked to (#faq-offline).
import { $ } from "@xtia/jel";
import type { Question } from "../../content/types";
import { rich } from "../richText";
import "./faq.css";

export const questions = (list: Question[]) =>
  list.map((q) => [$.h3({ classes: "question", attribs: { id: q.id }, content: q.question }), $.p(rich(q.answer))]);
