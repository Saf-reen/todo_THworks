import { Task } from "@/pages/Dashboard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Clock, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { format } from "date-fns";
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

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export function TaskList({ tasks, loading, onEdit, onDelete }: TaskListProps) {
  const statusConfig = {
    pending: { label: "Pending", icon: Clock, color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
    in_progress: { label: "In Progress", icon: AlertCircle, color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" },
    completed: { label: "Completed", icon: CheckCircle2, color: "bg-green-500/10 text-green-500 border-green-500/20" },
  };

  const priorityConfig = {
    low: { label: "Low", color: "bg-slate-500/10 text-slate-500 border-slate-500/20" },
    medium: { label: "Medium", color: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
    high: { label: "High", color: "bg-red-500/10 text-red-500 border-red-500/20" },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <Card className="glass-card">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <CheckCircle2 className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
          <p className="text-lg font-medium mb-1">No tasks found</p>
          <p className="text-sm text-muted-foreground">
            Create your first task to get started
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task, index) => {
        const StatusIcon = statusConfig[task.status].icon;
        
        return (
          <Card 
            key={task.id} 
            className="glass-card hover-lift animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg mb-1 truncate">
                        {task.title}
                      </h3>
                      {task.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {task.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className={statusConfig[task.status].color}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {statusConfig[task.status].label}
                    </Badge>
                    
                    <Badge className={priorityConfig[task.priority].color}>
                      {priorityConfig[task.priority].label}
                    </Badge>

                    {task.due_date && (
                      <Badge variant="outline" className="gap-1">
                        <Clock className="h-3 w-3" />
                        {format(new Date(task.due_date), "MMM dd, yyyy")}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(task)}
                    className="hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="hover:bg-destructive/10 hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="glass-card">
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Task</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{task.title}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => onDelete(task.id)}
                          className="bg-destructive hover:bg-destructive/90"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
