import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const activities = [
    {
        user: { name: "Olivia Martin", avatar: "https://picsum.photos/32/32?random=1" },
        action: "logged 2.5 hours on",
        target: "Stark Industries - Merger",
        time: "5 minutes ago",
    },
    {
        user: { name: "Jackson Lee", avatar: "https://picsum.photos/32/32?random=2" },
        action: "added a new client:",
        target: "Wayne Enterprises",
        time: "30 minutes ago",
    },
    {
        user: { name: "Isabella Nguyen", avatar: "https://picsum.photos/32/32?random=3" },
        action: "generated an invoice for",
        target: "Cyberdyne Systems",
        time: "1 hour ago",
    },
    {
        user: { name: "William Kim", avatar: "https://picsum.photos/32/32?random=4" },
        action: "logged 4 hours on",
        target: "Ollivanders - IP Dispute",
        time: "2 hours ago",
    },
    {
        user: { name: "Sofia Davis", avatar: "https://picsum.photos/32/32?random=5" },
        action: "updated contact info for",
        target: "Gekko & Co",
        time: "3 hours ago",
    },
];

export function RecentActivity() {
  return (
    <div className="space-y-8">
      {activities.map((activity, index) => (
        <div key={index} className="flex items-start">
          <Avatar className="h-9 w-9">
            <AvatarImage src={activity.user.avatar} alt="Avatar" data-ai-hint="person face"/>
            <AvatarFallback>{activity.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">
                <span className="font-semibold">{activity.user.name}</span> {activity.action} <span className="text-primary">{activity.target}</span>.
            </p>
            <p className="text-sm text-muted-foreground">{activity.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
