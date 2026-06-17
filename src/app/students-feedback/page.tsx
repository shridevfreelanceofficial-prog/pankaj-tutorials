import type { Metadata } from "next";
import FeedbackClient from "./FeedbackClient";

export const metadata: Metadata = {
  title: "Students Feedback",
  description:
    "Read testimonials and feedback from students of Pankaj Tutorials who have achieved top scores in SSC, HSC, ICSE, and CBSE board exams.",
};

export default function Page() {
  return <FeedbackClient />;
}
