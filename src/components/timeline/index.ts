// Steps in order down a line: a bold title, then what happened.
import { $ } from "@xtia/jel";
import type { Milestone } from "../../content/types";
import { rich } from "../richText";
import "./timeline.css";

export const timeline = (list: Milestone[]) =>
  $("ol.timeline", list.map((m) => $.li([$.strong(m.title), " ", rich(m.text)])));
