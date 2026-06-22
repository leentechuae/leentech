import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createJob, fetchJob, updateJob } from "@/lib/jobs";

const emptyForm = {
  title: "",
  description: "",
  employment_type: "full_time",
  location: "",
  is_active: true,
};

export default function AdminJobForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);

  const { data: job } = useQuery({
    queryKey: ["admin-job", id],
    queryFn: () => fetchJob(id),
    enabled: isEdit,
  });

  useEffect(() => {
    if (job) setForm(job);
  }, [job]);

  const mutation = useMutation({
    mutationFn: () =>
      isEdit
        ? updateJob(id, form)
        : createJob({
            title: form.title,
            description: form.description,
            employment_type: form.employment_type,
            location: form.location,
            is_active: form.is_active,
          }),
    onSuccess: () => {
      toast.success(isEdit ? "Job updated." : "Job created.");
      navigate("/admin/jobs");
    },
    onError: () => toast.error("Something went wrong. Please try again."),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.location) {
      toast.error("Please fill in all required fields.");
      return;
    }
    mutation.mutate();
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold font-playfair mb-8">
        {isEdit ? "Edit Job" : "New Job"}
      </h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label className="text-sm text-muted-foreground">
            Job Title *
          </Label>
          <Input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Senior Interior Designer"
            className="bg-secondary/50 border-border"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm text-muted-foreground">
            Description *
          </Label>
          <Textarea
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            placeholder="Describe the role, responsibilities, and requirements..."
            className="bg-secondary/50 border-border min-h-[160px]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">
              Employment Type *
            </Label>
            <Select
              value={form.employment_type}
              onValueChange={(v) =>
                setForm({ ...form, employment_type: v })
              }
            >
              <SelectTrigger className="bg-secondary/50 border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="full_time">Full Time</SelectItem>
                <SelectItem value="part_time">Part Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">
              Location *
            </Label>
            <Input
              value={form.location}
              onChange={(e) =>
                setForm({ ...form, location: e.target.value })
              }
              placeholder="Dubai, UAE"
              className="bg-secondary/50 border-border"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="is_active"
            checked={form.is_active}
            onCheckedChange={(v) => setForm({ ...form, is_active: v })}
          />
          <Label htmlFor="is_active" className="text-sm">
            Visible on careers page
          </Label>
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Saving..." : "Save"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin/jobs")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
