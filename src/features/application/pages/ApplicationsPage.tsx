import { useApplications } from "../hooks/useApplications";

export default function ApplicationsPage() {
  const { data, isLoading, error } = useApplications();

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>Error...</p>;

  console.log("data:", data);
  console.log("er:", error);
  console.log("loading:", isLoading);

  return (
    <div>
      {data?.map((app) => (
        <div key={app.id}>
          {app.companyName}-{app.position}
        </div>
      ))}
    </div>
  );
}
