import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { Authenticated, Unauthenticated, AuthLoading } from "convex/react";
import { SignInButton } from "@/components/ui/signin.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { Inbox, Archive, Eye, Trash2, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Doc, Id } from "@/convex/_generated/dataModel.d.ts";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from "@/components/ui/empty.tsx";
import { usePageSeo } from "@/hooks/use-page-seo.ts";

type Status = "new" | "read" | "archived";

const STATUS_COLORS: Record<Status, string> = {
  new: "bg-primary/20 text-primary border-primary/30",
  read: "bg-white/10 text-white/50 border-white/10",
  archived: "bg-white/5 text-white/25 border-white/5",
};

function RequestRow({ req }: { req: Doc<"project_requests"> }) {
  const updateStatus = useMutation(api.project_requests.updateStatus);
  const remove = useMutation(api.project_requests.remove);
  const [expanded, setExpanded] = useState(false);

  const handleStatus = async (status: Status) => {
    try {
      await updateStatus({ id: req._id as Id<"project_requests">, status });
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async () => {
    try {
      await remove({ id: req._id as Id<"project_requests"> });
      toast.success("Request deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div
      className={`border rounded-xl transition-all duration-200 ${
        req.status === "new"
          ? "border-primary/20 bg-primary/[0.03]"
          : "border-white/[0.07] bg-white/[0.02]"
      }`}
    >
      {/* Header row */}
      <div
        className="flex items-center gap-4 px-5 py-4 cursor-pointer"
        onClick={() => {
          setExpanded((v) => !v);
          if (req.status === "new") void handleStatus("read");
        }}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-0.5">
            <span className="font-semibold text-white text-sm truncate">{req.name}</span>
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${STATUS_COLORS[req.status as Status]}`}>
              {req.status}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-white/35">
            <a
              href={`mailto:${req.email}`}
              className="hover:text-white/70 transition flex items-center gap-1"
              onClick={(e) => e.stopPropagation()}
            >
              {req.email} <ArrowUpRight className="w-3 h-3" />
            </a>
            {req.subject && <span className="truncate max-w-[200px]">· {req.subject}</span>}
          </div>
        </div>
        <span className="text-xs text-white/25 shrink-0">
          {formatDistanceToNow(new Date(req._creationTime), { addSuffix: true })}
        </span>
      </div>

      {/* Expanded message */}
      {expanded && (
        <div className="px-5 pb-5 border-t border-white/[0.06] pt-4">
          <p className="text-white/60 text-sm leading-relaxed whitespace-pre-wrap mb-4">{req.message}</p>
          <div className="flex items-center gap-2 flex-wrap">
            {req.status !== "read" && (
              <Button size="sm" variant="ghost" className="text-white/50 hover:text-white gap-1.5 h-8 text-xs"
                onClick={() => void handleStatus("read")}>
                <Eye className="w-3.5 h-3.5" /> Mark read
              </Button>
            )}
            {req.status !== "archived" && (
              <Button size="sm" variant="ghost" className="text-white/50 hover:text-white gap-1.5 h-8 text-xs"
                onClick={() => void handleStatus("archived")}>
                <Archive className="w-3.5 h-3.5" /> Archive
              </Button>
            )}
            {req.status === "archived" && (
              <Button size="sm" variant="ghost" className="text-white/50 hover:text-white gap-1.5 h-8 text-xs"
                onClick={() => void handleStatus("new")}>
                Restore
              </Button>
            )}
            <Button size="sm" variant="ghost" className="text-red-400/60 hover:text-red-400 gap-1.5 h-8 text-xs ml-auto"
              onClick={handleDelete}>
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminInner() {
  const requests = useQuery(api.project_requests.list, {});
  const [filter, setFilter] = useState<"all" | Status>("all");

  if (requests === undefined) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  const filtered = filter === "all" ? requests : requests.filter((r) => r.status === filter);
  const newCount = requests.filter((r) => r.status === "new").length;

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        {(["all", "new", "read", "archived"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition cursor-pointer ${
              filter === f
                ? "bg-primary text-white"
                : "border border-white/10 text-white/40 hover:border-white/30 hover:text-white/70"
            }`}
          >
            {f === "all" ? `All (${requests.length})` : f === "new" ? `New${newCount > 0 ? ` (${newCount})` : ""}` : f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon"><Inbox /></EmptyMedia>
            <EmptyTitle>No requests here</EmptyTitle>
            <EmptyDescription>Project requests from the contact form will appear here.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="space-y-2">
          {filtered.map((req) => (
            <RequestRow key={req._id} req={req} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  usePageSeo({
    title: "Devbase Admin | Project Requests",
    description: "Internal Devbase admin page for managing project requests.",
    path: "/admin",
    robots: "noindex, nofollow, noarchive, nosnippet",
  });

  return (
    <div className="min-h-screen bg-[#07080d] text-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <a href="/" className="flex items-baseline gap-0 select-none mb-10 inline-flex">
            <span className="text-xl font-extrabold text-primary" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.04em" }}>//</span>
            <span className="text-xl font-extrabold text-white" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.04em" }}>devbase</span>
          </a>
          <div className="flex items-center justify-between mt-8">
            <div>
              <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-2">Admin</p>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight" style={{ fontFamily: "Syne, sans-serif" }}>
                Project Requests
              </h1>
            </div>
            <Badge variant="outline" className="border-white/10 text-white/40 text-xs">
              Devbase Admin
            </Badge>
          </div>
        </div>

        <AuthLoading>
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        </AuthLoading>

        <Unauthenticated>
          <div className="flex flex-col items-center justify-center py-24 gap-6 text-center">
            <Inbox className="w-10 h-10 text-white/20" />
            <div>
              <h2 className="text-xl font-bold mb-2">Sign in to access the admin panel</h2>
              <p className="text-white/40 text-sm mb-6">Only authorized users can view project requests.</p>
            </div>
            <SignInButton />
          </div>
        </Unauthenticated>

        <Authenticated>
          <AdminInner />
        </Authenticated>
      </div>
    </div>
  );
}
