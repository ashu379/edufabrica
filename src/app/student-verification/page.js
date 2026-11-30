import VerificationClient from "./VerificationClient";

export const metadata = {
  title: "Student Certificate Verification – Edufabrica",
  description:"Verify your Edufabrica certificate online. Check student name, course, and authenticity instantly and securely.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/student-verification/",
  },
};

export default function VerificationPage() {
  return <VerificationClient />;
}
