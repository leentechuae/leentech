import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Trash2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  deleteApplication,
  fetchApplications,
  getResumeUrl,
} from "@/lib/jobs";

export default function AdminApplicationsList() {
  const queryClient = useQueryClient();
  const { data: applications, isLoading } = useQuery({
    queryKey: ["admin-applications"],
    queryFn: fetchApplications,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteApplication,
    onSuccess: () => {
      toast.success("Application deleted.");
      queryClient.invalidateQueries({ queryKey: ["admin-applications"] });
    },
    onError: () => toast.error("Failed to delete application."),
  });

  const handleDownload = async (resumePath) => {
    try {
      const url = await getResumeUrl(resumePath);
      window.open(url, "_blank");
    } catch {
      toast.error("Failed to open resume.");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold font-playfair mb-8">Applications</h1>

      {isLoading && <p className="text-muted-foreground">Loading...</p>}
      {!isLoading && applications?.length === 0 && (
        <p className="text-muted-foreground">No applications yet.</p>
      )}

      <div className="space-y-4">
        {applications?.map((app) => (
          <div
            key={app.id}
            className="glass-light rounded-xl p-5 flex items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold">{app.full_name}</h3>
                <span className="text-sm text-muted-foreground">
                  applied for {app.jobs?.title ?? "deleted job"}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {app.email}
                {app.phone ? ` · ${app.phone}` : ""}
              </p>
              {app.cover_message && (
                <p className="text-sm mt-2 max-w-xl">{app.cover_message}</p>
              )}
              <p className="text-xs text-muted-foreground mt-2">
                {new Date(app.created_at).toLocaleString()}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownload(app.resume_path)}
              >
                <Download size={14} /> Resume
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Trash2 size={14} />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete this application?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently remove {app.full_name}'s
                      application. This cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => deleteMutation.mutate(app.id)}
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
