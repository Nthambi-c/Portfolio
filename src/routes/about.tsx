import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components ui/card";
import { GraduationCap, Target, Lightbulb, Heart } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Charity Nthambi" },
      { name: "description", content: "Learn about Charity Nthambi Kaunda, her objective, education, interests and journey into software engineering." },
      { property: "og:title", content: "About | Charity Nthambi" },
      { property: "og:description", content: "Learn about Charity Nthambi Kaunda's journey into software engineering." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="bg-muted/30">
      <div className="container-page py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">About Me</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A motivated IT graduate on a journey to become a skilled software engineer.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2 card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-teal" />
                Objective
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Motivated Information Technology graduate with hands-on experience in software
                development, web technologies and IT support. Passionate about building practical
                projects using HTML, CSS and JavaScript while continuously expanding my technical
                skills.
              </p>
              <p>
                I am seeking a Software Engineering Internship where I can contribute, learn from
                experienced developers and grow in designing, developing and maintaining software
                solutions.
              </p>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-coral" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-card-foreground">Diploma in Information Technology</h3>
                <p className="text-sm text-muted-foreground">Kenya Institute of Development Studies (KIDS)</p>
                <p className="text-sm text-teal">2018 — 2022</p>
              </div>
              <div>
                <h3 className="font-semibold text-card-foreground">Kenya Certificate of Secondary Education (KCSE)</h3>
                <p className="text-sm text-muted-foreground">Masinga Girls' High School</p>
                <p className="text-sm text-teal">2013 — 2016</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-teal" />
                Interests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-2 text-muted-foreground">
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-coral" /> Technology and digital innovation</li>
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-coral" /> Artificial intelligence</li>
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-coral" /> Data technologies</li>
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-coral" /> Web development</li>
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-coral" /> Research support</li>
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-coral" /> Continuous learning</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-coral" />
                Why Software Engineering
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground leading-relaxed">
              <p>
                I enjoy solving real problems, organizing information and creating things that help
                people. Software engineering gives me the tools to turn ideas into working solutions.
                Every project I build is a step toward becoming a confident, collaborative developer.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
