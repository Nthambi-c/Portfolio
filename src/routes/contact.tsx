import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components ui/card";
import { Input } from "@/components ui/input";
import { Textarea } from "@/components ui/textarea";
import { Label } from "@/components ui/label";
import { Mail, Phone, MapPin, Github, Send, Linkedin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Charity Nthambi" },
      { name: "description", content: "Get in touch with Charity Nthambi Kaunda for software engineering internship opportunities, collaborations or questions." },
      { property: "og:title", content: "Contact | Charity Nthambi" },
      { property: "og:description", content: "Get in touch with Charity Nthambi Kaunda for software engineering opportunities." },
    ],
  }),
  component: ContactPage,
});

const contactLinks = [
  {
    icon: <Mail className="h-5 w-5 text-teal" />,
    label: "Email",
    value: "nthambicharity2@gmail.com",
    href: "mailto:nthambicharity2@gmail.com",
  },
  {
    icon: <Phone className="h-5 w-5 text-coral" />,
    label: "Phone",
    value: "+254 746 424 105",
    href: "tel:+254746424105",
  },
  {
    icon: <MapPin className="h-5 w-5 text-teal" />,
    label: "Location",
    value: "Nairobi, Kenya",
    href: "#",
  },
  {
    icon: <Github className="h-5 w-5 text-coral" />,
    label: "GitHub",
    value: "github.com/Nthambi-c",
    href: "https://github.com/Nthambi-c",
  },
];

function ContactPage() {
  return (
    <div className="bg-muted/30">
      <div className="container-page py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Get in Touch</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Interested in working together or have an opportunity in mind? I'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 max-w-5xl mx-auto">
          <div className="lg:col-span-2">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Send a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form
                  action="mailto:nthambicharity2@gmail.com"
                  method="post"
                  encType="text/plain"
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" name="name" placeholder="Your name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" placeholder="your@email.com" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" name="subject" placeholder="What is this about?" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about the opportunity or ask a question..."
                      rows={5}
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Send className="h-4 w-4" /> Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Contact Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-accent"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary shrink-0">
                      {link.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{link.label}</p>
                      <p className="text-sm text-muted-foreground">{link.value}</p>
                    </div>
                  </a>
                ))}
              </CardContent>
            </Card>

            <Card className="card-elevated bg-teal-deep text-primary-foreground">
              <CardContent className="p-6">
                <h3 className="font-semibold text-white">Open to Opportunities</h3>
                <p className="mt-2 text-sm text-primary-foreground/80">
                  I am currently looking for a Software Engineering Internship. If you are hiring
                  or know of a great team, please reach out.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
