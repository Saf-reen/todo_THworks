import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mail, Calendar } from "lucide-react";
import { Profile } from "@/pages/Dashboard";
import { format } from "date-fns";

interface ProfileCardProps {
  profile: Profile | null;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  if (!profile) {
    return (
      <Card className="glass-card animate-pulse">
        <CardHeader>
          <div className="h-4 bg-muted rounded w-3/4"></div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="h-20 bg-muted rounded-full w-20 mx-auto"></div>
          <div className="h-3 bg-muted rounded w-full"></div>
          <div className="h-3 bg-muted rounded w-2/3"></div>
        </CardContent>
      </Card>
    );
  }

  const initials = profile.full_name
    ? profile.full_name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : profile.email[0].toUpperCase();

  return (
    <Card className="glass-card hover-lift animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg">Profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col items-center text-center space-y-2">
          <Avatar className="h-20 w-20 border-2 border-primary animate-glow">
            <AvatarImage src={profile.avatar_url || undefined} alt={profile.full_name || "User"} />
            <AvatarFallback className="text-lg gradient-primary text-white">
              {initials}
            </AvatarFallback>
          </Avatar>
          
          <div>
            <h3 className="font-semibold text-lg">
              {profile.full_name || "User"}
            </h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <Mail className="h-3 w-3" />
              <span className="truncate max-w-[180px]">{profile.email}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>
              Joined {format(new Date(profile.created_at), "MMM dd, yyyy")}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
