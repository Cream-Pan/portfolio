import fs from "node:fs";
import path from "node:path";
import { HomeClient } from "@/app/components/HomeClient";

export default function Home() {
  const badgesDir = path.join(process.cwd(), "public", "badges");
  const hasPng = fs.existsSync(path.join(badgesDir, "fujitsu-open-badge.png"));
  const hasPdf = fs.existsSync(path.join(badgesDir, "fujitsu-open-badge.pdf"));

  return <HomeClient badgeAvailability={{ hasPng, hasPdf }} />;
}
