import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Briefcase } from "lucide-react";
import GlassCard from "@/components/shared/GlassCard";
import SectionReveal from "@/components/shared/SectionReveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { fetchActiveJobs } from "@/lib/jobs";
import ApplyForm from "./ApplyForm";

export default function OpenPositions() {
  const [activeJob, setActiveJob] = useState(null);
  const [expandedJobs, setExpandedJobs] = useState({});
  const { data: jobs, isLoading } = useQuery({
    queryKey: ["active-jobs"],
    queryFn: fetchActiveJobs,
  });

  const toggleExpanded = (jobId) => {
    setExpandedJobs((prev) => ({ ...prev, [jobId]: !prev[jobId] }));
  };

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-primary text-xs font-semibold tracking-widest uppercase">
              Join Our Team
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4">
              Open Positions
            </h2>
          </div>
        </SectionReveal>

        {isLoading && (
          <p className="text-center text-muted-foreground">Loading...</p>
        )}

        {!isLoading && jobs?.length === 0 && (
          <p className="text-center text-muted-foreground">
            No open positions right now — check back soon.
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs?.map((job, i) => (
            <GlassCard key={job.id} delay={i * 0.08}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-lg font-semibold">{job.title}</h3>
                <Badge variant="secondary">
                  {job.employment_type === "full_time"
                    ? "Full Time"
                    : "Part Time"}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <MapPin size={14} /> {job.location}
              </div>
              <p
                className={`text-muted-foreground text-sm leading-relaxed mb-2 whitespace-pre-line ${
                  expandedJobs[job.id] ? "" : "line-clamp-3"
                }`}
              >
                {job.description}
              </p>
              <button
                type="button"
                onClick={() => toggleExpanded(job.id)}
                className="text-primary text-sm font-medium mb-6 hover:underline"
              >
                {expandedJobs[job.id] ? "Show less" : "Show more"}
              </button>
              <Button onClick={() => setActiveJob(job)} className="w-full">
                <Briefcase size={16} /> Apply Now
              </Button>
            </GlassCard>
          ))}
        </div>
      </div>

      <Dialog
        open={Boolean(activeJob)}
        onOpenChange={(open) => !open && setActiveJob(null)}
      >
        <DialogContent className="max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Apply for {activeJob?.title}</DialogTitle>
          </DialogHeader>
          {activeJob && (
            <ApplyForm job={activeJob} onSuccess={() => setActiveJob(null)} />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
