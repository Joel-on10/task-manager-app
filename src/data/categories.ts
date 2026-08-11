import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";

export type Category = {
  id: string;
  title: string;
  taskCount: number;
  icon: ComponentProps<typeof Ionicons>["name"];
  bgColor: string;
};

// NOTE: "Exercise" and "Study" match the two categories already shown in the
// Figma reference. The other five are original additions required by the
// assignment. Swap the `icon` illustration area for the real exported photo
// from Figma if you want an exact visual match for Exercise/Study.
export const categories: Category[] = [
  {
    id: "exercise",
    title: "Exercise",
    taskCount: 12,
    icon: "barbell",
    bgColor: "#FFD9B3",
  },
  {
    id: "study",
    title: "Study",
    taskCount: 12,
    icon: "book",
    bgColor: "#BFE3D0",
  },
  {
    id: "reading",
    title: "Reading",
    taskCount: 8,
    icon: "library",
    bgColor: "#C9D9F2",
  },
  {
    id: "coding",
    title: "Coding",
    taskCount: 15,
    icon: "code-slash",
    bgColor: "#F2C9DC",
  },
  {
    id: "music",
    title: "Music",
    taskCount: 6,
    icon: "musical-notes",
    bgColor: "#E4D2F4",
  },
  {
    id: "cooking",
    title: "Cooking",
    taskCount: 9,
    icon: "restaurant",
    bgColor: "#F6DCC3",
  },
  {
    id: "meditation",
    title: "Meditation",
    taskCount: 5,
    icon: "leaf",
    bgColor: "#CDEBD6",
  },
];
