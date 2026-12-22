/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/tree/magicui/blur-fade";
import BlurFadeText from "@/components/tree/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/tree/ui/avatar";
import { Badge } from "@/components/tree/ui/badge";
import type { ResumeProfileData } from "@/data/tree-resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/tree/section/contact-section";
import HackathonsSection from "@/components/tree/section/hackathons-section";
import ProjectsSection from "@/components/tree/section/projects-section";
import WorkSection from "@/components/tree/section/work-section";
import { ArrowUpRight } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function ResumeView({ data }: { data: ResumeProfileData }) {
  const heroTitle = data.headline ?? `Hi, I'm ${data.name.split(" ")[0]}`;

  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <div className="gap-4 gap-y-6 flex flex-col md:flex-row justify-between items-start">
            <div className="gap-2.5 flex flex-col order-2 md:order-1">
              {data.trackBadge && (
                <BlurFade delay={BLUR_FADE_DELAY * 0.5}>
                  <Badge variant="secondary" className="w-fit text-xs font-medium px-2.5 py-0.5">
                    {data.trackBadge}
                  </Badge>
                </BlurFade>
              )}
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={heroTitle}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={data.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2 shrink-0">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={data.name} src={data.avatarUrl} />
                <AvatarFallback>{data.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>

          {data.metrics && data.metrics.length > 0 && (
            <BlurFade delay={BLUR_FADE_DELAY * 2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {data.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-border bg-card/60 px-4 py-3 flex flex-col gap-1"
                  >
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      {metric.label}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </BlurFade>
          )}
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{data.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">{data.workHeading ?? "Work Experience"}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection items={data.work} />
          </BlurFade>
        </div>
      </section>

      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {data.education.map((education, index) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 8 + index * 0.05}
              >
                <Link
                  href={education.href}
                  className="flex items-center gap-x-3 justify-between group"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {education.logoUrl ? (
                      <img
                        src={education.logoUrl}
                        alt={education.school}
                        className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                      />
                    ) : (
                      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none flex items-center gap-2">
                        {education.school}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                          aria-hidden
                        />
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                    <span>
                      {education.start} - {education.end}
                    </span>
                  </div>
                </Link>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, id) => (
              <BlurFade key={skill.name} delay={BLUR_FADE_DELAY * 10 + id * 0.03}>
                <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                  {skill.icon && (
                    <skill.icon className="size-4 rounded overflow-hidden object-contain" />
                  )}
                  <span className="text-foreground text-sm font-medium">{skill.name}</span>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection
            items={data.projects}
            badge={data.projectsBadge}
            heading={data.projectsHeading}
            subtitle={data.projectsSubtitle}
          />
        </BlurFade>
      </section>

      <section id="hackathons">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <HackathonsSection
            items={data.hackathons}
            badge={data.milestonesBadge}
            heading={data.milestonesHeading}
            subtitle={data.milestonesSubtitle}
          />
        </BlurFade>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection
            heading={data.contactHeading}
            copy={data.contactCopy}
          />
        </BlurFade>
      </section>
    </main>
  );
}
