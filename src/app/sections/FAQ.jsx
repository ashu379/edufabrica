import FAQClient from "@/app/components/FAQ";
import FAQSchema from "@/app/components/FAQSchema";

const faqs = [
  {
    question: "What is Edufabrica and what does it offer?",
    answer:
      "Edufabrica is an EdTech platform dedicated to organizing high-quality workshops and training Online and Offline programs in collaboration with leading universities and premier institutes such as AIIMS, Indian Institutes of Technology (IITs), Indian Institute of Science (IISc), and National Institutes of Technology (NITs).",
    link: "/courses",
  },
  {
    question: "Who can enroll in Edufabrica programs?",
    answer:
      "Every person can join Edufabrica programs. Our workshops and courses are open to students, working professionals, and anyone who wants to learn new skills and gain practical knowledge. The reason everyone can join is that we provide programs from basic to advanced levels, so learners of all backgrounds can benefit. All programs are also Certified under MSME & ISO standards, ensuring quality and recognition.",
    link: "/workshops",
  },
  {
    question: "Are Edufabrica programs online or offline?",
    answer:
      "Every person can join our programs in the format they prefer. We provide Online – Live sessions with instructors (accessible from anywhere) Offline – In-person workshops at partner institutes Recorded – Pre-recorded sessions for flexible learning at your own pace",
    link: "/program-formats",
  },
  {
    question: "Are Edufabrica courses certified and recognized?",
    answer:
      "Yes. All Edufabrica workshops and courses come with verified certifications recognized under MSME and ISO standards. These certificates add value to academic profiles, resumes, and professional growth.",
    link: "/certification",
  },
  {
    question: "How do I register for an Edufabrica workshop or course?",
    answer:
      "To register, visit the Edufabrica website, choose your preferred workshop or course, click on the 'Enroll Now' button, and complete the online registration and payment process.",
    link: "/enroll",
  },
  {
  question: "Do I receive a certificate after completion?",
  answer:
    "Yes. After successfully completing a workshop or course, participants receive a verified certificate that can be validated through the certificate verification system on the Edufabrica website.",
  link: "/enroll",
},
  {
    question: "How can I verify my Edufabrica certificate?",
    answer:
      "You can verify your Edufabrica certificate by visiting the Certificate Verification page and entering your unique certificate ID to instantly access your certification details.",
    link: "/certificate-verification",
  },
];

export default function FAQSection() {
  return (
    <section
      className="py-12 px-4 bg-gray-100 md:px-8"
      aria-labelledby="faq-heading"
    >
      {/* FAQ Schema for SEO */}
      <FAQSchema faqs={faqs} />

      <div className="max-w-6xl mx-auto">
        <h2
          id="faq-heading"
          className="text-center text-3xl font-semibold text-gray-800 mb-10"
        >
          Frequently Asked Questions (FAQs)
        </h2>

        {/* Client Component for Interaction */}
        <FAQClient faqs={faqs} />
      </div>
    </section>
  );
}
