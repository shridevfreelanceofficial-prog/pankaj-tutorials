"use server";

export type AdmissionFormData = {
  studentName: string;
  parentName: string;
  mobile: string;
  email: string;
  standard: string;
  board: string;
  subjectStream: string;
  message?: string;
};

export type ActionResult = {
  success: boolean;
  message: string;
};

export async function submitAdmissionForm(data: AdmissionFormData): Promise<ActionResult> {
  // Simulate processing delay
  await new Promise((r) => setTimeout(r, 1000));

  // In production, this would send an email or save to a database
  console.log("Admission form submitted:", data);

  return {
    success: true,
    message: "Thank you! Your admission inquiry has been submitted successfully. We will contact you shortly.",
  };
}
