import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { submitApplication } from "@/lib/jobs";

const emptyForm = { fullName: "", email: "", phone: "", coverMessage: "" };

export default function ApplyForm({ job, onSuccess }) {
  const [form, setForm] = useState(emptyForm);
  const [resumeFile, setResumeFile] = useState(null);

  const mutation = useMutation({
    mutationFn: () => submitApplication({ jobId: job.id, resumeFile, ...form }),
    onSuccess: () => {
      toast.success("Application submitted! We'll be in touch soon.");
      setForm(emptyForm);
      setResumeFile(null);
      onSuccess?.();
    },
    onError: () => toast.error("Failed to submit application. Please try again."),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !resumeFile) {
      toast.error("Please fill in your name, email, and attach a resume.");
      return;
    }
    mutation.mutate();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label className="text-sm text-muted-foreground">Full Name *</Label>
          <Input
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="John Doe"
            className="bg-secondary/50 border-border"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-sm text-muted-foreground">Email *</Label>
          <Input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="john@example.com"
            className="bg-secondary/50 border-border"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-sm text-muted-foreground">Phone Number</Label>
        <Input
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+971 50 000 0000"
          className="bg-secondary/50 border-border"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-sm text-muted-foreground">Cover Message</Label>
        <Textarea
          value={form.coverMessage}
          onChange={(e) => setForm({ ...form, coverMessage: e.target.value })}
          placeholder="Tell us why you're a great fit..."
          className="bg-secondary/50 border-border min-h-[100px]"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-sm text-muted-foreground">Resume / CV *</Label>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
          className="w-full text-sm bg-secondary/50 border border-border rounded-md p-2 file:mr-3 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground file:px-3 file:py-1.5 file:text-sm"
        />
      </div>

      <Button
        type="submit"
        disabled={mutation.isPending}
        className="w-full font-semibold"
      >
        {mutation.isPending ? (
          "Submitting..."
        ) : (
          <span className="flex items-center gap-2">
            <Send size={18} /> Submit Application
          </span>
        )}
      </Button>
    </form>
  );
}
