import { redirect } from "next/navigation";

interface PageProps {
  params: {
    id: string;
  };
}

export default function EditExamPage({ params }: PageProps) {
  redirect(`/employer/manage-test/${params.id}/questions`);
}