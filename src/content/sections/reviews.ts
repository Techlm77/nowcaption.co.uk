// What people say: ratings and reviews from the software centres, and the GitHub numbers.
// All of it comes from services/data.ts, as of the last build.
import type { Block, Section } from "../types";
import { dataDate, github, ratings, reviewSource, writtenReviews } from "../../services/data";
import { site } from "../site";
import { plural } from "../../services/format";
import { releaseCount } from "../history";

const rated = ratings.count > 0;
const centres = "in GNOME Software and KDE Discover";

const reviewList: Block = writtenReviews.length
  ? { reviews: writtenReviews }
  : { p: "No written reviews yet. You can leave one from your software centre's NowCaption page." };

export const reviews: Section = {
  id: "reviews",
  nav: "Reviews",
  title: "What people say",
  blocks: [
    {
      stats: [
        {
          value: `${rated ? ratings.average.toFixed(1) : "–"} ★`,
          label: rated ? `average from ${ratings.count} ${plural(ratings.count, "rating", "ratings")} ${centres}` : `no ratings yet ${centres}`,
        },
        { value: String(github.stars), label: ["stars on ", { label: "GitHub", href: site.repo }] },
        { value: String(github.forks), label: `${plural(github.forks, "fork", "forks")} on GitHub` },
        ...(github.downloads !== null ? [{
          value: github.downloads.toLocaleString("en-GB"),
          label: ["downloads of the app from ", { label: "GitHub", href: `${site.repo}/releases` }],
        }] : []),
        { value: String(releaseCount), label: ["releases since 11 October 2026 (", { label: "history", href: "/history/" }, ")"] },
      ],
      label: `NowCaption in numbers, as of ${dataDate}`,
      live: true,
    },
    reviewList,
    { p: `Reviews and ratings come from ${reviewSource}, copied in on ${dataDate}. GitHub numbers from the same day.${github.downloads !== null ? " Downloads are GitHub's count of the app's AppImage and Flatpak files; installs from the Flatpak repository and the distro repositories aren't counted." : ""}`, style: "small muted" },
  ],
};
