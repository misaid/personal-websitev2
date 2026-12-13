import type { ComponentType, SVGProps } from "react";
import { AzureIcon, PlaywrightIcon } from "./BrandIcons";
import { TbBrandCSharp } from "react-icons/tb";
import { FaAws, FaJava, FaPython } from "react-icons/fa";
import {
  SiClerk,
  SiCloudflare,
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiModelcontextprotocol,
  SiMongodb,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiReact,
  SiRubyonrails,
  SiRust,
  SiSanity,
  SiSelenium,
  SiSqlite,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTauri,
  SiTypescript,
  SiVitest,
} from "react-icons/si";

interface Skill {
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

interface SkillGroup {
  label: string;
  skills: Skill[];
}

// Ordered from most-used to occasional within each row.
const groups: SkillGroup[] = [
  {
    label: "Languages",
    skills: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Python", icon: FaPython },
      { name: "Rust", icon: SiRust },
      { name: "C++", icon: SiCplusplus },
      { name: "Java", icon: FaJava },
      { name: "C#", icon: TbBrandCSharp },
      { name: "PHP", icon: SiPhp },
    ],
  },
  {
    label: "Frontend",
    skills: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React Native", icon: SiReact },
      { name: "Expo", icon: SiExpo },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "HTML/CSS", icon: SiHtml5 },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "Rails", icon: SiRubyonrails },
      { name: "Django", icon: SiDjango },
      { name: "MCP", icon: SiModelcontextprotocol },
    ],
  },
  {
    label: "Data",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "SQLite", icon: SiSqlite },
      { name: "Redis", icon: SiRedis },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Prisma", icon: SiPrisma },
      { name: "Supabase", icon: SiSupabase },
      { name: "Firebase", icon: SiFirebase },
      { name: "Sanity", icon: SiSanity },
    ],
  },
  {
    label: "Cloud and services",
    skills: [
      { name: "AWS", icon: FaAws },
      { name: "Azure", icon: AzureIcon },
      { name: "Cloudflare", icon: SiCloudflare },
      { name: "Clerk", icon: SiClerk },
      { name: "Stripe", icon: SiStripe },
    ],
  },
  {
    label: "Tools and testing",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "Docker", icon: SiDocker },
      { name: "NGINX", icon: SiNginx },
      { name: "Tauri", icon: SiTauri },
      { name: "Vitest", icon: SiVitest },
      { name: "Jest", icon: SiJest },
      { name: "Playwright", icon: PlaywrightIcon },
      { name: "Selenium", icon: SiSelenium },
      { name: "Figma", icon: SiFigma },
    ],
  },
];

export default function Skills(): JSX.Element {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col border-b pb-2">
        <h2 className="scroll-m-20 text-3xl font-semibold tracking-tight first:mt-0">
          Skills
        </h2>
        <p className="text-sm text-muted-foreground">
          What I use day to day, and what these projects are built with.
        </p>
      </div>
      <dl>
        {groups.map((group) => (
          <div
            key={group.label}
            className="flex flex-col gap-1 border-b py-3 last:border-b-0 last:pb-0 sm:flex-row sm:gap-4"
          >
            <dt className="text-sm font-medium sm:w-36 sm:flex-none sm:leading-6">
              {group.label}
            </dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-1.5 leading-6 text-foreground/80">
              {group.skills.map(({ name, icon: Icon }) => (
                <span key={name} className="inline-flex items-center gap-1.5">
                  <Icon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground"
                  />
                  {name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
