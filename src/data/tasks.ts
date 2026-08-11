export type Task = {
  id: string;
  title: string;
  time: string;
  progress: number; // 0 to 1
};

// "Mobile App Development", "Web Development" and "Push Ups" match the
// three tasks already shown in the reference design. The other five are
// original additions required by the assignment.
export const tasks: Task[] = [
  {
    id: "mobile-app-dev",
    title: "Mobile App Development",
    time: "09:00 AM - 11:00 AM",
    progress: 0.6,
  },
  {
    id: "web-dev",
    title: "Web Development",
    time: "11:30 AM - 01:00 PM",
    progress: 0.35,
  },
  {
    id: "push-ups",
    title: "Push Ups",
    time: "06:00 AM - 06:30 AM",
    progress: 1,
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    time: "02:00 PM - 03:30 PM",
    progress: 0.2,
  },
  {
    id: "grocery-shopping",
    title: "Grocery Shopping",
    time: "04:00 PM - 04:45 PM",
    progress: 0,
  },
  {
    id: "yoga-session",
    title: "Yoga Session",
    time: "06:30 AM - 07:00 AM",
    progress: 0.8,
  },
  {
    id: "read-a-book",
    title: "Read a Book",
    time: "08:00 PM - 08:45 PM",
    progress: 0.1,
  },
  {
    id: "team-meeting-prep",
    title: "Team Meeting Prep",
    time: "05:00 PM - 05:30 PM",
    progress: 0.5,
  },
];
