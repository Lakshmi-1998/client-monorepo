import EmployeeClient from './employee-client';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EmployeeClient id={id} />;
}
