"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Save, Plus, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import type {
  Experience,
  Project,
  Testimonial,
  Skill,
  Profile,
  SocialLink,
  ContactMessage,
} from "@/types/portfolio";

type Tab =
  | "profile"
  | "contact"
  | "messages"
  | "experience"
  | "projects"
  | "skills"
  | "testimonials"
  | "blog";

const SOCIAL_ICONS: SocialLink["icon"][] = [
  "github",
  "linkedin",
  "twitter",
  "instagram",
  "youtube",
  "dribbble",
  "medium",
  "code",
];

const AVAILABILITY_OPTIONS = ["available", "limited", "unavailable"] as const;

interface BlogAdminPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  content: string;
  published: boolean;
  readingTime: number;
}

const TABS: { id: Tab; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "contact", label: "Contact & Social" },
  { id: "messages", label: "Messages" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "testimonials", label: "Testimonials" },
  { id: "blog", label: "Blog" },
];

async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("profile");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [profile, setProfile] = useState<Profile | null>(null);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [, setSkills] = useState<Skill[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogAdminPost[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);
  const [selectedProj, setSelectedProj] = useState<Project | null>(null);
  const [selectedTest, setSelectedTest] = useState<Testimonial | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogAdminPost | null>(null);
  const [skillsJson, setSkillsJson] = useState("");

  const loadAll = async () => {
    setLoading(true);
    try {
      const [p, e, pr, s, t, b, m] = await Promise.all([
        api<Profile>("/api/admin/profile"),
        api<Experience[]>("/api/admin/experience"),
        api<Project[]>("/api/admin/projects"),
        api<Skill[]>("/api/admin/skills"),
        api<Testimonial[]>("/api/admin/testimonials"),
        api<BlogAdminPost[]>("/api/admin/blog"),
        api<ContactMessage[]>("/api/admin/messages"),
      ]);
      setProfile(p);
      setExperiences(e);
      setProjects(pr);
      setSkills(s);
      setSkillsJson(JSON.stringify(s, null, 2));
      setTestimonials(t);
      setBlogPosts(b);
      setContactMessages(m);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const showMsg = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  const saveProfile = async () => {
    if (!profile) return;
    setSaving(true);
    try {
      await api("/api/admin/profile", {
        method: "PUT",
        body: JSON.stringify(profile),
      });
      showMsg("Profile saved");
    } catch (err) {
      showMsg(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const saveExperience = async () => {
    if (!selectedExp) return;
    setSaving(true);
    try {
      const exists = experiences.some((e) => e.id === selectedExp.id);
      if (exists) {
        await api(`/api/admin/experience/${selectedExp.id}`, {
          method: "PUT",
          body: JSON.stringify(selectedExp),
        });
      } else {
        await api("/api/admin/experience", {
          method: "POST",
          body: JSON.stringify(selectedExp),
        });
      }
      await loadAll();
      setSelectedExp(null);
      showMsg("Experience saved");
    } catch (err) {
      showMsg(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const deleteExperience = async (id: string) => {
    if (!confirm("Delete this experience?")) return;
    await api(`/api/admin/experience/${id}`, { method: "DELETE" });
    await loadAll();
    setSelectedExp(null);
    showMsg("Deleted");
  };

  const saveProject = async () => {
    if (!selectedProj) return;
    setSaving(true);
    try {
      const exists = projects.some((p) => p.id === selectedProj.id);
      if (exists) {
        await api(`/api/admin/projects/${selectedProj.id}`, {
          method: "PUT",
          body: JSON.stringify(selectedProj),
        });
      } else {
        await api("/api/admin/projects", {
          method: "POST",
          body: JSON.stringify(selectedProj),
        });
      }
      await loadAll();
      setSelectedProj(null);
      showMsg("Project saved");
    } catch (err) {
      showMsg(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    await api(`/api/admin/projects/${id}`, { method: "DELETE" });
    await loadAll();
    setSelectedProj(null);
    showMsg("Deleted");
  };

  const saveSkills = async () => {
    setSaving(true);
    try {
      const parsed = JSON.parse(skillsJson) as Skill[];
      await api("/api/admin/skills", {
        method: "PUT",
        body: JSON.stringify(parsed),
      });
      await loadAll();
      showMsg("Skills saved");
    } catch (err) {
      showMsg(err instanceof Error ? err.message : "Invalid JSON or save failed");
    } finally {
      setSaving(false);
    }
  };

  const saveTestimonial = async () => {
    if (!selectedTest) return;
    setSaving(true);
    try {
      const exists = testimonials.some((t) => t.id === selectedTest.id);
      if (exists) {
        await api(`/api/admin/testimonials/${selectedTest.id}`, {
          method: "PUT",
          body: JSON.stringify(selectedTest),
        });
      } else {
        await api("/api/admin/testimonials", {
          method: "POST",
          body: JSON.stringify(selectedTest),
        });
      }
      await loadAll();
      setSelectedTest(null);
      showMsg("Testimonial saved");
    } catch (err) {
      showMsg(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const deleteTestimonial = async (id: string) => {
    if (!confirm("Delete this testimonial?")) return;
    await api(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    await loadAll();
    setSelectedTest(null);
    showMsg("Deleted");
  };

  const saveBlogPost = async () => {
    if (!selectedPost) return;
    setSaving(true);
    try {
      const exists = blogPosts.some((p) => p.slug === selectedPost.slug);
      if (exists) {
        await api(`/api/admin/blog/${selectedPost.slug}`, {
          method: "PUT",
          body: JSON.stringify(selectedPost),
        });
      } else {
        await api("/api/admin/blog", {
          method: "POST",
          body: JSON.stringify(selectedPost),
        });
      }
      await loadAll();
      setSelectedPost(null);
      showMsg("Blog post saved");
    } catch (err) {
      showMsg(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const deleteBlogPost = async (slug: string) => {
    if (!confirm("Delete this blog post?")) return;
    await api(`/api/admin/blog/${slug}`, { method: "DELETE" });
    await loadAll();
    setSelectedPost(null);
    showMsg("Deleted");
  };

  const openMessage = async (msg: ContactMessage) => {
    setSelectedMessage(msg);
    if (!msg.read) {
      try {
        const updated = await api<ContactMessage>(`/api/admin/messages/${msg.id}`, {
          method: "PATCH",
          body: JSON.stringify({ read: true }),
        });
        setContactMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? updated : m))
        );
        setSelectedMessage(updated);
      } catch {
        // ignore — message still visible
      }
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    await api(`/api/admin/messages/${id}`, { method: "DELETE" });
    setContactMessages((prev) => prev.filter((m) => m.id !== id));
    setSelectedMessage(null);
    showMsg("Message deleted");
  };

  const unreadCount = contactMessages.filter((m) => !m.read).length;

  const updateSocialLink = (
    index: number,
    field: keyof SocialLink,
    value: string
  ) => {
    if (!profile) return;
    const socialLinks = profile.socialLinks.map((link, i) =>
      i === index ? { ...link, [field]: value } : link
    );
    setProfile({ ...profile, socialLinks });
  };

  const addSocialLink = () => {
    if (!profile) return;
    setProfile({
      ...profile,
      socialLinks: [
        ...profile.socialLinks,
        {
          platform: "",
          url: "",
          icon: "github",
          username: "",
          description: "",
        },
      ],
    });
  };

  const removeSocialLink = (index: number) => {
    if (!profile) return;
    setProfile({
      ...profile,
      socialLinks: profile.socialLinks.filter((_, i) => i !== index),
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container-max flex items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold">Portfolio Admin</h1>
            <p className="text-sm text-muted-foreground">Manage your site content</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href="/" target="_blank" rel="noreferrer">
                View Site
              </a>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
        <div className="container-max flex gap-1 overflow-x-auto px-4 pb-3">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                tab === t.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {t.id === "messages" && unreadCount > 0
                ? `${t.label} (${unreadCount})`
                : t.label}
            </button>
          ))}
        </div>
      </header>

      {message && (
        <div className="container-max px-4 pt-4">
          <div className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
            {message}
          </div>
        </div>
      )}

      <main className="container-max px-4 py-8 max-w-5xl">
        {tab === "profile" && profile && (
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">Profile</h2>
            {(
              [
                ["name", profile.name],
                ["firstName", profile.firstName],
                ["role", profile.role],
                ["tagline", profile.tagline],
                ["shortBio", profile.shortBio],
              ] as const
            ).map(([key, value]) => (
              <div key={key} className="space-y-1">
                <Label className="capitalize">{key}</Label>
                <Input
                  value={value}
                  onChange={(e) =>
                    setProfile({ ...profile, [key]: e.target.value })
                  }
                />
              </div>
            ))}
            <ImageUploadField
              label="Profile Photo"
              value={profile.photo}
              folder="portfolio/profile"
              hint="Uploads to ImageKit. Click Save Profile to store the URL in MongoDB."
              onChange={(url) =>
                setProfile({ ...profile, photo: url, aboutImage: url })
              }
            />
            <ImageUploadField
              label="About Section Image"
              value={profile.aboutImage}
              folder="portfolio/profile"
              onChange={(url) => setProfile({ ...profile, aboutImage: url })}
            />
            <div className="space-y-1">
              <Label>Bio</Label>
              <Textarea
                rows={6}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              />
            </div>
            <Button onClick={saveProfile} disabled={saving}>
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Profile"}
            </Button>
          </Card>
        )}

        {tab === "contact" && profile && (
          <div className="space-y-6">
            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-semibold">Contact Info</h2>
              <p className="text-sm text-muted-foreground">
                Shown on the contact section, footer, and chatbot context.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label>Email</Label>
                  <Input
                    value={profile.contact.email}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        contact: { ...profile.contact, email: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <Label>Phone</Label>
                  <Input
                    value={profile.contact.phone ?? ""}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        contact: { ...profile.contact, phone: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <Label>Location</Label>
                  <Input
                    value={profile.contact.location}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        contact: { ...profile.contact, location: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <Label>Availability</Label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={profile.contact.availability}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        contact: {
                          ...profile.contact,
                          availability: e.target
                            .value as Profile["contact"]["availability"],
                        },
                      })
                    }
                  >
                    {AVAILABILITY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <Label>Availability Message</Label>
                  <Input
                    value={profile.contact.availabilityMessage}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        contact: {
                          ...profile.contact,
                          availabilityMessage: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <Label>Resume URL</Label>
                  <Input
                    value={profile.contact.resumeUrl}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        contact: {
                          ...profile.contact,
                          resumeUrl: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">Social Links</h2>
                  <p className="text-sm text-muted-foreground">
                    Shown in the social section and site footer.
                  </p>
                </div>
                <Button type="button" variant="outline" onClick={addSocialLink}>
                  <Plus className="h-4 w-4" /> Add Link
                </Button>
              </div>
              {profile.socialLinks.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No social links yet. Add your GitHub, LinkedIn, etc.
                </p>
              )}
              {profile.socialLinks.map((link, index) => (
                <Card key={index} className="p-4 space-y-3 border-dashed">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">
                      {link.platform || `Link ${index + 1}`}
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeSocialLink(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <Label>Platform</Label>
                      <Input
                        value={link.platform}
                        onChange={(e) =>
                          updateSocialLink(index, "platform", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Icon</Label>
                      <select
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={link.icon}
                        onChange={(e) =>
                          updateSocialLink(index, "icon", e.target.value)
                        }
                      >
                        {SOCIAL_ICONS.map((icon) => (
                          <option key={icon} value={icon}>
                            {icon}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <Label>URL</Label>
                      <Input
                        value={link.url}
                        onChange={(e) =>
                          updateSocialLink(index, "url", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Username / Handle</Label>
                      <Input
                        value={link.username}
                        onChange={(e) =>
                          updateSocialLink(index, "username", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Description</Label>
                      <Input
                        value={link.description}
                        onChange={(e) =>
                          updateSocialLink(index, "description", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </Card>
              ))}
            </Card>

            <Button onClick={saveProfile} disabled={saving}>
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Contact & Social"}
            </Button>
          </div>
        )}

        {tab === "messages" && (
          <div className="space-y-4">
            <Card className="p-6">
              <h2 className="text-lg font-semibold">Contact Inbox</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Messages from your contact form. You still receive email notifications when SMTP is configured.
              </p>
            </Card>
            {contactMessages.length === 0 ? (
              <Card className="p-8 text-center text-muted-foreground">
                No messages yet.
              </Card>
            ) : (
              contactMessages.map((msg) => (
                <Card
                  key={msg.id}
                  className={`p-4 cursor-pointer transition-colors hover:border-primary/40 ${
                    !msg.read ? "border-primary/30 bg-primary/5" : ""
                  }`}
                  onClick={() => void openMessage(msg)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{msg.name}</p>
                        {!msg.read && (
                          <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
                            NEW
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{msg.email}</p>
                      <p className="mt-2 text-sm line-clamp-2">{msg.message}</p>
                    </div>
                    <p className="shrink-0 text-xs text-muted-foreground">
                      {new Date(msg.createdAt).toLocaleString()}
                    </p>
                  </div>
                </Card>
              ))
            )}
            {selectedMessage && (
              <Card className="p-6 space-y-4 border-primary/30">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{selectedMessage.name}</h3>
                    <a
                      href={`mailto:${selectedMessage.email}`}
                      className="text-sm text-primary hover:underline"
                    >
                      {selectedMessage.email}
                    </a>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {new Date(selectedMessage.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <a href={`mailto:${selectedMessage.email}`}>Reply</a>
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => void deleteMessage(selectedMessage.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedMessage(null)}
                    >
                      Close
                    </Button>
                  </div>
                </div>
                <div className="rounded-lg bg-muted/50 p-4 text-sm whitespace-pre-wrap">
                  {selectedMessage.message}
                </div>
              </Card>
            )}
          </div>
        )}

        {tab === "experience" && (
          <div className="space-y-4">
            <Button
              onClick={() =>
                setSelectedExp({
                  id: `exp-${Date.now()}`,
                  company: "",
                  role: "",
                  location: "",
                  startDate: "",
                  endDate: null,
                  current: false,
                  description: "",
                  responsibilities: [],
                  technologies: [],
                })
              }
            >
              <Plus className="h-4 w-4" /> Add Experience
            </Button>
            {experiences.map((exp) => (
              <Card
                key={exp.id}
                className="p-4 flex justify-between items-center cursor-pointer hover:border-primary/40"
                onClick={() => setSelectedExp(exp)}
              >
                <div>
                  <p className="font-medium">{exp.role}</p>
                  <p className="text-sm text-muted-foreground">{exp.company}</p>
                </div>
              </Card>
            ))}
            {selectedExp && (
              <Card className="p-6 space-y-3 mt-4">
                <h3 className="font-semibold">Edit Experience</h3>
                <div className="space-y-1">
                  <Label>Company</Label>
                  <Input value={selectedExp.company} onChange={(e) => setSelectedExp({ ...selectedExp, company: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <Label>Role</Label>
                  <Input value={selectedExp.role} onChange={(e) => setSelectedExp({ ...selectedExp, role: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <Label>Location</Label>
                  <Input value={selectedExp.location} onChange={(e) => setSelectedExp({ ...selectedExp, location: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <Label>Start Date</Label>
                  <Input value={selectedExp.startDate} onChange={(e) => setSelectedExp({ ...selectedExp, startDate: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <Label>Description</Label>
                  <Textarea value={selectedExp.description} onChange={(e) => setSelectedExp({ ...selectedExp, description: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <Label>Technologies (comma-separated)</Label>
                  <Input
                    value={selectedExp.technologies.join(", ")}
                    onChange={(e) =>
                      setSelectedExp({
                        ...selectedExp,
                        technologies: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                      })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <Label>Responsibilities (one per line)</Label>
                  <Textarea
                    rows={5}
                    value={selectedExp.responsibilities.join("\n")}
                    onChange={(e) =>
                      setSelectedExp({
                        ...selectedExp,
                        responsibilities: e.target.value.split("\n").filter(Boolean),
                      })
                    }
                  />
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedExp.current}
                    onChange={(e) =>
                      setSelectedExp({ ...selectedExp, current: e.target.checked })
                    }
                  />
                  Current role
                </label>
                <div className="flex gap-2">
                  <Button onClick={saveExperience} disabled={saving}>Save</Button>
                  {experiences.some((e) => e.id === selectedExp.id) && (
                    <Button variant="destructive" onClick={() => deleteExperience(selectedExp.id)}>
                      <Trash2 className="h-4 w-4" /> Delete
                    </Button>
                  )}
                  <Button variant="ghost" onClick={() => setSelectedExp(null)}>Cancel</Button>
                </div>
              </Card>
            )}
          </div>
        )}

        {tab === "projects" && (
          <div className="space-y-4">
            <Button
              onClick={() =>
                setSelectedProj({
                  id: `proj-${Date.now()}`,
                  title: "",
                  description: "",
                  longDescription: "",
                  thumbnail: "",
                  category: "Web App",
                  technologies: [],
                  featured: false,
                  year: new Date().getFullYear(),
                })
              }
            >
              <Plus className="h-4 w-4" /> Add Project
            </Button>
            {projects.map((proj) => (
              <Card key={proj.id} className="p-4 cursor-pointer hover:border-primary/40" onClick={() => setSelectedProj(proj)}>
                <p className="font-medium">{proj.title}</p>
                <p className="text-sm text-muted-foreground">{proj.category}</p>
              </Card>
            ))}
            {selectedProj && (
              <Card className="p-6 space-y-3">
                <h3 className="font-semibold">Edit Project</h3>
                <div className="space-y-1"><Label>Title</Label><Input value={selectedProj.title} onChange={(e) => setSelectedProj({ ...selectedProj, title: e.target.value })} /></div>
                <div className="space-y-1"><Label>Description</Label><Input value={selectedProj.description} onChange={(e) => setSelectedProj({ ...selectedProj, description: e.target.value })} /></div>
                <div className="space-y-1"><Label>Long Description</Label><Textarea value={selectedProj.longDescription} onChange={(e) => setSelectedProj({ ...selectedProj, longDescription: e.target.value })} /></div>
                <ImageUploadField
                  label="Thumbnail"
                  value={selectedProj.thumbnail}
                  folder="portfolio/projects"
                  onChange={(url) => setSelectedProj({ ...selectedProj, thumbnail: url })}
                />
                <div className="space-y-1"><Label>Category</Label><Input value={selectedProj.category} onChange={(e) => setSelectedProj({ ...selectedProj, category: e.target.value as Project["category"] })} /></div>
                <div className="space-y-1"><Label>GitHub URL</Label><Input value={selectedProj.githubUrl ?? ""} onChange={(e) => setSelectedProj({ ...selectedProj, githubUrl: e.target.value })} /></div>
                <div className="space-y-1"><Label>Live URL</Label><Input value={selectedProj.liveUrl ?? ""} onChange={(e) => setSelectedProj({ ...selectedProj, liveUrl: e.target.value })} /></div>
                <div className="space-y-1">
                  <Label>Technologies (comma-separated)</Label>
                  <Input
                    value={selectedProj.technologies.join(", ")}
                    onChange={(e) =>
                      setSelectedProj({
                        ...selectedProj,
                        technologies: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                      })
                    }
                  />
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={selectedProj.featured} onChange={(e) => setSelectedProj({ ...selectedProj, featured: e.target.checked })} />
                    Featured
                  </label>
                  <div className="space-y-1">
                    <Label>Year</Label>
                    <Input type="number" className="w-24" value={selectedProj.year} onChange={(e) => setSelectedProj({ ...selectedProj, year: Number(e.target.value) })} />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={saveProject} disabled={saving}>Save</Button>
                  {projects.some((p) => p.id === selectedProj.id) && (
                    <Button variant="destructive" onClick={() => deleteProject(selectedProj.id)}>
                      <Trash2 className="h-4 w-4" /> Delete
                    </Button>
                  )}
                  <Button variant="ghost" onClick={() => setSelectedProj(null)}>Cancel</Button>
                </div>
              </Card>
            )}
          </div>
        )}

        {tab === "skills" && (
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">Skills (JSON)</h2>
            <p className="text-sm text-muted-foreground">
              Edit the skills array. Each item needs name, category, proficiency (0-100).
            </p>
            <Textarea rows={20} className="font-mono text-sm" value={skillsJson} onChange={(e) => setSkillsJson(e.target.value)} />
            <Button onClick={saveSkills} disabled={saving}>
              <Save className="h-4 w-4" /> Save Skills
            </Button>
          </Card>
        )}

        {tab === "testimonials" && (
          <div className="space-y-4">
            <Button onClick={() => setSelectedTest({ id: `test-${Date.now()}`, name: "", role: "", company: "", photo: "", quote: "", rating: 5 })}>
              <Plus className="h-4 w-4" /> Add Testimonial
            </Button>
            {testimonials.map((t) => (
              <Card key={t.id} className="p-4 cursor-pointer" onClick={() => setSelectedTest(t)}>
                <p className="font-medium">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.company}</p>
              </Card>
            ))}
            {selectedTest && (
              <Card className="p-6 space-y-3">
                <div className="space-y-1"><Label>Name</Label><Input value={selectedTest.name} onChange={(e) => setSelectedTest({ ...selectedTest, name: e.target.value })} /></div>
                <div className="space-y-1"><Label>Role</Label><Input value={selectedTest.role} onChange={(e) => setSelectedTest({ ...selectedTest, role: e.target.value })} /></div>
                <div className="space-y-1"><Label>Company</Label><Input value={selectedTest.company} onChange={(e) => setSelectedTest({ ...selectedTest, company: e.target.value })} /></div>
                <ImageUploadField
                  label="Photo"
                  value={selectedTest.photo}
                  folder="portfolio/testimonials"
                  onChange={(url) => setSelectedTest({ ...selectedTest, photo: url })}
                />
                <div className="space-y-1"><Label>Quote</Label><Textarea rows={4} value={selectedTest.quote} onChange={(e) => setSelectedTest({ ...selectedTest, quote: e.target.value })} /></div>
                <div className="flex gap-2">
                  <Button onClick={saveTestimonial} disabled={saving}>Save</Button>
                  {testimonials.some((t) => t.id === selectedTest.id) && (
                    <Button variant="destructive" onClick={() => deleteTestimonial(selectedTest.id)}>Delete</Button>
                  )}
                  <Button variant="ghost" onClick={() => setSelectedTest(null)}>Cancel</Button>
                </div>
              </Card>
            )}
          </div>
        )}

        {tab === "blog" && (
          <div className="space-y-4">
            <Button onClick={() => setSelectedPost({ slug: "", title: "", date: new Date().toISOString().slice(0, 10), excerpt: "", coverImage: "", tags: [], content: "", published: true, readingTime: 0 })}>
              <Plus className="h-4 w-4" /> Add Blog Post
            </Button>
            {blogPosts.map((post) => (
              <Card key={post.slug} className="p-4 cursor-pointer" onClick={() => setSelectedPost(post)}>
                <p className="font-medium">{post.title}</p>
                <p className="text-sm text-muted-foreground">{post.date}</p>
              </Card>
            ))}
            {selectedPost && (
              <Card className="p-6 space-y-3">
                <div className="space-y-1"><Label>Slug</Label><Input value={selectedPost.slug} onChange={(e) => setSelectedPost({ ...selectedPost, slug: e.target.value })} /></div>
                <div className="space-y-1"><Label>Title</Label><Input value={selectedPost.title} onChange={(e) => setSelectedPost({ ...selectedPost, title: e.target.value })} /></div>
                <div className="space-y-1"><Label>Date</Label><Input value={selectedPost.date} onChange={(e) => setSelectedPost({ ...selectedPost, date: e.target.value })} /></div>
                <div className="space-y-1"><Label>Excerpt</Label><Input value={selectedPost.excerpt} onChange={(e) => setSelectedPost({ ...selectedPost, excerpt: e.target.value })} /></div>
                <ImageUploadField
                  label="Cover Image"
                  value={selectedPost.coverImage}
                  folder="portfolio/blog"
                  onChange={(url) => setSelectedPost({ ...selectedPost, coverImage: url })}
                />
                <div className="space-y-1">
                  <Label>Tags (comma-separated)</Label>
                  <Input value={selectedPost.tags.join(", ")} onChange={(e) => setSelectedPost({ ...selectedPost, tags: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} />
                </div>
                <div className="space-y-1">
                  <Label>Content (Markdown)</Label>
                  <Textarea rows={12} value={selectedPost.content} onChange={(e) => setSelectedPost({ ...selectedPost, content: e.target.value })} />
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={selectedPost.published} onChange={(e) => setSelectedPost({ ...selectedPost, published: e.target.checked })} />
                  Published
                </label>
                <div className="flex gap-2">
                  <Button onClick={saveBlogPost} disabled={saving}>Save</Button>
                  {blogPosts.some((p) => p.slug === selectedPost.slug) && selectedPost.slug && (
                    <Button variant="destructive" onClick={() => deleteBlogPost(selectedPost.slug)}>Delete</Button>
                  )}
                  <Button variant="ghost" onClick={() => setSelectedPost(null)}>Cancel</Button>
                </div>
              </Card>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
